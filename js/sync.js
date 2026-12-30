// Cross-device Sync: Identity Code (GitHub Gist Cloud Sync + Offline Compressed Sync Code)
(function () {
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function encodeSyncCode(stateObj) {
    const payload = {
      v: 2,
      ts: Date.now(),
      mastered: stateObj.mastered || {},
      mistakes: stateObj.mistakes || {},
      mcqAnswers: stateObj.mcqAnswers || {},
      notes: stateObj.notes || {},
      assessments: stateObj.assessments || {}
    };
    return "CALC2-" + utf8ToBase64(JSON.stringify(payload));
  }

  function decodeSyncCode(code) {
    const trimmed = (code || "").trim();
    if (!trimmed.startsWith("CALC2-")) {
      throw new Error("无效的进度同步码格式（需以 CALC2- 开头）");
    }
    const json = base64ToUtf8(trimmed.slice(6));
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("同步码数据损坏");
    }
    return parsed;
  }

  const GIST_FILENAME = "calculus-b1-progress.json";

  async function pushToGist({ token, gistId, state }) {
    if (!token) throw new Error("请先填写 GitHub Personal Access Token");
    const bodyData = {
      description: "高数 B(1) 300题速通笔记本 - 跨端进度同步",
      public: false,
      files: {
        [GIST_FILENAME]: {
          content: JSON.stringify(
            {
              v: 2,
              updatedAt: new Date().toISOString(),
              mastered: state.mastered || {},
              mistakes: state.mistakes || {},
              mcqAnswers: state.mcqAnswers || {},
              notes: state.notes || {},
              assessments: state.assessments || {}
            },
            null,
            2
          )
        }
      }
    };

    const url = gistId
      ? `https://api.github.com/gists/${encodeURIComponent(gistId)}`
      : "https://api.github.com/gists";
    const method = gistId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bodyData)
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`云端同步失败 (${res.status}): ${errText.slice(0, 120)}`);
    }
    const data = await res.json();
    return data.id;
  }

  async function pullFromGist({ token, gistId }) {
    if (!gistId) throw new Error("请输入身份码（Gist ID）");
    const headers = { Accept: "application/vnd.github+json" };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      headers
    });
    if (!res.ok) {
      throw new Error(`拉取失败 (${res.status})，请检查身份码或 Token 是否正确`);
    }
    const data = await res.json();
    const file = data.files && data.files[GIST_FILENAME];
    if (!file || !file.content) {
      throw new Error("该身份码中未找到高数进度文件");
    }
    return JSON.parse(file.content);
  }

  window.CalcSync = {
    encodeSyncCode,
    decodeSyncCode,
    pushToGist,
    pullFromGist
  };
})();
