const STORAGE_KEY = "ai-knowledge-studio:v1";
const SYNC_META_KEY = "ai-knowledge-studio:sync:v1";
const LEGACY_CLEANUP_KEY = "ai-knowledge-studio:legacy-demo-cleanup:v2";
const API_STATE_URL = "./api/state";
const PUBLISHED_STATE_URL = "./published-notes.json";
const GITHUB_REPO_OWNER = "Luochen-zxj";
const GITHUB_REPO_NAME = "ai-study-notes";
const GITHUB_CONTENT_PATH = "published-notes.json";
const PUBLISH_TOKEN_KEY = "ai-knowledge-studio:github-publish-token";
const IS_STATIC_HOST =
  location.protocol === "file:" || /\.github\.io$/i.test(location.hostname);
const LEGACY_SEED_NOTE_IDS = new Set([
  "seed-overview",
  "seed-ml",
  "seed-transformer",
  "seed-prompt",
  "seed-rag",
]);
const LEGACY_SEED_COURSES = new Set([
  "课程导读",
  "机器学习",
  "深度学习",
  "大模型与提示工程",
  "应用实践",
]);

const COURSE_COLORS = [
  "#dffb67",
  "#7db3ff",
  "#ff8f71",
  "#b79cff",
  "#63d7b3",
  "#f3bd55",
  "#f28fb6",
];

const ICONS = {
  plus: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  notes: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 4.5h14v15H5z" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  starFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5 19 6v5.4c0 4.2-2.8 7.4-7 9.1-4.2-1.7-7-4.9-7-9.1V6l7-2.5Z" stroke="currentColor" stroke-width="1.7"/><path d="m9.4 11.8 1.7 1.7 3.8-3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5v11m0 0 4-4m-4 4-4-4M5 18.5h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 15.5v-11m0 0 4 4m-4-4-4 4M5 18.5h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none"><circle cx="10.7" cy="10.7" r="6.2" stroke="currentColor" stroke-width="1.7"/><path d="m15.3 15.3 4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none"><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m18.5 16 .7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" fill="currentColor"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none"><path d="m10 4 1.5 4.5L16 10l-4.5 1.5L10 16l-1.5-4.5L4 10l4.5-1.5L10 4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m18 14 .8 2.2 2.2.8-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z" fill="currentColor"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none"><path d="m7 9.5 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 5.5v5.8l8.2 8.2 6-6-8.2-8.2H4.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="8.2" cy="9.2" r="1.3" fill="currentColor"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none"><path d="m5 16.5-.5 3 3-.5L18 8.5 15.5 6 5 16.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m13.8 7.7 2.5 2.5" stroke="currentColor" stroke-width="1.7"/></svg>',
  columns: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4.5" width="7" height="15" rx="1" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="4.5" width="7" height="15" rx="1" stroke="currentColor" stroke-width="1.6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 12s3-5.5 8.5-5.5 8.5 5.5 8.5 5.5-3 5.5-8.5 5.5S3.5 12 3.5 12Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.7"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V4.5h6V7m2 0-.7 12.5h-8.6L7 7m3.2 4v5m3.6-5v5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  cloudCheck: '<svg viewBox="0 0 24 24" fill="none"><path d="M7.5 18.5h9a4 4 0 0 0 .4-8 5.8 5.8 0 0 0-11-1.5 4.8 4.8 0 0 0 1.6 9.5Z" stroke="currentColor" stroke-width="1.6"/><path d="m9.5 13.8 1.8 1.8 3.5-3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 10.5V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7.7" r="1" fill="currentColor"/></svg>',
};

const iconKeyMap = {
  "chevron-down": "chevronDown",
  "cloud-check": "cloudCheck",
  "star-filled": "starFilled",
};

function todayISO() {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function daysAgoISO(days, hourOffset = 0) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  if (hourOffset) date.setHours(date.getHours() + hourOffset);
  return date.toISOString();
}

let state = loadState();
let activeView = "all";
let activeCourse = null;
let activeNoteId = state.notes[0]?.id ?? null;
let searchQuery = "";
let saveTimer = null;
let isHydratingEditor = false;
let serverRevision = 0;
let remoteSavePromise = null;
let pendingRemoteSave = false;
let isOnlineMode = false;
let hasUnsyncedChanges = false;
let remotePollTimer = null;

const elements = {
  allCount: document.querySelector("#all-count"),
  favoriteCount: document.querySelector("#favorite-count"),
  reviewCount: document.querySelector("#review-count"),
  noteTotal: document.querySelector("#note-total"),
  courseList: document.querySelector("#course-list"),
  noteList: document.querySelector("#note-list"),
  listTitle: document.querySelector("#list-title"),
  resultCount: document.querySelector("#result-count"),
  sortSelect: document.querySelector("#sort-select"),
  searchInput: document.querySelector("#search-input"),
  todayLabel: document.querySelector("#today-label"),
  storageBar: document.querySelector("#storage-bar"),
  storageHeadingText: document.querySelector("#storage-heading-text"),
  storageCopy: document.querySelector("#storage-copy"),
  syncStatusDot: document.querySelector("#sync-status-dot"),
  syncNowButton: document.querySelector("#sync-now-button"),
  emptyState: document.querySelector("#empty-state"),
  editor: document.querySelector("#note-editor"),
  editorCourse: document.querySelector("#editor-course"),
  editorSection: document.querySelector("#editor-section"),
  courseDot: document.querySelector("#course-dot"),
  titleInput: document.querySelector("#title-input"),
  sectionInput: document.querySelector("#section-input"),
  dateInput: document.querySelector("#date-input"),
  courseSelect: document.querySelector("#course-select"),
  tagList: document.querySelector("#tag-list"),
  tagInput: document.querySelector("#tag-input"),
  reviewCheckbox: document.querySelector("#review-checkbox"),
  contentInput: document.querySelector("#content-input"),
  markdownPreview: document.querySelector("#markdown-preview"),
  writingArea: document.querySelector("#writing-area"),
  wordCount: document.querySelector("#word-count"),
  favoriteButton: document.querySelector("#favorite-button"),
  saveState: document.querySelector("#save-state"),
  updatedTime: document.querySelector("#updated-time"),
  toastRegion: document.querySelector("#toast-region"),
  courseDialog: document.querySelector("#course-dialog"),
  courseNameInput: document.querySelector("#course-name-input"),
  deleteDialog: document.querySelector("#delete-dialog"),
  importFile: document.querySelector("#import-file"),
};

initialize();

async function initialize() {
  hydrateIcons();
  elements.todayLabel.textContent = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date());

  bindEvents();
  renderAll();

  if (activeNoteId && state.notes.some((note) => note.id === activeNoteId)) {
    openNote(activeNoteId, false);
  } else {
    showEmptyState();
  }

  if (IS_STATIC_HOST) {
    setSyncUi("local");
    await loadPublishedState();
  } else {
    await loadRemoteState();
    startRemotePolling();
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.notes) || !Array.isArray(parsed.courses)) {
      throw new Error("Invalid local data");
    }
    const normalized = normalizeState(parsed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch (error) {
    console.warn("Unable to load saved notes:", error);
    return createInitialState();
  }
}

function createInitialState() {
  return {
    notes: [],
    courses: [],
    tombstones: {},
  };
}

function persistLocalState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateStorageMeter();
}

function scheduleSave() {
  hasUnsyncedChanges = true;
  persistLocalState();
  writeSyncMeta(serverRevision, true);
  if (isOnlineMode) {
    setSyncUi("syncing", "正在保存更改…");
  } else if (IS_STATIC_HOST) {
    setSyncUi("local");
  } else {
    setSyncUi("offline");
  }
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    saveState(true);
  }, 520);
}

function saveState(showFeedback = false) {
  hasUnsyncedChanges = true;
  persistLocalState();
  writeSyncMeta(serverRevision, true);
  if (!isOnlineMode) {
    setSyncUi(IS_STATIC_HOST ? "local" : "offline");
    return Promise.resolve(false);
  }
  return flushRemoteSave(showFeedback);
}

async function flushRemoteSave(showFeedback = false) {
  if (remoteSavePromise) {
    pendingRemoteSave = true;
    return remoteSavePromise;
  }

  remoteSavePromise = (async () => {
    setSyncUi("syncing", "正在同步到在线存储…");
    let conflictRetries = 0;

    try {
      while (conflictRetries < 3) {
        const snapshot = JSON.stringify(state);
        let response;
        try {
          response = await fetch(API_STATE_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ baseRevision: serverRevision, state }),
            cache: "no-store",
          });
        } catch (error) {
          isOnlineMode = false;
          writeSyncMeta(serverRevision, true);
          setSyncUi("offline");
          if (showFeedback) toast("暂时无法连接服务器，笔记已保存在本机", "error");
          return false;
        }

        const payload = await readJsonResponse(response);
        if (response.status === 409) {
          conflictRetries += 1;
          if (payload?.state) {
            state = mergeStates(state, normalizeState(payload.state));
            serverRevision = Number(payload.revision) || 0;
            persistLocalState();
            refreshEditorAfterSync();
          }
          continue;
        }

        if (!response.ok) {
          throw new Error(payload?.error || `服务器返回 ${response.status}`);
        }

        isOnlineMode = true;
        serverRevision = Number(payload?.revision) || serverRevision;
        if (JSON.stringify(state) === snapshot) {
          hasUnsyncedChanges = false;
        }
        writeSyncMeta(serverRevision, hasUnsyncedChanges);
        setSyncUi("online");
        if (showFeedback) toast("笔记已同步到在线存储");
        return true;
      }

      throw new Error("同步冲突次数过多，请稍后重试");
    } catch (error) {
      console.error("Unable to sync notes:", error);
      isOnlineMode = false;
      writeSyncMeta(serverRevision, true);
      setSyncUi("error", "在线同步失败，更改已安全保存在本机");
      if (showFeedback) toast(`同步失败：${error.message}`, "error");
      return false;
    } finally {
      remoteSavePromise = null;
      if (pendingRemoteSave || hasUnsyncedChanges) {
        pendingRemoteSave = false;
        if (isOnlineMode) window.setTimeout(() => flushRemoteSave(false), 0);
      }
    }
  })();

  return remoteSavePromise;
}

async function loadRemoteState() {
  setSyncUi("syncing", "正在读取在线笔记…");
  try {
    const response = await fetch(API_STATE_URL, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`服务器返回 ${response.status}`);

    const payload = await readJsonResponse(response);
    if (!payload?.initialized) {
      serverRevision = 0;
      isOnlineMode = true;
      await flushRemoteSave(false);
      if (!hasUnsyncedChanges) setSyncUi("online");
      return;
    }

    const remoteState = normalizeState(payload.state);
    const syncMeta = readSyncMeta();
    const preserveLocalChanges = hasUnsyncedChanges || Boolean(syncMeta?.dirty);
    state = preserveLocalChanges ? mergeStates(state, remoteState) : remoteState;
    serverRevision = Number(payload.revision) || 0;
    isOnlineMode = true;

    activeNoteId =
      state.notes.find((note) => note.id === activeNoteId)?.id ??
      state.notes[0]?.id ??
      null;
    renderAll();
    if (activeNoteId) {
      openNote(activeNoteId);
    } else {
      showEmptyState();
    }

    if (preserveLocalChanges) {
      hasUnsyncedChanges = true;
      await flushRemoteSave(false);
    } else {
      persistLocalState();
      writeSyncMeta(serverRevision, false);
      setSyncUi("online");
    }
  } catch (error) {
    console.warn("Online notes are unavailable; using local storage:", error);
    isOnlineMode = false;
    setSyncUi("offline");
  }
}

async function pullRemoteState(showFeedback = false) {
  if (remoteSavePromise || hasUnsyncedChanges) {
    if (showFeedback && hasUnsyncedChanges) return flushRemoteSave(true);
    if (showFeedback) toast("当前没有需要同步的更改");
    return false;
  }
  if (!isOnlineMode && !showFeedback) return false;

  try {
    const response = await fetch(API_STATE_URL, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`服务器返回 ${response.status}`);
    const payload = await readJsonResponse(response);
    if (!payload?.initialized) {
      serverRevision = 0;
      isOnlineMode = true;
      await flushRemoteSave(showFeedback);
      return true;
    }

    const revision = Number(payload.revision) || 0;
    if (revision > serverRevision) {
      state = normalizeState(payload.state);
      serverRevision = revision;
      activeNoteId =
        state.notes.find((note) => note.id === activeNoteId)?.id ??
        state.notes[0]?.id ??
        null;
      persistLocalState();
      writeSyncMeta(serverRevision, false);
      renderAll();
      if (activeNoteId) openNote(activeNoteId);
      else showEmptyState();
      if (showFeedback) toast("已载入在线最新笔记");
    } else if (showFeedback) {
      toast("所有笔记均为最新");
    }
    isOnlineMode = true;
    setSyncUi("online");
    return true;
  } catch (error) {
    console.warn("Unable to refresh online notes:", error);
    isOnlineMode = false;
    setSyncUi("offline");
    if (showFeedback) toast("无法读取在线笔记，请检查服务是否已启动", "error");
    return false;
  }
}

async function loadPublishedState() {
  try {
    const response = await fetch(`${PUBLISHED_STATE_URL}?t=${Date.now()}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) return false;

    const payload = await readJsonResponse(response);
    const published = normalizeState(payload?.state || payload);
    if (!published.notes.length && !published.courses.length) return false;

    const hasLocalContent = state.notes.length > 0 || state.courses.length > 0;
    state = hasLocalContent ? mergeStates(state, published) : published;
    activeNoteId =
      state.notes.find((note) => note.id === activeNoteId)?.id ??
      state.notes[0]?.id ??
      null;
    persistLocalState();
    renderAll();
    if (activeNoteId) openNote(activeNoteId);
    else showEmptyState();
    return true;
  } catch (error) {
    console.warn("Unable to load published notes:", error);
    return false;
  }
}

async function publishToGitHub() {
  let token = sessionStorage.getItem(PUBLISH_TOKEN_KEY);
  if (!token) {
    token = window.prompt(
      "请输入 GitHub Fine-grained token。\n" +
        "需要只授权 Luochen-zxj/ai-study-notes 仓库，并给予 Contents: Read and write 权限。\n" +
        "令牌只保存在当前浏览器会话中。",
    );
    if (!token?.trim()) return false;
    token = token.trim();
    sessionStorage.setItem(PUBLISH_TOKEN_KEY, token);
  }

  setSyncUi("syncing", "正在发布笔记到 GitHub…");
  try {
    const apiUrl = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/contents/${GITHUB_CONTENT_PATH}`;
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
    let sha;
    const existingResponse = await fetch(`${apiUrl}?ref=main`, { headers });
    if (existingResponse.ok) {
      const existing = await existingResponse.json();
      sha = existing.sha;
    } else if (existingResponse.status !== 404) {
      throw new Error(`读取线上笔记失败（${existingResponse.status}）`);
    }

    const published = {
      version: 1,
      publishedAt: new Date().toISOString(),
      state,
    };
    const encoded = toBase64Utf8(JSON.stringify(published, null, 2));
    const publishResponse = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: "Publish notes from AI 学习台",
        content: encoded,
        branch: "main",
        ...(sha ? { sha } : {}),
      }),
    });
    const result = await readJsonResponse(publishResponse);
    if (!publishResponse.ok) {
      throw new Error(result?.message || `发布失败（${publishResponse.status}）`);
    }

    sessionStorage.removeItem(PUBLISH_TOKEN_KEY);
    setSyncUi("published");
    toast("笔记已发布，GitHub Pages 约 1 分钟后更新");
    return true;
  } catch (error) {
    sessionStorage.removeItem(PUBLISH_TOKEN_KEY);
    setSyncUi("error", `发布失败：${error.message}`);
    toast(`发布失败：${error.message}`, "error");
    return false;
  }
}

function toBase64Utf8(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

async function readJsonResponse(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function normalizeState(value) {
  const fallback = createInitialState();
  if (!value || !Array.isArray(value.notes) || !Array.isArray(value.courses)) {
    return fallback;
  }
  return cleanLegacyDemoContent({
    notes: value.notes.filter((note) => note?.id && !LEGACY_SEED_NOTE_IDS.has(note.id)),
    courses: value.courses.filter((course) => typeof course === "string"),
    tombstones:
      value.tombstones && typeof value.tombstones === "object" && !Array.isArray(value.tombstones)
        ? value.tombstones
        : {},
  });
}

function cleanLegacyDemoContent(value) {
  try {
    if (localStorage.getItem(LEGACY_CLEANUP_KEY) === "done") return value;
    const cleaned = {
      ...value,
      courses: value.courses.filter((course) => !LEGACY_SEED_COURSES.has(course)),
    };
    localStorage.setItem(LEGACY_CLEANUP_KEY, "done");
    return cleaned;
  } catch {
    return value;
  }
}

function mergeStates(localState, remoteState) {
  const first = normalizeState(localState);
  const second = normalizeState(remoteState);
  const tombstones = { ...first.tombstones, ...second.tombstones };

  for (const [id, deletedAt] of Object.entries(first.tombstones)) {
    if (!tombstones[id] || new Date(deletedAt) > new Date(tombstones[id])) {
      tombstones[id] = deletedAt;
    }
  }
  for (const [id, deletedAt] of Object.entries(second.tombstones)) {
    if (!tombstones[id] || new Date(deletedAt) > new Date(tombstones[id])) {
      tombstones[id] = deletedAt;
    }
  }

  const noteMap = new Map();
  for (const note of [...first.notes, ...second.notes]) {
    if (!note?.id) continue;
    const current = noteMap.get(note.id);
    if (!current || new Date(note.updatedAt) >= new Date(current.updatedAt)) {
      noteMap.set(note.id, note);
    }
  }

  const notes = [...noteMap.values()].filter((note) => {
    const deletedAt = tombstones[note.id];
    return !deletedAt || new Date(note.updatedAt) > new Date(deletedAt);
  });

  return {
    notes,
    courses: [...new Set([...first.courses, ...second.courses, ...notes.map((note) => note.course).filter(Boolean)])],
    tombstones,
  };
}

function readSyncMeta() {
  try {
    return JSON.parse(localStorage.getItem(SYNC_META_KEY) || "null");
  } catch {
    return null;
  }
}

function writeSyncMeta(revision, dirty) {
  try {
    localStorage.setItem(
      SYNC_META_KEY,
      JSON.stringify({ revision, dirty, savedAt: new Date().toISOString() }),
    );
  } catch (error) {
    console.warn("Unable to save sync metadata:", error);
  }
}

function setSyncUi(status, message = "") {
  elements.syncStatusDot.classList.remove("is-syncing", "is-offline");
  elements.saveState.classList.remove("is-saving", "is-offline", "is-error");
  elements.syncNowButton.disabled = false;
  elements.syncNowButton.hidden = false;

  if (status === "local") {
    elements.storageHeadingText.textContent = "浏览器自动保存";
    elements.syncStatusDot.title = "保存在当前浏览器";
    elements.storageCopy.textContent =
      "笔记先保存在此浏览器；点击下方按钮可发布给所有访客查看。";
    elements.saveState.innerHTML = `${iconMarkup("cloud-check")} 已保存到此浏览器`;
    elements.syncNowButton.textContent = "发布到线上";
    return;
  }

  if (status === "published") {
    elements.storageHeadingText.textContent = "已发布到 GitHub";
    elements.syncStatusDot.title = "公开网站正在更新";
    elements.storageCopy.textContent =
      "发布成功，GitHub Pages 通常会在约 1 分钟内显示最新笔记。";
    elements.saveState.innerHTML = `${iconMarkup("cloud-check")} 已发布到线上`;
    elements.syncNowButton.textContent = "重新发布";
    return;
  }

  elements.storageHeadingText.textContent = status === "online" || status === "syncing"
    ? "在线自动同步"
    : "离线自动保存";

  if (status === "syncing") {
    elements.syncStatusDot.classList.add("is-syncing");
    elements.syncStatusDot.title = "正在同步";
    elements.storageCopy.textContent = message || "正在同步笔记…";
    elements.saveState.classList.add("is-saving");
    elements.saveState.innerHTML = `${iconMarkup("cloud-check")} 正在同步…`;
    elements.syncNowButton.disabled = true;
    return;
  }

  if (status === "online") {
    elements.syncStatusDot.title = "在线同步正常";
    elements.storageCopy.textContent = "笔记已保存到在线存储，并保留本地缓存。";
    elements.saveState.innerHTML = `${iconMarkup("cloud-check")} 已同步到在线存储`;
    return;
  }

  elements.syncStatusDot.classList.add("is-offline");
  elements.syncStatusDot.title = "当前处于离线模式";
  elements.storageHeadingText.textContent = "离线自动保存";
  elements.storageCopy.textContent =
    status === "error"
      ? message || "在线同步失败，更改已安全保存在本机。"
      : "无法连接在线服务，请运行 start-notes.cmd；内容仍会保存在本机。";
  elements.saveState.classList.add(status === "error" ? "is-error" : "is-offline");
  elements.saveState.innerHTML = `${iconMarkup("cloud-check")} 已保存到本机`;
}

function refreshEditorAfterSync() {
  const activeNote = getActiveNote();
  renderCounts();
  renderCourses();
  renderNoteList();
  if (!activeNote) return;
  const isEditing = [elements.titleInput, elements.sectionInput, elements.contentInput].includes(
    document.activeElement,
  );
  if (!isEditing) openNote(activeNote.id);
}

function startRemotePolling() {
  if (IS_STATIC_HOST) return;
  window.clearInterval(remotePollTimer);
  remotePollTimer = window.setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (hasUnsyncedChanges) flushRemoteSave(false);
    else pullRemoteState(false);
  }, 15000);
}

function renderAll() {
  ensureCourses();
  renderCounts();
  renderCourses();
  renderNoteList();
  renderCourseOptions();
  updateStorageMeter();
  syncNavState();
}

function ensureCourses() {
  const noteCourses = state.notes.map((note) => note.course).filter(Boolean);
  state.courses = [...new Set([...state.courses, ...noteCourses])];
}

function renderCounts() {
  elements.allCount.textContent = state.notes.length;
  elements.favoriteCount.textContent = state.notes.filter((note) => note.favorite).length;
  elements.reviewCount.textContent = state.notes.filter((note) => note.needsReview).length;
  elements.noteTotal.textContent = state.notes.length;
}

function renderCourses() {
  const colors = courseColorMap();
  elements.courseList.innerHTML = state.courses
    .map((course) => {
      const count = state.notes.filter((note) => note.course === course).length;
      return `
        <button
          class="course-item ${activeCourse === course ? "is-active" : ""}"
          type="button"
          data-course="${escapeAttribute(course)}"
          style="--course-color:${colors.get(course) || COURSE_COLORS[0]}"
        >
          <span class="course-swatch"></span>
          <span class="course-name">${escapeHtml(course)}</span>
          <span class="course-number">${count}</span>
        </button>
      `;
    })
    .join("");
}

function renderCourseOptions() {
  const currentValue = elements.courseSelect.value;
  elements.courseSelect.innerHTML = state.courses
    .map((course) => `<option value="${escapeAttribute(course)}">${escapeHtml(course)}</option>`)
    .join("");
  const activeNote = getActiveNote();
  if (activeNote) {
    elements.courseSelect.value = activeNote.course;
  } else if (currentValue && state.courses.includes(currentValue)) {
    elements.courseSelect.value = currentValue;
  }
}

function renderNoteList() {
  const notes = getVisibleNotes();
  elements.resultCount.textContent = `共 ${notes.length} 篇`;

  if (!notes.length) {
    const message = searchQuery
      ? "没有找到匹配的笔记，试试更短的关键词。"
      : "这个分类下还没有笔记。";
    elements.noteList.innerHTML = `
      <div class="empty-list">
        <div>${iconMarkup("search")}${message}</div>
      </div>
    `;
    hydrateIcons(elements.noteList);
    return;
  }

  const colors = courseColorMap();
  elements.noteList.innerHTML = notes
    .map((note) => {
      const excerpt = plainText(note.content).slice(0, 110) || "还没有正文内容";
      const visibleTags = note.tags.slice(0, 3);
      return `
        <button
          class="note-card ${note.id === activeNoteId ? "is-active" : ""}"
          type="button"
          data-note-id="${escapeAttribute(note.id)}"
        >
          <span class="note-card-top">
            <span class="note-course-label" style="--course-color:${colors.get(note.course) || COURSE_COLORS[0]}">
              <span class="mini-swatch"></span>
              <span>${escapeHtml(note.course || "未分类")}</span>
              ${note.needsReview ? '<span class="review-dot" title="待复习"></span>' : ""}
            </span>
            <span class="favorite-mark ${note.favorite ? "is-filled" : ""}">
              ${iconMarkup(note.favorite ? "star-filled" : "star")}
            </span>
          </span>
          <h3>${escapeHtml(note.title || "未命名笔记")}</h3>
          <p>${escapeHtml(excerpt)}</p>
          <span class="note-card-bottom">
            <span class="note-card-tags">
              ${visibleTags.map((tag) => `<span class="mini-tag">#${escapeHtml(tag)}</span>`).join("")}
            </span>
            <time datetime="${escapeAttribute(note.updatedAt)}">${formatRelativeDate(note.updatedAt)}</time>
          </span>
        </button>
      `;
    })
    .join("");
  hydrateIcons(elements.noteList);
}

function getVisibleNotes() {
  let notes = [...state.notes];

  if (activeView === "favorites") {
    notes = notes.filter((note) => note.favorite);
  } else if (activeView === "review") {
    notes = notes.filter((note) => note.needsReview);
  } else if (activeCourse) {
    notes = notes.filter((note) => note.course === activeCourse);
  }

  if (searchQuery) {
    const query = searchQuery.toLocaleLowerCase("zh-CN");
    notes = notes.filter((note) =>
      [note.title, note.content, note.course, note.section, ...(note.tags || [])]
        .join(" ")
        .toLocaleLowerCase("zh-CN")
        .includes(query),
    );
  }

  const sortMode = elements.sortSelect.value;
  notes.sort((a, b) => {
    if (sortMode === "title") {
      return (a.title || "").localeCompare(b.title || "", "zh-CN");
    }
    if (sortMode === "created") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  return notes;
}

function openNote(noteId, focusTitle = false) {
  const note = state.notes.find((item) => item.id === noteId);
  if (!note) return;

  activeNoteId = noteId;
  isHydratingEditor = true;
  elements.emptyState.classList.add("is-hidden");
  elements.editor.classList.remove("is-hidden");

  elements.titleInput.value = note.title;
  elements.sectionInput.value = note.section || "";
  elements.dateInput.value = note.date || todayISO();
  elements.contentInput.value = note.content || "";
  elements.reviewCheckbox.checked = Boolean(note.needsReview);
  elements.editorCourse.textContent = note.course || "未分类";
  elements.editorSection.textContent = note.section || "未设置章节";
  elements.courseSelect.value = note.course;
  elements.courseDot.style.setProperty("--course-color", getCourseColor(note.course));
  renderTags(note.tags || []);
  updatePreview();
  updateFavoriteButton();
  renderNoteList();

  const updated = formatFullDate(note.updatedAt);
  elements.updatedTime.textContent = `上次编辑 ${updated}`;
  elements.saveState.classList.remove("is-saving", "is-offline", "is-error");
  elements.saveState.innerHTML = IS_STATIC_HOST
    ? `${iconMarkup("cloud-check")} 已保存到此浏览器`
    : isOnlineMode
    ? `${iconMarkup("cloud-check")} 已同步到在线存储`
    : `${iconMarkup("cloud-check")} 已保存到本机`;
  if (!isOnlineMode && !IS_STATIC_HOST) elements.saveState.classList.add("is-offline");
  isHydratingEditor = false;

  if (focusTitle) {
    window.setTimeout(() => {
      elements.titleInput.focus();
      elements.titleInput.select();
    }, 30);
  }
}

function showEmptyState() {
  activeNoteId = null;
  elements.editor.classList.add("is-hidden");
  elements.emptyState.classList.remove("is-hidden");
  renderNoteList();
}

function createNote() {
  const preferredCourse =
    activeCourse ||
    (activeView === "all" ? state.courses[0] : state.notes.find((note) => note.favorite)?.course) ||
    state.courses[0] ||
    "未分类";
  const note = {
    id: createId(),
    title: "未命名笔记",
    course: preferredCourse,
    section: "",
    date: todayISO(),
    tags: [],
    favorite: false,
    needsReview: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    content: "",
  };

  state.notes.unshift(note);
  activeView = "all";
  activeCourse = null;
  searchQuery = "";
  elements.searchInput.value = "";
  saveState();
  renderAll();
  openNote(note.id, true);
  toast("新笔记已创建");
}

function updateActiveNote(partial, rerender = false) {
  if (isHydratingEditor) return;
  const note = getActiveNote();
  if (!note) return;

  Object.assign(note, partial, { updatedAt: new Date().toISOString() });
  scheduleSave();
  renderCounts();

  if (rerender) {
    renderNoteList();
    renderCourses();
    syncEditorIdentity();
    elements.updatedTime.textContent = `上次编辑 ${formatFullDate(note.updatedAt)}`;
  } else {
    renderNoteList();
  }
}

function syncEditorIdentity() {
  const note = getActiveNote();
  if (!note) return;
  elements.editorCourse.textContent = note.course || "未分类";
  elements.editorSection.textContent = note.section || "未设置章节";
  elements.courseDot.style.setProperty("--course-color", getCourseColor(note.course));
}

function renderTags(tags) {
  elements.tagList.innerHTML = tags
    .map(
      (tag) => `
        <span class="tag">
          #${escapeHtml(tag)}
          <button type="button" data-remove-tag="${escapeAttribute(tag)}" aria-label="移除标签 ${escapeAttribute(tag)}">
            ${iconMarkup("x")}
          </button>
        </span>
      `,
    )
    .join("");
}

function addTag(rawTag) {
  const note = getActiveNote();
  if (!note || !rawTag.trim()) return;
  const tag = rawTag.trim().replace(/^#+/, "").slice(0, 20);
  if (!tag || note.tags.includes(tag)) {
    elements.tagInput.value = "";
    return;
  }
  note.tags.push(tag);
  elements.tagInput.value = "";
  updateActiveNote({ tags: note.tags }, true);
  renderTags(note.tags);
}

function removeTag(tag) {
  const note = getActiveNote();
  if (!note) return;
  const tags = note.tags.filter((item) => item !== tag);
  updateActiveNote({ tags }, true);
  renderTags(tags);
}

function updatePreview() {
  const content = elements.contentInput.value;
  elements.markdownPreview.innerHTML = renderMarkdown(content) ||
    '<p style="color:#aaa9a4">预览会显示在这里。</p>';
  elements.wordCount.textContent = `${countCharacters(content)} 字`;
}

function updateFavoriteButton() {
  const note = getActiveNote();
  if (!note) return;
  elements.favoriteButton.classList.toggle("is-filled", note.favorite);
  elements.favoriteButton.innerHTML = iconMarkup(note.favorite ? "star-filled" : "star");
  elements.favoriteButton.setAttribute("aria-label", note.favorite ? "取消收藏" : "收藏");
}

function toggleFavorite() {
  const note = getActiveNote();
  if (!note) return;
  updateActiveNote({ favorite: !note.favorite }, true);
  updateFavoriteButton();
  renderCounts();
  renderNoteList();
  toast(note.favorite ? "已加入收藏" : "已取消收藏");
}

function createCourse(name) {
  const cleanName = name.trim();
  if (!cleanName) return;
  if (state.courses.includes(cleanName)) {
    toast("这门课程已经存在");
    return;
  }
  state.courses.push(cleanName);
  saveState();
  renderCourses();
  renderCourseOptions();
  toast(`已添加课程「${cleanName}」`);
}

function setView(view) {
  activeView = view;
  activeCourse = null;
  syncNavState();
  renderCourses();
  renderNoteList();
  const labels = { all: "全部笔记", favorites: "收藏夹", review: "待复习" };
  elements.listTitle.textContent = labels[view];
}

function setCourse(course) {
  activeCourse = activeCourse === course ? null : course;
  activeView = "all";
  syncNavState();
  renderCourses();
  renderNoteList();
  elements.listTitle.textContent = activeCourse || "全部笔记";
}

function syncNavState() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", activeView === button.dataset.view && !activeCourse);
  });
}

function exportBackup() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    notes: state.notes,
    courses: state.courses,
  };
  downloadFile(
    `AI课程笔记备份-${todayISO()}.json`,
    JSON.stringify(payload, null, 2),
    "application/json",
  );
  toast("备份文件已导出");
}

function exportCurrentNote() {
  const note = getActiveNote();
  if (!note) return;
  const markdown = [
    `# ${note.title || "未命名笔记"}`,
    "",
    `- 课程：${note.course}`,
    `- 章节：${note.section || "未设置"}`,
    `- 日期：${note.date || todayISO()}`,
    `- 标签：${note.tags.length ? note.tags.map((tag) => `#${tag}`).join(" ") : "无"}`,
    "",
    "---",
    "",
    note.content,
  ].join("\n");
  downloadFile(`${sanitizeFilename(note.title)}.md`, markdown, "text/markdown");
  toast("Markdown 笔记已导出");
}

async function importBackup(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const payload = JSON.parse(text);
    if (!Array.isArray(payload.notes)) throw new Error("Invalid note data");

    const importedNotes = payload.notes
      .filter((note) => note && typeof note === "object")
      .map((note) => normalizeImportedNote(note));
    const existingIds = new Set(state.notes.map((note) => note.id));
    const uniqueImported = importedNotes.map((note) => {
      if (existingIds.has(note.id)) note.id = createId();
      existingIds.add(note.id);
      return note;
    });

    state.notes = [...uniqueImported, ...state.notes];
    state.courses = [...new Set([...state.courses, ...(payload.courses || []), ...uniqueImported.map((note) => note.course)])];
    uniqueImported.forEach((note) => delete state.tombstones[note.id]);
    activeNoteId = uniqueImported[0]?.id ?? activeNoteId;
    saveState();
    renderAll();
    if (activeNoteId) openNote(activeNoteId);
    toast(`已导入 ${uniqueImported.length} 篇笔记`);
  } catch (error) {
    console.error(error);
    toast("导入失败，请选择有效的笔记备份文件", "error");
  } finally {
    elements.importFile.value = "";
  }
}

function normalizeImportedNote(note) {
  return {
    id: typeof note.id === "string" && note.id ? note.id : createId(),
    title: typeof note.title === "string" ? note.title : "导入的笔记",
    course: typeof note.course === "string" && note.course ? note.course : "未分类",
    section: typeof note.section === "string" ? note.section : "",
    date: /^\d{4}-\d{2}-\d{2}$/.test(note.date) ? note.date : todayISO(),
    tags: Array.isArray(note.tags) ? note.tags.filter((tag) => typeof tag === "string") : [],
    favorite: Boolean(note.favorite),
    needsReview: Boolean(note.needsReview),
    createdAt: isValidDate(note.createdAt) ? note.createdAt : new Date().toISOString(),
    updatedAt: isValidDate(note.updatedAt) ? note.updatedAt : new Date().toISOString(),
    content: typeof note.content === "string" ? note.content : "",
  };
}

function deleteActiveNote() {
  const note = getActiveNote();
  if (!note) return;
  state.tombstones[note.id] = new Date().toISOString();
  state.notes = state.notes.filter((item) => item.id !== note.id);
  saveState();
  renderAll();
  activeNoteId = getVisibleNotes()[0]?.id ?? state.notes[0]?.id ?? null;
  if (activeNoteId) {
    openNote(activeNoteId);
  } else {
    showEmptyState();
  }
  elements.deleteDialog.close();
  toast("笔记已删除");
}

function renderAllIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((node) => {
    const key = iconKeyMap[node.dataset.icon] || node.dataset.icon;
    if (ICONS[key]) node.innerHTML = ICONS[key];
  });
}

function hydrateIcons(root = document) {
  renderAllIcons(root);
}

function iconMarkup(name) {
  return ICONS[iconKeyMap[name] || name] || "";
}

function courseColorMap() {
  return new Map(state.courses.map((course, index) => [course, COURSE_COLORS[index % COURSE_COLORS.length]]));
}

function getCourseColor(course) {
  return courseColorMap().get(course) || COURSE_COLORS[0];
}

function getActiveNote() {
  return state.notes.find((note) => note.id === activeNoteId);
}

function updateStorageMeter() {
  const bytes = new Blob([JSON.stringify(state)]).size;
  const percentage = Math.max(4, Math.min(100, (bytes / (5 * 1024 * 1024)) * 100));
  elements.storageBar.style.width = `${percentage}%`;
}

function countCharacters(text) {
  return text.replace(/\s/g, "").length;
}

function formatRelativeDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  const diffDays = Math.floor((startOfDay(now) - startOfDay(date)) / 86400000);
  if (diffDays === 0) return "今天";
  if (diffDays === 1) return "昨天";
  if (diffDays < 7) return `${diffDays} 天前`;
  return new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" }).format(date);
}

function formatFullDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function startOfDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function isValidDate(value) {
  return typeof value === "string" && !Number.isNaN(new Date(value).getTime());
}

function createId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `note-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " 代码示例 ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toast(message, type = "success") {
  const item = document.createElement("div");
  item.className = "toast";
  item.innerHTML = `${iconMarkup(type === "error" ? "info" : "check")}<span>${escapeHtml(message)}</span>`;
  elements.toastRegion.appendChild(item);
  window.setTimeout(() => {
    item.classList.add("is-leaving");
    window.setTimeout(() => item.remove(), 230);
  }, 2600);
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function sanitizeFilename(name) {
  const clean = (name || "未命名笔记").replace(/[\\/:*?"<>|]/g, "-").trim();
  return clean || "未命名笔记";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

function renderInline(text) {
  const codeTokens = [];
  let html = escapeHtml(text);

  html = html.replace(/`([^`\n]+)`/g, (_, code) => {
    const token = `@@INLINE_CODE_${codeTokens.length}@@`;
    codeTokens.push(`<code>${code}</code>`);
    return token;
  });

  html = html
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/~~([^~]+)~~/g, "<del>$1</del>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  codeTokens.forEach((code, index) => {
    html = html.replace(`@@INLINE_CODE_${index}@@`, code);
  });
  return html;
}

function renderMarkdown(markdown) {
  if (!markdown.trim()) return "";

  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const output = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim();
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      output.push(
        `<pre><code${language ? ` class="language-${escapeAttribute(language)}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`,
      );
      continue;
    }

    if (/^\s*$/.test(line)) {
      index += 1;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      output.push("<hr>");
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      output.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      output.push(`<blockquote>${quote.map(renderInline).join("<br>")}</blockquote>`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const tag = ordered ? "ol" : "ul";
      const items = [];
      while (
        index < lines.length &&
        (ordered ? /^\s*\d+\.\s+/.test(lines[index]) : /^\s*[-*]\s+/.test(lines[index]))
      ) {
        const raw = lines[index].replace(/^\s*(?:[-*]|\d+\.)\s+/, "");
        const checkbox = raw.match(/^\[([ xX])\]\s+(.+)$/);
        if (checkbox) {
          items.push(
            `<li class="task-item"><span class="task-box">${checkbox[1].toLowerCase() === "x" ? "✓" : ""}</span>${renderInline(checkbox[2])}</li>`,
          );
        } else {
          items.push(`<li>${renderInline(raw)}</li>`);
        }
        index += 1;
      }
      output.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[index + 1])) {
      const headers = splitTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      output.push(
        `<table><thead><tr>${headers.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead>` +
        `<tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
      );
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,4})\s+/.test(lines[index]) &&
      !/^>\s?/.test(lines[index]) &&
      !/^\s*[-*]\s+/.test(lines[index]) &&
      !/^\s*\d+\.\s+/.test(lines[index]) &&
      !lines[index].trim().startsWith("```") &&
      !/^---+$/.test(lines[index].trim())
    ) {
      paragraph.push(lines[index]);
      index += 1;
    }
    output.push(`<p>${paragraph.map(renderInline).join("<br>")}</p>`);
  }

  return output.join("");
}

function splitTableRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function bindEvents() {
  document.querySelector("#new-note-button").addEventListener("click", createNote);
  document.querySelector("#compact-new-button").addEventListener("click", createNote);
  document.querySelector("#empty-new-button").addEventListener("click", createNote);
  document.querySelector("#add-course-button").addEventListener("click", () => {
    elements.courseNameInput.value = "";
    elements.courseDialog.showModal();
    window.setTimeout(() => elements.courseNameInput.focus(), 50);
  });
  document.querySelector("#export-button").addEventListener("click", exportBackup);
  document.querySelector("#download-note-button").addEventListener("click", exportCurrentNote);
  document.querySelector("#import-button").addEventListener("click", () => elements.importFile.click());
  document.querySelector("#delete-button").addEventListener("click", () => elements.deleteDialog.showModal());
  document.querySelector("#favorite-button").addEventListener("click", toggleFavorite);
  elements.syncNowButton.addEventListener("click", async () => {
    if (IS_STATIC_HOST) {
      await publishToGitHub();
      return;
    }
    window.clearTimeout(saveTimer);
    if (hasUnsyncedChanges) {
      await flushRemoteSave(true);
    } else {
      await pullRemoteState(true);
    }
  });

  elements.importFile.addEventListener("change", (event) => importBackup(event.target.files[0]));
  elements.sortSelect.addEventListener("change", renderNoteList);

  elements.searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value.trim();
    renderNoteList();
  });

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  elements.courseList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-course]");
    if (button) setCourse(button.dataset.course);
  });

  elements.noteList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-note-id]");
    if (card) openNote(card.dataset.noteId);
  });

  elements.titleInput.addEventListener("input", () => {
    updateActiveNote({ title: elements.titleInput.value }, true);
  });

  elements.sectionInput.addEventListener("input", () => {
    updateActiveNote({ section: elements.sectionInput.value }, true);
  });

  elements.dateInput.addEventListener("change", () => {
    updateActiveNote({ date: elements.dateInput.value }, false);
  });

  elements.courseSelect.addEventListener("change", () => {
    updateActiveNote({ course: elements.courseSelect.value }, true);
  });

  elements.contentInput.addEventListener("input", () => {
    updateActiveNote({ content: elements.contentInput.value }, false);
    updatePreview();
  });

  elements.contentInput.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const start = elements.contentInput.selectionStart;
    const end = elements.contentInput.selectionEnd;
    elements.contentInput.value =
      elements.contentInput.value.slice(0, start) + "  " + elements.contentInput.value.slice(end);
    elements.contentInput.selectionStart = elements.contentInput.selectionEnd = start + 2;
    updateActiveNote({ content: elements.contentInput.value }, false);
  });

  elements.reviewCheckbox.addEventListener("change", () => {
    updateActiveNote({ needsReview: elements.reviewCheckbox.checked }, true);
    renderCounts();
  });

  elements.tagInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addTag(elements.tagInput.value);
    } else if (event.key === "Backspace" && !elements.tagInput.value) {
      const note = getActiveNote();
      if (note?.tags.length) removeTag(note.tags[note.tags.length - 1]);
    }
  });

  elements.tagInput.addEventListener("blur", () => {
    if (elements.tagInput.value.trim()) addTag(elements.tagInput.value);
  });

  elements.tagList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-tag]");
    if (button) removeTag(button.dataset.removeTag);
  });

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-mode]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      elements.writingArea.className = `writing-area mode-${button.dataset.mode}`;
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => document.querySelector(`#${button.dataset.closeDialog}`).close());
  });

  document.querySelector("#course-form").addEventListener("submit", (event) => {
    event.preventDefault();
    createCourse(elements.courseNameInput.value);
    elements.courseDialog.close();
  });

  document.querySelector("#delete-form").addEventListener("submit", (event) => {
    event.preventDefault();
    deleteActiveNote();
  });

  document.addEventListener("keydown", (event) => {
    const modifier = event.ctrlKey || event.metaKey;
    if (modifier && event.key.toLowerCase() === "n") {
      event.preventDefault();
      createNote();
    }
    if (modifier && event.key.toLowerCase() === "s") {
      event.preventDefault();
      window.clearTimeout(saveTimer);
      saveState(true);
    }
    if (modifier && event.key === "Enter") {
      event.preventDefault();
      const previewButton = document.querySelector('[data-mode="preview"]');
      previewButton.click();
    }
    if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      elements.searchInput.focus();
    }
  });

  window.addEventListener("beforeunload", () => {
    window.clearTimeout(saveTimer);
    persistLocalState();
    writeSyncMeta(serverRevision, hasUnsyncedChanges);
  });

  document.addEventListener("visibilitychange", () => {
    persistLocalState();
    writeSyncMeta(serverRevision, hasUnsyncedChanges);
    if (document.visibilityState === "hidden" && isOnlineMode && hasUnsyncedChanges) {
      flushRemoteSave(false);
    }
  });

  window.addEventListener("online", () => {
    if (IS_STATIC_HOST) return;
    if (hasUnsyncedChanges) flushRemoteSave(false);
    else pullRemoteState(false);
  });

  window.addEventListener("offline", () => {
    if (IS_STATIC_HOST) return;
    isOnlineMode = false;
    persistLocalState();
    writeSyncMeta(serverRevision, hasUnsyncedChanges);
    setSyncUi("offline");
  });
}
