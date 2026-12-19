// Nostacam - one page, no build step.

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

// css = look on the live preview. look = the same look burned into the file.
const PRESETS = [
  {
    id: "gold",
    name: "Golden 400",
    swatch: "linear-gradient(135deg,#ffe1a8,#c98c46)",
    css: "sepia(0.35) saturate(1.15) contrast(1.06) brightness(1.04)",
    look: {
      contrast: 1.05, sat: 0.95, bright: 1.02, fade: 0.14, warm: 1.07, shadowTint: 0.15, grain: 26, vignette: 0.6, soft: 0.52, glow: 0.14,
      leak: { x: 8, y: 92, r: 62, color: "rgba(255,180,90,0.45)", alpha: 0.35 },
    },
  },
  {
    id: "kodak",
    name: "Faded Kodak",
    swatch: "linear-gradient(135deg,#f6e6c2,#b9a477)",
    css: "saturate(0.85) contrast(0.92) brightness(1.08) sepia(0.18)",
    look: {
      contrast: 0.92, sat: 0.85, bright: 1.04, fade: 0.26, warm: 1.03, shadowTint: 0.3, grain: 30, vignette: 0.5, soft: 0.56, glow: 0.16,
      leak: { x: 12, y: 8, r: 70, color: "rgba(255,205,130,0.5)", alpha: 0.45 },
    },
  },
  {
    id: "chrome",
    name: "Chrome '85",
    swatch: "linear-gradient(135deg,#cfe6f2,#6d8798)",
    css: "saturate(1.1) contrast(1.12) hue-rotate(-10deg) brightness(0.97)",
    look: { contrast: 1.1, sat: 1.05, bright: 0.98, fade: 0.1, warm: 0.95, shadowTint: 0.55, grain: 24, vignette: 0.65, soft: 0.47, glow: 0.12 },
  },
  {
    id: "bw",
    name: "Old B&W",
    swatch: "linear-gradient(135deg,#f2f2f2,#575757)",
    css: "grayscale(1) contrast(1.08) brightness(1.03)",
    look: { contrast: 1.06, sat: 0, bright: 1.02, fade: 0.16, warm: 1, shadowTint: 0.1, grain: 34, vignette: 0.6, soft: 0.52, glow: 0.1 },
  },
  {
    id: "rose",
    name: "Rose 2000",
    swatch: "linear-gradient(135deg,#ffd9dd,#c78c9a)",
    css: "sepia(0.2) saturate(1.2) hue-rotate(-14deg) brightness(1.05)",
    look: {
      contrast: 0.98, sat: 1.05, bright: 1.03, fade: 0.18, warm: 1.05, shadowTint: 0.12, grain: 26, vignette: 0.55, soft: 0.49, glow: 0.16,
      leak: { x: 90, y: 88, r: 72, color: "rgba(255,150,170,0.45)", alpha: 0.35 },
    },
  },
  {
    id: "sunset",
    name: "Sunset 76",
    swatch: "linear-gradient(135deg,#ffd07a,#d4622c)",
    css: "sepia(0.5) saturate(1.35) contrast(1.02) brightness(1.02) hue-rotate(-8deg)",
    look: {
      contrast: 1.0, sat: 1.1, bright: 1.02, fade: 0.18, warm: 1.12, shadowTint: 0.2, grain: 28, vignette: 0.7, soft: 0.56, glow: 0.18,
      leak: { x: 88, y: 12, r: 78, color: "rgba(255,140,40,0.6)", alpha: 0.6 },
    },
  },
  {
    id: "polaroid",
    name: "Polaroid 600",
    swatch: "linear-gradient(135deg,#fdf6e6,#c9c2ae)",
    css: "saturate(0.75) contrast(0.88) brightness(1.12) sepia(0.22)",
    look: {
      contrast: 0.88, sat: 0.8, bright: 1.06, fade: 0.32, warm: 1.02, shadowTint: 0.22, grain: 22, vignette: 0.45, soft: 0.67, glow: 0.2,
      leak: { x: 18, y: 16, r: 80, color: "rgba(255,235,190,0.4)", alpha: 0.3 },
    },
  },
  {
    id: "green",
    name: "Cross Green",
    swatch: "linear-gradient(135deg,#d8f0d5,#4f7a63)",
    css: "saturate(1.15) contrast(1.1) hue-rotate(24deg) brightness(0.98)",
    look: { contrast: 1.08, sat: 1.0, bright: 0.99, fade: 0.16, warm: 0.94, shadowTint: 0.75, grain: 28, vignette: 0.6, soft: 0.49, glow: 0.12 },
  },
  {
    id: "noir",
    name: "Noir Flash",
    swatch: "linear-gradient(135deg,#ffffff,#1b1b1b)",
    css: "grayscale(1) contrast(1.35) brightness(0.95)",
    look: { contrast: 1.3, sat: 0, bright: 0.96, fade: 0.06, warm: 1, shadowTint: 0, grain: 38, vignette: 0.85, soft: 0.49, glow: 0.08 },
  },
  {
    id: "plain",
    name: "Original",
    swatch: "linear-gradient(135deg,#f4efe6,#b6ada0)",
    css: "contrast(1.02) saturate(1.02)",
    look: { contrast: 1.02, sat: 1.02, bright: 1, fade: 0.02, warm: 1, shadowTint: 0.05, grain: 6, vignette: 0.12, soft: 0, glow: 0 },
  },
  {
    id: "kodachrome",
    name: "Kodachrome 64",
    swatch: "linear-gradient(135deg,#ffd9a0,#8f3d1e)",
    css: "saturate(1.18) contrast(1.16) brightness(1.02) sepia(0.12)",
    look: { contrast: 1.16, sat: 1.1, bright: 1.01, fade: 0.08, warm: 1.05, shadowTint: 0.18, grain: 22, vignette: 0.6, soft: 0.38, glow: 0.1 },
  },
  {
    id: "portra",
    name: "Portra Warm",
    swatch: "linear-gradient(135deg,#ffe9d2,#c08c6a)",
    css: "saturate(0.98) contrast(0.96) brightness(1.06) sepia(0.14)",
    look: {
      contrast: 0.96, sat: 0.98, bright: 1.04, fade: 0.2, warm: 1.05, shadowTint: 0.16, grain: 18, vignette: 0.4, soft: 0.55, glow: 0.18,
      leak: { x: 85, y: 10, r: 75, color: "rgba(255,200,150,0.4)", alpha: 0.28 },
    },
  },
  {
    id: "vista",
    name: "Agfa Vista",
    swatch: "linear-gradient(135deg,#ffd2b0,#a33b48)",
    css: "saturate(1.35) contrast(1.05) brightness(1.03) hue-rotate(-6deg)",
    look: { contrast: 1.05, sat: 1.3, bright: 1.02, fade: 0.12, warm: 1.04, shadowTint: 0.2, grain: 30, vignette: 0.55, soft: 0.45, glow: 0.14 },
  },
  {
    id: "lomo",
    name: "Lomo Punch",
    swatch: "linear-gradient(135deg,#ffb14d,#3a1b4d)",
    css: "saturate(1.55) contrast(1.28) brightness(0.98)",
    look: { contrast: 1.26, sat: 1.45, bright: 0.98, fade: 0.08, warm: 1.02, shadowTint: 0.35, grain: 30, vignette: 1, soft: 0.4, glow: 0.1 },
  },
  {
    id: "fuji",
    name: "Fuji Classic",
    swatch: "linear-gradient(135deg,#d9f0ea,#3f6f74)",
    css: "saturate(1.08) contrast(1.04) hue-rotate(6deg) brightness(1.02)",
    look: { contrast: 1.04, sat: 1.05, bright: 1.02, fade: 0.14, warm: 0.97, shadowTint: 0.55, grain: 24, vignette: 0.5, soft: 0.44, glow: 0.12 },
  },
  {
    id: "expired",
    name: "Expired 1989",
    swatch: "linear-gradient(135deg,#f6e7bf,#7d6a4a)",
    css: "saturate(0.7) contrast(0.86) brightness(1.1) sepia(0.3) hue-rotate(-8deg)",
    look: {
      contrast: 0.86, sat: 0.7, bright: 1.06, fade: 0.38, warm: 1.12, shadowTint: 0.28, grain: 46, vignette: 0.6, soft: 0.62, glow: 0.2,
      leak: { x: 12, y: 12, r: 85, color: "rgba(255,175,90,0.5)", alpha: 0.5 },
    },
  },
  {
    id: "teal",
    name: "Teal Night",
    swatch: "linear-gradient(135deg,#a8e0e6,#12303f)",
    css: "saturate(1.05) contrast(1.18) brightness(0.94) hue-rotate(12deg)",
    look: { contrast: 1.16, sat: 1.02, bright: 0.95, fade: 0.1, warm: 0.9, shadowTint: 0.95, grain: 28, vignette: 0.85, soft: 0.4, glow: 0.12 },
  },
  {
    id: "disposable",
    name: "Disposable 35",
    swatch: "linear-gradient(135deg,#fff1c9,#6f5a3a)",
    css: "saturate(1.22) contrast(1.1) brightness(1.04)",
    look: {
      contrast: 1.08, sat: 1.18, bright: 1.03, fade: 0.16, warm: 1.06, shadowTint: 0.12, grain: 40, vignette: 0.7, soft: 0.42, glow: 0.16,
      leak: { x: 92, y: 78, r: 70, color: "rgba(255,150,60,0.5)", alpha: 0.4 },
    },
  },
];

const MAX_ITEMS = 24; // photos and videos kept on the device
const PREVIEW_W = 1280; // a light preview keeps the screen smooth
const PREVIEW_H = 960;
const HOLD_MS = 450; // press longer than this to record
const FLASH_DELAY = 110; // ms from the press to the main flash burst
const PRE_FLASH_END = 60; // ms: the short metering flash goes off here
const BURST_END = 260; // ms: the main flash burst goes off here

const $ = (id) => document.getElementById(id);

// A clear poster image, so the Android WebView never paints its gray play-icon
// placeholder inside a video tag while the camera stream or a saved video loads.
const BLANK_POSTER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/* ---------- elements ---------- */

const video = $("video");
const videoSoft = $("videoSoft");
const stage = $("stage");
const overlay = $("overlay");
const flipBtn = $("flipBtn");
const settingsBtn = $("settingsBtn");
const zoomWrap = $("zoomWrap");
const softSlider = $("softSlider");
const softVal = $("softVal");
const softMix = $("softMix");
const zoomVal = $("zoomVal");
const zoomMix = $("zoomMix");
const zoomSlider = $("zoomSlider");
const shutter = $("shutter");
const stampPreview = $("stampPreview");
const filtersBtn = $("filtersBtn");
const filterSwatch = $("filterSwatch");
const addFilterBtn = $("addFilterBtn");
const flashBtn = $("flashBtn");
const galleryBtn = $("galleryBtn");
const galleryModal = $("galleryModal");
const closeGallery = $("closeGallery");
const selectBtn = $("selectBtn");
const selectAllBtn = $("selectAllBtn");
const selBar = $("selBar");
const selCount = $("selCount");
const selEditBtn = $("selEditBtn");
const selDeleteBtn = $("selDeleteBtn");
const selCancelBtn = $("selCancelBtn");
const galleryHint = $("galleryHint");
const grid = $("grid");
const emptyNote = $("emptyNote");
const detail = $("detail");
const detailMedia = $("detailMedia");
const saveBtn = $("saveBtn");
const deleteBtn = $("deleteBtn");
const backBtn = $("backBtn");
const prevBtn = $("prevBtn");
const nextBtn = $("nextBtn");
const detailCount = $("detailCount");
const fxVignette = $("fxVignette");
const fxLeak = $("fxLeak");
const fxGrain = $("fxGrain");
const flash = $("flash");
const recBadge = $("recBadge");
const recTime = $("recTime");
const saveHint = $("saveHint");
const toastEl = $("toast");
const scrim = $("scrim");
const filterSheet = $("filterSheet");
const filterGrid = $("filterGrid");
const filterTools = $("filterTools");
const editCustomBtn = $("editCustom");
const deleteCustomBtn = $("deleteCustom");
const maker = $("maker");
const makerPreview = $("makerPreview");
const makerSliders = $("makerSliders");
const customName = $("customName");
const settingsSheet = $("settings");
const autoSaveToggle = $("autoSaveToggle");
const autoSaveSub = $("autoSaveSub");
const stampToggle = $("stampToggle");
const dateFmtInput = $("dateFmt");
const dateFmtEg = $("dateFmtEg");
const photoSizeChips = $("photoSizeChips");
const photoSizeSub = $("photoSizeSub");
const videoSizeChips = $("videoSizeChips");
const videoSizeSub = $("videoSizeSub");
const videoFpsChips = $("videoFpsChips");
const capNote = $("capNote");
const stampFontChips = $("stampFontChips");
const stampColorChips = $("stampColorChips");
const stampPosChips = $("stampPosChips");
const stampColor = $("stampColor");
const stampSample = $("stampSample");
const dateFmt2Input = $("dateFmt2");
const stampScale = $("stampScale");
const stampScaleVal = $("stampScaleVal");
const editor = $("editor");
const editorImg = $("editorImg");
const editorVideoEl = $("editorVideo");
const editorHint = $("editorHint");
const editorPickBtn = $("editorPickBtn");
const editorFilters = $("editorFilters");
const editorLeak = $("editorLeak");
const editorVignette = $("editorVignette");
const editorGrain = $("editorGrain");
const editorPreviewEl = $("editorPreview");
const editorStampEl = $("editorStamp");
const editorSlidersEl = $("editorSliders");
const edLookPanel = $("edLookPanel");
const edDatePanel = $("edDatePanel");
const edTabLook = $("edTabLook");
const edTabDate = $("edTabDate");
const edStampToggle = $("edStampToggle");
const edDateChips = $("edDateChips");
const edSavedChips = $("edSavedChips");
const edDateFmt = $("edDateFmt");
const edDateFmt2 = $("edDateFmt2");
const edStampFontChips = $("edStampFontChips");
const edStampColorChips = $("edStampColorChips");
const edStampPosChips = $("edStampPosChips");
const edStampColor = $("edStampColor");
const edStampScale = $("edStampScale");
const edStampScaleVal = $("edStampScaleVal");
const datePresetChips = $("datePresetChips");
const savedFmtChips = $("savedFmtChips");
const dateFmtName = $("dateFmtName");
const saveDateFmtBtn = $("saveDateFmtBtn");
const sigToggle = $("sigToggle");
const sigChips = $("sigChips");
const sigPosChips = $("sigPosChips");
const sigSample = $("sigSample");
const sigPreview = $("sigPreview");
const sigHint = $("sigHint");
const sigScale = $("sigScale");
const sigScaleVal = $("sigScaleVal");
const newSigBtn = $("newSigBtn");
const sigBoard = $("sigBoard");
const sigPad = $("sigPad");
const sigName = $("sigName");
const sigClear = $("sigClear");
const sigCancel = $("sigCancel");
const sigSave = $("sigSave");
const closeSigBoardBtn = $("closeSigBoard");
const editorSigEl = $("editorSig");
const edSigToggle = $("edSigToggle");
const edSigChips = $("edSigChips");
const edSigPosChips = $("edSigPosChips");
const edSigScale = $("edSigScale");
const edSigScaleVal = $("edSigScaleVal");
const edSigHint = $("edSigHint");
const glassToggle = $("glassToggle");
const glassCustomBtn = $("glassCustomBtn");
const glassCustom = $("glassCustom");
const glassClear = $("glassClear");
const glassClearVal = $("glassClearVal");
const glassFluid = $("glassFluid");
const glassFluidVal = $("glassFluidVal");
const glassShadow = $("glassShadow");
const glassShadowVal = $("glassShadowVal");
const glassShine = $("glassShine");
const glassShineVal = $("glassShineVal");
const glassGlowChips = $("glassGlowChips");
const glassAccentChips = $("glassAccentChips");
const glassTintChips = $("glassTintChips");
const glassBlurChips = $("glassBlurChips");
const glassFloatToggle = $("glassFloatToggle");
const glassResetBtn = $("glassResetBtn");
const importInput = $("importInput");
const micBtn = $("micBtn");
const micStateEl = $("micState");

/* ---------- state ---------- */

let stream = null;
let facing = "environment";
let mirrored = false;
let preset = PRESETS[0];
let stampOn = true;
let items = [];
let openId = null;
let selectMode = false; // gallery: pick items to edit or delete
const selectedIds = new Set();
// Gallery drag selection: swipe over tiles in select mode to pick them.
const dragSel = { active: false, pointerId: null, mode: "add", moved: false, x: 0, y: 0, x0: 0, y0: 0, raf: 0 };
let deleteArmed = false;
let deleteArmTimer = 0;
let rec = null;
let holdTimer = null;
let swipeStart = null;
let track = null;
let audioTrack = null;
let zoom = 1; // digital zoom the user picked (1x to 10x)
let digital = 1; // the crop on the main camera frame: the same value as zoom
let deviceLandscape = false;
let lastGamma = 0;
let softScale = 1; // user soft focus multiplier
let lensId = null;
let probedLenses = false;
let defaultBackId = ""; // the camera the phone opens for facingMode: the main lens
let mainFallback = false; // the main camera id did not open, so use facingMode
let recStarting = false;
let detailIndex = 0;
let customs = [];
let autoSave = true;
let flashOn = false;
let flashWait = false;
let torchSupported = false;
let camCaps = { maxW: 0, maxH: 0, maxFps: 0 };
let quality = { photo: "", video: 720, fps: 30 };
let zoomTarget = 1;
let zoomShown = 1;
let zoomFrameId = 0;
let zoomUiValue = 0;
let presetBeforeMaker = null;
let makerEditId = null;
let makerState = null;
let makerFrame = 0;
let lockTurn = null; // frame turn locked while a video records
let micDenied = false; // the last microphone ask was refused
// The editor has its own look, so the two sliders can change the picture
// without changing the filter that is picked in the Filters tab.
let editorLook = null;
let editorItem = null;
let editorPreset = PRESETS[0];
// The editor has its own date stamp, so it can differ from the camera stamp.
let editorStamp = null;
let editorSig = null; // the editor can use a saved signature
let savedFmts = []; // custom date formats saved in Settings
let glassOn = false; // High graphic UI look on or off (off by default)
const GLASS_DEFAULTS = {
  clear: 30,
  fluid: 55,
  glow: "medium",
  blur: "strong",
  float: true,
  shadow: 55,
  shine: 55,
  accent: "amber",
  tint: "warm",
};
let glassCfg = Object.assign({}, GLASS_DEFAULTS);
let editorOpen = false; // the editor screen is open or moving out
let editorOwnUrl = null; // object URL for a photo picked from the phone
let editorPicking = false; // the phone photo picker is open

/* ---------- native shell (Capacitor) ---------- */

const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

function plugin(name) {
  return isNative && window.Capacitor.Plugins ? window.Capacitor.Plugins[name] : null;
}

// Inside the app shell the camera permission is asked once, before the preview.
async function askCameraPermission() {
  const Camera = plugin("Camera");
  if (!Camera) return true;
  try {
    const state = await Camera.requestPermissions({ permissions: ["camera"] });
    return state.camera === "granted" || state.camera === "limited";
  } catch (e) {
    return true;
  }
}

// Inside the app shell the microphone permission is asked in its own step, so
// the phone shows the mic prompt and the video gets sound.
async function askMicPermission() {
  if (!isNative) return true; // the browser shows its own prompt
  const Mic = plugin("MicPermission");
  if (Mic && typeof Mic.requestMic === "function") {
    try {
      const state = await Mic.requestMic();
      micDenied = !(state && state.microphone === "granted");
      return !micDenied;
    } catch (e) {
      // use the general Capacitor ask below
    }
  }
  if (Mic && typeof Mic.requestPermissions === "function") {
    try {
      const state = await Mic.requestPermissions({ permissions: ["microphone"] });
      micDenied = !(state && state.microphone === "granted");
      return !micDenied;
    } catch (e) {
      return true; // let the WebView ask
    }
  }
  return true; // no plugin: the WebView asks through its permission handler
}

// Opens this app's page in the phone Settings for the microphone switch.
async function openMicSettings() {
  const Mic = plugin("MicPermission");
  if (!Mic || typeof Mic.openSettings !== "function") return false;
  try {
    micDenied = false;
    await Mic.openSettings();
    return true;
  } catch (e) {
    return false;
  }
}

// Asks the plugin for the current microphone state: granted, denied or prompt.
async function micState() {
  const Mic = plugin("MicPermission");
  if (Mic && typeof Mic.micState === "function") {
    try {
      const state = await Mic.micState();
      return (state && state.microphone) || "prompt";
    } catch (e) {}
  }
  return audioTrack && audioTrack.readyState === "live" ? "granted" : "prompt";
}

async function updateMicRow() {
  if (!micBtn || !micStateEl) return;
  const live = !!(audioTrack && audioTrack.readyState === "live");
  const state = live ? "granted" : await micState();
  if (state === "granted") {
    micStateEl.textContent = "On. Videos record with sound.";
    micBtn.textContent = "Test";
  } else if (state === "denied") {
    micStateEl.textContent = "Off. Tap Allow, or turn it on in phone Settings.";
    micBtn.textContent = "Allow";
  } else {
    micStateEl.textContent = "Not set yet. Tap Allow.";
    micBtn.textContent = "Allow";
  }
}

/* ---------- saved files (IndexedDB) ---------- */

const DB_NAME = "vintage-cam";
const DB_STORE = "files";
let db = null;

function dbOpen() {
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(DB_STORE, { keyPath: "id" });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null); // private mode or no database: keep files in memory only
    }
  });
}

function dbAll() {
  return new Promise((resolve) => {
    if (!db) return resolve([]);
    try {
      const req = db.transaction(DB_STORE, "readonly").objectStore(DB_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    } catch (e) {
      resolve([]);
    }
  });
}

function dbPut(row) {
  if (!db) return;
  try {
    db.transaction(DB_STORE, "readwrite").objectStore(DB_STORE).put(row);
  } catch (e) {
    // a full database must not stop the camera
  }
}

function dbDelete(id) {
  if (!db) return;
  try {
    db.transaction(DB_STORE, "readwrite").objectStore(DB_STORE).delete(id);
  } catch (e) {
    // ignore
  }
}

async function loadSaved() {
  db = await dbOpen();
  if (!db) return;
  const rows = await dbAll();
  rows.sort((a, b) => (a.when < b.when ? 1 : -1));
  rows.slice(MAX_ITEMS).forEach((row) => dbDelete(row.id));
  rows.slice(0, MAX_ITEMS).forEach((row) => items.push(toItem(row)));
}

// Old records held a data URL. New ones hold a Blob.
function toItem(row) {
  return {
    id: row.id,
    kind: row.kind || "photo",
    when: row.when,
    type: row.blob ? row.blob.type : "",
    src: row.blob ? URL.createObjectURL(row.blob) : row.url,
    blob: row.blob || null,
  };
}

function addItem(kind, blob) {
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind,
    when: new Date().toISOString(),
    type: blob.type,
    src: URL.createObjectURL(blob),
    blob,
  };
  items.unshift(item);
  dbPut({ id: item.id, kind, when: item.when, blob });
  trimItems();
  renderItems();
  return item;
}

function trimItems() {
  while (items.length > MAX_ITEMS) {
    const old = items.pop();
    if (old.src.startsWith("blob:")) URL.revokeObjectURL(old.src);
    dbDelete(old.id);
  }
}

/* ---------- helpers ---------- */

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// The pictures get less soft focus than the filter stores, so the subject
// stays clear. The preview and the saved file use the same amount.
function softAmount(look) {
  return clamp((look.soft || 0) * 0.75 * softScale, 0, 1);
}

// The grain is lighter than the filter stores. Preview and file use it too.
function grainAmount(look) {
  return (look.grain || 0) * 0.6;
}

// The user types the stamp pattern. These words are replaced:
// dddd (THURSDAY) ddd (THU) YYYY (2026) YY (26) MMM (DEC) MM (12) M (12)
// DD (09) D (9) HH (14) hh (02) mm (05) ss (37) A (PM)
const DAYS_FULL = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
const DAYS_SHORT = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const DATE_KEY = "vc.datefmt";
const DATE2_KEY = "vc.datefmt2";
const DEFAULT_DATE_FMT = "MMM DD YYYY";
let dateFormat = DEFAULT_DATE_FMT;
let dateFormat2 = "";

function formatDateStamp(fmt, d) {
  const pad = (n) => String(n).padStart(2, "0");
  const h = d.getHours();
  const token = {
    dddd: DAYS_FULL[d.getDay()],
    ddd: DAYS_SHORT[d.getDay()],
    YYYY: String(d.getFullYear()),
    YY: String(d.getFullYear()).slice(-2),
    MMM: MONTHS[d.getMonth()],
    MM: pad(d.getMonth() + 1),
    M: String(d.getMonth() + 1),
    DD: pad(d.getDate()),
    D: String(d.getDate()),
    HH: pad(h),
    hh: pad(h % 12 || 12),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
    A: h < 12 ? "AM" : "PM",
  };
  const out = String(fmt || "").replace(/dddd|ddd|YYYY|YY|MMM|MM|DD|D|HH|hh|mm|ss|M|A/g, (t) => token[t]);
  return out.trim() ? out : formatDateStamp(DEFAULT_DATE_FMT, d);
}

// The stamp can have a second line, for example a day name and the time.
function stampLines() {
  const d = new Date();
  const lines = [formatDateStamp(dateFormat, d)];
  const second = String(dateFormat2 || "").trim();
  if (second) lines.push(formatDateStamp(second, d));
  return lines;
}

function stampText() {
  return stampLines().join(" ");
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function stampHtml() {
  return stampLines().map((l) => `<span class="stamp-line">${escapeHtml(l)}</span>`).join("");
}

/* ---------- date formats: quick picks and saved ones ---------- */

const SAVED_FMT_KEY = "vc.datefmts";

const DATE_PRESETS = [
  { id: "classic", name: "Classic", fmt: "MMM DD YYYY", fmt2: "" },
  { id: "full", name: "Day + date", fmt: "dddd, MMM DD YYYY", fmt2: "" },
  { id: "iso", name: "ISO", fmt: "YYYY-MM-DD", fmt2: "" },
  { id: "dmy", name: "DD/MM/YYYY", fmt: "DD/MM/YYYY", fmt2: "" },
  { id: "mdy", name: "MM/DD/YYYY", fmt: "MM/DD/YYYY", fmt2: "" },
  { id: "datetime", name: "Date + time", fmt: "YYYY.MM.DD", fmt2: "HH:mm:ss" },
  { id: "time", name: "Time only", fmt: "hh:mm A", fmt2: "" },
  { id: "retro", name: "Retro two lines", fmt: "ddd DD MMM YYYY", fmt2: "hh:mm A" },
];

function loadSavedFmts() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_FMT_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((f) => f && typeof f.fmt === "string" && String(f.fmt).trim())
      .map((f) => ({
        id: String(f.id || `f-${Math.random().toString(36).slice(2, 8)}`),
        name: String(f.name || f.fmt).slice(0, 24),
        fmt: String(f.fmt).slice(0, 40),
        fmt2: String(f.fmt2 || "").slice(0, 40),
      }));
  } catch (e) {
    return [];
  }
}

function saveSavedFmts() {
  try {
    localStorage.setItem(SAVED_FMT_KEY, JSON.stringify(savedFmts));
  } catch (e) {
    // keep them for this visit only
  }
}

function fmtMatches(fmt, fmt2, curFmt, curFmt2) {
  return (
    String(fmt || "").trim() === String(curFmt || "").trim() &&
    String(fmt2 || "").trim() === String(curFmt2 || "").trim()
  );
}

function makeFmtChip(name, fmt, fmt2, active, onPick, onDelete) {
  const wrap = document.createElement("span");
  wrap.className = "fmt-chip" + (active ? " active" : "");
  wrap.dataset.fmt = fmt || "";
  wrap.dataset.fmt2 = fmt2 || "";
  const apply = document.createElement("button");
  apply.type = "button";
  apply.className = "fmt-apply";
  apply.textContent = name;
  apply.title = fmt + (fmt2 ? ` / ${fmt2}` : "");
  apply.addEventListener("click", onPick);
  wrap.appendChild(apply);
  if (onDelete) {
    const del = document.createElement("button");
    del.type = "button";
    del.className = "fmt-del";
    del.setAttribute("aria-label", `Delete format ${name}`);
    del.textContent = "✕";
    del.addEventListener("click", onDelete);
    wrap.appendChild(del);
  }
  return wrap;
}

function markFmtChips(container, fmt, fmt2) {
  if (!container) return;
  container.querySelectorAll(".fmt-chip").forEach((el) => {
    el.classList.toggle("active", fmtMatches(el.dataset.fmt, el.dataset.fmt2, fmt, fmt2));
  });
}

function renderPresetChips(container, curFmt, curFmt2, onPick) {
  if (!container) return;
  container.innerHTML = "";
  DATE_PRESETS.forEach((p) => {
    container.appendChild(
      makeFmtChip(p.name, p.fmt, p.fmt2, fmtMatches(p.fmt, p.fmt2, curFmt, curFmt2), () => onPick(p.fmt, p.fmt2))
    );
  });
}

function renderSavedFmtChips(container, curFmt, curFmt2, onPick, onDelete) {
  if (!container) return;
  container.innerHTML = "";
  savedFmts.forEach((f) => {
    container.appendChild(
      makeFmtChip(
        f.name,
        f.fmt,
        f.fmt2,
        fmtMatches(f.fmt, f.fmt2, curFmt, curFmt2),
        () => onPick(f.fmt, f.fmt2),
        onDelete ? () => onDelete(f.id) : null
      )
    );
  });
}

// Applies a format to the camera stamp and to the settings inputs.
function applyDateFormat(fmt, fmt2) {
  dateFormat = String(fmt || "").slice(0, 40);
  dateFormat2 = String(fmt2 || "").slice(0, 40);
  if (dateFmtInput) dateFmtInput.value = dateFormat;
  if (dateFmt2Input) dateFmt2Input.value = dateFormat2;
  try {
    localStorage.setItem(DATE_KEY, dateFormat);
    localStorage.setItem(DATE2_KEY, dateFormat2);
  } catch (e) {
    // ignore
  }
  renderStampText();
  refreshDateChips();
  if (editorOpen) paintEditorStamp();
}

function refreshDateChips() {
  renderPresetChips(datePresetChips, dateFormat, dateFormat2, applyDateFormat);
  renderSavedFmtChips(savedFmtChips, dateFormat, dateFormat2, applyDateFormat, deleteSavedFmt);
  if (editorStamp) renderEditorDateChips();
}

function deleteSavedFmt(id) {
  const found = savedFmts.find((f) => f.id === id);
  if (!found) return;
  savedFmts = savedFmts.filter((f) => f.id !== id);
  saveSavedFmts();
  refreshDateChips();
  toast(`Deleted "${found.name}"`);
}

function saveDateFormat() {
  const fmt = String(dateFormat || "").trim();
  const fmt2 = String(dateFormat2 || "").trim();
  if (!fmt) {
    toast("Type a date format first");
    return;
  }
  if (savedFmts.some((f) => fmtMatches(f.fmt, f.fmt2, fmt, fmt2))) {
    toast("That format is saved already");
    return;
  }
  const name = (dateFmtName && dateFmtName.value ? dateFmtName.value : "").trim().slice(0, 20) || fmt;
  savedFmts.push({
    id: `f-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    name,
    fmt: fmt.slice(0, 40),
    fmt2: fmt2.slice(0, 40),
  });
  saveSavedFmts();
  if (dateFmtName) dateFmtName.value = "";
  refreshDateChips();
  toast(`Saved format "${name}"`);
}

/* ---------- the look of the date ---------- */

const STAMP_KEY = "vc.stampcfg";

// Digital fonts, stored with the app so they work without a network.
const STAMP_FONTS = [
  { id: "seg", name: "Segment", stack: '"DSEG7", "Courier New", monospace' },
  { id: "lcd", name: "LCD", stack: '"DSEG14", "Courier New", monospace' },
  { id: "term", name: "Terminal", stack: '"VT323", ui-monospace, monospace' },
  { id: "pixel", name: "Pixel", stack: '"Silkscreen", ui-monospace, monospace' },
  { id: "type", name: "Typewriter", stack: '"Courier New", ui-monospace, monospace' },
  { id: "tech", name: "Tech", stack: '"Share Tech Mono", ui-monospace, monospace' },
  { id: "orbit", name: "Orbit", stack: '"Orbitron", ui-monospace, monospace' },
  { id: "arcade", name: "Arcade", stack: '"Press Start 2P", ui-monospace, monospace' },
  { id: "major", name: "Wide", stack: '"Major Mono Display", ui-monospace, monospace' },
];
const STAMP_COLORS = ["#ffa03c", "#ffffff", "#ff4b3a", "#7dffb0", "#8ac6ff", "#ffe066"];
const STAMP_POS = [
  { id: "tl", name: "Top left" },
  { id: "tr", name: "Top right" },
  { id: "bl", name: "Bottom left" },
  { id: "br", name: "Bottom right" },
];

let stampCfg = { font: "term", color: "#ffa03c", pos: "br", scale: 1 };

function stampFontStack(cfg) {
  const id = (cfg || stampCfg).font;
  const f = STAMP_FONTS.find((x) => x.id === id);
  return (f || STAMP_FONTS[0]).stack;
}

function hexToRgba(hex, alpha) {
  let h = String(hex || "#ffa03c").replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6) return `rgba(255,160,60,${alpha})`;
  const n = parseInt(h, 16);
  if (!isFinite(n)) return `rgba(255,160,60,${alpha})`;
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function saveStampCfg() {
  try {
    localStorage.setItem(STAMP_KEY, JSON.stringify(stampCfg));
  } catch (e) {
    // ignore
  }
}

function applyStampCfg() {
  const stack = stampFontStack();
  const glow = hexToRgba(stampCfg.color, 0.85);
  [stampPreview, stampSample].forEach((el) => {
    if (!el) return;
    el.style.fontFamily = stack;
    el.style.color = stampCfg.color;
    el.style.textShadow = `0 0 8px ${glow}`;
  });
  if (stampPreview) {
    const size = Math.round(clamp((stage.clientWidth || 380) * 0.042, 11, 20) * (stampCfg.scale || 1));
    stampPreview.style.fontSize = `${size}px`;
  }
  if (stampSample) stampSample.style.fontSize = `${Math.round(20 * (stampCfg.scale || 1))}px`;
  document.body.classList.remove("stamp-tl", "stamp-tr", "stamp-bl", "stamp-br");
  document.body.classList.add(`stamp-${stampCfg.pos}`);
  renderStampChips();
  renderStampText();
  paintSigPreview();
}

// The preview and the settings sample show every line of the stamp.
function renderStampText() {
  const html = stampHtml();
  if (stampPreview) stampPreview.innerHTML = html;
  if (stampSample) stampSample.innerHTML = html;
  if (dateFmtEg) dateFmtEg.textContent = stampText();
  if (stampScaleVal) stampScaleVal.textContent = `${(stampCfg.scale || 1).toFixed(1)}×`;
  if (stampScale) stampScale.value = String(stampCfg.scale || 1);
}

function renderStampChips() {
  if (stampFontChips) {
    stampFontChips.innerHTML = "";
    STAMP_FONTS.forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (f.id === stampCfg.font ? " active" : "");
      b.innerHTML = `${f.name} <b class="chip-font" style="font-family:${f.stack.replace(/"/g, "&quot;")}">12:34</b>`;
      b.addEventListener("click", () => {
        stampCfg.font = f.id;
        saveStampCfg();
        applyStampCfg();
      });
      stampFontChips.appendChild(b);
    });
  }

  if (stampColorChips) {
    stampColorChips.innerHTML = "";
    const now = String(stampCfg.color).toLowerCase();
    STAMP_COLORS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (c.toLowerCase() === now ? " active" : "");
      b.title = c;
      b.innerHTML = `<span class="cdot" style="background:${c}"></span>`;
      b.addEventListener("click", () => {
        stampCfg.color = c;
        saveStampCfg();
        applyStampCfg();
      });
      stampColorChips.appendChild(b);
    });
  }

  if (stampPosChips) {
    stampPosChips.innerHTML = "";
    STAMP_POS.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (p.id === stampCfg.pos ? " active" : "");
      b.textContent = p.name;
      b.addEventListener("click", () => {
        stampCfg.pos = p.id;
        saveStampCfg();
        applyStampCfg();
      });
      stampPosChips.appendChild(b);
    });
  }

  if (stampColor) stampColor.value = /^#[0-9a-f]{6}$/i.test(stampCfg.color) ? stampCfg.color : "#ffa03c";
}

/* ---------- signatures ---------- */

const SIG_KEY = "vc.sigs";
const SIG_ACTIVE_KEY = "vc.sigactive";
const SIG_ON_KEY = "vc.sigon";
const SIG_CFG_KEY = "vc.sigcfg";
let signatures = []; // drawn signatures saved on this device
let activeSigId = "";
let sigOn = false; // signature stamp on or off
let sigCfg = { pos: "bl", scale: 1 }; // where the signature sits and how big it is
const sigImages = new Map(); // signature id -> loaded image
const sigTintCache = new Map(); // signature id + colour -> tinted canvas
let sigPadReady = false;
let sigDrawing = false;
let sigLast = null;
let sigHasInk = false;

function loadSignatures() {
  try {
    const raw = JSON.parse(localStorage.getItem(SIG_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((s) => s && typeof s.data === "string" && s.data.indexOf("data:image/") === 0)
      .map((s, i) => ({
        id: String(s.id || `s-${i}-${Math.random().toString(36).slice(2, 6)}`),
        name: String(s.name || `Signature ${i + 1}`).slice(0, 24),
        data: s.data,
      }));
  } catch (e) {
    return [];
  }
}

function saveSignatures() {
  try {
    localStorage.setItem(SIG_KEY, JSON.stringify(signatures));
    return true;
  } catch (e) {
    return false;
  }
}

function saveSigState() {
  try {
    localStorage.setItem(SIG_ACTIVE_KEY, activeSigId || "");
    localStorage.setItem(SIG_ON_KEY, sigOn ? "1" : "0");
    localStorage.setItem(SIG_CFG_KEY, JSON.stringify(sigCfg));
  } catch (e) {
    // keep it for this visit only
  }
}

function activeSignature() {
  return signatures.find((s) => s.id === activeSigId) || null;
}

function loadSigImage(sig) {
  return new Promise((resolve) => {
    if (!sig) {
      resolve(null);
      return;
    }
    const have = sigImages.get(sig.id);
    if (have && have.complete && have.naturalWidth) {
      resolve(have);
      return;
    }
    const img = new Image();
    img.onload = () => {
      sigImages.set(sig.id, img);
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = sig.data;
  });
}

function loadAllSigImages() {
  signatures.forEach((s) => loadSigImage(s));
}

function clearSigTintCache(id) {
  if (!sigTintCache.size) return;
  if (!id) {
    sigTintCache.clear();
    return;
  }
  [...sigTintCache.keys()].forEach((key) => {
    if (key.indexOf(id + "|") === 0) sigTintCache.delete(key);
  });
}

function setSigMask(el, sig, color) {
  if (!el || !sig) return;
  el.style.backgroundColor = color || stampCfg.color;
  const url = `url("${sig.data}")`;
  el.style.webkitMaskImage = url;
  el.style.maskImage = url;
}

function paintSigPreview() {
  const sig = activeSignature();
  if (sigPreview) {
    const show = !!(sigOn && sig);
    sigPreview.hidden = !show;
    if (show) {
      setSigMask(sigPreview, sig, stampCfg.color);
      sigPreview.style.setProperty("--sig-scale", String(sigCfg.scale || 1));
      let shift = 0;
      if (stampOn && sigCfg.pos === stampCfg.pos && stampPreview && !stampPreview.classList.contains("hidden")) {
        shift = (stampPreview.offsetHeight || 0) + 8;
      }
      sigPreview.style.setProperty("--sig-shift", `${shift}px`);
    }
  }
  if (sigSample) {
    sigSample.hidden = !sig;
    if (sig) setSigMask(sigSample, sig, stampCfg.color);
  }
  document.body.classList.remove("sig-tl", "sig-tr", "sig-bl", "sig-br");
  if (sigCfg.pos) document.body.classList.add(`sig-${sigCfg.pos}`);
}

function renderSigChips(container, activeId, onPick, onDelete) {
  if (!container) return;
  container.innerHTML = "";
  signatures.forEach((sig) => {
    const wrap = document.createElement("span");
    wrap.className = "fmt-chip sig-chip" + (sig.id === activeId ? " active" : "");
    const apply = document.createElement("button");
    apply.type = "button";
    apply.className = "fmt-apply";
    apply.textContent = sig.name;
    apply.title = sig.name;
    apply.addEventListener("click", () => onPick(sig.id));
    wrap.appendChild(apply);
    if (onDelete) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "fmt-del";
      del.setAttribute("aria-label", `Delete signature ${sig.name}`);
      del.textContent = "✕";
      del.addEventListener("click", () => onDelete(sig.id));
      wrap.appendChild(del);
    }
    container.appendChild(wrap);
  });
}

function renderSigPosChips(container, current, onPick) {
  if (!container) return;
  container.innerHTML = "";
  STAMP_POS.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (p.id === current ? " active" : "");
    b.textContent = p.name;
    b.addEventListener("click", () => onPick(p.id));
    container.appendChild(b);
  });
}

function updateSigUI() {
  if (!activeSigId || !signatures.some((s) => s.id === activeSigId)) {
    activeSigId = signatures[0] ? signatures[0].id : "";
  }
  if (sigToggle) {
    sigToggle.classList.toggle("on", sigOn);
    sigToggle.setAttribute("aria-checked", String(sigOn));
  }
  if (sigHint) {
    sigHint.textContent = signatures.length
      ? "Pick one to use. Tap the small x to delete it."
      : "Draw a signature to use here.";
  }
  renderSigChips(
    sigChips,
    activeSigId,
    (id) => {
      activeSigId = id;
      saveSigState();
      updateSigUI();
    },
    deleteSignature
  );
  renderSigPosChips(sigPosChips, sigCfg.pos, (pos) => {
    sigCfg.pos = pos;
    saveSigState();
    updateSigUI();
  });
  if (sigScale) sigScale.value = String(sigCfg.scale || 1);
  if (sigScaleVal) sigScaleVal.textContent = `${(sigCfg.scale || 1).toFixed(1)}×`;
  paintSigPreview();
  if (editorSig) renderEditorSigUI();
}

function deleteSignature(id) {
  const found = signatures.find((s) => s.id === id);
  if (!found) return;
  signatures = signatures.filter((s) => s.id !== id);
  sigImages.delete(id);
  clearSigTintCache(id);
  if (activeSigId === id) activeSigId = signatures[0] ? signatures[0].id : "";
  saveSignatures();
  saveSigState();
  if (editorSig && editorSig.id === id) editorSig.id = activeSigId;
  updateSigUI();
  toast(`Deleted "${found.name}"`);
}

function tintedSignature(sig, color) {
  if (!sig) return null;
  const img = sigImages.get(sig.id);
  if (!img || !img.complete || !img.naturalWidth) return null;
  const key = `${sig.id}|${color}`;
  const hit = sigTintCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const x = c.getContext("2d");
  if (!x) return null;
  x.drawImage(img, 0, 0);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = color;
  x.fillRect(0, 0, c.width, c.height);
  sigTintCache.set(key, c);
  return c;
}

// Draws the chosen signature in the date colour. avoid keeps it clear of the
// date stamp when both sit in the same corner.
function drawSignatureCfg(ctx, w, h, cfg, flip, avoid) {
  if (!cfg) return;
  const sig = signatures.find((s) => s.id === cfg.id) || activeSignature();
  if (!sig) return;
  const color = cfg.color || stampCfg.color;
  const src = tintedSignature(sig, color);
  if (!src) return;
  const min = Math.min(w, h);
  const sw = min * 0.3 * (cfg.scale || sigCfg.scale || 1);
  const sh = sw * (src.height / src.width || 0.4);
  const pad = Math.max(12, min * 0.035);
  let off = 0;
  if (avoid) {
    const dateSize = Math.max(14, Math.round(min * 0.045 * (avoid.scale || 1)));
    off = dateSize * (1.3 * (avoid.lines || 1) + 0.8);
  }
  const left = cfg.pos.endsWith("l");
  const top = cfg.pos.startsWith("t");
  ctx.save();
  ctx.globalAlpha = 0.96;
  ctx.shadowColor = hexToRgba(color, 0.55);
  ctx.shadowBlur = Math.max(2, sw * 0.045);
  if (!flip) {
    const x = left ? pad : w - pad - sw;
    const y = top ? pad + off : h - pad - off - sh;
    ctx.drawImage(src, x, y, sw, sh);
  } else {
    const W = h;
    const H = w;
    const ax = left ? pad : W - pad - sw;
    const ay = top ? pad + off : H - pad - off - sh;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.transform(0, 1, -1, 0, w - ay, ax);
    ctx.drawImage(src, 0, 0, sw, sh);
  }
  ctx.restore();
}

function initSigPad() {
  if (!sigPad || sigPadReady) return;
  const ctx = sigPad.getContext("2d");
  if (!ctx) return;
  ctx.lineWidth = 16;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#111111";
  ctx.fillStyle = "#111111";
  sigPadReady = true;
}

function clearSigPad() {
  if (!sigPad) return;
  const ctx = sigPad.getContext("2d");
  if (ctx) ctx.clearRect(0, 0, sigPad.width, sigPad.height);
  sigHasInk = false;
}

function sigPoint(e) {
  const r = sigPad.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (sigPad.width / (r.width || 1)),
    y: (e.clientY - r.top) * (sigPad.height / (r.height || 1)),
  };
}

function openSigBoard() {
  if (!sigBoard) return;
  initSigPad();
  clearSigPad();
  if (sigName) sigName.value = "";
  sigBoard.hidden = false;
  pushBackState();
}

function closeSigBoard(fromBack) {
  if (!sigBoard || sigBoard.hidden) return;
  sigBoard.hidden = true;
  sigDrawing = false;
  if (!fromBack) dropBackState();
}

async function saveSigFromBoard() {
  if (!sigHasInk || !sigPad) {
    toast("Draw a signature first");
    return;
  }
  const data = sigPad.toDataURL("image/png");
  if (!data || data.length < 100) {
    toast("Draw a signature first");
    return;
  }
  const name = (sigName && sigName.value ? sigName.value : "").trim().slice(0, 24) || `Signature ${signatures.length + 1}`;
  const sig = {
    id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    data,
  };
  signatures.push(sig);
  if (!saveSignatures()) {
    signatures.pop();
    toast("Storage is full. Delete a signature first.");
    return;
  }
  activeSigId = sig.id;
  sigOn = true;
  saveSigState();
  clearSigTintCache();
  await loadSigImage(sig);
  if (editorSig) editorSig.id = sig.id;
  closeSigBoard();
  updateSigUI();
  toast(`Saved "${name}"`);
}

/* ---------- shutter sound and touch feedback ---------- */

let clickCtx = null;

function clickAudio() {
  try {
    if (!clickCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      clickCtx = new AC();
    }
    if (clickCtx.state === "suspended") clickCtx.resume().catch(() => {});
    return clickCtx;
  } catch (e) {
    return null;
  }
}

// A short sharp click and a softer second one: the sound of a small camera.
function playShutterSound() {
  const ac = clickAudio();
  if (!ac) return;
  const t0 = ac.currentTime + 0.01;
  const burst = (at, freq, gain, len) => {
    const n = Math.max(1, Math.floor(ac.sampleRate * len));
    const buf = ac.createBuffer(1, n, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const k = i / n;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 5);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = freq;
    bp.Q.value = 1.1;
    const g = ac.createGain();
    g.gain.value = gain;
    src.connect(bp);
    bp.connect(g);
    g.connect(ac.destination);
    src.start(at);
  };
  burst(t0, 2600, 0.45, 0.035);
  burst(t0 + 0.055, 1300, 0.32, 0.065);
}

function buzz(ms) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (e) {
    // no vibration on this device
  }
}

function showNotice(html) {
  overlay.querySelector(".overlay-card").innerHTML = html;
  overlay.hidden = false;
}

function hideNotice() {
  overlay.hidden = true;
}

let toastTimer = null;
function toast(text, ms) {
  toastEl.onclick = null;
  toastEl.classList.remove("tap");
  toastEl.textContent = text;
  toastEl.hidden = false;
  requestAnimationFrame(() => toastEl.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
    setTimeout(() => {
      toastEl.hidden = true;
    }, 220);
  }, ms || 1800);
}

/* ---------- custom filters ---------- */

const CUSTOM_KEY = "vc.customs";
const PRESET_KEY = "vc.preset";
const AUTOSAVE_KEY = "vc.autosave";
const FLASH_KEY = "vc.flash";
const QUALITY_KEY = "vc.quality";
const GLASS_KEY = "vc.liquidglass";
const GLASS_CFG_KEY = "vc.glasscfg";

const CONTROLS = [
  { key: "contrast", label: "Contrast", min: 0.6, max: 1.6, step: 0.01, def: 1.0, fmt: (v) => v.toFixed(2) },
  { key: "sat", label: "Color", min: 0, max: 1.8, step: 0.01, def: 1.0, fmt: (v) => v.toFixed(2) },
  { key: "bright", label: "Light", min: 0.7, max: 1.4, step: 0.01, def: 1.0, fmt: (v) => v.toFixed(2) },
  { key: "warm", label: "Warmth", min: 0.85, max: 1.2, step: 0.01, def: 1.0, fmt: (v) => v.toFixed(2) },
  { key: "fade", label: "Faded blacks", min: 0, max: 0.5, step: 0.01, def: 0.15, fmt: (v) => v.toFixed(2) },
  { key: "shadowTint", label: "Cool shadows", min: 0, max: 1, step: 0.01, def: 0.1, fmt: (v) => v.toFixed(2) },
  { key: "grain", label: "Grain", min: 0, max: 60, step: 1, def: 25, fmt: (v) => String(Math.round(v)) },
  { key: "vignette", label: "Vignette", min: 0, max: 1, step: 0.01, def: 0.5, fmt: (v) => v.toFixed(2) },
  { key: "soft", label: "Soft focus", min: 0, max: 1, step: 0.01, def: 0.4, fmt: (v) => v.toFixed(2) },
  { key: "glow", label: "Glow", min: 0, max: 0.5, step: 0.01, def: 0.12, fmt: (v) => v.toFixed(2) },
  { key: "leakAlpha", label: "Light leak", min: 0, max: 1, step: 0.01, def: 0.3, fmt: (v) => v.toFixed(2) },
  { key: "leakHue", label: "Leak color", min: 0, max: 360, step: 1, def: 35, fmt: (v) => `${Math.round(v)}°` },
  { key: "leakX", label: "Leak left / right", min: 0, max: 100, step: 1, def: 15, fmt: (v) => `${Math.round(v)}%` },
  { key: "leakY", label: "Leak top / bottom", min: 0, max: 100, step: 1, def: 85, fmt: (v) => `${Math.round(v)}%` },
  { key: "leakR", label: "Leak size", min: 20, max: 120, step: 1, def: 70, fmt: (v) => `${Math.round(v)}%` },
];

function loadCustoms() {
  try {
    const raw = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((c) => c && c.look && c.name) : [];
  } catch (e) {
    return [];
  }
}

function saveCustoms() {
  try {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(customs));
  } catch (e) {
    // storage full: keep them for this visit only
  }
}

function allPresets() {
  return PRESETS.concat(customs);
}

function defaultState() {
  const s = { name: "" };
  CONTROLS.forEach((c) => {
    s[c.key] = c.def;
  });
  return s;
}

function stateFromLook(look) {
  const s = defaultState();
  CONTROLS.forEach((c) => {
    if (typeof look[c.key] === "number") s[c.key] = look[c.key];
  });
  if (look.leak) {
    s.leakAlpha = look.leak.alpha;
    s.leakX = look.leak.x;
    s.leakY = look.leak.y;
    s.leakR = look.leak.r;
    const m = /hsla?\(\s*([\d.]+)/.exec(look.leak.color || "");
    if (m) s.leakHue = parseFloat(m[1]);
  } else {
    s.leakAlpha = 0;
  }
  return s;
}

function lookFromState(s) {
  return {
    contrast: s.contrast,
    sat: s.sat,
    bright: s.bright,
    warm: s.warm,
    fade: s.fade,
    shadowTint: s.shadowTint,
    grain: s.grain,
    vignette: s.vignette,
    soft: s.soft,
    glow: s.glow,
    leak:
      s.leakAlpha > 0.01
        ? {
            x: s.leakX,
            y: s.leakY,
            r: s.leakR,
            color: `hsla(${Math.round(s.leakHue)}, 90%, 62%, 0.6)`,
            alpha: s.leakAlpha,
          }
        : null,
  };
}

// The preview uses CSS. It is close to the saved file, not an exact copy.
function lookCss(look) {
  const parts = [];
  const b = look.bright == null ? 1 : look.bright;
  if (Math.abs(b - 1) > 0.005) parts.push(`brightness(${b.toFixed(2)})`);
  parts.push(`contrast(${(look.contrast == null ? 1 : look.contrast).toFixed(2)})`);
  parts.push(`saturate(${(look.sat == null ? 1 : look.sat).toFixed(2)})`);
  const warm = look.warm == null ? 1 : look.warm;
  if (warm > 1.01) parts.push(`sepia(${Math.min(0.45, (warm - 1) * 1.1).toFixed(2)}) hue-rotate(-4deg)`);
  if (warm < 0.99) parts.push("hue-rotate(6deg)");
  return parts.join(" ");
}

function swatchFor(look) {
  const hue = look.leak ? 30 : 34;
  const light = clamp(70 + (look.bright - 1) * 40, 45, 88);
  return `linear-gradient(135deg, hsl(${hue} 55% ${light}%), hsl(${hue} 40% 38%))`;
}

/* ---------- filter previews ---------- */

function previewHtml(look, css) {
  const soft = softAmount(look);
  const vig = clamp(look.vignette || 0, 0, 1);
  const leak = look.leak;
  const leakCss = leak
    ? `background:radial-gradient(circle at ${leak.x}% ${leak.y}%, ${leak.color} 0%, rgba(0,0,0,0) ${leak.r}%);opacity:${leak.alpha}`
    : "opacity:0";
  return (
    `<span class="pv">` +
    `<span class="pv-img" style="filter:${css} blur(2.4px);opacity:${soft.toFixed(2)}"></span>` +
    `<span class="pv-img" style="filter:${css};opacity:${(1 - soft).toFixed(2)}"></span>` +
    `<span class="pv-leak" style="${leakCss}"></span>` +
    `<span class="pv-grain" style="opacity:${Math.min(0.45, grainAmount(look) / 85).toFixed(2)}"></span>` +
    `<span class="pv-vig" style="background:radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) ${Math.round(70 - vig * 40)}%, rgba(0,0,0,${(vig * 0.85).toFixed(2)}) 100%)"></span>` +
    `</span>`
  );
}

function buildFilterGrid() {
  filterGrid.innerHTML = "";

  const add = document.createElement("button");
  add.type = "button";
  add.className = "ftile add";
  add.id = "addCustom";
  add.innerHTML = `<span class="plus">+</span><span class="ftile-name">Custom</span>`;
  add.addEventListener("click", () => openMaker(null));
  filterGrid.appendChild(add);

  allPresets().forEach((p) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "ftile" + (p.id === preset.id ? " active" : "");
    tile.dataset.id = p.id;
    tile.innerHTML = previewHtml(p.look, p.css) + `<span class="ftile-name">${p.name}</span>`;
    tile.addEventListener("click", () => selectPreset(p.id));
    filterGrid.appendChild(tile);
  });

  updateFilterTools();
}

function updateFilterTools() {
  const custom = preset.id.startsWith("c-");
  filterTools.hidden = !custom;
}

function selectPreset(id) {
  const found = allPresets().find((p) => p.id === id);
  preset = found || PRESETS[0];
  filterGrid.querySelectorAll(".ftile").forEach((c) => {
    c.classList.toggle("active", c.dataset.id === preset.id);
  });
  filterSwatch.style.background = preset.swatch || swatchFor(preset.look);
  try {
    localStorage.setItem(PRESET_KEY, preset.id);
  } catch (e) {
    // ignore
  }
  updateFilterTools();
  applyPreviewFilter();
}

// The saved file mixes a blurred copy over the sharp frame. The preview does the
// same: a blurred video under a sharp video at 1 - soft.
// A big camera frame cannot carry two filtered videos without lag, so a big
// preview uses one layer with a light blur instead.
function applyPreviewFilter() {
  try {
    if (videoSoft.srcObject && Math.abs(videoSoft.currentTime - video.currentTime) > 0.05) {
      videoSoft.currentTime = video.currentTime;
    }
  } catch (e) {}
  const look = preset.look;
  const soft = softAmount(look);
  const blurPx = Math.max(1.5, Math.min(16, (stage.clientWidth || 380) * 0.008));
  const mp = ((video.videoWidth || 0) * (video.videoHeight || 0)) / 1000000;

  if (mp > 6) {
    videoSoft.style.display = "none";
    video.style.opacity = "1";
    video.style.filter = soft > 0.02 ? `${preset.css} blur(${(soft * 0.8).toFixed(2)}px)` : preset.css;
  } else {
    videoSoft.style.display = "block";
    video.style.filter = preset.css;
    video.style.opacity = String(Math.round((1 - soft) * 1000) / 1000);
    videoSoft.style.filter = `${preset.css} blur(${blurPx.toFixed(1)}px)`;
    videoSoft.style.opacity = "1";
  }

  const v = look.vignette || 0;
  fxVignette.style.background = `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) ${Math.round(
    70 - v * 40
  )}%, rgba(0,0,0,${(v * 0.85).toFixed(2)}) 100%)`;

  if (look.leak) {
    fxLeak.style.background = `radial-gradient(circle at ${look.leak.x}% ${look.leak.y}%, ${look.leak.color} 0%, rgba(0,0,0,0) ${look.leak.r}%)`;
    fxLeak.style.opacity = String(look.leak.alpha);
  } else {
    fxLeak.style.background = "none";
    fxLeak.style.opacity = "0";
  }

  fxGrain.style.opacity = String(Math.min(0.45, grainAmount(look) / 85));
}

/* ---------- camera ---------- */

async function startCamera(keepZoom) {
  hideNotice();
  stopCamera();
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    try { await DeviceOrientationEvent.requestPermission(); } catch (e) {}
  }
  updateOrientationFromSensors();
  try {
    await askCameraPermission();
    const micOk = await askMicPermission();
    if (facing === "environment") {
      await probeLenses();
      lensId = mainFallback ? null : defaultBackId || null; // the main back camera only
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("no camera API");
    }
    const size = currentPhotoSize();
    const want = { width: { ideal: size.w }, height: { ideal: size.h } };
    if (lensId) want.deviceId = { exact: lensId };
    else want.facingMode = facing;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: micOk, video: want });
    } catch (e) {
      // Microphone refused or missing: keep the camera working without sound.
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: want });
    }
    track = stream.getVideoTracks()[0] || null;
    audioTrack = stream.getAudioTracks()[0] || null;
    if (facing === "environment" && track && track.getSettings) {
      const st = track.getSettings();
      if (st.deviceId) lensId = st.deviceId;
    }
    if (!audioTrack && micOk && isNative) await getMic(); // the phone may open the camera and the mic in two steps
    video.srcObject = stream;
    videoSoft.srcObject = stream;
    await video.play().catch(() => {});
    videoSoft.play().catch(() => {});
    mirrored = facing === "user";
    shutter.disabled = false;
    applyPreviewFilter();
    await setupCameras();
    setZoom(keepZoom ? zoomTarget : 1, true);
    zoomWrap.hidden = false;
  } catch (err) {
    // A lens the phone lists but will not open: back to the main camera once.
    if (lensId) {
      mainFallback = true;
      lensId = null;
      return startCamera(keepZoom);
    }
    const blocked = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
    const msg = blocked
      ? "Camera is blocked. Allow camera access for this page, then try again."
      : err && err.name === "NotFoundError"
        ? "No camera found on this device."
        : "Camera did not start. Try again.";
    const hint = blocked
      ? `<p class="hint">A preview panel can block the camera. Open this page in a new tab, then try again.</p>`
      : "";
    showNotice(
      `<h1>Camera needs access</h1><p class="fine">${msg}</p>${hint}<button id="retryBtn" class="primary-btn">Try again</button>`
    );
    const retry = $("retryBtn");
    if (retry) retry.addEventListener("click", () => startCamera());
    shutter.disabled = true;
    zoomWrap.hidden = true;
  }
}

// Some phones give the camera without the microphone on the first ask. Ask
// again for the mic alone, so the video has sound.
async function getMic() {
  if (audioTrack && audioTrack.readyState === "live") return audioTrack;
  try {
    const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
    const t = mic.getAudioTracks()[0];
    if (!t) return null;
    t.enabled = true;
    audioTrack = t;
    micDenied = false;
    if (stream) {
      try {
        stream.addTrack(t);
      } catch (e) {
        // the recorder adds the track by itself
      }
    }
    if (!rec) updateMicRow();
    return t;
  } catch (e) {
    // no mic or the user said no: the video records without sound
    return null;
  }
}

function stopCamera() {
  setTorch(false);
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  video.srcObject = null;
  videoSoft.srcObject = null;
  track = null;
  audioTrack = null;
}

// The phone LED, used as a real flash when the camera has one.
// If the phone says no, the caller uses the screen light instead.
async function setTorch(on) {
  if (!track || !torchSupported) return false;
  try {
    await track.applyConstraints({ advanced: [{ torch: !!on }] });
    return true;
  } catch (e) {
    torchSupported = false;
    return false;
  }
}

function flipCamera() {
  if (!stream || rec) return;
  switchCamera(facing === "environment" ? "user" : "environment", null);
}

// What this camera can do: its light and its sizes. Zoom is digital only.
function readTrackCaps() {
  camCaps = { maxW: 0, maxH: 0, maxFps: 0 };
  if (track && track.getCapabilities) {
    try {
      const caps = track.getCapabilities() || {};
      torchSupported = !!caps.torch;
      if (caps.width && caps.width.max) camCaps.maxW = caps.width.max;
      if (caps.height && caps.height.max) camCaps.maxH = caps.height.max;
      if (caps.frameRate && caps.frameRate.max) camCaps.maxFps = caps.frameRate.max;
    } catch (e) {
      torchSupported = false;
    }
  }
}

function isBackDevice(d) {
  if (!d || d.kind !== "videoinput") return false;
  const label = (d.label || "").toLowerCase();
  if (/front|user|selfie/i.test(label)) return false;
  if (!label) return true; // labels not available yet: keep it as a back lens
  return /back|rear|environment|ultra|wide|camera/i.test(label);
}

// The camera the phone opens on its own is the main lens. Ask for it once,
// so the main lens can never be mixed up with the tele or the wide lens.
async function findDefaultBack() {
  try {
    const s = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" }, width: { ideal: 640 } },
    });
    const t = s.getVideoTracks()[0];
    const id = (t && t.getSettings && t.getSettings().deviceId) || "";
    s.getTracks().forEach((x) => x.stop());
    return id;
  } catch (e) {
    return "";
  }
}

async function probeLenses() {
  if (probedLenses) return;
  probedLenses = true;
  // Only the main back camera is used. Find it by its name, or ask the phone
  // which camera it opens first for the back view.
  let devices = [];
  try {
    devices = await navigator.mediaDevices.enumerateDevices();
  } catch (e) {
    return;
  }
  const backs = devices.filter(isBackDevice).slice(0, 8);
  if (backs.length < 2) return;
  if (!defaultBackId) {
    const namedMain = backs.find((d) => /main|standard/i.test(d.label || ""));
    defaultBackId = (namedMain && namedMain.deviceId) || (await findDefaultBack());
  }
}

async function setupCameras() {
  readTrackCaps();
  // First start: take the best size the camera lists, 12 MP first.
  if (!quality.photo) {
    const best = defaultPhotoOption();
    if (best) {
      quality.photo = `${best.w}x${best.h}`;
      saveQuality();
      await fitTrack(best);
    }
  }
  updateQualityUI();
}

/* ---------- camera sizes ---------- */

function mpLabel(w, h) {
  const mp = (w * h) / 1000000;
  return mp >= 9.5 ? `${Math.round(mp)} MP` : `${mp.toFixed(1)} MP`;
}

// Only sizes the camera says it has. The phone's own camera app can also use
// the full sensor (200 MP and so on). Web pages cannot: the phone does not
// give those sizes to the browser.
function photoOptions() {
  const ops = [];
  const maxW = camCaps.maxW;
  const maxH = camCaps.maxH;
  if (!maxW || !maxH) return ops;
  const wide = maxW / maxH > 1.45; // a 16:9 camera
  const add = (w, h, label) => {
    if (w > maxW || h > maxH) return;
    if (ops.some((o) => o.w === w && o.h === h)) return;
    ops.push({ w, h, label: label || mpLabel(w, h) });
  };
  if (wide) {
    add(3840, 2160, "8.3 MP");
    add(2560, 1440, "3.7 MP");
    add(1920, 1080, "2.1 MP");
    add(1280, 720, "0.9 MP");
  } else {
    add(4000, 3000, "12 MP");
    add(3264, 2448, "8 MP");
    add(2592, 1944, "5 MP");
    add(1920, 1440, "2.8 MP");
    add(1280, 960, "1.2 MP");
  }
  add(maxW, maxH, `Max ${mpLabel(maxW, maxH)}`);
  ops.sort((a, b) => b.w * b.h - a.w * a.h);
  return ops;
}

function defaultPhotoOption() {
  const ops = photoOptions();
  if (!ops.length) return null;
  return ops.find((o) => o.w * o.h <= 12600000) || ops[ops.length - 1];
}

function currentPhotoSize() {
  const found = photoOptions().find((o) => `${o.w}x${o.h}` === quality.photo);
  if (found) return found;
  return defaultPhotoOption() || { w: PREVIEW_W, h: PREVIEW_H };
}

// Ask the track for a size. The camera may give a smaller one.
async function fitTrack(size) {
  if (!track || !size || !track.applyConstraints) return;
  try {
    await track.applyConstraints({ width: { ideal: size.w }, height: { ideal: size.h } });
  } catch (e) {
    // keep the size the camera gave us
  }
  video.play().catch(() => {});
  applyPreviewFilter();
}

async function applyPhotoSize(key) {
  quality.photo = key;
  saveQuality();
  const size = currentPhotoSize();
  await fitTrack(size);
  updateQualityUI();
  const set = track && track.getSettings ? track.getSettings() : null;
  toast(set && set.width ? `Photo ${set.width} × ${set.height}` : "Photo size set");
}

function videoOptions() {
  const out = [];
  const maxH = camCaps.maxH || 0;
  [{ h: 720, label: "720p" }, { h: 1080, label: "1080p" }, { h: 1440, label: "1440p" }, { h: 2160, label: "4K" }].forEach((v) => {
    if (!maxH) {
      if (v.h <= 1080) out.push({ key: v.h, label: v.label });
      return;
    }
    if (v.h > maxH) return;
    out.push({ key: v.h, label: v.label });
  });
  return out.length ? out : [{ key: 720, label: "720p" }];
}

function fpsOptions() {
  const max = Math.round(camCaps.maxFps || 0);
  if (!max) return [{ key: 24, label: "24" }, { key: 30, label: "30" }];
  const out = [24, 30, 60, 120].filter((f) => f <= max + 1).map((f) => ({ key: f, label: String(f) }));
  return out.length ? out : [{ key: 30, label: "30" }];
}

function saveQuality() {
  try {
    localStorage.setItem(QUALITY_KEY, JSON.stringify(quality));
  } catch (e) {
    // ignore
  }
}

function fillChips(el, items, activeKey, onPick) {
  if (!el) return;
  el.innerHTML = "";
  items.forEach((it) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (it.key === activeKey ? " active" : "");
    b.textContent = it.label;
    b.addEventListener("click", () => onPick(it.key));
    el.appendChild(b);
  });
}

function updateQualityUI() {
  if (!photoSizeChips) return;
  const sizes = photoOptions();
  const now = currentPhotoSize();
  fillChips(
    photoSizeChips,
    sizes.map((o) => ({ key: `${o.w}x${o.h}`, label: o.label })),
    `${now.w}x${now.h}`,
    (key) => applyPhotoSize(key)
  );
  photoSizeSub.textContent = sizes.length ? `${now.w} × ${now.h} pixels` : "Start the camera to see its sizes.";

  const vs = videoOptions();
  fillChips(videoSizeChips, vs, Number(quality.video), (key) => {
    quality.video = Number(key);
    saveQuality();
    updateQualityUI();
    toast(`Video ${key}p`);
  });
  const vNow = vs.find((v) => v.key === Number(quality.video)) || vs[0];
  videoSizeSub.textContent = `Records at ${vNow.label}. Big sizes can drop frames.`;

  const fs = fpsOptions();
  fillChips(videoFpsChips, fs, Number(quality.fps), (key) => {
    quality.fps = Number(key);
    saveQuality();
    updateQualityUI();
    toast(`${key} fps`);
  });

  if (capNote) {
    const bits = [];
    if (camCaps.maxW) bits.push(`${camCaps.maxW} × ${camCaps.maxH}`);
    if (camCaps.maxFps) bits.push(`${Math.round(camCaps.maxFps)} fps`);
    capNote.textContent = bits.length
      ? `This camera reports: ${bits.join(" · ")}. The app can only use the sizes the camera gives to web pages.`
      : "Start the camera to see its sizes.";
  }
}

/* ---------- zoom: pure digital crop on the main camera, 1x to 10x ---------- */

// Zoom is a digital crop only: 1x to 10x. It never leaves the main camera.
function zoomMin() {
  return 1;
}

function zoomMax() {
  return 10;
}

function setZoom(total, now) {
  zoomTarget = clamp(total, zoomMin(), zoomMax());
  if (now) {
    zoomShown = zoomTarget;
    zoomFrame();
    return;
  }
  if (!zoomFrameId) zoomFrameId = requestAnimationFrame(zoomStep);
}

function zoomStep() {
  zoomFrameId = 0;
  const diff = zoomTarget - zoomShown;
  if (Math.abs(diff) < 0.004) {
    zoomShown = zoomTarget;
  } else {
    zoomShown += diff * 0.32;
    zoomFrameId = requestAnimationFrame(zoomStep);
  }
  zoomFrame();
}

function zoomFrame() {
  zoom = zoomShown;
  digital = zoom; // the whole zoom is a crop of the main camera frame
  applyVideoTransform();
  updateZoomUI();
}

function applyVideoTransform() {
  const sx = mirrored ? -digital : digital;
  const t = `scale(${sx.toFixed(4)}, ${digital.toFixed(4)})`;
  video.style.transform = t;
  videoSoft.style.transform = t;
}

function updateZoomUI() {
  zoomVal.textContent = `${zoom.toFixed(1)}×`;
  const lo = zoomMin();
  const hi = zoomMax();
  const shown = clamp(zoom, lo, hi);
  const pct = ((shown - lo) / (hi - lo)) * 100;
  if (zoomSlider) {
    zoomSlider.min = String(lo);
    zoomSlider.max = String(hi);
    if (document.activeElement !== zoomSlider) zoomSlider.value = String(shown);
    zoomSlider.style.setProperty("--fill", `${pct.toFixed(1)}%`);
  }
  if (Math.abs(zoom - zoomUiValue) < 0.005) return;
  zoomUiValue = zoom;
  if (zoom > 1.05) zoomMix.textContent = `digital ${zoom.toFixed(1)}×`;
  else zoomMix.textContent = facing === "environment" ? "main camera" : "front camera";
}

function updateSoftUI() {
  if (!softVal || !softSlider) return;
  softVal.textContent = `${softScale.toFixed(2)}×`;
  if (document.activeElement !== softSlider) softSlider.value = String(softScale);
  const pct = (softScale / 2) * 100;
  softSlider.style.setProperty("--fill", `${pct.toFixed(1)}%`);
  if (softMix) softMix.textContent = "soft focus";
}

// A short fade hides the black frame while the camera starts.
async function switchCamera(nextFacing) {
  if (rec) return;
  stage.classList.add("switching");
  if (nextFacing) {
    facing = nextFacing;
    lensId = null;
  }
  await startCamera();
  setZoom(1, true);
  setTimeout(() => stage.classList.remove("switching"), 80);
}


/* ---------- the vintage look ---------- */

function applyLookRange(data, look, from, to) {
  const contrast = look.contrast == null ? 1 : look.contrast;
  const sat = look.sat == null ? 1 : look.sat;
  const fade = look.fade || 0;
  const warm = look.warm == null ? 1 : look.warm;
  const bright = look.bright == null ? 1 : look.bright;
  const shadowTint = look.shadowTint || 0;

  for (let i = from; i < to; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    if (bright !== 1) {
      r *= bright;
      g *= bright;
      b *= bright;
    }

    r *= warm;
    b /= warm;

    r = (r - 128) * contrast + 128;
    g = (g - 128) * contrast + 128;
    b = (b - 128) * contrast + 128;

    const l = 0.299 * r + 0.587 * g + 0.114 * b;
    r = l + (r - l) * sat;
    g = l + (g - l) * sat;
    b = l + (b - l) * sat;

    if (fade > 0) {
      r = r * (1 - fade) + 70 * fade;
      g = g * (1 - fade) + 68 * fade;
      b = b * (1 - fade) + 74 * fade;
    }

    if (shadowTint > 0) {
      const s = Math.max(0, 1 - l / 150) * shadowTint;
      b += 30 * s;
      r -= 10 * s;
    }

    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
}

function applyLook(data, look) {
  applyLookRange(data, look, 0, data.length);
}

// A small pause between slices lets the phone draw the screen and take taps
// while a 12 MP photo is filtered.
// Wait for the next painted frame. scheduler.yield and setTimeout can resume
// before the phone draws anything, so the touch screen still felt frozen.
function yieldNow() {
  return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
}


// Two box blur passes give a smooth blur with no blocks. Edge pixels copy their
// neighbour, so the frame keeps its size.
function boxBlur(src, w, h, radius) {
  const r = Math.max(1, Math.round(radius));
  const div = r * 2 + 1;
  const tmp = new Uint8ClampedArray(src.length);
  const out = new Uint8ClampedArray(src.length);
  const clampX = (x) => (x < 0 ? 0 : x >= w ? w - 1 : x);
  const clampY = (y) => (y < 0 ? 0 : y >= h ? h - 1 : y);

  for (let y = 0; y < h; y++) {
    const row = y * w * 4;
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += src[row + clampX(i) * 4 + c];
      for (let x = 0; x < w; x++) {
        tmp[row + x * 4 + c] = sum / div;
        sum += src[row + clampX(x + r + 1) * 4 + c] - src[row + clampX(x - r) * 4 + c];
      }
    }
    for (let x = 0; x < w; x++) tmp[row + x * 4 + 3] = src[row + x * 4 + 3];
  }

  for (let x = 0; x < w; x++) {
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += tmp[(clampY(i) * w + x) * 4 + c];
      for (let y = 0; y < h; y++) {
        out[(y * w + x) * 4 + c] = sum / div;
        sum += tmp[(clampY(y + r + 1) * w + x) * 4 + c] - tmp[(clampY(y - r) * w + x) * 4 + c];
      }
    }
  }

  for (let i = 3; i < out.length; i += 4) out[i] = 255;
  return out;
}

// Soft focus: blur at half size, then blend over the sharp frame. The blurred
// copy has no hard edges, so growing it back stays smooth and never shows blocks.
// The two small canvases are reused; making them for every video frame was slow.
const softCache = { w: 0, h: 0, small: null, blur: null };

function soften(ctx, canvas, amount) {
  if (!(amount > 0)) return;
  const w = canvas.width;
  const h = canvas.height;
  if (!w || !h) return;

  // A blurred layer is soft anyway, so a smaller one looks the same and is
  // much faster on a 12 MP frame.
  const scale = Math.min(0.5, 1200 / Math.max(w, h));
  const sw = Math.max(2, Math.round(w * scale));
  const sh = Math.max(2, Math.round(h * scale));
  if (!softCache.small || softCache.w !== sw || softCache.h !== sh) {
    softCache.small = document.createElement("canvas");
    softCache.small.width = sw;
    softCache.small.height = sh;
    softCache.blur = document.createElement("canvas");
    softCache.blur.width = sw;
    softCache.blur.height = sh;
    softCache.w = sw;
    softCache.h = sh;
  }

  const small = softCache.small;
  const sctx = small.getContext("2d");
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = "high";
  sctx.clearRect(0, 0, sw, sh);
  sctx.drawImage(canvas, 0, 0, sw, sh);

  if (canvasFilter) {
    const blur = softCache.blur;
    const bctx = blur.getContext("2d");
    bctx.clearRect(0, 0, sw, sh);
    bctx.filter = `blur(${Math.max(2, Math.round(sw * 0.008))}px)`;
    bctx.drawImage(small, 0, 0);
    sctx.drawImage(blur, 0, 0);
  } else {
    const img = sctx.getImageData(0, 0, sw, sh);
    const radius = Math.max(2, Math.round(sw * 0.0075));
    const pass1 = boxBlur(img.data, sw, sh, radius);
    img.data.set(boxBlur(pass1, sw, sh, radius));
    sctx.putImageData(img, 0, 0);
  }

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.globalAlpha = Math.min(1, amount);
  ctx.drawImage(small, 0, 0, w, h);
  ctx.restore();
}

// Dark corners, drawn with one gradient. This was a square root for every pixel.
function drawVignette(ctx, w, h, amount) {
  if (!(amount > 0)) return;
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.sqrt(cx * cx + cy * cy) || 1;
  const inner = clamp(0.72 - amount * 0.42, 0.12, 0.72);
  const dark = Math.round(255 * (1 - clamp(amount, 0, 1) * 0.82));
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(inner, "rgba(255,255,255,1)");
  g.addColorStop(1, `rgba(${dark},${dark},${dark},1)`);
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// Film grain from one small noise picture, drawn over the frame.
let grainTile = null;
function grainPattern(ctx) {
  if (!grainTile) {
    grainTile = document.createElement("canvas");
    grainTile.width = 128;
    grainTile.height = 128;
    const gctx = grainTile.getContext("2d");
    const img = gctx.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.max(0, Math.min(255, 128 + (Math.random() - 0.5) * 255));
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    gctx.putImageData(img, 0, 0);
  }
  return ctx.createPattern(grainTile, "repeat");
}

function drawGrain(ctx, w, h, amount) {
  if (!(amount > 0)) return;
  const pat = grainPattern(ctx);
  if (!pat) return;
  ctx.save();
  ctx.globalCompositeOperation = "overlay";
  ctx.globalAlpha = Math.min(0.5, amount / 95);
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function drawLeak(ctx, leak, w, h) {
  if (!leak) return;
  const x = (w * leak.x) / 100;
  const y = (h * leak.y) / 100;
  const radius = (Math.max(w, h) * leak.r) / 100;
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, leak.color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = leak.alpha;
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

const glowCache = { w: 0, h: 0, el: null };

// Halation: soft haze over the bright parts. A small copy is enough, and
// blurring the full 12 MP frame took about a third of a second.
function drawGlow(ctx, w, h, amount, source) {
  if (!(amount > 0)) return;
  const sw = Math.max(2, Math.round(w / 8));
  const sh = Math.max(2, Math.round(h / 8));
  if (!glowCache.el || glowCache.w !== sw || glowCache.h !== sh) {
    glowCache.el = document.createElement("canvas");
    glowCache.el.width = sw;
    glowCache.el.height = sh;
    glowCache.w = sw;
    glowCache.h = sh;
  }
  const small = glowCache.el;
  const sctx = small.getContext("2d");
  sctx.clearRect(0, 0, sw, sh);
  // Read the small camera frame, not the finished 12 MP canvas: that read
  // stopped the screen for about a tenth of a second.
  sctx.drawImage(source || video, 0, 0, sw, sh);

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = Math.min(1, amount);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(small, 0, 0, w, h);
  ctx.restore();
}

const canvasFilter = (() => {
  try {
    const probe = document.createElement("canvas").getContext("2d");
    probe.filter = "blur(2px)";
    return probe.filter === "blur(2px)";
  } catch (e) {
    return false;
  }
})();

// Draws the stamp from a config object. The camera uses the Settings config;
// the editor passes its own, so the date on an imported picture can differ.
function drawStampCfg(ctx, w, h, cfg, lines, flip) {
  const size = Math.max(14, Math.round(Math.min(w, h) * 0.045 * (cfg.scale || 1)));
  const pad = size * 0.9;
  const lh = size * 1.18; // line height, so two lines do not touch
  const n = lines.length;
  const left = cfg.pos.endsWith("l");
  const top = cfg.pos.startsWith("t");
  ctx.save();
  ctx.font = `700 ${size}px ${stampFontStack(cfg)}`;
  ctx.fillStyle = hexToRgba(cfg.color, 0.95);
  ctx.shadowColor = hexToRgba(cfg.color, 0.8);
  ctx.shadowBlur = size * 0.9;
  lines.forEach((text, i) => {
    if (!flip) {
      ctx.textAlign = left ? "left" : "right";
      ctx.textBaseline = "alphabetic";
      const y = top ? pad + size * 0.82 + i * lh : h - pad - (n - 1 - i) * lh;
      ctx.fillText(text, left ? pad : w - pad, y);
    } else {
      // The photo is turned a quarter at view time. Measure in that turned
      // frame, then map the text back onto the photo.
      const tw = ctx.measureText(text).width;
      const W = h; // width the photo shows when it is turned
      const H = w; // height the photo shows when it is turned
      const ax = left ? pad : W - pad - tw;
      const ay = top ? pad + size * 0.82 : H - pad - (n - 1 - i) * lh;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.transform(0, 1, -1, 0, w - ay, ax);
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(text, 0, 0);
    }
  });
  ctx.restore();
}

function drawStamp(ctx, w, h) {
  if (!stampOn && !sigOn) return;
  // If the phone is turned but the frame is still portrait, the saved image is
  // turned when viewed. Draw in the turned frame, so the date sits in the
  // corner the user picked and reads upright.
  const flip = (lockTurn ? lockTurn.turned : deviceLandscape) && h > w;
  if (stampOn) drawStampCfg(ctx, w, h, stampCfg, stampLines(), flip);
  if (sigOn) {
    const avoid =
      stampOn && stampCfg.pos === sigCfg.pos
        ? { lines: stampLines().length, scale: stampCfg.scale || 1 }
        : null;
    drawSignatureCfg(
      ctx,
      w,
      h,
      { id: activeSigId, pos: sigCfg.pos, scale: sigCfg.scale || 1, color: stampCfg.color },
      flip,
      avoid
    );
  }
}

// The camera frame, cropped by the digital part of the zoom. The frame fills
// the canvas like the preview does, so the photo shows what you saw.
// The phone is held landscape, but the app window stays portrait. The camera
// then hands over a tall frame with the scene lying on its side. The file must
// be a wide picture with the scene upright, so the frame is turned here.
function frameTurned() {
  if (lockTurn) return lockTurn.turned;
  const vw = video.videoWidth || 0;
  const vh = video.videoHeight || 0;
  return deviceLandscape && vh > vw && vw > 0;
}

// Which way to turn the tall frame: +1 is clockwise, -1 is counterclockwise.
// With the top of the phone to the left (the usual way to hold it for a wide
// photo) the phone tilts left, so gamma is negative, and the frame turns
// clockwise (+1). With the top to the right gamma is positive and the frame
// turns the other way (-1). The old rule was the wrong way around and made
// the saved video upside down.
function frameTurnSign() {
  if (lockTurn) return lockTurn.sign;
  if (lastGamma > 15) return -1;
  if (lastGamma < -15) return 1;
  let wo = Number(window.orientation) || 0;
  wo = ((wo % 360) + 360) % 360;
  if (wo === 90) return 1;
  if (wo === 270) return -1;
  try {
    let ang = screen.orientation ? Number(screen.orientation.angle) || 0 : 0;
    ang = ((ang % 360) + 360) % 360;
    if (ang === 90) return 1;
    if (ang === 270) return -1;
  } catch (e) {}
  return 1;
}

function drawVideoFrame(ctx, w, h) {
  const vw = video.videoWidth || w;
  const vh = video.videoHeight || h;
  const turned = frameTurned();
  const viewW = turned ? h : w;
  const viewH = turned ? w : h;
  const d = Math.max(0.2, digital);
  const sw = vw / d;
  const sh = vh / d;
  const scale = Math.max(viewW / sw, viewH / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  ctx.save();
  if (turned) {
    // Turn the tall frame a quarter into the wide canvas.
    if (frameTurnSign() > 0) {
      ctx.translate(w, 0);
      ctx.rotate(Math.PI / 2);
    } else {
      ctx.translate(0, h);
      ctx.rotate(-Math.PI / 2);
    }
  }
  ctx.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, (viewW - dw) / 2, (viewH - dh) / 2, dw, dh);
  ctx.restore();
}

// A small, hard light in the middle, as if the flash lit the scene.
function drawFlashGlow(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, Math.max(w, h) * 0.62);
  g.addColorStop(0, "rgba(255,255,255,0.4)");
  g.addColorStop(0.45, "rgba(255,250,240,0.15)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// A fast frame for video: the same color filter the preview uses runs on the
// phone's graphics chip. The picture goes straight into the frame, so one less
// full size copy is made on every video frame.
function drawFastFrame(ctx, canvas) {
  const w = canvas.width;
  const h = canvas.height;
  ctx.save();
  ctx.filter = preset.css;
  if (mirrored) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  drawVideoFrame(ctx, w, h);
  ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  soften(ctx, canvas, softAmount(preset.look));
}

// One frame of the camera with the full look, used for photos and video.
function drawLookedFrame(canvas, ctx, withFlash, fast) {
  const w = canvas.width;
  const h = canvas.height;
  const look = preset.look;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (fast && canvasFilter) {
    drawFastFrame(ctx, canvas);
  } else {
    if (mirrored) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    drawVideoFrame(ctx, w, h);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    soften(ctx, canvas, softAmount(look));

    const img = ctx.getImageData(0, 0, w, h);
    applyLook(img.data, look, w, h);
    ctx.putImageData(img, 0, 0);
  }

  drawVignette(ctx, w, h, look.vignette || 0);
  drawGrain(ctx, w, h, grainAmount(look));
  drawLeak(ctx, look.leak, w, h);
  drawGlow(ctx, w, h, look.glow || 0);
  if (withFlash) drawFlashGlow(ctx, w, h);
  if (stampOn || sigOn) drawStamp(ctx, w, h);
}

// A video frame with the vintage look. The corners, grain and light leaks are
// drawn once into a layer, so each frame only needs one extra draw. This keeps
// the video smooth on older phones.
const fxCache = { key: "", el: null };

function videoFxLayer(w, h) {
  const look = preset.look;
  const key = `${w}x${h}|${preset.id}|${preset.css}|${softAmount(look)}`;
  if (fxCache.el && fxCache.key === key) return fxCache.el;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  if (!x) return null;
  const v = look.vignette || 0;
  if (v > 0) {
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.sqrt(cx * cx + cy * cy) || 1;
    const inner = clamp(0.72 - v * 0.42, 0.12, 0.72);
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(inner, "rgba(0,0,0,0)");
    g.addColorStop(1, `rgba(0,0,0,${(0.82 * clamp(v, 0, 1)).toFixed(3)})`);
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  }
  const leak = look.leak;
  if (leak) {
    const lx = (w * leak.x) / 100;
    const ly = (h * leak.y) / 100;
    const lr = (Math.max(w, h) * leak.r) / 100;
    const g = x.createRadialGradient(lx, ly, 0, lx, ly, lr);
    g.addColorStop(0, leak.color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.save();
    x.globalAlpha = Math.min(1, leak.alpha);
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.restore();
  }
  const gr = grainAmount(look);
  if (gr > 0) {
    const pat = grainPattern(x);
    if (pat) {
      x.save();
      x.globalAlpha = Math.min(0.28, gr / 170);
      x.fillStyle = pat;
      x.fillRect(0, 0, w, h);
      x.restore();
    }
  }
  fxCache.key = key;
  fxCache.el = c;
  return c;
}

function drawVideoFrameLook(canvas, ctx) {
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.filter = preset.css;
  if (mirrored) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  drawVideoFrame(ctx, w, h);
  ctx.filter = "none";
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const soft = softAmount(preset.look);
  if (soft > 0.02) soften(ctx, canvas, soft);
  const layer = videoFxLayer(w, h);
  if (layer) ctx.drawImage(layer, 0, 0);
  if (stampOn || sigOn) {
    ctx.save();
    drawStamp(ctx, w, h);
    ctx.restore();
  }
}

function makeCanvas() {
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) return null;
  const canvas = document.createElement("canvas");
  canvas.width = frameTurned() ? vh : vw;
  canvas.height = frameTurned() ? vw : vh;
  return canvas;
}

// The video is 16:9 and no bigger than the camera frame.
function videoSize() {
  const vw = video.videoWidth || 1280;
  const vh = video.videoHeight || 720;
  const frameW = frameTurned() ? vh : vw;
  const frameH = frameTurned() ? vw : vh;
  const maxH = Math.min(frameH, Math.round((frameW * 9) / 16));
  let h = Math.min(Number(quality.video) || 720, maxH);
  h = Math.max(240, Math.round(h / 2) * 2);
  const w = Math.min(frameW, Math.round((h * 16) / 9 / 2) * 2);
  return { w, h };
}

/* ---------- photo ---------- */

function takePhoto() {
  if (shutter.disabled || rec || flashWait) return;
  playShutterSound();
  buzz(16);
  if (!flashOn) {
    capturePhoto();
    return;
  }
  // A digicam fires a short metering flash, then a short gap, then the main
  // burst. The frame is taken at the peak of the main burst, not at the press.
  flashWait = true;
  if (torchSupported) {
    torchBurst().then((lit) => {
      if (!lit) animateFlash(); // no LED: the screen light takes over
    });
  } else {
    animateFlash();
  }
  setTimeout(() => {
    flashWait = false;
    capturePhoto();
  }, FLASH_DELAY);
}

// The LED follows the same rhythm as the screen light: meter, gap, main burst.
async function torchBurst() {
  const lit = await setTorch(true); // metering flash
  if (!lit) return false;
  setTimeout(() => setTorch(false), PRE_FLASH_END);
  setTimeout(() => setTorch(true), FLASH_DELAY - 12); // main burst
  setTimeout(() => setTorch(false), BURST_END);
  return true;
}

function capturePhoto() {
  captureRun();
}

let capturing = false;

async function captureRun() {
  if (capturing) return;
  capturing = true;
  try {
    // The digital date fonts must be ready before the text is drawn.
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => {});
    }
    const canvas = makeCanvas();
    if (!canvas) return;
    await drawLookedFrameSlow(canvas, canvas.getContext("2d"), flashOn);
    const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.92));
    if (blob) afterCapture("photo", blob);
  } catch (e) {
    toast("Photo failed. Try a smaller size.");
  } finally {
    capturing = false;
  }
}

// The photo is filtered in small slices. The flash animation and the buttons
// keep working while the big frame is processed.
async function drawLookedFrameSlow(canvas, ctx, withFlash) {
  const w = canvas.width;
  const h = canvas.height;
  const look = preset.look;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (mirrored) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  drawVideoFrame(ctx, w, h);
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  soften(ctx, canvas, softAmount(look));
  await yieldNow();

  // Read and write the frame in bands. One 12 MP read blocked the screen for
  // about a tenth of a second.
  const band = 512;
  for (let y = 0; y < h; y += band) {
    const bh = Math.min(band, h - y);
    const img = ctx.getImageData(0, y, w, bh);
    applyLookRange(img.data, look, 0, img.data.length);
    ctx.putImageData(img, 0, y);
    await yieldNow();
  }

  drawVignette(ctx, w, h, look.vignette || 0);
  drawGrain(ctx, w, h, grainAmount(look));
  drawLeak(ctx, look.leak, w, h);
  drawGlow(ctx, w, h, look.glow || 0);
  if (withFlash) drawFlashGlow(ctx, w, h);
  if (stampOn || sigOn) drawStamp(ctx, w, h);
}

function animateFlash() {
  flash.classList.remove("pop");
  void flash.offsetWidth;
  flash.classList.add("pop");
}

/* ---------- video ---------- */

async function startRecording() {
  if (shutter.disabled || rec || recStarting || typeof MediaRecorder === "undefined") return;
  recStarting = true;
  try {
    // Ask for the mic again if it is missing, so the video has sound.
    if (!audioTrack || audioTrack.readyState !== "live") {
      if (await askMicPermission()) await getMic();
      else if (isNative) {
        // let the WebView permission handler try once more
        await getMic();
      }
    }
    // The camera gives big frames for photos. For video a smaller frame is
    // enough, and the phone does not copy 12 MP for every frame.
    const want = videoSize();
    if (track && track.applyConstraints && video.videoWidth && (video.videoWidth > want.w * 1.25 || video.videoHeight > want.h * 1.25)) {
      try {
        await track.applyConstraints({ width: { ideal: want.w }, height: { ideal: want.h } });
        await new Promise((r) => setTimeout(r, 150));
      } catch (e) {
        // keep the size the camera gave us
      }
    }
    // The frame turn stays as it is when the video starts. Turning the phone
    // during a video must not flip or turn the recorded picture.
    lockTurn = { turned: frameTurned(), sign: frameTurnSign() };
    const size = videoSize();
    const fps = clamp(Number(quality.fps) || 30, 24, 30);
    const canvas = document.createElement("canvas");
    canvas.width = size.w;
    canvas.height = size.h;
    if (typeof canvas.captureStream !== "function") {
      lockTurn = null;
      takePhoto(); // no video support here: save a photo instead
      return;
    }
    const ctx = canvas.getContext("2d", { alpha: false });

    rec = {
      canvas,
      ctx,
      fps,
      bits: clamp(Math.round(size.w * size.h * fps * 0.12), 2000000, 40000000),
      started: Date.now(),
      frameId: 0,
      frameKind: "",
      tick: 0,
      lastDraw: 0,
      lastTime: -1,
      recorder: null,
      stream: null,
      mic: null,
    };
    drawVideoFrameLook(canvas, ctx);
    if (!runRecorder(true)) {
      rec = null;
      lockTurn = null;
      restorePhotoSize();
      takePhoto();
      return;
    }

    playShutterSound();
    buzz(28);
    startRecordingUI();
    if (rec.mic) {
      toast(`${size.h}p · ${fps} fps · sound`);
    } else {
      const Mic = plugin("MicPermission");
      const canOpen = !!(Mic && typeof Mic.openSettings === "function");
      if (canOpen) {
        toast("Video has no sound. Tap to open Settings.", 4500);
        toastEl.classList.add("tap");
        toastEl.onclick = () => openMicSettings();
      } else if (isNative) {
        toast("Video has no sound. Allow Microphone for Nostacam in phone Settings.", 4500);
      } else {
        toast("Video has no sound. Allow the microphone for this site in your browser.", 4500);
      }
    }
    scheduleNextFrame();
  } catch (e) {
    lockTurn = null;
  } finally {
    recStarting = false;
  }
}

// The camera goes back to its photo size when the video ends.
function restorePhotoSize() {
  if (!track || !track.applyConstraints) return;
  const size = currentPhotoSize();
  const vw = video.videoWidth || 0;
  const vh = video.videoHeight || 0;
  if (Math.abs(vw - size.w) <= 240 && Math.abs(vh - size.h) <= 240) return;
  fitTrack(size).catch(() => {});
}

// WebM with VP8 and Opus is the most reliable recorder in the phone browser:
// it keeps the sound and the picture smooth. MP4 with H.264 and AAC is the
// second choice, so the file still plays in other gallery apps when WebM is
// not offered.
function recorderTypes(withSound) {
  return withSound
    ? [
        "video/webm;codecs=vp8,opus",
        "video/webm;codecs=vp9,opus",
        "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
        "video/mp4;codecs=avc1.4D401F,mp4a.40.2",
        "video/mp4",
        "video/webm",
      ]
    : [
        "video/webm;codecs=vp8",
        "video/webm;codecs=vp9",
        "video/mp4;codecs=avc1.42E01E",
        "video/mp4;codecs=avc1.4D401F",
        "video/mp4",
        "video/webm",
      ];
}

// One recorder on the canvas. The picture and the sound go in one new stream,
// which the phones handle better than adding the sound to the canvas stream.
function runRecorder(wantSound) {
  if (!rec) return false;
  const stream = rec.canvas.captureStream(rec.fps);
  const videoTrack = stream.getVideoTracks()[0] || null;
  if (!videoTrack) return false;
  const out = new MediaStream();
  out.addTrack(videoTrack);
  // The mic track goes in the stream as it is. A copy of it can stay silent
  // in some phone browsers. The track belongs to the camera stream, so the
  // recorder never stops it.
  let mic = null;
  if (wantSound && audioTrack && audioTrack.readyState === "live") {
    audioTrack.enabled = true;
    mic = audioTrack;
    out.addTrack(mic);
  }

  let recorder = null;
  for (const type of recorderTypes(!!mic)) {
    if (MediaRecorder.isTypeSupported && !MediaRecorder.isTypeSupported(type)) continue;
    const options = { mimeType: type, videoBitsPerSecond: rec.bits };
    if (mic) options.audioBitsPerSecond = 128000;
    try {
      recorder = new MediaRecorder(out, options);
      break;
    } catch (e) {
      recorder = null;
    }
  }
  if (!recorder) {
    if (mic) {
      try {
        out.removeTrack(mic);
        // Never stop the mic track here: the camera stream still owns it.
      } catch (e) {}
      mic = null;
    }
    try {
      recorder = new MediaRecorder(out);
    } catch (e) {
      stream.getTracks().forEach((t) => t.stop());
      return false;
    }
  }

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size) chunks.push(e.data);
  };
  recorder.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    if (!rec || rec.recorder !== recorder) return; // an older recorder stopped
    endRecordingUI();
    rec = null;
    lockTurn = null;
    updateOrientationFromSensors();
    applyPreviewFilter();
    restorePhotoSize();
    const type = String(recorder.mimeType || "video/webm").split(";")[0];
    const blob = new Blob(chunks, { type });
    if (blob.size > 0) afterCapture("video", blob);
  };

  try {
    recorder.start(500);
  } catch (e) {
    stream.getTracks().forEach((t) => t.stop());
    return false;
  }

  rec.recorder = recorder;
  rec.stream = stream;
  rec.mic = mic;

  // If the recorder stops with an error while the mic is in the stream, start
  // again without sound, so the user still gets a video file.
  recorder.onerror = () => {
    if (!rec || rec.recorder !== recorder) return;
    if (rec.mic) restartRecorder();
    else stopRecording();
  };
  return true;
}

function restartRecorder() {
  if (!rec) return;
  const old = rec.recorder;
  rec.recorder = null;
  try {
    old.onstop = null;
    old.stop();
  } catch (e) {}
  if (rec.stream) rec.stream.getTracks().forEach((t) => t.stop());
  rec.mic = null;
  if (!runRecorder(false)) {
    stopRecording();
    return;
  }
  toast("Video has no sound");
  drawVideoFrameLook(rec.canvas, rec.ctx);
}

// Draw the canvas at a steady rate, one frame every 1 / fps seconds. The
// camera frame rate can change with the light, but the canvas stream must
// keep a fixed rate or the recorded video looks choppy.
function scheduleNextFrame() {
  if (!rec) return;
  rec.frameKind = "raf";
  rec.lastDraw = 0;
  const gap = 1000 / rec.fps;
  const tick = (now) => {
    if (!rec) return;
    if (now - rec.lastDraw >= gap - 2) {
      // Keep a fixed step. If drawing fell more than one frame behind,
      // start again from now so old frames are not drawn in a burst.
      if (!rec.lastDraw) rec.lastDraw = now;
      rec.lastDraw += gap;
      if (now - rec.lastDraw > gap) rec.lastDraw = now;
      if (video.readyState >= 2) drawVideoFrameLook(rec.canvas, rec.ctx);
    }
    rec.frameId = requestAnimationFrame(tick);
  };
  rec.frameId = requestAnimationFrame(tick);
}

function stopFrameLoop() {
  if (!rec) return;
  if (rec.frameKind === "raf" && rec.frameId) {
    cancelAnimationFrame(rec.frameId);
  } else if (rec.frameId) {
    clearTimeout(rec.frameId);
  }
  rec.frameId = 0;
  rec.frameKind = "";
}

function startRecordingUI() {
  recBadge.hidden = false;
  shutter.classList.add("recording");
  shutter.setAttribute("aria-label", "Tap to stop the video");
  recTime.textContent = "0:00";
  rec.tick = setInterval(() => {
    if (!rec) return;
    const ms = Date.now() - rec.started;
    const s = Math.floor(ms / 1000);
    recTime.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }, 250);
}

function endRecordingUI() {
  recBadge.hidden = true;
  shutter.classList.remove("recording");
  shutter.setAttribute("aria-label", "Tap for a photo, hold for a video, tap again to stop");
}

function stopRecording() {
  if (!rec) return;
  buzz(14);
  stopFrameLoop();
  clearInterval(rec.tick);
  if (!rec.recorder) {
    endRecordingUI();
    rec = null;
    lockTurn = null;
    return;
  }
  try {
    rec.recorder.stop();
  } catch (e) {
    endRecordingUI();
    rec = null;
    lockTurn = null;
  }
}

/* ---------- save right away ---------- */

function afterCapture(kind, blob) {
  const item = addItem(kind, blob);
  if (autoSave) autoSaveItem(item);
}

async function autoSaveItem(item) {
  if (isNative) {
    const ok = await saveToGallery(item);
    toast(ok ? "Saved to your gallery" : "Saved in the app");
    return;
  }
  downloadItem(item);
  toast("Saved to your downloads");
}

function downloadItem(item) {
  const a = document.createElement("a");
  a.href = item.src;
  a.download = fileName(item);
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ---------- gallery ---------- */

const DAY_SHORT = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function dayKey(iso) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function dayLabel(iso) {
  const d = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const that = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((today - that) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  const month = typeof MONTHS !== "undefined" ? MONTHS[d.getMonth()] : d.toLocaleString("en", { month: "short" }).toUpperCase();
  return `${DAY_SHORT[d.getDay()]}, ${month} ${d.getDate()} ${d.getFullYear()}`;
}

function renderItems() {
  endDragSelect();
  grid.innerHTML = "";
  emptyNote.hidden = items.length > 0;
  let tileIndex = 0;
  let groupKey = "";
  let groupTiles = null;
  let groupCount = 0;
  let groupCountEl = null;

  items.forEach((item) => {
    const key = dayKey(item.when);
    if (key !== groupKey) {
      groupKey = key;
      const groupEl = document.createElement("section");
      groupEl.className = "day-group";
      groupEl.dataset.day = key;
      const head = document.createElement("div");
      head.className = "day-head";
      const title = document.createElement("span");
      title.className = "day-title";
      title.textContent = dayLabel(item.when);
      groupCountEl = document.createElement("span");
      groupCountEl.className = "day-count";
      // One tap picks every picture and video from this date.
      const dayPick = document.createElement("button");
      dayPick.type = "button";
      dayPick.className = "day-pick";
      dayPick.textContent = "Select day";
      dayPick.setAttribute("aria-label", "Select every item from this date");
      dayPick.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleDaySelection(key);
      });
      head.appendChild(title);
      head.appendChild(groupCountEl);
      head.appendChild(dayPick);
      groupTiles = document.createElement("div");
      groupTiles.className = "day-grid";
      groupEl.appendChild(head);
      groupEl.appendChild(groupTiles);
      grid.appendChild(groupEl);
      groupCount = 0;
    }
    groupCount += 1;
    groupCountEl.textContent = String(groupCount);

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile" + (item.kind === "video" ? " tile-video" : "");
    tile.dataset.id = item.id;
    tile.style.setProperty("--i", String(Math.min(tileIndex, 11)));
    tile.setAttribute("aria-pressed", "false");
    let pressTimer = 0;
    let didLong = false;
    let pressX = 0;
    let pressY = 0;
    const cancelPress = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = 0;
      }
    };
    tile.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const pid = e.pointerId;
      didLong = false;
      pressX = e.clientX;
      pressY = e.clientY;
      cancelPress();
      if (selectMode) {
        // In select mode a drag across tiles picks them. A plain tap still
        // flips one tile in the click handler below.
        beginDragSelect(pid, selectedIds.has(item.id) ? "remove" : "add", e.clientX, e.clientY);
        try { tile.setPointerCapture(pid); } catch (err) {}
        return;
      }
      pressTimer = setTimeout(() => {
        pressTimer = 0;
        didLong = true;
        if (navigator.vibrate) navigator.vibrate(15);
        if (!selectMode) setSelectMode(true);
        if (!selectedIds.has(item.id)) selectedIds.add(item.id);
        resetDeleteArm();
        syncTileSelection();
        updateSelBar();
        // Keep the finger down and keep moving to pick more items.
        beginDragSelect(pid, "add", pressX, pressY);
        try { tile.setPointerCapture(pid); } catch (err) {}
      }, 480);
    });
    tile.addEventListener("pointermove", (e) => {
      if (dragSel.active && e.pointerId === dragSel.pointerId) {
        cancelPress();
        const wasMoved = dragSel.moved;
        moveDragSelect(e);
        if (!wasMoved && dragSel.moved) didLong = true; // a drag, not a tap
        return;
      }
      if (pressTimer && Math.hypot(e.clientX - pressX, e.clientY - pressY) > 10) cancelPress();
    });
    tile.addEventListener("pointerup", (e) => {
      cancelPress();
      if (!dragSel.active || e.pointerId !== dragSel.pointerId) return;
      if (dragSel.moved) didLong = true;
      endDragSelect();
      try { tile.releasePointerCapture(e.pointerId); } catch (err) {}
    });
    tile.addEventListener("pointercancel", (e) => {
      cancelPress();
      if (dragSel.active && e.pointerId === dragSel.pointerId) endDragSelect();
    });
    tile.addEventListener("pointerleave", () => {
      if (!dragSel.active) cancelPress();
    });
    tile.addEventListener("contextmenu", (e) => e.preventDefault());
    tile.addEventListener("dragstart", (e) => e.preventDefault());
    tile.addEventListener("click", () => {
      if (didLong) {
        didLong = false;
        return;
      }
      if (selectMode) toggleSelect(item.id);
      else openItem(item.id);
    });

    const check = document.createElement("span");
    check.className = "tile-check";
    check.textContent = "✓";
    check.setAttribute("aria-hidden", "true");
    tile.appendChild(check);

    if (item.kind === "video") {
      const el = document.createElement("video");
      el.src = `${item.src}#t=0.1`;
      el.muted = true;
      el.playsInline = true;
      el.preload = "metadata";
      el.poster = BLANK_POSTER;
      tile.appendChild(el);
    } else {
      const el = document.createElement("img");
      el.src = item.src;
      el.alt = "Saved photo";
      el.loading = "lazy";
      el.decoding = "async";
      tile.appendChild(el);
    }
    groupTiles.appendChild(tile);
    tileIndex += 1;
  });

  const newestPhoto = items.find((item) => item.kind === "photo");
  galleryBtn.classList.toggle("has-photo", items.length > 0);
  galleryBtn.style.backgroundImage = newestPhoto ? `url("${newestPhoto.src}")` : "none";
  if (galleryHint) galleryHint.hidden = items.length === 0;
  updateGalleryHint();
  syncTileSelection();
  updateSelBar();
}

/* ---------- gallery: select, edit and delete ---------- */

function updateGalleryHint() {
  if (!galleryHint) return;
  galleryHint.textContent = selectMode
    ? "Drag over items to select them. Tap Select day for a whole date."
    : "Tap to open. Hold to select. Use Select to pick more.";
}

function tileUnderPoint(x, y) {
  const el = document.elementFromPoint(x, y);
  const tile = el && el.closest ? el.closest(".tile") : null;
  return tile && grid.contains(tile) ? tile : null;
}

// Paints the tile under the finger with the same state as the first tile.
function applyDragAt(x, y) {
  const tile = tileUnderPoint(x, y);
  if (!tile) return;
  const id = tile.dataset.id;
  const on = dragSel.mode === "add";
  let changed = false;
  if (on) {
    if (!selectedIds.has(id)) {
      selectedIds.add(id);
      changed = true;
    }
  } else if (selectedIds.has(id)) {
    selectedIds.delete(id);
    changed = true;
  }
  if (!changed) return;
  resetDeleteArm();
  tile.classList.toggle("selected", on);
  tile.setAttribute("aria-pressed", String(on));
  updateSelBar();
}

// Scrolls the grid while the finger is near its top or bottom edge.
function dragStep() {
  dragSel.raf = 0;
  if (!dragSel.active) return;
  if (dragSel.moved) {
    const r = grid.getBoundingClientRect();
    const edge = 68;
    let dy = 0;
    if (dragSel.y < r.top + edge) dy = -Math.ceil((r.top + edge - dragSel.y) / 4);
    else if (dragSel.y > r.bottom - edge) dy = Math.ceil((dragSel.y - (r.bottom - edge)) / 4);
    if (dy) {
      dy = clamp(dy, -24, 24);
      const before = grid.scrollTop;
      grid.scrollTop = before + dy;
      if (grid.scrollTop !== before) applyDragAt(dragSel.x, dragSel.y);
    }
  }
  dragSel.raf = requestAnimationFrame(dragStep);
}

function beginDragSelect(pointerId, mode, x, y) {
  dragSel.active = true;
  dragSel.pointerId = pointerId;
  dragSel.mode = mode;
  dragSel.moved = false;
  dragSel.x = x;
  dragSel.y = y;
  dragSel.x0 = x;
  dragSel.y0 = y;
  if (!dragSel.raf) dragSel.raf = requestAnimationFrame(dragStep);
}

function moveDragSelect(e) {
  if (!dragSel.active || e.pointerId !== dragSel.pointerId) return;
  dragSel.x = e.clientX;
  dragSel.y = e.clientY;
  if (!dragSel.moved) {
    if (Math.hypot(e.clientX - dragSel.x0, e.clientY - dragSel.y0) < 6) return;
    dragSel.moved = true;
  }
  applyDragAt(e.clientX, e.clientY);
}

function endDragSelect() {
  dragSel.active = false;
  dragSel.pointerId = null;
  dragSel.moved = false;
  if (dragSel.raf) {
    cancelAnimationFrame(dragSel.raf);
    dragSel.raf = 0;
  }
}

function syncSelectAllBtn() {
  if (!selectAllBtn) return;
  const all = items.length > 0 && items.every((i) => selectedIds.has(i.id));
  selectAllBtn.hidden = items.length === 0;
  selectAllBtn.disabled = items.length === 0;
  selectAllBtn.textContent = all ? "Clear all" : "Select all";
  selectAllBtn.setAttribute("aria-pressed", String(all));
}

// "Select day" turns into "Clear day" when every item of that date is picked.
function syncDayPicks() {
  grid.querySelectorAll(".day-group").forEach((group) => {
    const key = group.dataset.day;
    const ids = items.filter((i) => dayKey(i.when) === key).map((i) => i.id);
    const all = ids.length > 0 && ids.every((id) => selectedIds.has(id));
    const btn = group.querySelector(".day-pick");
    if (!btn) return;
    btn.textContent = all ? "Clear day" : "Select day";
    btn.classList.toggle("on", all);
    btn.setAttribute("aria-pressed", String(all));
    btn.setAttribute("aria-label", all ? "Clear every item from this date" : "Select every item from this date");
  });
}

function syncTileSelection() {
  grid.querySelectorAll(".tile").forEach((tile) => {
    const on = selectMode && selectedIds.has(tile.dataset.id);
    tile.classList.toggle("selected", on);
    tile.setAttribute("aria-pressed", String(on));
  });
}

function updateSelBar() {
  const n = selectedIds.size;
  if (selCount) selCount.textContent = n ? `${n} selected` : "Pick items";
  const one = n === 1 ? items.find((i) => selectedIds.has(i.id)) : null;
  if (selEditBtn) selEditBtn.disabled = !(one && (one.kind === "photo" || one.kind === "video"));
  if (selDeleteBtn) selDeleteBtn.disabled = n === 0;
  if (!deleteArmed && selDeleteBtn) selDeleteBtn.textContent = n > 1 ? `Delete ${n}` : "Delete";
  syncSelectAllBtn();
  syncDayPicks();
}

function resetDeleteArm() {
  deleteArmed = false;
  clearTimeout(deleteArmTimer);
  const n = selectedIds.size;
  if (selDeleteBtn) selDeleteBtn.textContent = n > 1 ? `Delete ${n}` : "Delete";
}

function setSelectMode(on) {
  endDragSelect();
  selectMode = on;
  selectedIds.clear();
  resetDeleteArm();
  galleryModal.classList.toggle("selecting", on);
  if (selectBtn) {
    selectBtn.textContent = on ? "Done" : "Select";
    selectBtn.setAttribute("aria-pressed", String(on));
  }
  if (selBar) selBar.hidden = !on;
  updateGalleryHint();
  syncTileSelection();
  updateSelBar();
}

function toggleSelect(id) {
  if (selectedIds.has(id)) selectedIds.delete(id);
  else selectedIds.add(id);
  resetDeleteArm();
  syncTileSelection();
  updateSelBar();
}

// Picks every saved picture and video, or clears them all when all are picked.
function selectAllItems() {
  if (!items.length) return;
  const all = items.every((i) => selectedIds.has(i.id));
  if (!selectMode) setSelectMode(true);
  if (all) selectedIds.clear();
  else items.forEach((i) => selectedIds.add(i.id));
  resetDeleteArm();
  syncTileSelection();
  updateSelBar();
  buzz(6);
}

// Picks every picture and video from one date, or clears that date.
function toggleDaySelection(key) {
  const ids = items.filter((i) => dayKey(i.when) === key).map((i) => i.id);
  if (!ids.length) return;
  const all = ids.every((id) => selectedIds.has(id));
  if (!selectMode) setSelectMode(true);
  ids.forEach((id) => {
    if (all) selectedIds.delete(id);
    else selectedIds.add(id);
  });
  resetDeleteArm();
  syncTileSelection();
  updateSelBar();
  buzz(6);
}

function deleteSelected() {
  const ids = new Set(selectedIds);
  if (!ids.size) return;
  items = items.filter((item) => {
    if (!ids.has(item.id)) return true;
    if (item.src.startsWith("blob:")) URL.revokeObjectURL(item.src);
    dbDelete(item.id);
    return false;
  });
  setSelectMode(false);
  renderItems();
  toast(ids.size === 1 ? "Item deleted" : `${ids.size} items deleted`);
}

function requestDeleteSelected() {
  const n = selectedIds.size;
  if (!n) return;
  if (!deleteArmed) {
    deleteArmed = true;
    if (selDeleteBtn) selDeleteBtn.textContent = n > 1 ? `Tap again (${n})` : "Tap again";
    clearTimeout(deleteArmTimer);
    deleteArmTimer = setTimeout(resetDeleteArm, 2600);
    return;
  }
  deleteSelected();
}

// Opens a saved photo or video in the editor. The pencil in the big view and
// the Edit button in select mode both come here.
async function openItemInEditor(item) {
  if (!item || (item.kind !== "photo" && item.kind !== "video")) return;
  let blob = item.blob;
  if (!blob) {
    try {
      const res = await fetch(item.src);
      blob = res.ok ? await res.blob() : null;
    } catch (e) {
      blob = null;
    }
  }
  if (!blob) {
    toast(item.kind === "video" ? "Could not open the video" : "Could not open the photo");
    return;
  }
  setEditorBlob(blob, item.kind);
  showEditor();
}

async function editSelected() {
  if (selectedIds.size !== 1) {
    toast("Pick one photo or video to edit");
    return;
  }
  const item = items.find((i) => selectedIds.has(i.id));
  if (!item || (item.kind !== "photo" && item.kind !== "video")) {
    toast("Pick one photo or video to edit");
    return;
  }
  setSelectMode(false);
  await openItemInEditor(item);
}

async function editOpenItem() {
  const item = items.find((x) => x.id === openId);
  if (!item) return;
  // Stop the big video first, so its sound does not play under the editor.
  const playing = detailMedia.querySelector("video");
  if (playing) playing.pause();
  await openItemInEditor(item);
}

let galleryCloseTimer = 0;

function openGallery() {
  if (rec) stopRecording();
  hideDetail();
  if (selectMode) setSelectMode(false);
  clearTimeout(galleryCloseTimer);
  galleryModal.classList.remove("leaving");
  galleryModal.hidden = false;
  pushBackState();
}

function hideDetail() {
  detail.hidden = true;
  detailMedia.innerHTML = "";
  openId = null;
  resetView();
}

function closeGalleryModal() {
  if (galleryModal.hidden || galleryModal.classList.contains("leaving")) return;
  hideDetail();
  if (selectMode) setSelectMode(false);
  galleryModal.classList.add("leaving");
  galleryCloseTimer = setTimeout(() => {
    galleryModal.classList.remove("leaving");
    galleryModal.hidden = true;
  }, 250);
  dropBackState();
}

// Close the big picture: the grid shows again.
function closeDetailView() {
  hideDetail();
  dropBackState();
}

function openItem(id) {
  const i = items.findIndex((x) => x.id === id);
  if (i >= 0) showItem(i);
}

// Shows one picture. Swipe or the arrows move to the next one.
function showItem(index) {
  if (!items.length) return;
  const i = (index + items.length) % items.length;
  const item = items[i];
  const wasHidden = detail.hidden;
  openId = item.id;
  detailIndex = i;

  detailMedia.innerHTML = "";
  resetView();
  if (item.kind === "video") {
    const el = document.createElement("video");
    el.src = item.src;
    el.controls = true;
    el.autoplay = true;
    el.loop = true;
    el.playsInline = true;
    el.poster = BLANK_POSTER;
    detailMedia.appendChild(el);
  } else {
    const el = document.createElement("img");
    el.src = item.src;
    el.alt = "Saved photo";
    detailMedia.appendChild(el);
  }

  saveBtn.href = item.src;
  saveBtn.download = fileName(item);
  detailCount.textContent = `${i + 1} / ${items.length}`;
  prevBtn.disabled = items.length < 2;
  nextBtn.disabled = items.length < 2;
  detail.hidden = false;
  if (wasHidden) pushBackState();
}

function stepItem(dir) {
  if (items.length < 2) return;
  showItem(detailIndex + dir);
}

function fileExt(item) {
  const type = `${item.type || ""} ${item.blob ? item.blob.type : ""}`.toLowerCase();
  if (type.includes("mp4")) return "mp4";
  if (type.includes("webm")) return "webm";
  return "jpg";
}

// The id holds a random suffix, so two files made in the same second still
// get different names.
function fileName(item) {
  const d = new Date(item.when);
  const pad = (n, len) => String(n).padStart(len || 2, "0");
  const date = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const time = `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
  const ms = pad(d.getMilliseconds(), 3);
  const tag = String(item.id).slice(-4);
  return `nostacam-${date}-${time}-${ms}-${tag}.${fileExt(item)}`;
}

// A file the phone can put in its gallery through the share sheet.
async function itemFile(item) {
  let blob = item.blob;
  if (!blob && item.src.startsWith("data:") && typeof fetch === "function") {
    try {
      blob = await (await fetch(item.src)).blob();
    } catch (e) {
      return null;
    }
  }
  if (!blob || typeof File === "undefined") return null;
  return new File([blob], fileName(item), {
    type: blob.type || (item.kind === "video" ? "video/mp4" : "image/jpeg"),
  });
}

/* ---------- gallery save in the installed app ---------- */

const ALBUM = "Nostacam";
let albumId = null;

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const text = String(reader.result || "");
      resolve(text.slice(text.indexOf(",") + 1));
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function ensureAlbum(Media) {
  if (albumId) return albumId;
  const read = async () => {
    const { albums } = await Media.getAlbums();
    const album = (albums || []).find((a) => a.name === ALBUM);
    return album ? album.identifier : null;
  };
  let id = null;
  try {
    id = await read();
    if (!id) {
      await Media.createAlbum({ name: ALBUM });
      id = await read();
    }
  } catch (e) {
    id = null;
  }
  albumId = id;
  return id;
}

// Writes the file to the phone gallery with the native media plugin.
async function saveToGallery(item) {
  const Media = plugin("Media");
  const Filesystem = plugin("Filesystem");
  if (!Media || !Filesystem) return false;
  try {
    let blob = item.blob;
    if (!blob && item.src.startsWith("data:")) blob = await (await fetch(item.src)).blob();
    if (!blob) return false;

    const data = await blobToBase64(blob);
    const written = await Filesystem.writeFile({
      path: `nostacam/${fileName(item)}`,
      data,
      directory: "CACHE",
      recursive: true,
    });

    const options = { path: written.uri, fileName: fileName(item) };
    const id = await ensureAlbum(Media);
    if (id) options.albumIdentifier = id;

    if (item.kind === "video") await Media.saveVideo(options);
    else await Media.savePhoto(options);
    return true;
  } catch (e) {
    return false;
  }
}

/* ---------- photo editor: filters for a photo from the phone ---------- */

let editorBusy = false;

function defaultEditorPreset() {
  return PRESETS.find((p) => p.name === "Original") || PRESETS[0];
}

// Makes a small still from the video, for the filter tiles.
function captureEditorThumb() {
  if (!editorItem || editorItem.kind !== "video" || !editorVideoEl || !editorVideoEl.videoWidth) return;
  try {
    const c = document.createElement("canvas");
    const s = 160;
    const vw = editorVideoEl.videoWidth;
    const vh = editorVideoEl.videoHeight;
    const scale = Math.min(s / vw, s / vh);
    c.width = Math.max(2, Math.round(vw * scale));
    c.height = Math.max(2, Math.round(vh * scale));
    const x = c.getContext("2d");
    if (!x) return;
    x.drawImage(editorVideoEl, 0, 0, c.width, c.height);
    editorItem.thumb = c.toDataURL("image/jpeg", 0.72);
  } catch (e) {
    // no still: the tiles keep a plain dark box
  }
}

const EDITOR_PHOTO_HINT = "Pick a filter, change any slider, and add a date if you want. Save adds a new photo to your gallery.";
const EDITOR_VIDEO_HINT = "Pick a filter, change any slider, and add a date if you want. Save adds a new video to your gallery. Keep this screen open while it saves.";

// Puts a photo or video in the editor.
function setEditorBlob(blob, kind) {
  if (editorOwnUrl) URL.revokeObjectURL(editorOwnUrl);
  editorOwnUrl = URL.createObjectURL(blob);
  const isVideo = kind === "video" || /^video\//i.test(blob.type || "");
  editorItem = { id: "editor", kind: isVideo ? "video" : "photo", src: editorOwnUrl, blob, thumb: "" };
  editorPreset = defaultEditorPreset();
  editorLook = Object.assign({}, editorPreset.look, { grain: 0, soft: 0 });
  initEditorStamp();
  initEditorSig();
  buildEditorSliders();
  if (editorPickBtn) editorPickBtn.hidden = isVideo;
  if (editorHint) editorHint.textContent = isVideo ? EDITOR_VIDEO_HINT : EDITOR_PHOTO_HINT;
  if (isVideo) {
    editorImg.hidden = true;
    editorImg.removeAttribute("src");
    editorVideoEl.hidden = false;
    editorVideoEl.pause();
    editorVideoEl.src = editorOwnUrl;
    editorVideoEl.load();
    editorVideoEl.onloadeddata = () => {
      if (!editorItem || editorItem.src !== editorOwnUrl) return;
      let done = false;
      const finish = () => {
        if (done || !editorItem || editorItem.src !== editorOwnUrl) return;
        done = true;
        editorVideoEl.onloadeddata = null;
        captureEditorThumb();
        buildEditorFilters();
      };
      // Load one frame a moment in, so the filter tiles do not show black.
      const dur = editorVideoEl.duration;
      const at = Math.min(0.1, (isFinite(dur) && dur > 0 ? dur : 0.4) * 0.25);
      if (at > 0.015 && editorVideoEl.readyState >= 2) {
        editorVideoEl.addEventListener("seeked", finish, { once: true });
        try {
          editorVideoEl.currentTime = at;
        } catch (e) {
          finish();
          return;
        }
        setTimeout(finish, 800);
      } else {
        finish();
      }
    };
  } else {
    if (editorVideoEl) {
      editorVideoEl.onloadeddata = null;
      editorVideoEl.pause();
      editorVideoEl.removeAttribute("src");
      editorVideoEl.load();
      editorVideoEl.hidden = true;
    }
    editorImg.hidden = false;
    editorImg.src = editorOwnUrl;
    editorImg.classList.remove("fresh");
    void editorImg.offsetWidth;
    editorImg.classList.add("fresh");
  }
  buildEditorFilters();
  paintEditorPreview();
  updateEditorUI();
  renderEditorDateUI();
  showEditorTab("look");
}

function showEditor() {
  if (editorOpen) return;
  editorOpen = true;
  editor.hidden = false;
  editor.classList.remove("leaving");
  pushBackState();
  requestAnimationFrame(() => editor.classList.add("open"));
}

function closeEditor(force) {
  if (!editorOpen) return;
  // A video save plays the clip once. Let it finish before the editor closes.
  if (!force && editorBusy && editorItem && editorItem.kind === "video") {
    toast("Keep this screen open until the video is saved");
    return;
  }
  editorOpen = false;
  editor.classList.remove("open");
  editor.classList.add("leaving");
  dropBackState();
  setTimeout(() => {
    if (editorOpen) return;
    editor.hidden = true;
    editor.classList.remove("leaving");
    if (editorVideoEl) {
      editorVideoEl.onloadeddata = null;
      editorVideoEl.pause();
      editorVideoEl.removeAttribute("src");
      editorVideoEl.load();
      editorVideoEl.hidden = true;
    }
    editorImg.hidden = false;
    if (editorPickBtn) editorPickBtn.hidden = false;
    if (editorHint) editorHint.textContent = EDITOR_PHOTO_HINT;
    if (editorOwnUrl) URL.revokeObjectURL(editorOwnUrl);
    editorOwnUrl = null;
    editorItem = null;
    editorImg.removeAttribute("src");
  }, 250);
}

function buildEditorFilters() {
  if (!editorFilters || !editorItem) return;
  editorFilters.innerHTML = "";
  allPresets().forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "etile" + (p.id === editorPreset.id ? " active" : "");
    b.dataset.id = p.id;
    const img = document.createElement("span");
    img.className = "etile-img";
    const thumb = editorItem.thumb || (editorItem.kind === "video" ? "" : editorItem.src);
    if (thumb) img.style.backgroundImage = `url("${thumb}")`;
    img.style.filter = p.css;
    const name = document.createElement("span");
    name.className = "ftile-name";
    name.textContent = p.name;
    b.appendChild(img);
    b.appendChild(name);
    b.addEventListener("click", () => {
      editorPreset = p;
      // Take the new filter, but keep the Grain and Soft focus values.
      const grain = editorLook ? editorLook.grain : p.look.grain;
      const soft = editorLook ? editorLook.soft : p.look.soft;
      editorLook = Object.assign({}, p.look, { grain, soft });
      editorFilters.querySelectorAll(".etile").forEach((el) => {
        el.classList.toggle("active", el.dataset.id === p.id);
      });
      paintEditorPreview();
      updateEditorUI();
    });
    editorFilters.appendChild(b);
  });
}

/* All look sliders in the editor: contrast, colour, grain, vignette and more. */
function edLeak(look) {
  return look.leak || { x: 15, y: 85, r: 70, color: "hsla(35, 90%, 62%, 0.6)", alpha: 0 };
}

function edLeakHue(look) {
  const m = /hsla?\(\s*([\d.]+)/.exec((look.leak && look.leak.color) || "");
  return m ? parseFloat(m[1]) : 35;
}

function edSetLeak(look, patch) {
  const cur = edLeak(look);
  const hue = patch.hue != null ? patch.hue : edLeakHue(look);
  const next = {
    x: patch.x != null ? patch.x : cur.x,
    y: patch.y != null ? patch.y : cur.y,
    r: patch.r != null ? patch.r : cur.r,
    alpha: patch.alpha != null ? patch.alpha : cur.alpha,
  };
  look.leak =
    clamp(next.alpha, 0, 1) > 0.01
      ? {
          x: next.x,
          y: next.y,
          r: next.r,
          color: `hsla(${Math.round(hue)}, 90%, 62%, 0.6)`,
          alpha: clamp(next.alpha, 0, 1),
        }
      : null;
}

const EDITOR_CONTROLS = [
  { key: "grain", label: "Grain", min: 0, max: 100, step: 1, def: 0, fmt: (v) => String(Math.round(v)), get: (l) => l.grain || 0, set: (l, v) => { l.grain = v; } },
  { key: "soft", label: "Soft focus", min: 0, max: 1, step: 0.01, def: 0, fmt: (v) => v.toFixed(2), get: (l) => l.soft || 0, set: (l, v) => { l.soft = v; } },
  { key: "contrast", label: "Contrast", min: 0.6, max: 1.6, step: 0.01, def: 1, fmt: (v) => v.toFixed(2), get: (l) => (l.contrast == null ? 1 : l.contrast), set: (l, v) => { l.contrast = v; } },
  { key: "sat", label: "Saturation", min: 0, max: 1.8, step: 0.01, def: 1, fmt: (v) => v.toFixed(2), get: (l) => (l.sat == null ? 1 : l.sat), set: (l, v) => { l.sat = v; } },
  { key: "bright", label: "Brightness", min: 0.7, max: 1.4, step: 0.01, def: 1, fmt: (v) => v.toFixed(2), get: (l) => (l.bright == null ? 1 : l.bright), set: (l, v) => { l.bright = v; } },
  { key: "warm", label: "Warmth", min: 0.85, max: 1.2, step: 0.01, def: 1, fmt: (v) => v.toFixed(2), get: (l) => (l.warm == null ? 1 : l.warm), set: (l, v) => { l.warm = v; } },
  { key: "fade", label: "Fade", min: 0, max: 0.5, step: 0.01, def: 0.15, fmt: (v) => v.toFixed(2), get: (l) => l.fade || 0, set: (l, v) => { l.fade = v; } },
  { key: "shadowTint", label: "Shadows", min: 0, max: 1, step: 0.01, def: 0.1, fmt: (v) => v.toFixed(2), get: (l) => l.shadowTint || 0, set: (l, v) => { l.shadowTint = v; } },
  { key: "vignette", label: "Vignette", min: 0, max: 1, step: 0.01, def: 0.5, fmt: (v) => v.toFixed(2), get: (l) => l.vignette || 0, set: (l, v) => { l.vignette = v; } },
  { key: "glow", label: "Glow", min: 0, max: 0.5, step: 0.01, def: 0.12, fmt: (v) => v.toFixed(2), get: (l) => l.glow || 0, set: (l, v) => { l.glow = v; } },
  { key: "leakAlpha", label: "Light leak", min: 0, max: 1, step: 0.01, def: 0.3, fmt: (v) => v.toFixed(2), get: (l) => (l.leak ? l.leak.alpha : 0), set: (l, v) => edSetLeak(l, { alpha: v }) },
  { key: "leakHue", label: "Leak hue", min: 0, max: 360, step: 1, def: 35, fmt: (v) => `${Math.round(v)}°`, get: (l) => edLeakHue(l), set: (l, v) => edSetLeak(l, { hue: v, alpha: l.leak ? l.leak.alpha : 0.3 }) },
  { key: "leakX", label: "Leak X", min: 0, max: 100, step: 1, def: 15, fmt: (v) => `${Math.round(v)}%`, get: (l) => edLeak(l).x, set: (l, v) => edSetLeak(l, { x: v }) },
  { key: "leakY", label: "Leak Y", min: 0, max: 100, step: 1, def: 85, fmt: (v) => `${Math.round(v)}%`, get: (l) => edLeak(l).y, set: (l, v) => edSetLeak(l, { y: v }) },
  { key: "leakR", label: "Leak size", min: 20, max: 120, step: 1, def: 70, fmt: (v) => `${Math.round(v)}%`, get: (l) => edLeak(l).r, set: (l, v) => edSetLeak(l, { r: v }) },
];

const edSliderRefs = {};

function buildEditorSliders() {
  if (!editorSlidersEl || editorSlidersEl.childElementCount) return;
  EDITOR_CONTROLS.forEach((c) => {
    const row = document.createElement("div");
    row.className = "ed-slider";
    const label = document.createElement("span");
    label.className = "ed-label";
    label.textContent = c.label;
    const input = document.createElement("input");
    input.type = "range";
    input.className = "zoom-range";
    input.min = String(c.min);
    input.max = String(c.max);
    input.step = String(c.step);
    input.value = String(c.def);
    input.setAttribute("aria-label", c.label);
    const val = document.createElement("span");
    val.className = "ed-val";
    val.textContent = c.fmt(c.def);
    row.appendChild(label);
    row.appendChild(input);
    row.appendChild(val);
    edSliderRefs[c.key] = { input, val };
    input.addEventListener("input", () => {
      if (!editorLook) return;
      const v = parseFloat(input.value);
      if (!isFinite(v)) return;
      c.set(editorLook, clamp(v, c.min, c.max));
      paintEditorPreview();
      updateEditorUI();
    });
    editorSlidersEl.appendChild(row);
  });
}

function updateEditorUI() {
  if (!editorLook) return;
  EDITOR_CONTROLS.forEach((c) => {
    const ref = edSliderRefs[c.key];
    if (!ref) return;
    const v = c.get(editorLook);
    ref.val.textContent = c.fmt(v);
    if (document.activeElement !== ref.input) ref.input.value = String(v);
  });
  paintEditorStamp();
}

/* ---------- date and time in the editor ---------- */

function initEditorStamp() {
  if (editorStamp) return;
  editorStamp = {
    on: false,
    fmt: dateFormat || DEFAULT_DATE_FMT,
    fmt2: dateFormat2 || "",
    font: stampCfg.font,
    color: stampCfg.color,
    pos: stampCfg.pos,
    scale: stampCfg.scale || 1,
  };
}

function initEditorSig() {
  if (editorSig) return;
  editorSig = {
    on: false,
    id: activeSigId || (signatures[0] ? signatures[0].id : ""),
    pos: sigCfg.pos || "bl",
    scale: sigCfg.scale || 1,
  };
}

function editorStampLines(cfg) {
  const d = new Date();
  const lines = [formatDateStamp(cfg.fmt, d)];
  const second = String(cfg.fmt2 || "").trim();
  if (second) lines.push(formatDateStamp(second, d));
  return lines;
}

function paintEditorStamp() {
  if (!editorStamp || !editorStampEl) return;
  editorStampEl.hidden = !editorStamp.on;
  if (editorStamp.on) {
    editorStampEl.innerHTML = editorStampLines(editorStamp)
      .map((l) => `<span class="stamp-line">${escapeHtml(l)}</span>`)
      .join("");
    editorStampEl.style.fontFamily = stampFontStack(editorStamp);
    editorStampEl.style.color = editorStamp.color;
    editorStampEl.style.textShadow = `0 0 8px ${hexToRgba(editorStamp.color, 0.85)}`;
    const sw = (editorPreviewEl && editorPreviewEl.clientWidth) || 340;
    const sh = (editorPreviewEl && editorPreviewEl.clientHeight) || 300;
    const size = Math.max(10, Math.round(Math.min(sw, sh) * 0.045 * (editorStamp.scale || 1)));
    editorStampEl.style.fontSize = `${size}px`;
    editorStampEl.dataset.pos = editorStamp.pos;
  }
  paintEditorSig();
}

function paintEditorSig() {
  if (!editorSig || !editorSigEl) return;
  const sig = signatures.find((s) => s.id === editorSig.id) || activeSignature();
  const show = !!(editorSig.on && sig);
  editorSigEl.hidden = !show;
  if (!show) return;
  setSigMask(editorSigEl, sig, editorStamp && editorStamp.color ? editorStamp.color : stampCfg.color);
  editorSigEl.dataset.pos = editorSig.pos;
  editorSigEl.style.setProperty("--sig-scale", String(editorSig.scale || 1));
  let shift = 0;
  if (editorStamp && editorStamp.on && editorStamp.pos === editorSig.pos && editorStampEl) {
    shift = (editorStampEl.offsetHeight || 0) + 8;
  }
  editorSigEl.style.setProperty("--sig-shift", `${shift}px`);
}

function renderEditorSigUI() {
  if (!editorSig) return;
  if (!signatures.some((s) => s.id === editorSig.id)) {
    editorSig.id =
      activeSigId && signatures.some((s) => s.id === activeSigId)
        ? activeSigId
        : signatures[0]
          ? signatures[0].id
          : "";
  }
  if (edSigToggle) {
    edSigToggle.classList.toggle("on", editorSig.on);
    edSigToggle.setAttribute("aria-checked", String(editorSig.on));
  }
  renderSigChips(
    edSigChips,
    editorSig.id,
    (id) => {
      editorSig.id = id;
      renderEditorSigUI();
      paintEditorStamp();
    },
    null
  );
  renderSigPosChips(edSigPosChips, editorSig.pos, (pos) => {
    editorSig.pos = pos;
    renderEditorSigUI();
    paintEditorStamp();
  });
  if (edSigScale) edSigScale.value = String(editorSig.scale || 1);
  if (edSigScaleVal) edSigScaleVal.textContent = `${(editorSig.scale || 1).toFixed(1)}×`;
  if (edSigHint) {
    edSigHint.textContent = signatures.length
      ? "The signature uses the same colour as the date."
      : "Draw a signature in Settings first.";
  }
  paintEditorSig();
}

function pickEditorFormat(fmt, fmt2) {
  if (!editorStamp) return;
  editorStamp.fmt = fmt || "";
  editorStamp.fmt2 = fmt2 || "";
  if (edDateFmt) edDateFmt.value = editorStamp.fmt;
  if (edDateFmt2) edDateFmt2.value = editorStamp.fmt2;
  renderEditorDateChips();
  paintEditorStamp();
}

function renderEditorDateChips() {
  if (!editorStamp) return;
  renderPresetChips(edDateChips, editorStamp.fmt, editorStamp.fmt2, pickEditorFormat);
  renderSavedFmtChips(edSavedChips, editorStamp.fmt, editorStamp.fmt2, pickEditorFormat, null);
}

function renderEditorDateUI() {
  if (!editorStamp) return;
  if (edStampToggle) {
    edStampToggle.classList.toggle("on", editorStamp.on);
    edStampToggle.setAttribute("aria-checked", String(editorStamp.on));
  }
  if (edDateFmt) edDateFmt.value = editorStamp.fmt || "";
  if (edDateFmt2) edDateFmt2.value = editorStamp.fmt2 || "";
  renderEditorDateChips();
  if (edStampFontChips) {
    edStampFontChips.innerHTML = "";
    STAMP_FONTS.forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (f.id === editorStamp.font ? " active" : "");
      b.innerHTML = `${f.name} <b class="chip-font" style="font-family:${f.stack.replace(/"/g, "&quot;")}">12:34</b>`;
      b.addEventListener("click", () => {
        editorStamp.font = f.id;
        renderEditorDateUI();
      });
      edStampFontChips.appendChild(b);
    });
  }
  if (edStampColorChips) {
    edStampColorChips.innerHTML = "";
    const now = String(editorStamp.color).toLowerCase();
    STAMP_COLORS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (c.toLowerCase() === now ? " active" : "");
      b.title = c;
      b.innerHTML = `<span class="cdot" style="background:${c}"></span>`;
      b.addEventListener("click", () => {
        editorStamp.color = c;
        renderEditorDateUI();
      });
      edStampColorChips.appendChild(b);
    });
  }
  if (edStampPosChips) {
    edStampPosChips.innerHTML = "";
    STAMP_POS.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (p.id === editorStamp.pos ? " active" : "");
      b.textContent = p.name;
      b.addEventListener("click", () => {
        editorStamp.pos = p.id;
        renderEditorDateUI();
      });
      edStampPosChips.appendChild(b);
    });
  }
  if (edStampColor) {
    edStampColor.value = /^#[0-9a-f]{6}$/i.test(editorStamp.color) ? editorStamp.color : "#ffa03c";
  }
  if (edStampScale) edStampScale.value = String(editorStamp.scale || 1);
  if (edStampScaleVal) edStampScaleVal.textContent = `${(editorStamp.scale || 1).toFixed(1)}×`;
  renderEditorSigUI();
  paintEditorStamp();
}

function showEditorTab(which) {
  const date = which === "date";
  if (edLookPanel) edLookPanel.hidden = date;
  if (edDatePanel) edDatePanel.hidden = !date;
  if (edTabLook) {
    edTabLook.classList.toggle("active", !date);
    edTabLook.setAttribute("aria-selected", String(!date));
  }
  if (edTabDate) {
    edTabDate.classList.toggle("active", date);
    edTabDate.setAttribute("aria-selected", String(date));
  }
  if (date) renderEditorDateUI();
  else paintEditorStamp();
}

function paintEditorPreview() {
  const look = editorLook || editorPreset.look;
  const soft = look.soft || 0;
  const css = lookCss(look);
  const filter = soft > 0.02 ? `${css} blur(${(soft * 1.5).toFixed(2)}px)` : css;
  if (editorImg) editorImg.style.filter = filter;
  if (editorVideoEl) editorVideoEl.style.filter = filter;
  const v = look.vignette || 0;
  editorVignette.style.background = `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) ${Math.round(
    70 - v * 40
  )}%, rgba(0,0,0,${(v * 0.85).toFixed(2)}) 100%)`;
  if (look.leak) {
    editorLeak.style.background = `radial-gradient(circle at ${look.leak.x}% ${look.leak.y}%, ${look.leak.color} 0%, rgba(0,0,0,0) ${look.leak.r}%)`;
    editorLeak.style.opacity = String(look.leak.alpha);
  } else {
    editorLeak.style.background = "none";
    editorLeak.style.opacity = "0";
  }
  editorGrain.style.opacity = String(Math.min(0.45, grainAmount(look) / 85));
}

// Draws the picked filter into the photo. The same look code runs as for photos
// from the camera, so the saved file matches the preview.
async function renderEditorBlob(item, look, stamp) {
  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("load"));
    el.src = item.src;
  });
  const nw = img.naturalWidth || img.width || 1;
  const nh = img.naturalHeight || img.height || 1;
  const scale = Math.min(1, 2400 / Math.max(nw, nh));
  const w = Math.max(2, Math.round(nw * scale));
  const h = Math.max(2, Math.round(nh * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  soften(ctx, canvas, softAmount(look));
  await yieldNow();
  const band = 512;
  for (let y = 0; y < h; y += band) {
    const bh = Math.min(band, h - y);
    const data = ctx.getImageData(0, y, w, bh);
    applyLookRange(data.data, look, 0, data.data.length);
    ctx.putImageData(data, 0, y);
    await yieldNow();
  }
  drawVignette(ctx, w, h, look.vignette || 0);
  drawGrain(ctx, w, h, grainAmount(look));
  drawLeak(ctx, look.leak, w, h);
  const glow = look.glow || 0;
  if (glow > 0) {
    const sw = Math.max(2, Math.round(w / 8));
    const sh = Math.max(2, Math.round(h / 8));
    const small = document.createElement("canvas");
    small.width = sw;
    small.height = sh;
    const sctx = small.getContext("2d");
    if (sctx) {
      sctx.drawImage(canvas, 0, 0, sw, sh);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = Math.min(1, glow);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(small, 0, 0, w, h);
      ctx.restore();
    }
  }
  if (stamp && stamp.on) {
    drawStampCfg(ctx, w, h, stamp, editorStampLines(stamp), false);
  }
  drawEditorSignature(ctx, w, h, stamp);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
}

// Draws one frame of the edited video. It uses the same look as the preview.
function drawEditorVideoFrame(canvas, ctx, source, look, stamp) {
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.filter = lookCss(look);
  ctx.drawImage(source, 0, 0, w, h);
  ctx.filter = "none";
  soften(ctx, canvas, look.soft || 0);
  drawVignette(ctx, w, h, look.vignette || 0);
  drawGrain(ctx, w, h, grainAmount(look));
  drawLeak(ctx, look.leak, w, h);
  if ((look.glow || 0) > 0) drawGlow(ctx, w, h, look.glow, canvas);
  if (stamp && stamp.on) drawStampCfg(ctx, w, h, stamp, editorStampLines(stamp), false);
  drawEditorSignature(ctx, w, h, stamp);
}

function drawEditorSignature(ctx, w, h, stamp) {
  if (!editorSig || !editorSig.on) return;
  const ds = stamp || editorStamp;
  const avoid =
    ds && ds.on && ds.pos === editorSig.pos
      ? { lines: editorStampLines(ds).length, scale: ds.scale || 1 }
      : null;
  drawSignatureCfg(
    ctx,
    w,
    h,
    { id: editorSig.id, pos: editorSig.pos, scale: editorSig.scale || 1, color: (ds && ds.color) || stampCfg.color },
    false,
    avoid
  );
}

// A video recorded on the phone can report no length until the player looks
// at its end. This asks for the length once, then puts the player back at 0.
async function editorVideoDuration(v) {
  if (isFinite(v.duration) && v.duration > 0) return v.duration;
  const dur = await new Promise((resolve) => {
    const done = () => {
      if (!isFinite(v.duration) || v.duration <= 0) return;
      cleanup();
      resolve(v.duration);
    };
    const cleanup = () => {
      v.removeEventListener("durationchange", done);
      v.removeEventListener("timeupdate", done);
      clearTimeout(timer);
    };
    const timer = setTimeout(() => {
      cleanup();
      resolve(isFinite(v.duration) && v.duration > 0 ? v.duration : 0);
    }, 4000);
    v.addEventListener("durationchange", done);
    v.addEventListener("timeupdate", done);
    try {
      v.currentTime = 1e7;
    } catch (e) {
      cleanup();
      resolve(0);
    }
  });
  if (dur > 0) {
    await new Promise((resolve) => {
      const back = () => {
        clearTimeout(t);
        resolve();
      };
      const t = setTimeout(back, 800);
      v.addEventListener("seeked", back, { once: true });
      try {
        v.currentTime = 0;
      } catch (e) {
        back();
      }
    });
  }
  return dur;
}

// Saves an edited video as a new video. The phone plays the video once and
// records the filtered frames, like the camera does for a normal video.
async function renderEditorVideo(item, look, stamp) {
  if (typeof MediaRecorder === "undefined") return null;
  const v = document.createElement("video");
  v.src = item.src;
  v.playsInline = true;
  v.preload = "auto";
  // Quiet playback lets the phone share the sound track with the recorder.
  v.muted = false;
  v.volume = 0.02;
  let outStream = null;
  let srcStream = null;
  try {
    await new Promise((resolve, reject) => {
      if (v.readyState >= 1) return resolve();
      v.addEventListener("loadedmetadata", resolve, { once: true });
      v.addEventListener("error", () => reject(new Error("load")), { once: true });
      setTimeout(() => reject(new Error("load")), 12000);
    });
    const dur = await editorVideoDuration(v);
    const vw = v.videoWidth || 0;
    const vh = v.videoHeight || 0;
    if (!isFinite(dur) || dur <= 0 || !vw || !vh) return null;
    // Keep the saved video close to 720p, so it saves at a good speed.
    const scale = Math.min(1, 1280 / Math.max(vw, vh));
    const w = Math.max(2, Math.round((vw * scale) / 2) * 2);
    const h = Math.max(2, Math.round((vh * scale) / 2) * 2);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx || typeof canvas.captureStream !== "function") return null;
    const fps = 30;
    outStream = canvas.captureStream(fps);
    if (!outStream.getVideoTracks()[0]) return null;
    // Keep the sound of the original video when the phone can share it.
    try {
      if (typeof v.captureStream === "function") {
        srcStream = v.captureStream();
        srcStream.getAudioTracks().forEach((t) => outStream.addTrack(t));
      }
    } catch (e) {
      srcStream = null;
    }
    const bits = clamp(Math.round(w * h * fps * 0.11), 1500000, 24000000);
    let recorder = null;
    for (const type of recorderTypes(outStream.getAudioTracks().length > 0)) {
      if (MediaRecorder.isTypeSupported && !MediaRecorder.isTypeSupported(type)) continue;
      try {
        recorder = new MediaRecorder(outStream, { mimeType: type, videoBitsPerSecond: bits });
        break;
      } catch (e) {
        recorder = null;
      }
    }
    if (!recorder) {
      try {
        recorder = new MediaRecorder(outStream);
      } catch (e) {
        return null;
      }
    }
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size) chunks.push(e.data);
    };
    const stopped = new Promise((resolve) => {
      recorder.onstop = () => resolve();
    });
    const type = String(recorder.mimeType || "video/webm").split(";")[0];

    drawEditorVideoFrame(canvas, ctx, v, look, stamp);
    recorder.start(500);
    let raf = 0;
    let finished = false;
    const draw = () => {
      if (finished) return;
      drawEditorVideoFrame(canvas, ctx, v, look, stamp);
      if (!v.ended) raf = requestAnimationFrame(draw);
    };
    const playDone = new Promise((resolve, reject) => {
      let timer = 0;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        cancelAnimationFrame(raf);
        drawEditorVideoFrame(canvas, ctx, v, look, stamp);
        try {
          if (recorder.state !== "inactive") recorder.stop();
        } catch (e) {
          // the recorder closed by itself
        }
        stopped.then(resolve);
      };
      timer = setTimeout(finish, dur * 1000 + 15000);
      v.addEventListener("ended", finish, { once: true });
      v.addEventListener("error", () => reject(new Error("play")), { once: true });
      // Some phones block sound until the video plays muted. Try again muted.
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(reject);
      });
      raf = requestAnimationFrame(draw);
    });
    await playDone;
    if (recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch (e) {}
    }
    await stopped;
    const blob = new Blob(chunks, { type });
    return blob.size > 0 ? blob : null;
  } catch (e) {
    return null;
  } finally {
    try {
      v.pause();
      v.removeAttribute("src");
      v.load();
    } catch (e) {}
    if (outStream) outStream.getTracks().forEach((t) => t.stop());
    if (srcStream) srcStream.getTracks().forEach((t) => t.stop());
  }
}

async function saveEditor() {
  if (editorBusy || !editorItem) return;
  editorBusy = true;
  const btn = $("saveEditor");
  if (btn) btn.textContent = "Saving…";
  const isVideo = editorItem.kind === "video";
  try {
    // The date fonts must be ready before the text goes on the picture.
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => {});
    }
    const item = editorItem;
    const look = editorLook || editorPreset.look;
    if (isVideo) {
      if (editorVideoEl) editorVideoEl.pause();
      const blob = await renderEditorVideo(item, look, editorStamp);
      if (!blob) {
        toast("Could not save the video");
        return;
      }
      const made = addItem("video", blob);
      closeEditor(true);
      if (autoSave) autoSaveItem(made);
      else toast("Filter saved as a new video to your gallery");
      return;
    }
    const blob = await renderEditorBlob(item, look, editorStamp);
    if (!blob) {
      toast("Could not save the photo");
      return;
    }
    const made = addItem("photo", blob);
    closeEditor(true);
    if (autoSave) autoSaveItem(made);
    else toast("Filter saved as a new photo to your gallery");
  } catch (e) {
    toast(isVideo ? "Could not save the video" : "Could not save the photo");
  } finally {
    if (btn) btn.textContent = "Save";
    editorBusy = false;
  }
}

/* ---------- photos from the phone ---------- */

let inputPick = null; // waiting for the hidden file input

function imageFileOk(f) {
  return (f.type && f.type.indexOf("image/") === 0) || /\.(jpe?g|png|webp|heic|heif|gif|bmp)$/i.test(f.name || "");
}

// In a browser the hidden file input opens the phone photo picker.
function pickWithInput(max) {
  if (!importInput) return Promise.resolve([]);
  return new Promise((resolve) => {
    inputPick = { resolve, max };
    importInput.value = "";
    importInput.click();
  });
}

function finishInputPick(files) {
  if (!inputPick) return;
  const pick = inputPick;
  inputPick = null;
  pick.resolve(Array.from(files || []).filter(imageFileOk).slice(0, pick.max));
}

// Turns one photo result from the native picker into a Blob.
async function mediaResultBlob(res) {
  if (!res) return null;
  const urls = [];
  if (res.webPath) urls.push(res.webPath);
  if (res.uri && res.uri !== res.webPath) urls.push(res.uri);
  for (const u of urls) {
    try {
      const r = await fetch(u);
      if (!r.ok) continue;
      const b = await r.blob();
      if (b.size > 0) return b;
    } catch (e) {
      // try the next address
    }
  }
  const raw = res.thumbnail || res.base64String || res.dataUrl;
  if (raw) {
    const src = String(raw).indexOf("data:") === 0 ? raw : `data:image/jpeg;base64,${raw}`;
    try {
      const b = await (await fetch(src)).blob();
      if (b.size > 0) return b;
    } catch (e) {
      // no data
    }
  }
  return null;
}

function pickerCancelled(err) {
  const text = `${(err && err.code) || ""} ${(err && err.message) || ""}`.toLowerCase();
  return text.indexOf("cancel") >= 0;
}

// Opens the phone photo gallery and returns up to max photos as Blobs.
// Inside the app the native picker is used, so photos from the camera app can
// be picked without a storage permission. In a browser the file input opens
// the phone photo picker.
async function pickPhonePhotos(max) {
  const Cam = plugin("Camera");
  if (Cam) {
    try {
      if (typeof Cam.chooseFromGallery === "function") {
        const res = await Cam.chooseFromGallery({
          mediaType: 0, // photos only
          allowMultipleSelection: max > 1,
          limit: max,
          quality: 95,
          correctOrientation: true,
        });
        const list = (res && res.results) || [];
        const blobs = [];
        for (const r of list) {
          if (r && r.type !== undefined && Number(r.type) !== 0) continue;
          const b = await mediaResultBlob(r);
          if (b) blobs.push(b);
          if (blobs.length >= max) break;
        }
        return blobs;
      }
      if (typeof Cam.getPhoto === "function") {
        // Older app builds offer getPhoto.
        const photo = await Cam.getPhoto({
          source: "PHOTOS",
          resultType: "dataUrl",
          quality: 95,
          correctOrientation: true,
          width: 2400,
          height: 2400,
        });
        const b = await mediaResultBlob(photo);
        return b ? [b] : [];
      }
    } catch (e) {
      if (pickerCancelled(e)) return [];
      // The native picker failed: use the file input below.
    }
  }
  const files = await pickWithInput(max);
  return files.map((f) => (f.type ? f : new Blob([f], { type: "image/jpeg" })));
}

// The Editor button on the camera screen and the Change button in the editor.
async function openEditorFromPhone() {
  if (editorPicking) return;
  editorPicking = true;
  try {
    const blobs = await pickPhonePhotos(1);
    if (!blobs.length) return;
    setEditorBlob(blobs[0]);
    showEditor();
  } finally {
    editorPicking = false;
  }
}

// The From phone button in the gallery adds photos to the gallery.
async function importFromPhone() {
  const blobs = await pickPhonePhotos(12);
  if (!blobs.length) return;
  for (const blob of blobs) {
    addItem("photo", blob);
    await yieldNow();
  }
  toast(blobs.length === 1 ? "Photo added from your phone" : `${blobs.length} photos added from your phone`);
}

function deleteItem() {
  const item = items.find((i) => i.id === openId);
  if (!item) return;
  if (item.src.startsWith("blob:")) URL.revokeObjectURL(item.src);
  items = items.filter((i) => i.id !== item.id);
  const hadDetail = !detail.hidden;
  hideDetail();
  if (hadDetail) dropBackState();
  renderItems();
  dbDelete(item.id);
}

/* ---------- sheets ---------- */

const sheets = [filterSheet, maker, settingsSheet];
let activeSheet = null;

function openSheet(el) {
  const replacing = activeSheet && activeSheet !== el;
  sheets.forEach((s) => {
    if (s !== el) {
      s.classList.remove("open");
      s.hidden = true;
    }
  });
  el.hidden = false;
  scrim.hidden = false;
  activeSheet = el;
  if (!replacing) pushBackState();
  requestAnimationFrame(() => {
    el.classList.add("open");
    scrim.classList.add("show");
  });
}

function closeSheet(el) {
  el.classList.remove("open");
  scrim.classList.remove("show");
  if (activeSheet === el) {
    activeSheet = null;
    dropBackState();
  }
  setTimeout(() => {
    el.hidden = true;
    if (!sheets.some((s) => s.classList.contains("open"))) scrim.hidden = true;
  }, 420);
}

/* ---------- the phone back button ---------- */

// The back button must take the user one step back, not out of the app.
let backDepth = 0;
let dropGuard = false;
let inPop = false;

function pushBackState() {
  if (isNative) return;
  try {
    backDepth += 1;
    history.pushState({ vc: backDepth }, "");
  } catch (e) {
    backDepth = Math.max(0, backDepth - 1);
  }
}

function dropBackState() {
  if (isNative || inPop || backDepth <= 0) return;
  backDepth -= 1;
  dropGuard = true;
  try {
    history.back();
  } catch (e) {
    dropGuard = false;
    backDepth += 1;
  }
}

// Closes the topmost menu. Answers true when it closed something.
function backLayers() {
  if (sigBoard && !sigBoard.hidden) {
    closeSigBoard(true);
    return true;
  }
  if (editorOpen) {
    closeEditor();
    return true;
  }
  if (!galleryModal.hidden) {
    if (!detail.hidden) closeDetailView();
    else if (selectMode) setSelectMode(false);
    else closeGalleryModal();
    return true;
  }
  if (!maker.hidden) {
    closeMaker(true);
    return true;
  }
  if (!filterSheet.hidden) {
    closeSheet(filterSheet);
    return true;
  }
  if (!settingsSheet.hidden) {
    closeSheet(settingsSheet);
    return true;
  }
  return false;
}

// The Android shell calls this for the hardware back button.
window.vcHandleBack = function () {
  return backLayers() ? "handled" : "exit";
};

window.addEventListener("popstate", () => {
  if (dropGuard) {
    dropGuard = false;
    return;
  }
  if (inPop) return;
  backDepth = Math.max(0, backDepth - 1);
  inPop = true;
  try {
    backLayers();
  } finally {
    inPop = false;
  }
});

function closeAllSheets() {
  sheets.forEach((s) => {
    if (!s.hidden) closeSheet(s);
  });
}

/* ---------- custom filter maker ---------- */

function openMaker(custom) {
  makerEditId = custom ? custom.id : null;
  presetBeforeMaker = preset;
  makerState = custom ? stateFromLook(custom.look) : defaultState();
  makerState.name = custom ? custom.name : "";
  customName.value = makerState.name;
  buildSliders();
  updateMaker();
  openSheet(maker);
}

function buildSliders() {
  makerSliders.innerHTML = "";
  CONTROLS.forEach((c) => {
    const row = document.createElement("div");
    row.className = "slider-row";

    const top = document.createElement("div");
    top.className = "slider-top";
    const label = document.createElement("span");
    label.textContent = c.label;
    const val = document.createElement("span");
    val.className = "val";
    val.id = `val-${c.key}`;
    val.textContent = c.fmt(makerState[c.key]);
    top.appendChild(label);
    top.appendChild(val);

    const input = document.createElement("input");
    input.type = "range";
    input.min = String(c.min);
    input.max = String(c.max);
    input.step = String(c.step);
    input.value = String(makerState[c.key]);
    input.setAttribute("aria-label", c.label);
    input.addEventListener("input", () => {
      makerState[c.key] = parseFloat(input.value);
      val.textContent = c.fmt(makerState[c.key]);
      scheduleMakerUpdate();
    });

    row.appendChild(top);
    row.appendChild(input);
    makerSliders.appendChild(row);
  });
}

function scheduleMakerUpdate() {
  if (makerFrame) return;
  makerFrame = requestAnimationFrame(() => {
    makerFrame = 0;
    updateMaker();
  });
}

function updateMaker() {
  const look = lookFromState(makerState);
  const css = lookCss(look);
  makerPreview.innerHTML = previewHtml(look, css);
  preset = { id: "maker", name: "Preview", css, look };
  applyPreviewFilter();
}

function closeMaker(cancel) {
  if (cancel) {
    preset = presetBeforeMaker || PRESETS[0];
    applyPreviewFilter();
  }
  closeSheet(maker);
}

function saveMaker() {
  const name = (customName.value || "").trim() || "My look";
  const look = lookFromState(makerState);
  const css = lookCss(look);

  if (makerEditId) {
    const found = customs.find((c) => c.id === makerEditId);
    if (found) {
      found.name = name;
      found.look = look;
      found.css = css;
      found.swatch = swatchFor(look);
    }
  } else {
    customs.push({
      id: `c-${Date.now().toString(36)}`,
      name,
      look,
      css,
      swatch: swatchFor(look),
    });
  }
  saveCustoms();
  buildFilterGrid();
  selectPreset(makerEditId || customs[customs.length - 1].id);
  closeSheet(maker);
  toast(`Saved "${name}"`);
}

function deleteCustom() {
  if (!preset.id.startsWith("c-")) return;
  customs = customs.filter((c) => c.id !== preset.id);
  saveCustoms();
  preset = PRESETS[0];
  buildFilterGrid();
  selectPreset(preset.id);
  toast("Filter deleted");
}

/* ---------- High graphic UI: sub menu options ---------- */

const GLASS_ACCENTS = {
  amber: { hex: "#ffb067", rgb: "255, 176, 103" },
  gold: { hex: "#ffd47a", rgb: "255, 212, 122" },
  rose: { hex: "#ff9dae", rgb: "255, 157, 174" },
  ice: { hex: "#9bd8ff", rgb: "155, 216, 255" },
};
const GLASS_TINTS = {
  warm: { hi: "56, 48, 42", lo: "20, 16, 14" },
  neutral: { hi: "46, 46, 49", lo: "17, 17, 19" },
  cool: { hi: "34, 45, 58", lo: "10, 15, 22" },
  rose: { hi: "58, 40, 47", lo: "21, 13, 17" },
};

function loadGlassCfg() {
  glassCfg = Object.assign({}, GLASS_DEFAULTS);
  try {
    const raw = JSON.parse(localStorage.getItem(GLASS_CFG_KEY) || "null");
    if (raw && typeof raw === "object") {
      glassCfg.clear = clamp(Number(raw.clear), 0, 100);
      glassCfg.fluid = clamp(Number(raw.fluid), 0, 100);
      glassCfg.shadow = clamp(Number(raw.shadow), 0, 100);
      glassCfg.shine = clamp(Number(raw.shine), 0, 100);
      if (["soft", "medium", "bright", "intense"].includes(raw.glow)) glassCfg.glow = raw.glow;
      if (["light", "medium", "strong", "extreme"].includes(raw.blur)) glassCfg.blur = raw.blur;
      if (Object.prototype.hasOwnProperty.call(GLASS_ACCENTS, raw.accent)) glassCfg.accent = raw.accent;
      if (Object.prototype.hasOwnProperty.call(GLASS_TINTS, raw.tint)) glassCfg.tint = raw.tint;
      glassCfg.float = raw.float !== false;
    }
  } catch (e) {
    // keep the default look
  }
  ["clear", "fluid", "shadow", "shine"].forEach((k) => {
    if (!isFinite(glassCfg[k])) glassCfg[k] = GLASS_DEFAULTS[k];
  });
}

function saveGlassCfg() {
  try {
    localStorage.setItem(GLASS_CFG_KEY, JSON.stringify(glassCfg));
  } catch (e) {
    // ignore
  }
}

function setGlassVar(name, value) {
  document.body.style.setProperty(name, value);
}

function setGlassSliderUI(input, label, value) {
  const v = Math.round(clamp(Number(value) || 0, 0, 100));
  if (input) {
    if (document.activeElement !== input) input.value = String(v);
    input.style.setProperty("--fill", `${v}%`);
  }
  if (label) label.textContent = `${v}%`;
}

function setGlassChipsUI(container, value) {
  if (!container) return;
  container.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b.dataset.val === value));
}

// Puts the sub menu values on the page. The CSS uses them for the glass look.
function applyGlassCfg() {
  const clear = clamp(Number(glassCfg.clear), 0, 100) / 100;
  const fluid = clamp(Number(glassCfg.fluid), 0, 100) / 100;
  const shadowPct = clamp(Number(glassCfg.shadow), 0, 100) / 100;
  const shinePct = clamp(Number(glassCfg.shine), 0, 100) / 100;
  const a = Math.max(0.08, 1 - clear * 0.9); // 0% solid, 100% almost clear
  setGlassVar("--glass-a", a.toFixed(3));
  setGlassVar("--glass-a-hi", Math.min(1, a + 0.1).toFixed(3));
  const lerp = (x, y) => x + (y - x) * fluid;
  setGlassVar("--g-fast", `${Math.round(lerp(340, 90))}ms`);
  setGlassVar("--g-med", `${Math.round(lerp(460, 140))}ms`);
  setGlassVar("--g-slow", `${Math.round(lerp(700, 240))}ms`);
  setGlassVar("--glass-in-dur", `${Math.round(lerp(1100, 360))}ms`);
  setGlassVar("--glass-float-dur", `${lerp(16, 2.5).toFixed(2)}s`);
  setGlassVar("--glass-float-y", `${lerp(-1, -10).toFixed(1)}px`);
  setGlassVar(
    "--g-spring",
    fluid < 0.34 ? "cubic-bezier(0.25, 1.05, 0.5, 1)" : fluid > 0.66 ? "cubic-bezier(0.22, 1.9, 0.36, 1)" : "cubic-bezier(0.26, 1.6, 0.46, 1)"
  );
  setGlassVar("--glass-blur", { light: "8px", medium: "20px", strong: "36px", extreme: "56px" }[glassCfg.blur] || "36px");
  const glow = { soft: 0.14, medium: 0.34, bright: 0.65, intense: 1 }[glassCfg.glow] || 0.34;
  setGlassVar("--glass-glow", String(glow));
  setGlassVar("--glass-glow-strong", String(Math.min(1, glow * 1.7)));
  setGlassVar("--glass-shadow", (0.08 + shadowPct * 0.8).toFixed(2));
  setGlassVar("--glass-shadow-soft", (0.03 + shadowPct * 0.42).toFixed(2));
  setGlassVar("--glass-shine", (0.06 + shinePct * 0.84).toFixed(2));
  setGlassVar("--glass-edge", (0.05 + shinePct * 0.4).toFixed(2));
  const accent = GLASS_ACCENTS[glassCfg.accent] || GLASS_ACCENTS.amber;
  setGlassVar("--glass-accent", accent.hex);
  setGlassVar("--glass-glow-rgb", accent.rgb);
  const tint = GLASS_TINTS[glassCfg.tint] || GLASS_TINTS.warm;
  setGlassVar("--glass-tint-hi-rgb", tint.hi);
  setGlassVar("--glass-tint-lo-rgb", tint.lo);
  document.body.classList.toggle("glass-still", !glassCfg.float);

  setGlassSliderUI(glassClear, glassClearVal, glassCfg.clear);
  setGlassSliderUI(glassFluid, glassFluidVal, glassCfg.fluid);
  setGlassSliderUI(glassShadow, glassShadowVal, glassCfg.shadow);
  setGlassSliderUI(glassShine, glassShineVal, glassCfg.shine);
  setGlassChipsUI(glassGlowChips, glassCfg.glow);
  setGlassChipsUI(glassAccentChips, glassCfg.accent);
  setGlassChipsUI(glassTintChips, glassCfg.tint);
  setGlassChipsUI(glassBlurChips, glassCfg.blur);
  if (glassFloatToggle) {
    glassFloatToggle.classList.toggle("on", glassCfg.float);
    glassFloatToggle.setAttribute("aria-checked", String(glassCfg.float));
  }
}

function setGlassCustomOpen(open) {
  if (!glassCustom || !glassCustomBtn) return;
  glassCustom.hidden = !open;
  glassCustomBtn.classList.toggle("open", open);
  glassCustomBtn.setAttribute("aria-expanded", String(open));
}

/* ---------- events ---------- */

flipBtn.addEventListener("click", flipCamera);

filtersBtn.addEventListener("click", () => {
  buildFilterGrid();
  openSheet(filterSheet);
});

addFilterBtn.addEventListener("click", () => openMaker(null));

flashBtn.addEventListener("click", () => {
  flashOn = !flashOn;
  flashBtn.classList.toggle("on", flashOn);
  flashBtn.setAttribute("aria-pressed", String(flashOn));
  try {
    localStorage.setItem(FLASH_KEY, flashOn ? "1" : "0");
  } catch (e) {
    // ignore
  }
  if (!flashOn) setTorch(false);
  toast(flashOn ? (torchSupported ? "Flash on" : "Flash on: screen light") : "Flash off");
});

settingsBtn.addEventListener("click", () => {
  updateQualityUI();
  updateMicRow();
  openSheet(settingsSheet);
  casinoEnter();
});
$("closeFilters").addEventListener("click", () => closeSheet(filterSheet));
$("closeMaker").addEventListener("click", () => closeMaker(true));
$("closeSettings").addEventListener("click", () => closeSheet(settingsSheet));
scrim.addEventListener("click", () => {
  if (!maker.hidden) closeMaker(true);
  else closeAllSheets();
});

$("resetMaker").addEventListener("click", () => {
  makerState = defaultState();
  customName.value = "";
  buildSliders();
  updateMaker();
});
$("saveMaker").addEventListener("click", saveMaker);
editCustomBtn.addEventListener("click", () => {
  const custom = customs.find((c) => c.id === preset.id);
  if (custom) openMaker(custom);
});
deleteCustomBtn.addEventListener("click", deleteCustom);

autoSaveToggle.addEventListener("click", () => {
  autoSave = !autoSave;
  autoSaveToggle.classList.toggle("on", autoSave);
  autoSaveToggle.setAttribute("aria-checked", String(autoSave));
  try {
    localStorage.setItem(AUTOSAVE_KEY, autoSave ? "1" : "0");
  } catch (e) {
    // ignore
  }
});

stampToggle.addEventListener("click", () => {
  stampOn = !stampOn;
  stampToggle.classList.toggle("on", stampOn);
  stampToggle.setAttribute("aria-checked", String(stampOn));
  stampPreview.classList.toggle("hidden", !stampOn);
  paintSigPreview();
});

if (sigToggle) {
  sigToggle.addEventListener("click", () => {
    if (!sigOn && !activeSignature()) {
      toast("Draw a signature first");
      return;
    }
    sigOn = !sigOn;
    saveSigState();
    updateSigUI();
  });
}

if (newSigBtn) newSigBtn.addEventListener("click", openSigBoard);
if (closeSigBoardBtn) closeSigBoardBtn.addEventListener("click", () => closeSigBoard());
if (sigCancel) sigCancel.addEventListener("click", () => closeSigBoard());
if (sigBoard) {
  sigBoard.addEventListener("click", (e) => {
    if (e.target === sigBoard) closeSigBoard();
  });
}
if (sigClear) sigClear.addEventListener("click", clearSigPad);
if (sigSave) sigSave.addEventListener("click", saveSigFromBoard);
if (sigPad) {
  const endSigDraw = () => {
    sigDrawing = false;
    sigLast = null;
  };
  sigPad.addEventListener("pointerdown", (e) => {
    initSigPad();
    const ctx = sigPad.getContext("2d");
    if (!ctx) return;
    e.preventDefault();
    sigDrawing = true;
    sigHasInk = true;
    const p = sigPoint(e);
    sigLast = p;
    try {
      sigPad.setPointerCapture(e.pointerId);
    } catch (err) {
      // older browsers keep the pointer on the canvas anyway
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
    ctx.fill();
  });
  sigPad.addEventListener("pointermove", (e) => {
    if (!sigDrawing || !sigLast) return;
    e.preventDefault();
    const ctx = sigPad.getContext("2d");
    if (!ctx) return;
    const p = sigPoint(e);
    ctx.beginPath();
    ctx.moveTo(sigLast.x, sigLast.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    sigLast = p;
  });
  sigPad.addEventListener("pointerup", endSigDraw);
  sigPad.addEventListener("pointercancel", endSigDraw);
}

if (edSigToggle) {
  edSigToggle.addEventListener("click", () => {
    if (!editorSig) return;
    if (!signatures.length) {
      toast("Draw a signature in Settings first");
      return;
    }
    editorSig.on = !editorSig.on;
    renderEditorDateUI();
  });
}

if (sigScale) {
  sigScale.addEventListener("input", () => {
    sigCfg.scale = clamp(parseFloat(sigScale.value) || 1, 0.5, 2);
    saveSigState();
    if (sigScaleVal) sigScaleVal.textContent = `${sigCfg.scale.toFixed(1)}×`;
    paintSigPreview();
  });
}

if (edSigScale) {
  edSigScale.addEventListener("input", () => {
    if (!editorSig) return;
    editorSig.scale = clamp(parseFloat(edSigScale.value) || 1, 0.5, 2);
    if (edSigScaleVal) edSigScaleVal.textContent = `${editorSig.scale.toFixed(1)}×`;
    paintEditorStamp();
  });
}

// The date and time pattern is saved as you type. The stamp shows the result
// at once, on one line or on two.
dateFmtInput.addEventListener("input", () => {
  dateFormat = dateFmtInput.value.slice(0, 40);
  renderStampText();
  markFmtChips(datePresetChips, dateFormat, dateFormat2);
  markFmtChips(savedFmtChips, dateFormat, dateFormat2);
  try {
    localStorage.setItem(DATE_KEY, dateFormat);
  } catch (e) {
    // ignore
  }
});

if (dateFmt2Input) {
  dateFmt2Input.addEventListener("input", () => {
    dateFormat2 = dateFmt2Input.value.slice(0, 40);
    renderStampText();
    markFmtChips(datePresetChips, dateFormat, dateFormat2);
    markFmtChips(savedFmtChips, dateFormat, dateFormat2);
    try {
      localStorage.setItem(DATE2_KEY, dateFormat2);
    } catch (e) {
      // ignore
    }
  });
}

if (saveDateFmtBtn) saveDateFmtBtn.addEventListener("click", saveDateFormat);
if (dateFmtName) {
  dateFmtName.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveDateFormat();
    }
  });
}

if (glassToggle) {
  glassToggle.addEventListener("click", () => {
    glassOn = !glassOn;
    document.body.classList.toggle("glass", glassOn);
    glassToggle.classList.toggle("on", glassOn);
    glassToggle.setAttribute("aria-checked", String(glassOn));
    try {
      localStorage.setItem(GLASS_KEY, glassOn ? "1" : "0");
    } catch (e) {
      // ignore
    }
    applyGlassCfg();
    setGlassCustomOpen(glassOn);
    toast(glassOn ? "High graphic UI on" : "High graphic UI off");
  });
}

if (glassCustomBtn) {
  glassCustomBtn.addEventListener("click", () => setGlassCustomOpen(glassCustom ? glassCustom.hidden : false));
}

function bindGlassSlider(input, key) {
  if (!input) return;
  input.addEventListener("input", () => {
    glassCfg[key] = clamp(parseFloat(input.value) || 0, 0, 100);
    saveGlassCfg();
    applyGlassCfg();
  });
}
bindGlassSlider(glassClear, "clear");
bindGlassSlider(glassFluid, "fluid");
bindGlassSlider(glassShadow, "shadow");
bindGlassSlider(glassShine, "shine");

[[glassGlowChips, "glow"], [glassAccentChips, "accent"], [glassTintChips, "tint"], [glassBlurChips, "blur"]].forEach(([container, key]) => {
  if (!container) return;
  container.addEventListener("click", (e) => {
    const b = e.target.closest ? e.target.closest(".chip") : null;
    if (!b || !b.dataset.val) return;
    glassCfg[key] = b.dataset.val;
    saveGlassCfg();
    applyGlassCfg();
  });
});

if (glassFloatToggle) {
  glassFloatToggle.addEventListener("click", () => {
    glassCfg.float = !glassCfg.float;
    saveGlassCfg();
    applyGlassCfg();
  });
}

if (glassResetBtn) {
  glassResetBtn.addEventListener("click", () => {
    glassCfg = Object.assign({}, GLASS_DEFAULTS);
    saveGlassCfg();
    applyGlassCfg();
    toast("Glass look reset");
  });
}

if (stampScale) {
  stampScale.addEventListener("input", () => {
    stampCfg.scale = clamp(parseFloat(stampScale.value) || 1, 0.6, 2.4);
    saveStampCfg();
    applyStampCfg();
  });
}

if (zoomSlider) {
  zoomSlider.addEventListener("input", () => {
    setZoom(parseFloat(zoomSlider.value));
  });
}

if (stampColor) {
  stampColor.addEventListener("input", () => {
    stampCfg.color = stampColor.value;
    saveStampCfg();
    applyStampCfg();
  });
}

if (softSlider) {
  softSlider.addEventListener("input", () => {
    softScale = clamp(parseFloat(softSlider.value), 0, 2);
    try { localStorage.setItem("vc.softscale", String(softScale)); } catch (e) {}
    applyPreviewFilter();
    updateSoftUI();
  });
}
video.addEventListener("loadedmetadata", applyPreviewFilter);

// Tap for a photo. Hold to start a video. A tap while recording stops it.
function pressShutter() {
  if (rec) {
    stopRecording();
    return;
  }
  if (shutter.disabled) return;
  clickAudio(); // unlock the sound while the finger is on the button
  buzz(8);
  holdTimer = setTimeout(() => {
    holdTimer = null;
    startRecording();
    if (navigator.vibrate) navigator.vibrate(18);
  }, HOLD_MS);
}

function releaseShutter() {
  if (rec) return; // letting go keeps the video running
  if (holdTimer) {
    clearTimeout(holdTimer);
    holdTimer = null;
    takePhoto();
  }
}

shutter.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  pressShutter();
});
// A phone that blocks vibration still gets the sound.
shutter.addEventListener("click", () => {
  clickAudio();
});
shutter.addEventListener("pointerup", releaseShutter);
shutter.addEventListener("pointercancel", releaseShutter);
shutter.addEventListener("pointerleave", () => {
  if (holdTimer) {
    clearTimeout(holdTimer);
    holdTimer = null;
  }
});
shutter.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (rec) stopRecording();
    else takePhoto();
  }
});

// Swipe up or down on the camera view to switch between rear and selfie camera.
// Two fingers pinch to zoom.
const touches = new Map();
let pinchStart = null;

stage.addEventListener("pointerdown", (e) => {
  if (rec) return;
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (touches.size === 2) {
    const [a, b] = [...touches.values()];
    pinchStart = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, zoom: zoomTarget };
    swipeStart = null;
  } else if (touches.size === 1) {
    swipeStart = { x: e.clientX, y: e.clientY };
  }
});
stage.addEventListener("pointermove", (e) => {
  if (!touches.has(e.pointerId)) return;
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinchStart && touches.size >= 2) {
    const [a, b] = [...touches.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    setZoom(pinchStart.zoom * (d / pinchStart.dist));
    e.preventDefault();
  }
});
stage.addEventListener("pointerup", (e) => {
  touches.delete(e.pointerId);
  if (touches.size < 2) pinchStart = null;
  if (!swipeStart) return;
  const dx = e.clientX - swipeStart.x;
  const dy = e.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx) * 1.5) flipCamera();
});
stage.addEventListener("pointercancel", (e) => {
  touches.delete(e.pointerId);
  pinchStart = null;
  swipeStart = null;
});

galleryBtn.addEventListener("click", openGallery);
closeGallery.addEventListener("click", closeGalleryModal);
// Keep the page still while a long-press drag picks tiles on a touch screen.
grid.addEventListener("touchmove", (e) => {
  if (dragSel.active) e.preventDefault();
}, { passive: false });
if (selectAllBtn) selectAllBtn.addEventListener("click", selectAllItems);
if (selectBtn) selectBtn.addEventListener("click", () => setSelectMode(!selectMode));
if (selEditBtn) selEditBtn.addEventListener("click", editSelected);
if (selDeleteBtn) selDeleteBtn.addEventListener("click", requestDeleteSelected);
if (selCancelBtn) selCancelBtn.addEventListener("click", () => setSelectMode(false));
backBtn.addEventListener("click", closeDetailView);
prevBtn.addEventListener("click", () => stepItem(-1));
nextBtn.addEventListener("click", () => stepItem(1));
deleteBtn.addEventListener("click", deleteItem);
const detailEditBtn = $("detailEditBtn");
if (detailEditBtn) detailEditBtn.addEventListener("click", editOpenItem);
$("editorBtn").addEventListener("click", openEditorFromPhone);
$("editorPickBtn").addEventListener("click", openEditorFromPhone);
$("importBtn").addEventListener("click", importFromPhone);
if (edTabLook) edTabLook.addEventListener("click", () => showEditorTab("look"));
if (edTabDate) edTabDate.addEventListener("click", () => showEditorTab("date"));

if (edStampToggle) {
  edStampToggle.addEventListener("click", () => {
    if (!editorStamp) return;
    editorStamp.on = !editorStamp.on;
    edStampToggle.classList.toggle("on", editorStamp.on);
    edStampToggle.setAttribute("aria-checked", String(editorStamp.on));
    paintEditorStamp();
  });
}

if (edDateFmt) {
  edDateFmt.addEventListener("input", () => {
    if (!editorStamp) return;
    editorStamp.fmt = edDateFmt.value.slice(0, 40);
    markFmtChips(edDateChips, editorStamp.fmt, editorStamp.fmt2);
    markFmtChips(edSavedChips, editorStamp.fmt, editorStamp.fmt2);
    paintEditorStamp();
  });
}

if (edDateFmt2) {
  edDateFmt2.addEventListener("input", () => {
    if (!editorStamp) return;
    editorStamp.fmt2 = edDateFmt2.value.slice(0, 40);
    markFmtChips(edDateChips, editorStamp.fmt, editorStamp.fmt2);
    markFmtChips(edSavedChips, editorStamp.fmt, editorStamp.fmt2);
    paintEditorStamp();
  });
}

if (edStampColor) {
  edStampColor.addEventListener("input", () => {
    if (!editorStamp) return;
    editorStamp.color = edStampColor.value;
    renderEditorDateUI();
  });
}

if (edStampScale) {
  edStampScale.addEventListener("input", () => {
    if (!editorStamp) return;
    editorStamp.scale = clamp(parseFloat(edStampScale.value) || 1, 0.6, 2.4);
    if (edStampScaleVal) edStampScaleVal.textContent = `${editorStamp.scale.toFixed(1)}×`;
    paintEditorStamp();
  });
}

window.addEventListener("resize", paintEditorStamp);
window.addEventListener("resize", paintSigPreview);

if (importInput) {
  importInput.addEventListener("change", () => finishInputPick(importInput.files));
  importInput.addEventListener("cancel", () => finishInputPick([]));
}
$("closeEditor").addEventListener("click", closeEditor);
$("saveEditor").addEventListener("click", saveEditor);
if (micBtn) {
  micBtn.addEventListener("click", async () => {
    const ok = await askMicPermission();
    if (ok) {
      const t = await getMic();
      toast(t ? "Sound is on" : "Microphone did not start");
    } else if (isNative) {
      toast("Turn Microphone on in Settings", 3500);
      openMicSettings();
    }
    updateMicRow();
  });
}

/* Big picture: pinch to zoom, drag to move, swipe for the next picture. */
const view = { scale: 1, x: 0, y: 0 };
const viewPointers = new Map();
let viewPinch = null;
let viewDrag = null;
let viewTapAt = 0;
let viewTapX = 0;

function viewEl() {
  return detailMedia.querySelector("img, video");
}

// The size the picture shows at scale 1, inside the media box.
function viewSize() {
  const el = viewEl();
  const r = detailMedia.getBoundingClientRect();
  const nw = (el && (el.naturalWidth || el.videoWidth)) || r.width || 1;
  const nh = (el && (el.naturalHeight || el.videoHeight)) || r.height || 1;
  const f = Math.min(r.width / nw, r.height / nh) || 1;
  return { w: nw * f, h: nh * f, rw: r.width, rh: r.height };
}

function clampViewPan() {
  const s = viewSize();
  const maxX = Math.max(0, (s.w * view.scale - s.rw) / 2);
  const maxY = Math.max(0, (s.h * view.scale - s.rh) / 2);
  view.x = clamp(view.x, -maxX, maxX);
  view.y = clamp(view.y, -maxY, maxY);
}

function paintView(smooth) {
  const el = viewEl();
  if (!el) return;
  el.style.transition = smooth ? "transform 180ms ease-out" : "none";
  el.style.transform = `translate3d(${view.x.toFixed(1)}px, ${view.y.toFixed(1)}px, 0) scale(${view.scale.toFixed(3)})`;
}

function resetView() {
  view.scale = 1;
  view.x = 0;
  view.y = 0;
  viewPointers.clear();
  viewPinch = null;
  viewDrag = null;
  paintView(false);
}

function zoomViewAt(scale, cx, cy) {
  const next = clamp(scale, 1, 6);
  const k = next / view.scale;
  view.x = cx - (cx - view.x) * k;
  view.y = cy - (cy - view.y) * k;
  view.scale = next;
  clampViewPan();
  paintView(true);
}

detailMedia.addEventListener("pointerdown", (e) => {
  if (!viewEl()) return;
  viewPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try {
    detailMedia.setPointerCapture(e.pointerId);
  } catch (err) {
    // older browsers keep the pointer on the element anyway
  }
  if (viewPointers.size === 2) {
    const [a, b] = [...viewPointers.values()];
    viewPinch = {
      dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      scale: view.scale,
      x: view.x,
      y: view.y,
    };
    viewDrag = null;
  } else if (viewPointers.size === 1) {
    viewDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: view.x, sy: view.y, scale: view.scale, moved: 0 };
  }
  e.preventDefault();
});

detailMedia.addEventListener("pointermove", (e) => {
  if (!viewPointers.has(e.pointerId)) return;
  viewPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (viewPinch && viewPointers.size >= 2) {
    const [a, b] = [...viewPointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    const s = clamp(viewPinch.scale * (d / viewPinch.dist), 1, 6);
    const k = s / viewPinch.scale;
    const r = detailMedia.getBoundingClientRect();
    const cx = (a.x + b.x) / 2 - r.left - r.width / 2;
    const cy = (a.y + b.y) / 2 - r.top - r.height / 2;
    view.scale = s;
    view.x = cx - (cx - viewPinch.x) * k;
    view.y = cy - (cy - viewPinch.y) * k;
    clampViewPan();
    paintView(false);
    e.preventDefault();
    return;
  }
  if (!viewDrag || viewDrag.id !== e.pointerId) return;
  const dx = e.clientX - viewDrag.x;
  const dy = e.clientY - viewDrag.y;
  viewDrag.moved = Math.max(viewDrag.moved, Math.hypot(dx, dy));
  if (viewDrag.scale > 1.02) {
    view.x = viewDrag.sx + dx;
    view.y = viewDrag.sy + dy;
    clampViewPan();
    paintView(false);
  }
});

function endViewPointer(e) {
  if (!viewPointers.has(e.pointerId)) return;
  viewPointers.delete(e.pointerId);
  if (viewPointers.size < 2) viewPinch = null;
  const drag = viewDrag;
  if (drag && drag.id === e.pointerId) viewDrag = null;
  if (!drag) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  if (drag.moved < 12) {
    // One tap does nothing. Two taps zoom in, then back out.
    const now = Date.now();
    if (now - viewTapAt < 320 && Math.abs(e.clientX - viewTapX) < 40) {
      viewTapAt = 0;
      if (view.scale > 1.02) {
        view.scale = 1;
        view.x = 0;
        view.y = 0;
        paintView(true);
      } else {
        const r = detailMedia.getBoundingClientRect();
        zoomViewAt(2.5, e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
      }
      return;
    }
    viewTapAt = now;
    viewTapX = e.clientX;
    return;
  }
  if (drag.scale > 1.02 || view.scale > 1.02) {
    if (view.scale <= 1.02) {
      view.scale = 1;
      view.x = 0;
      view.y = 0;
      paintView(true);
    }
    return;
  }
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) stepItem(dx < 0 ? 1 : -1);
}

detailMedia.addEventListener("pointerup", endViewPointer);
detailMedia.addEventListener("pointercancel", (e) => {
  viewPointers.delete(e.pointerId);
  viewPinch = null;
  viewDrag = null;
});

// Save opens the phone share sheet, so the file can go to the gallery.
// Without share support the plain download link is used instead.
saveBtn.addEventListener("click", async (event) => {
  const item = items.find((i) => i.id === openId);
  if (!item) return;

  if (isNative) {
    event.preventDefault();
    saveBtn.textContent = "Saving…";
    const saved = await saveToGallery(item);
    saveBtn.textContent = "Save";
    saveHint.textContent = saved ? "Saved to your gallery." : "Could not save to the gallery.";
    return;
  }

  const file = await itemFile(item);
  if (!file || !navigator.canShare || !navigator.canShare({ files: [file] })) return;
  event.preventDefault();
  try {
    await navigator.share({ files: [file], title: "Nostacam" });
  } catch (err) {
    if (!err || err.name !== "AbortError") window.location.href = item.src;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (editorOpen) closeEditor();
  else if (!galleryModal.hidden) closeGalleryModal();
  else if (!maker.hidden) closeMaker(true);
  else closeAllSheets();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (rec) stopRecording();
    return;
  }
  // Back from another app: start again if the phone closed the camera.
  if (!stream || !track || track.readyState === "ended") startCamera(true);
  // Back from Settings: pick up the microphone if it is on now.
  if (!audioTrack || audioTrack.readyState !== "live") {
    if (!micDenied) getMic();
  }
  updateMicRow();
});

window.addEventListener("resize", applyPreviewFilter);

function setDeviceLandscape(land) {
  if (rec) return; // the recorded video keeps the turn it started with
  if (land === deviceLandscape) return;
  deviceLandscape = land;
  document.body.classList.toggle("device-landscape", deviceLandscape);
  applyPreviewFilter();
  paintSigPreview();
}

function updateOrientationFromSensors() {
  const byGamma = Math.abs(lastGamma) > 40;
  const wo = Math.abs(Number(window.orientation) || 0);
  const byWindow = wo === 90 || wo === 270;
  let byScreen = false;
  try {
    byScreen = !!(screen.orientation && String(screen.orientation.type).indexOf("landscape") === 0);
  } catch (e) {}
  setDeviceLandscape(byGamma || byWindow || byScreen);
}

function onDeviceOrientation(e) {
  lastGamma = typeof e.gamma === "number" ? e.gamma : 0;
  updateOrientationFromSensors();
}

window.addEventListener("deviceorientation", onDeviceOrientation);
window.addEventListener("deviceorientationabsolute", onDeviceOrientation);
window.addEventListener("orientationchange", () => {
  setTimeout(updateOrientationFromSensors, 80);
  applyPreviewFilter();
});

/* ---------- init ---------- */

try {
  dateFormat = localStorage.getItem(DATE_KEY) || DEFAULT_DATE_FMT;
} catch (e) {
  dateFormat = DEFAULT_DATE_FMT;
}
try {
  dateFormat2 = localStorage.getItem(DATE2_KEY) || "";
} catch (e) {
  dateFormat2 = "";
}
try {
  softScale = parseFloat(localStorage.getItem("vc.softscale")) || 1;
} catch (e) {
  softScale = 1;
}
softScale = clamp(softScale, 0, 2);
dateFmtInput.value = dateFormat;
if (dateFmt2Input) dateFmt2Input.value = dateFormat2;
try {
  const savedStamp = JSON.parse(localStorage.getItem(STAMP_KEY) || "null");
  if (savedStamp && typeof savedStamp === "object") stampCfg = Object.assign(stampCfg, savedStamp);
} catch (e) {
  // keep the default look
}
if (!STAMP_FONTS.some((f) => f.id === stampCfg.font)) stampCfg.font = "term";
if (!STAMP_POS.some((p) => p.id === stampCfg.pos)) stampCfg.pos = "br";
stampCfg.scale = clamp(parseFloat(stampCfg.scale) || 1, 0.6, 2.4);
signatures = loadSignatures();
try {
  activeSigId = localStorage.getItem(SIG_ACTIVE_KEY) || "";
} catch (e) {
  activeSigId = "";
}
if (!activeSigId || !signatures.some((s) => s.id === activeSigId)) {
  activeSigId = signatures[0] ? signatures[0].id : "";
}
try {
  sigOn = localStorage.getItem(SIG_ON_KEY) === "1";
} catch (e) {
  sigOn = false;
}
try {
  const savedSigCfg = JSON.parse(localStorage.getItem(SIG_CFG_KEY) || "null");
  if (savedSigCfg && typeof savedSigCfg === "object") sigCfg = Object.assign(sigCfg, savedSigCfg);
} catch (e) {
  // keep the default spot
}
if (!STAMP_POS.some((p) => p.id === sigCfg.pos)) sigCfg.pos = "bl";
sigCfg.scale = clamp(parseFloat(sigCfg.scale) || 1, 0.5, 2);
loadAllSigImages();
savedFmts = loadSavedFmts();
applyStampCfg();
updateSigUI();
refreshDateChips();
buildEditorSliders();
if (document.fonts && document.fonts.load) {
  STAMP_FONTS.forEach((f) => {
    document.fonts.load(`700 20px ${f.stack}`).catch(() => {});
  });
}
setInterval(() => {
  renderStampText();
  if (editorOpen) paintEditorStamp();
}, 20000);

loadGlassCfg();
try {
  glassOn = localStorage.getItem(GLASS_KEY) === "1";
} catch (e) {
  glassOn = false;
}
document.body.classList.toggle("glass", glassOn);
if (glassToggle) {
  glassToggle.classList.toggle("on", glassOn);
  glassToggle.setAttribute("aria-checked", String(glassOn));
}
applyGlassCfg();
setGlassCustomOpen(false);

customs = loadCustoms();
try {
  const savedQuality = JSON.parse(localStorage.getItem(QUALITY_KEY) || "null");
  if (savedQuality && typeof savedQuality === "object") quality = Object.assign(quality, savedQuality);
} catch (e) {
  quality = { photo: "", video: 720, fps: 30 };
}
try {
  autoSave = localStorage.getItem(AUTOSAVE_KEY) !== "0";
} catch (e) {
  autoSave = true;
}
autoSaveToggle.classList.toggle("on", autoSave);
autoSaveToggle.setAttribute("aria-checked", String(autoSave));
try {
  flashOn = localStorage.getItem(FLASH_KEY) === "1";
} catch (e) {
  flashOn = false;
}
flashBtn.classList.toggle("on", flashOn);
flashBtn.setAttribute("aria-pressed", String(flashOn));
if (!isNative) autoSaveSub.textContent = "Every photo and video downloads straight away.";

let savedPresetId = null;
try {
  savedPresetId = localStorage.getItem(PRESET_KEY);
} catch (e) {
  savedPresetId = null;
}
preset = allPresets().find((p) => p.id === savedPresetId) || PRESETS[0];

buildFilterGrid();
selectPreset(preset.id);
applyPreviewFilter();
updateQualityUI();
updateSoftUI();
shutter.disabled = true;

// The camera starts by itself. The first run asks for permission.
startCamera();

loadSaved().then(renderItems);

if (isNative) saveHint.textContent = "Save puts the file straight in your phone gallery.";

// Let the phone install the app and open it without a network.
if (!isNative && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
/* ---------- editor casino: fake-money games for fun ---------- */

const CASINO_KEY = "vc.casino";
const CASINO_REFILL_AT = 100;
const CASINO_REFILL_AMOUNT = 500;
// Higher bets unlock when the highest fake balance reaches the listed amount.
const CASINO_BET_TIERS = [
  { v: 10, at: 0 },
  { v: 25, at: 0 },
  { v: 50, at: 0 },
  { v: 100, at: 0 },
  { v: 250, at: 0 },
  { v: 500, at: 1500 },
  { v: 1000, at: 3000 },
  { v: 2500, at: 7500 },
  { v: 5000, at: 15000 },
  { v: 10000, at: 30000 },
  { v: 25000, at: 75000 },
  { v: 50000, at: 150000 },
  { v: 100000, at: 300000 },
];
const CASINO_BETS = CASINO_BET_TIERS.map((t) => t.v);
const casinoState = { balance: 1000, bet: 25, sound: true, best: 1000 };

function casinoTierUnlocked(tier) {
  return casinoState.best >= tier.at;
}

function casinoTierFor(v) {
  return CASINO_BET_TIERS.find((t) => t.v === v) || null;
}

function casinoUnlockedTiers() {
  return CASINO_BET_TIERS.filter(casinoTierUnlocked);
}

function loadCasinoState() {
  try {
    const raw = localStorage.getItem(CASINO_KEY);
    if (!raw) return;
    const o = JSON.parse(raw);
    if (!o || typeof o !== "object") return;
    if (Number.isFinite(o.balance)) casinoState.balance = Math.max(0, Math.floor(o.balance));
    if (Number.isFinite(o.best)) casinoState.best = Math.max(0, Math.floor(o.best));
    if (casinoState.best < casinoState.balance) casinoState.best = casinoState.balance;
    const tier = casinoTierFor(o.bet);
    if (tier && casinoTierUnlocked(tier)) casinoState.bet = o.bet;
    if (typeof o.sound === "boolean") casinoState.sound = o.sound;
  } catch (e) {
    // keep the starting fake balance
  }
}

function saveCasinoState() {
  try {
    localStorage.setItem(CASINO_KEY, JSON.stringify(casinoState));
  } catch (e) {
    // ignore
  }
}

const casinoWalletEl = $("casinoWallet");
const casinoBalanceEl = $("casinoBalance");
const casinoSoundBtn = $("casinoSoundBtn");
const casinoRefillBtn = $("casinoRefillBtn");
const casinoPlayBtn = $("casinoPlayBtn");
const casinoBetsEl = $("casinoBets");
const casinoBurstEl = $("casinoBurst");
const cgTabSlots = $("cgTabSlots");
const cgTabRoulette = $("cgTabRoulette");
const cgTabFlip = $("cgTabFlip");
const slotBannerEl = $("slotBanner");
const slotMachineEl = $("slotMachine");
const slotResultEl = $("slotResult");
const slotReelEls = [$("slotReel0"), $("slotReel1"), $("slotReel2")];
const rouletteWheelEl = $("rouletteWheel");
const rouletteResultEl = $("rouletteResult");
const rouletteMsgEl = $("rouletteMsg");
const rouletteTableEl = $("rouletteTable");
const rouletteOutsideEl = $("rouletteOutside");
const flipCoinEl = $("flipCoin");
const flipChoiceEl = $("flipChoice");
const flipResultEl = $("flipResult");
const cgTabBlackjack = $("cgTabBlackjack");
const cgTabDice = $("cgTabDice");
const bjDealerHandEl = $("bjDealerHand");
const bjPlayerHandEl = $("bjPlayerHand");
const bjDealerScoreEl = $("bjDealerScore");
const bjPlayerScoreEl = $("bjPlayerScore");
const bjHitBtn = $("bjHitBtn");
const bjStandBtn = $("bjStandBtn");
const bjResultEl = $("bjResult");
const diceOneEl = $("diceOne");
const diceTwoEl = $("diceTwo");
const diceTotalEl = $("diceTotal");
const diceResultEl = $("diceResult");
const dicePicksEl = $("dicePicks");

let casinoGame = "slots";
let casinoBusy = false;
let casinoBet = casinoState.bet;
let casinoBalanceRaf = 0;
let slotTickTimer = 0;
let casinoAudioCtx = null;
let slotBannerTimer = 0;
let flipTimer = 0;
let bjTimer = 0;
let diceTickTimer = 0;
let diceDoneTimer = 0;

/* sounds, made in the browser so the game works offline */
function casinoTone(freq, dur, type, vol, when, slideTo) {
  if (!casinoState.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!casinoAudioCtx) casinoAudioCtx = new AC();
    if (casinoAudioCtx.state === "suspended") casinoAudioCtx.resume();
    const ctx = casinoAudioCtx;
    const t = ctx.currentTime + (when || 0);
    const d = Math.max(0.02, dur || 0.1);
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.05), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + d + 0.04);
  } catch (e) {
    // sound is a bonus
  }
}

function casinoClick() {
  casinoTone(620, 0.05, "square", 0.025);
}

function casinoWinSound(big) {
  const notes = big
    ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093]
    : [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => {
    casinoTone(f, big ? 0.22 : 0.16, "triangle", 0.07, i * 0.09);
    casinoTone(f * 2, 0.12, "sine", 0.022, i * 0.09);
  });
  if (big) {
    for (let i = 0; i < 8; i++) casinoTone(1400 + Math.random() * 700, 0.18, "sine", 0.04, 0.75 + i * 0.11);
  }
}

function casinoLoseSound() {
  casinoTone(200, 0.26, "sawtooth", 0.032, 0, 120);
  casinoTone(150, 0.34, "sine", 0.028, 0.08, 90);
}

/* fake balance, saved on the device */
function casinoFmt(n) {
  return Math.round(n).toLocaleString("en-US");
}

function paintCasinoBalance(v) {
  if (casinoBalanceEl) casinoBalanceEl.textContent = casinoFmt(v);
}

function casinoPopBalance() {
  if (!casinoBalanceEl) return;
  casinoBalanceEl.classList.remove("pop");
  void casinoBalanceEl.offsetWidth;
  casinoBalanceEl.classList.add("pop");
  setTimeout(() => casinoBalanceEl.classList.remove("pop"), 220);
}

function casinoTrackBest() {
  if (casinoState.balance <= casinoState.best) return;
  const before = casinoUnlockedTiers().length;
  casinoState.best = casinoState.balance;
  const unlocked = casinoUnlockedTiers();
  saveCasinoState();
  renderCasinoBets();
  if (unlocked.length > before) {
    const newest = unlocked[unlocked.length - 1];
    toast(`New bet unlocked: ${casinoFmt(newest.v)}!`);
    casinoWinSound(false);
  }
}

function changeCasinoBalance(delta, animate) {
  const from = casinoState.balance;
  const to = Math.max(0, Math.round(casinoState.balance + delta));
  casinoState.balance = to;
  saveCasinoState();
  casinoTrackBest();
  cancelAnimationFrame(casinoBalanceRaf);
  if (!animate || Math.abs(to - from) < 1) {
    paintCasinoBalance(to);
    return;
  }
  const t0 = performance.now();
  const dur = Math.min(900, 380 + Math.abs(to - from) * 0.9);
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    paintCasinoBalance(from + (to - from) * e);
    if (p < 1) casinoBalanceRaf = requestAnimationFrame(step);
    else paintCasinoBalance(to);
  };
  casinoBalanceRaf = requestAnimationFrame(step);
}

function shuffleWallet() {
  if (!casinoWalletEl) return;
  casinoWalletEl.classList.remove("shake");
  void casinoWalletEl.offsetWidth;
  casinoWalletEl.classList.add("shake");
  setTimeout(() => casinoWalletEl.classList.remove("shake"), 360);
}

function casinoCanBet(msgEl) {
  if (casinoBet <= casinoState.balance) return true;
  if (msgEl) {
    msgEl.classList.remove("win", "lose");
    msgEl.textContent = "Not enough fake chips. Tap Free chips.";
  }
  shuffleWallet();
  casinoLoseSound();
  return false;
}

function casinoBurst(count) {
  if (!casinoBurstEl) return;
  for (let i = 0; i < count; i++) {
    const c = document.createElement("span");
    c.className = "casino-coin-fx";
    c.style.setProperty("--x", (8 + Math.random() * 84).toFixed(1) + "%");
    c.style.setProperty("--dx", ((Math.random() - 0.5) * 170).toFixed(0) + "px");
    c.style.setProperty("--rot", ((Math.random() * 900 - 450)).toFixed(0) + "deg");
    c.style.setProperty("--dur", (750 + Math.random() * 800).toFixed(0) + "ms");
    c.style.animationDelay = (Math.random() * 140).toFixed(0) + "ms";
    casinoBurstEl.appendChild(c);
    setTimeout(() => c.remove(), 1900);
  }
}

function updateCasinoSoundUI() {
  if (!casinoSoundBtn) return;
  casinoSoundBtn.textContent = casinoState.sound ? "Sound on" : "Sound off";
  casinoSoundBtn.setAttribute("aria-pressed", String(casinoState.sound));
}

function casinoRefill() {
  if (casinoState.balance >= CASINO_REFILL_AT) {
    toast("Free chips unlock when your fake balance is under 100");
    return;
  }
  changeCasinoBalance(CASINO_REFILL_AMOUNT, true);
  casinoPopBalance();
  casinoWinSound(false);
  casinoBurst(24);
  toast("+500 free fake chips");
}

/* the bet buttons are shared by all five games */
function paintCasinoBets() {
  if (!casinoBetsEl) return;
  casinoBetsEl.querySelectorAll(".chip").forEach((b) => {
    const locked = b.dataset.locked === "1";
    const v = Number(b.dataset.bet);
    b.classList.toggle("active", !locked && v === casinoBet);
    b.disabled = casinoBusy || locked;
  });
}

function renderCasinoBets() {
  if (!casinoBetsEl) return;
  const tiers = casinoUnlockedTiers();
  const next = CASINO_BET_TIERS.find((t) => !casinoTierUnlocked(t));
  let html = tiers
    .map((t) => `<button class="chip" type="button" data-bet="${t.v}">${casinoFmt(t.v)}</button>`)
    .join("");
  if (next) {
    html += `<button class="chip chip-locked" type="button" data-bet="${next.v}" data-locked="1" disabled title="Unlocks at ${casinoFmt(next.at)} fake chips">🔒 ${casinoFmt(next.v)}</button>`;
  }
  casinoBetsEl.innerHTML = html;
  paintCasinoBets();
}

function casinoPlayLabel(game) {
  return game === "flip" ? "Flip" : game === "blackjack" ? "Deal" : game === "dice" ? "Roll" : "Spin";
}

function setCasinoBusy(busy) {
  casinoBusy = busy;
  if (casinoPlayBtn) {
    casinoPlayBtn.disabled = busy;
    if (!busy) casinoPlayBtn.textContent = casinoPlayLabel(casinoGame);
  }
  paintCasinoBets();
}

function setCasinoGame(game) {
  if (casinoBusy) return;
  casinoGame = game;
  const map = {
    slots: ["cgSlots", "cgTabSlots"],
    roulette: ["cgRoulette", "cgTabRoulette"],
    flip: ["cgFlip", "cgTabFlip"],
    blackjack: ["cgBlackjack", "cgTabBlackjack"],
    dice: ["cgDice", "cgTabDice"],
  };
  Object.keys(map).forEach((key) => {
    const panel = $(map[key][0]);
    const tab = $(map[key][1]);
    const on = key === game;
    if (panel) panel.hidden = !on;
    if (tab) {
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", String(on));
    }
  });
  if (casinoPlayBtn) casinoPlayBtn.textContent = casinoPlayLabel(game);
  if (game === "roulette") drawRouletteWheel(rouletteRot, rouletteBallAngle, rouletteBallRadius);
  casinoClick();
}

function casinoEnter() {
  paintCasinoBalance(casinoState.balance);
  renderCasinoBets();
  updateCasinoSoundUI();
  if (casinoGame === "roulette") drawRouletteWheel(rouletteRot, rouletteBallAngle, rouletteBallRadius);
}

function casinoPlay() {
  if (casinoBusy) return;
  if (casinoGame === "roulette") rouletteSpin();
  else if (casinoGame === "flip") casinoFlip();
  else if (casinoGame === "blackjack") bjDeal();
  else if (casinoGame === "dice") diceRoll();
  else slotSpin();
}

/* ---------- slots ---------- */

const CASINO_SLOT_CELL = 44;
const CASINO_SLOT_SYMBOLS = [
  { id: "seven", label: "7", weight: 1, pay: 77, cls: "s-seven" },
  { id: "bar", label: "BAR", weight: 2, pay: 30, cls: "s-bar" },
  { id: "star", label: "★", weight: 3, pay: 15, cls: "s-star" },
  { id: "diamond", label: "◆", weight: 4, pay: 10, cls: "s-diamond" },
  { id: "heart", label: "♥", weight: 5, pay: 6, cls: "s-heart" },
  { id: "wild", label: "N", weight: 2, pay: 0, cls: "s-wild" },
];
const CASINO_SLOT_TOTAL_WEIGHT = CASINO_SLOT_SYMBOLS.reduce((a, s) => a + s.weight, 0);

function slotPickSymbol() {
  let r = Math.random() * CASINO_SLOT_TOTAL_WEIGHT;
  for (const s of CASINO_SLOT_SYMBOLS) {
    r -= s.weight;
    if (r < 0) return s.id;
  }
  return "heart";
}

function slotSymbol(id) {
  return CASINO_SLOT_SYMBOLS.find((s) => s.id === id) || CASINO_SLOT_SYMBOLS[4];
}

function slotCellHtml(id) {
  const s = slotSymbol(id);
  return `<div class="slot-cell"><span class="slot-sym ${s.cls}">${s.label}</span></div>`;
}

function initSlotReels() {
  slotReelEls.forEach((strip) => {
    if (!strip || strip.children.length) return;
    strip.innerHTML = [slotPickSymbol(), slotPickSymbol(), slotPickSymbol()].map(slotCellHtml).join("");
    strip.style.transform = "translateY(0px)";
  });
}

function slotTriplePay(id) {
  const s = slotSymbol(id);
  if (!s || !s.pay) return null;
  return {
    mult: s.pay,
    label: s.pay >= 50 ? "7 7 7 JACKPOT" : `${s.label} ${s.label} ${s.label} win`,
  };
}

function evaluateSlots(syms) {
  const wilds = syms.filter((s) => s === "wild").length;
  const non = syms.filter((s) => s !== "wild");
  if (wilds === 3) return { mult: 77, label: "Triple wild jackpot" };
  if (wilds === 2) return { mult: 5, label: "Two wilds" };
  if (wilds === 1) {
    if (non[0] === non[1]) return slotTriplePay(non[0]);
    if (non.includes("seven")) return { mult: 2, label: "Wild pair of 7s" };
    return null;
  }
  if (syms[0] === syms[1] && syms[1] === syms[2]) return slotTriplePay(syms[0]);
  if (syms.filter((s) => s === "seven").length === 2) return { mult: 2, label: "Two 7s" };
  return null;
}

function animateSlotReel(strip, targetId, delay, duration, onStop) {
  if (!strip) {
    setTimeout(onStop, delay + duration);
    return;
  }
  const N = 25;
  const cells = [];
  for (let i = 0; i < N - 3; i++) cells.push(slotPickSymbol());
  cells.push(slotPickSymbol(), targetId, slotPickSymbol());
  strip.innerHTML = cells.map(slotCellHtml).join("");
  strip.classList.add("spinning");
  const targetY = -(N - 3) * CASINO_SLOT_CELL;
  const start = performance.now() + delay;
  const step = (now) => {
    if (now < start) {
      requestAnimationFrame(step);
      return;
    }
    const p = Math.min(1, (now - start) / duration);
    const e = 1 - Math.pow(1 - p, 3.4);
    strip.style.transform = `translateY(${(targetY * e).toFixed(2)}px)`;
    if (p < 1) {
      requestAnimationFrame(step);
      return;
    }
    const b0 = performance.now();
    const bounce = (t) => {
      const q = Math.min(1, (t - b0) / 220);
      const off = Math.sin(q * Math.PI * 2) * (1 - q) * 4;
      strip.style.transform = `translateY(${(targetY + off).toFixed(2)}px)`;
      if (q < 1) {
        requestAnimationFrame(bounce);
      } else {
        strip.classList.remove("spinning");
        strip.style.transform = `translateY(${targetY}px)`;
        if (onStop) onStop();
      }
    };
    requestAnimationFrame(bounce);
  };
  requestAnimationFrame(step);
}

function finishSlotSpin(syms, bet) {
  clearInterval(slotTickTimer);
  slotTickTimer = 0;
  const win = evaluateSlots(syms);
  if (win && win.mult > 0) {
    const payout = bet * win.mult;
    changeCasinoBalance(payout, true);
    casinoPopBalance();
    if (slotResultEl) {
      slotResultEl.className = "slot-result win";
      slotResultEl.textContent = `${win.label}! +${casinoFmt(payout)} fake chips`;
    }
    if (slotBannerEl) {
      slotBannerEl.textContent = win.mult >= 50 ? "★ JACKPOT ★" : "WINNER!";
      slotBannerEl.parentElement.classList.add("win");
    }
    if (slotMachineEl) {
      slotMachineEl.classList.remove("win", "jackpot");
      void slotMachineEl.offsetWidth;
      slotMachineEl.classList.add("win");
      if (win.mult >= 50) slotMachineEl.classList.add("jackpot");
    }
    casinoWinSound(win.mult >= 50);
    casinoBurst(win.mult >= 50 ? 46 : Math.min(34, 14 + Math.round(win.mult / 3)));
    toast(`Slots: won ${casinoFmt(payout)} fake chips!`);
  } else {
    if (slotResultEl) {
      slotResultEl.className = "slot-result lose";
      slotResultEl.textContent = "No win this time. Spin again!";
    }
    if (slotBannerEl) {
      slotBannerEl.textContent = "LUCKY REELS";
      slotBannerEl.parentElement.classList.remove("win");
    }
    if (slotMachineEl) slotMachineEl.classList.remove("win", "jackpot");
    casinoLoseSound();
  }
  clearTimeout(slotBannerTimer);
  slotBannerTimer = setTimeout(() => {
    if (casinoGame !== "slots" || casinoBusy) return;
    if (slotBannerEl && slotResultEl && slotResultEl.classList.contains("win")) {
      slotBannerEl.textContent = "LUCKY REELS";
      slotBannerEl.parentElement.classList.remove("win");
      if (slotMachineEl) slotMachineEl.classList.remove("win", "jackpot");
    }
  }, 3200);
  setCasinoBusy(false);
}

function slotSpin() {
  if (casinoBusy) return;
  if (!casinoCanBet(slotResultEl)) return;
  const bet = casinoBet;
  setCasinoBusy(true);
  changeCasinoBalance(-bet, false);
  if (slotResultEl) {
    slotResultEl.className = "slot-result";
    slotResultEl.textContent = "Spinning…";
  }
  if (slotBannerEl) {
    slotBannerEl.textContent = "GOOD LUCK";
    slotBannerEl.parentElement.classList.remove("win");
  }
  if (slotMachineEl) slotMachineEl.classList.remove("win", "jackpot");
  const finalSyms = [slotPickSymbol(), slotPickSymbol(), slotPickSymbol()];
  casinoTone(260, 0.3, "sawtooth", 0.035, 0, 640);
  let stopped = 0;
  clearInterval(slotTickTimer);
  slotTickTimer = setInterval(() => {
    if (!casinoBusy) {
      clearInterval(slotTickTimer);
      slotTickTimer = 0;
      return;
    }
    casinoTone(900 + Math.random() * 420, 0.02, "square", 0.012);
  }, 70);
  slotReelEls.forEach((strip, i) => {
    animateSlotReel(strip, finalSyms[i], i * 120, 950 + i * 330, () => {
      casinoTone(180 + i * 24, 0.09, "square", 0.06);
      stopped += 1;
      if (stopped === 3) finishSlotSpin(finalSyms, bet);
    });
  });
}

/* ---------- roulette ---------- */

const ROULETTE_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];
const ROULETTE_RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const rouletteNumEls = new Map();
const rouletteOutEls = new Map();
const ROULETTE_OUTS = [
  { id: "red", label: "Red", dot: "red" },
  { id: "black", label: "Black", dot: "black" },
  { id: "odd", label: "Odd" },
  { id: "even", label: "Even" },
  { id: "low", label: "1–18" },
  { id: "high", label: "19–36" },
];
let roulettePick = { kind: "out", value: "red" };
let rouletteRot = 0;
let rouletteBallAngle = -Math.PI / 2 + 0.3;
let rouletteBallRadius = null;

function rouletteColor(n) {
  if (n === 0) return "green";
  return ROULETTE_RED.has(n) ? "red" : "black";
}

function roulettePickLabel(pick) {
  if (!pick) return "";
  if (pick.kind === "num") return `Number ${pick.value} (pays 35 to 1)`;
  const names = { red: "Red", black: "Black", odd: "Odd", even: "Even", low: "1 to 18", high: "19 to 36" };
  return `${names[pick.value] || pick.value} (pays 1 to 1)`;
}

function setRoulettePick(pick) {
  roulettePick = pick;
  rouletteNumEls.forEach((el, n) => {
    el.classList.toggle("sel", pick.kind === "num" && pick.value === n);
  });
  rouletteOutEls.forEach((el, id) => {
    el.classList.toggle("sel", pick.kind === "out" && pick.value === id);
  });
  if (rouletteMsgEl) rouletteMsgEl.textContent = `Bet: ${roulettePickLabel(pick)}`;
}

function buildRouletteTable() {
  if (!rouletteTableEl || !rouletteOutsideEl) return;
  rouletteTableEl.innerHTML = "";
  rouletteOutsideEl.innerHTML = "";
  rouletteNumEls.clear();
  rouletteOutEls.clear();
  for (let n = 0; n <= 36; n++) {
    const color = rouletteColor(n);
    const b = document.createElement("button");
    b.type = "button";
    b.className = `roulette-num ${color}`;
    b.dataset.num = String(n);
    b.textContent = String(n);
    b.setAttribute("aria-label", `Number ${n}, ${color}`);
    b.addEventListener("click", () => {
      if (casinoBusy) return;
      setRoulettePick({ kind: "num", value: n });
      casinoClick();
    });
    rouletteTableEl.appendChild(b);
    rouletteNumEls.set(n, b);
  }
  ROULETTE_OUTS.forEach((o) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "roulette-out";
    b.dataset.out = o.id;
    b.innerHTML = (o.dot ? `<span class="roulette-dot ${o.dot}"></span>` : "") + `<span>${o.label}</span>`;
    b.addEventListener("click", () => {
      if (casinoBusy) return;
      setRoulettePick({ kind: "out", value: o.id });
      casinoClick();
    });
    rouletteOutsideEl.appendChild(b);
    rouletteOutEls.set(o.id, b);
  });
  setRoulettePick(roulettePick);
}

function drawRouletteWheel(rot, ballAngle, ballRadius) {
  const cv = rouletteWheelEl;
  if (!cv) return;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const size = cv.width;
  const c = size / 2;
  const R = c * 0.8;
  const pocket = (Math.PI * 2) / 37;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(c, c);

  // wooden rim
  const rim = ctx.createLinearGradient(-c, -c, c, c);
  rim.addColorStop(0, "#ffe6a3");
  rim.addColorStop(0.3, "#b37a22");
  rim.addColorStop(0.55, "#f0c060");
  rim.addColorStop(0.8, "#7a4c0e");
  rim.addColorStop(1, "#4a2a05");
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.98, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = "#170c06";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.875, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 220, 150, 0.22)";
  ctx.lineWidth = c * 0.035;
  ctx.stroke();

  // pockets and numbers, turning with the wheel
  ctx.save();
  ctx.rotate(rot);
  for (let i = 0; i < 37; i++) {
    const num = ROULETTE_ORDER[i];
    const a = i * pocket;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, R, a - pocket / 2, a + pocket / 2);
    ctx.closePath();
    ctx.fillStyle = num === 0 ? "#1f8a4c" : ROULETTE_RED.has(num) ? "#b3271d" : "#151210";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 214, 130, 0.55)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.save();
    ctx.rotate(a);
    ctx.translate(R * 0.8, 0);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "#fff6e0";
    ctx.font = "bold 15px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(num), 0, 0);
    ctx.restore();
  }
  // center cone
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.56, 0, Math.PI * 2);
  ctx.fillStyle = "#3a210c";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 214, 130, 0.6)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.32, 0, Math.PI * 2);
  const hub = ctx.createRadialGradient(-R * 0.1, -R * 0.1, 2, 0, 0, R * 0.32);
  hub.addColorStop(0, "#fff3c8");
  hub.addColorStop(0.5, "#d9a441");
  hub.addColorStop(1, "#6b3f0c");
  ctx.fillStyle = hub;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.1, 0, Math.PI * 2);
  ctx.fillStyle = "#4a2c08";
  ctx.fill();
  ctx.restore();

  // little white ball
  if (ballRadius != null && isFinite(ballAngle)) {
    const bx = Math.cos(ballAngle) * ballRadius;
    const by = Math.sin(ballAngle) * ballRadius;
    ctx.beginPath();
    ctx.arc(bx, by, c * 0.036, 0, Math.PI * 2);
    ctx.fillStyle = "#fffaf0";
    ctx.fill();
    ctx.strokeStyle = "rgba(90, 60, 20, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // gold pointer at the top
  ctx.beginPath();
  ctx.moveTo(0, -c * 0.905);
  ctx.lineTo(-c * 0.06, -c * 0.985);
  ctx.lineTo(c * 0.06, -c * 0.985);
  ctx.closePath();
  ctx.fillStyle = "#ffe6a3";
  ctx.fill();
  ctx.strokeStyle = "#6b3f0c";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function rouletteWinMult(winNum, pick) {
  if (pick.kind === "num") return pick.value === winNum ? 36 : 0;
  const color = rouletteColor(winNum);
  let ok = false;
  if (pick.value === "red") ok = color === "red";
  else if (pick.value === "black") ok = color === "black";
  else if (pick.value === "odd") ok = winNum !== 0 && winNum % 2 === 1;
  else if (pick.value === "even") ok = winNum !== 0 && winNum % 2 === 0;
  else if (pick.value === "low") ok = winNum >= 1 && winNum <= 18;
  else if (pick.value === "high") ok = winNum >= 19 && winNum <= 36;
  return ok ? 2 : 0;
}

function finishRoulette(winNum, pick, bet) {
  const color = rouletteColor(winNum);
  const mult = rouletteWinMult(winNum, pick);
  const payout = mult ? bet * mult : 0;
  if (rouletteResultEl) {
    rouletteResultEl.textContent = String(winNum);
    rouletteResultEl.className = `roulette-result ${color}`;
    void rouletteResultEl.offsetWidth;
    rouletteResultEl.classList.add("pop");
    setTimeout(() => rouletteResultEl.classList.remove("pop"), 420);
  }
  const hitEl = rouletteNumEls.get(winNum);
  if (hitEl) {
    hitEl.classList.remove("hit");
    void hitEl.offsetWidth;
    hitEl.classList.add("hit");
  }
  if (payout > 0) {
    changeCasinoBalance(payout, true);
    casinoPopBalance();
    if (rouletteMsgEl) {
      rouletteMsgEl.innerHTML = `${color.toUpperCase()} ${winNum} wins! <strong>+${casinoFmt(payout)}</strong> fake chips`;
    }
    casinoWinSound(mult >= 36);
    casinoBurst(mult >= 36 ? 44 : 20);
    toast(`Roulette: won ${casinoFmt(payout)} fake chips!`);
  } else {
    if (rouletteMsgEl) {
      const name = color.charAt(0).toUpperCase() + color.slice(1);
      rouletteMsgEl.textContent = `${name} ${winNum}. No win this spin.`;
    }
    casinoLoseSound();
  }
  setCasinoBusy(false);
}

function rouletteSpin() {
  if (casinoBusy) return;
  if (!roulettePick) {
    if (rouletteMsgEl) rouletteMsgEl.textContent = "Pick a bet first.";
    return;
  }
  if (!casinoCanBet(rouletteMsgEl)) return;
  const bet = casinoBet;
  const pick = Object.assign({}, roulettePick);
  setCasinoBusy(true);
  changeCasinoBalance(-bet, false);
  rouletteNumEls.forEach((el) => el.classList.remove("hit"));
  if (rouletteMsgEl) rouletteMsgEl.textContent = "No more bets…";

  const winNum = Math.floor(Math.random() * 37);
  const winIdx = ROULETTE_ORDER.indexOf(winNum);
  const pocket = (Math.PI * 2) / 37;
  const aW = winIdx * pocket;
  const jitter = (Math.random() - 0.5) * pocket * 0.34;
  const targetBase = -Math.PI / 2 - aW + jitter;
  const turns = 5 + Math.floor(Math.random() * 2);
  let rotFinal = targetBase + Math.PI * 2 * turns;
  while (rotFinal <= rouletteRot + Math.PI * 2 * 4) rotFinal += Math.PI * 2;
  const rotStart = rouletteRot;
  const ballStart = -Math.PI / 2 - 0.6;
  const ballEnd = aW + rotFinal;
  let diff = ((ballStart - ballEnd) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const ballTotal = Math.PI * 2 * 12 + diff;
  const dur = 4200;
  const t0 = performance.now();
  const half = (rouletteWheelEl && rouletteWheelEl.width) || 360;
  const outerR = (half / 2) * 0.855;
  const innerR = (half / 2) * 0.705;
  casinoTone(240, 0.32, "triangle", 0.04, 0, 440);
  let lastTick = 0;

  const frame = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eW = 1 - Math.pow(1 - p, 4);
    const rot = rotStart + (rotFinal - rotStart) * eW;
    const eB = 1 - Math.pow(1 - p, 3.2);
    const bAng = ballStart - ballTotal * eB;
    const drop = clamp((p - 0.55) / 0.45, 0, 1);
    const eDrop = drop * drop * (3 - 2 * drop);
    const bRad = outerR + (innerR - outerR) * eDrop;
    rouletteRot = rot;
    rouletteBallAngle = bAng;
    rouletteBallRadius = bRad;
    drawRouletteWheel(rot, bAng, bRad);
    if (p < 1) {
      if (now - lastTick > 85 + p * 230) {
        lastTick = now;
        casinoTone(1100 + Math.random() * 300, 0.02, "square", 0.014);
      }
      requestAnimationFrame(frame);
    } else {
      rouletteRot = rotFinal;
      rouletteBallAngle = aW + rotFinal;
      rouletteBallRadius = innerR;
      drawRouletteWheel(rouletteRot, rouletteBallAngle, rouletteBallRadius);
      finishRoulette(winNum, pick, bet);
    }
  };
  requestAnimationFrame(frame);
}

/* ---------- coin flip ---------- */

let flipSide = "heads";
let flipRotX = 0;

function casinoFlip() {
  if (casinoBusy) return;
  if (!casinoCanBet(flipResultEl)) return;
  const bet = casinoBet;
  setCasinoBusy(true);
  changeCasinoBalance(-bet, false);
  if (flipResultEl) {
    flipResultEl.className = "flip-result";
    flipResultEl.textContent = "Flipping…";
  }
  const result = Math.random() < 0.5 ? "heads" : "tails";
  const old = flipRotX;
  const desired = result === "heads" ? 0 : 180;
  const cur = ((old % 360) + 360) % 360;
  const add = ((desired - cur) % 360 + 360) % 360;
  flipRotX = old + 360 * 6 + add;
  if (flipCoinEl) {
    flipCoinEl.style.transition = "none";
    flipCoinEl.style.transform = `rotateX(${old}deg)`;
    void flipCoinEl.offsetWidth;
    flipCoinEl.style.transition = "";
    flipCoinEl.style.transform = `rotateX(${flipRotX}deg)`;
  }
  casinoTone(880, 0.5, "triangle", 0.05, 0, 1320);
  casinoTone(1760, 0.35, "sine", 0.02, 0.05);
  casinoTone(380, 0.3, "sine", 0.03, 0, 900);
  clearTimeout(flipTimer);
  flipTimer = setTimeout(() => {
    const win = result === flipSide;
    const name = result === "heads" ? "Heads" : "Tails";
    if (win) {
      const payout = bet * 2;
      changeCasinoBalance(payout, true);
      casinoPopBalance();
      if (flipResultEl) {
        flipResultEl.className = "flip-result win";
        flipResultEl.textContent = `${name}! You win ${casinoFmt(payout)} fake chips.`;
      }
      casinoWinSound(false);
      casinoBurst(22);
      toast(`Coin flip: won ${casinoFmt(payout)} fake chips!`);
    } else {
      if (flipResultEl) {
        flipResultEl.className = "flip-result";
        flipResultEl.textContent = `${name}. No win. Try again!`;
      }
      casinoLoseSound();
    }
    setCasinoBusy(false);
  }, 1950);
}

/* ---------- blackjack ---------- */

const BJ_SUITS = [
  { s: "♠", red: false },
  { s: "♥", red: true },
  { s: "♦", red: true },
  { s: "♣", red: false },
];
const BJ_RANKS = [
  ["A", 11], ["2", 2], ["3", 3], ["4", 4], ["5", 5], ["6", 6], ["7", 7],
  ["8", 8], ["9", 9], ["10", 10], ["J", 10], ["Q", 10], ["K", 10],
];
let bjDeck = [];
let bjPlayer = [];
let bjDealer = [];
let bjHole = true;
let bjActive = false;
let bjBet = 0;

function bjMakeDeck() {
  const deck = [];
  BJ_SUITS.forEach((su) => {
    BJ_RANKS.forEach(([r, v]) => deck.push({ r, v, s: su.s, red: su.red }));
  });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = deck[i];
    deck[i] = deck[j];
    deck[j] = t;
  }
  return deck;
}

function bjDraw() {
  if (!bjDeck.length) bjDeck = bjMakeDeck();
  return bjDeck.pop();
}

function bjValue(cards) {
  let total = 0;
  let aces = 0;
  cards.forEach((c) => {
    total += c.v;
    if (c.r === "A") aces += 1;
  });
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

function bjCardHtml(card, hidden) {
  if (hidden) return `<div class="bj-card back" aria-label="Hidden card"></div>`;
  return `<div class="bj-card${card.red ? " red" : ""}"><span class="bj-rank">${card.r}</span><span class="bj-suit">${card.s}</span></div>`;
}

function bjRender() {
  if (bjDealerHandEl) {
    bjDealerHandEl.innerHTML = bjDealer.map((c, i) => bjCardHtml(c, bjHole && i === 1)).join("");
  }
  if (bjPlayerHandEl) bjPlayerHandEl.innerHTML = bjPlayer.map((c) => bjCardHtml(c, false)).join("");
  if (bjPlayerScoreEl) bjPlayerScoreEl.textContent = bjPlayer.length ? String(bjValue(bjPlayer)) : "–";
  if (bjDealerScoreEl) {
    if (!bjDealer.length) bjDealerScoreEl.textContent = "–";
    else if (bjHole) bjDealerScoreEl.textContent = String(bjValue([bjDealer[0]]));
    else bjDealerScoreEl.textContent = String(bjValue(bjDealer));
  }
  if (bjHitBtn) bjHitBtn.disabled = !bjActive;
  if (bjStandBtn) bjStandBtn.disabled = !bjActive;
}

function bjFinish(outcome, payout, msg, big) {
  if (payout > 0) changeCasinoBalance(payout, outcome === "win");
  if (bjResultEl) {
    bjResultEl.className = `bj-result ${outcome}`;
    bjResultEl.textContent = outcome === "win" ? `${msg} +${casinoFmt(payout)} fake chips.` : msg;
  }
  if (outcome === "win") {
    casinoPopBalance();
    casinoWinSound(!!big);
    casinoBurst(big ? 34 : 18);
    toast(`Blackjack: won ${casinoFmt(payout)} fake chips!`);
  } else if (outcome === "push") {
    casinoTone(440, 0.14, "triangle", 0.04);
  } else {
    casinoLoseSound();
  }
  bjActive = false;
  bjRender();
  setCasinoBusy(false);
}

function bjDeal() {
  if (casinoBusy) return;
  if (!casinoCanBet(bjResultEl)) return;
  const bet = casinoBet;
  clearTimeout(bjTimer);
  setCasinoBusy(true);
  changeCasinoBalance(-bet, false);
  bjBet = bet;
  bjDeck = bjMakeDeck();
  bjPlayer = [bjDraw(), bjDraw()];
  bjDealer = [bjDraw(), bjDraw()];
  bjHole = true;
  bjActive = true;
  if (bjResultEl) {
    bjResultEl.className = "bj-result";
    bjResultEl.textContent = "Your move. Hit or stand.";
  }
  casinoTone(480, 0.08, "triangle", 0.04);
  casinoTone(620, 0.08, "triangle", 0.03, 0.08);
  bjRender();
  if (bjValue(bjPlayer) === 21) {
    bjActive = false;
    bjRender();
    bjTimer = setTimeout(() => bjRevealAndSettle(true), 520);
  }
}

function bjHit() {
  if (!bjActive) return;
  bjPlayer.push(bjDraw());
  casinoTone(560, 0.05, "triangle", 0.03);
  const total = bjValue(bjPlayer);
  if (total > 21) {
    bjActive = false;
    bjRender();
    bjTimer = setTimeout(() => {
      bjHole = false;
      bjRender();
      bjFinish("lose", 0, `Bust with ${total}.`);
    }, 420);
  } else if (total === 21) {
    bjActive = false;
    bjRender();
    bjTimer = setTimeout(() => bjRevealAndSettle(false), 360);
  } else {
    bjRender();
  }
}

function bjStand() {
  if (!bjActive) return;
  bjActive = false;
  bjRender();
  bjTimer = setTimeout(() => bjRevealAndSettle(false), 300);
}

function bjRevealAndSettle(playerNatural) {
  bjHole = false;
  bjRender();
  const pTotal = bjValue(bjPlayer);
  const dTotal = bjValue(bjDealer);
  const dealerNatural = bjDealer.length === 2 && dTotal === 21;
  if (playerNatural || dealerNatural) {
    bjTimer = setTimeout(() => {
      if (playerNatural && dealerNatural) bjFinish("push", bjBet, "Push. Both have blackjack.");
      else if (playerNatural) bjFinish("win", Math.floor(bjBet * 2.5), `Blackjack with ${pTotal}!`, true);
      else bjFinish("lose", 0, "Dealer has blackjack.");
    }, 520);
    return;
  }
  const step = () => {
    if (bjValue(bjDealer) < 17) {
      bjDealer.push(bjDraw());
      casinoTone(340, 0.05, "triangle", 0.03);
      bjRender();
      bjTimer = setTimeout(step, 460);
      return;
    }
    bjTimer = setTimeout(() => {
      const d = bjValue(bjDealer);
      const p = bjValue(bjPlayer);
      if (p > 21) bjFinish("lose", 0, `Bust with ${p}.`);
      else if (d > 21) bjFinish("win", bjBet * 2, `Dealer busts with ${d}!`);
      else if (p > d) bjFinish("win", bjBet * 2, `You win ${p} to ${d}!`);
      else if (p === d) bjFinish("push", bjBet, `Push at ${p}. Your bet is returned.`);
      else bjFinish("lose", 0, `Dealer wins ${d} to ${p}.`);
    }, 420);
  };
  step();
}

/* ---------- lucky dice ---------- */

const DICE_PICKS = {
  low: { label: "Low 2–6", mult: 2 },
  seven: { label: "Seven", mult: 5 },
  high: { label: "High 8–12", mult: 2 },
  doubles: { label: "Doubles", mult: 6 },
};
const DICE_PIPS = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};
let dicePick = "high";

function diceRenderFace(el, n) {
  if (!el) return;
  const pips = DICE_PIPS[n] || [];
  let html = "";
  for (let i = 1; i <= 9; i++) html += `<span class="dice-pip${pips.includes(i) ? " on" : ""}"></span>`;
  el.innerHTML = html;
  el.dataset.face = String(n);
  el.setAttribute("aria-label", `Dice showing ${n}`);
}

function paintDicePicks() {
  if (!dicePicksEl) return;
  dicePicksEl.querySelectorAll(".dice-pick").forEach((b) => {
    b.classList.toggle("active", b.dataset.pick === dicePick);
  });
}

function diceWinMult(d1, d2, pick) {
  const total = d1 + d2;
  if (pick === "low") return total <= 6 ? 2 : 0;
  if (pick === "seven") return total === 7 ? 5 : 0;
  if (pick === "high") return total >= 8 ? 2 : 0;
  if (pick === "doubles") return d1 === d2 ? 6 : 0;
  return 0;
}

function diceRoll() {
  if (casinoBusy) return;
  if (!casinoCanBet(diceResultEl)) return;
  const bet = casinoBet;
  const pick = dicePick;
  clearInterval(diceTickTimer);
  clearTimeout(diceDoneTimer);
  setCasinoBusy(true);
  changeCasinoBalance(-bet, false);
  if (diceResultEl) {
    diceResultEl.className = "dice-result";
    diceResultEl.textContent = "Rolling…";
  }
  if (diceOneEl) diceOneEl.classList.add("rolling");
  if (diceTwoEl) diceTwoEl.classList.add("rolling");
  if (diceTotalEl) diceTotalEl.textContent = "–";
  casinoTone(300, 0.24, "triangle", 0.04, 0, 560);
  diceTickTimer = setInterval(() => {
    diceRenderFace(diceOneEl, 1 + Math.floor(Math.random() * 6));
    diceRenderFace(diceTwoEl, 1 + Math.floor(Math.random() * 6));
    casinoTone(620 + Math.random() * 360, 0.02, "square", 0.014);
  }, 75);
  diceDoneTimer = setTimeout(() => {
    clearInterval(diceTickTimer);
    diceTickTimer = 0;
    const d1 = 1 + Math.floor(Math.random() * 6);
    const d2 = 1 + Math.floor(Math.random() * 6);
    const total = d1 + d2;
    diceRenderFace(diceOneEl, d1);
    diceRenderFace(diceTwoEl, d2);
    if (diceOneEl) diceOneEl.classList.remove("rolling");
    if (diceTwoEl) diceTwoEl.classList.remove("rolling");
    if (diceTotalEl) diceTotalEl.textContent = String(total);
    const mult = diceWinMult(d1, d2, pick);
    const payout = mult ? bet * mult : 0;
    if (payout > 0) {
      changeCasinoBalance(payout, true);
      casinoPopBalance();
      if (diceResultEl) {
        diceResultEl.className = "dice-result win";
        diceResultEl.textContent = `${DICE_PICKS[pick].label} hits with ${total}! +${casinoFmt(payout)} fake chips`;
      }
      casinoWinSound(mult >= 5);
      casinoBurst(mult >= 5 ? 36 : 18);
      toast(`Dice: won ${casinoFmt(payout)} fake chips!`);
    } else {
      if (diceResultEl) {
        diceResultEl.className = "dice-result lose";
        diceResultEl.textContent = `${total} on the dice. No win this roll.`;
      }
      casinoLoseSound();
    }
    setCasinoBusy(false);
  }, 1150);
}

/* ---------- casino setup ---------- */

loadCasinoState();
casinoBet = casinoState.bet;
paintCasinoBalance(casinoState.balance);
updateCasinoSoundUI();
renderCasinoBets();
initSlotReels();
buildRouletteTable();
drawRouletteWheel(rouletteRot, rouletteBallAngle, rouletteBallRadius);
bjRender();
diceRenderFace(diceOneEl, 5);
diceRenderFace(diceTwoEl, 4);
paintDicePicks();

if (cgTabSlots) cgTabSlots.addEventListener("click", () => setCasinoGame("slots"));
if (cgTabRoulette) cgTabRoulette.addEventListener("click", () => setCasinoGame("roulette"));
if (cgTabFlip) cgTabFlip.addEventListener("click", () => setCasinoGame("flip"));
if (cgTabBlackjack) cgTabBlackjack.addEventListener("click", () => setCasinoGame("blackjack"));
if (cgTabDice) cgTabDice.addEventListener("click", () => setCasinoGame("dice"));
if (bjHitBtn) bjHitBtn.addEventListener("click", bjHit);
if (bjStandBtn) bjStandBtn.addEventListener("click", bjStand);
if (dicePicksEl) {
  dicePicksEl.addEventListener("click", (e) => {
    const b = e.target.closest(".dice-pick");
    if (!b || casinoBusy) return;
    const pick = b.dataset.pick;
    if (!DICE_PICKS[pick]) return;
    dicePick = pick;
    paintDicePicks();
    if (diceResultEl) {
      diceResultEl.className = "dice-result";
      const p = DICE_PICKS[pick];
      diceResultEl.textContent = `Bet: ${p.label} pays ${p.mult - 1} to 1. Roll when ready!`;
    }
    casinoClick();
  });
}
if (casinoPlayBtn) casinoPlayBtn.addEventListener("click", casinoPlay);
if (casinoRefillBtn) casinoRefillBtn.addEventListener("click", casinoRefill);
if (casinoSoundBtn) casinoSoundBtn.addEventListener("click", () => {
  casinoState.sound = !casinoState.sound;
  saveCasinoState();
  updateCasinoSoundUI();
  if (casinoState.sound) casinoTone(720, 0.08, "triangle", 0.04);
});
if (casinoBetsEl) {
  casinoBetsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b || casinoBusy || b.disabled || b.dataset.locked === "1") return;
    const v = Number(b.dataset.bet);
    const tier = casinoTierFor(v);
    if (!tier || !casinoTierUnlocked(tier)) return;
    casinoBet = v;
    casinoState.bet = v;
    saveCasinoState();
    paintCasinoBets();
    casinoClick();
  });
}
if (flipChoiceEl) {
  flipChoiceEl.querySelectorAll(".chip").forEach((b) => {
    b.addEventListener("click", () => {
      if (casinoBusy) return;
      flipSide = b.dataset.side === "tails" ? "tails" : "heads";
      flipChoiceEl.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
      casinoClick();
    });
  });
}
