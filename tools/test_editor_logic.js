// Checks the editor look logic with a tiny DOM stub. No browser is needed.
const fs = require("fs");
const vm = require("vm");

const src = fs.readFileSync("www/app.js", "utf8");

const made = [];
function el(id) {
  const node = {
    id,
    value: "0",
    style: new Proxy({}, {
      set(t, k, v) {
        if (k === "setProperty") return true;
        t[k] = v;
        return true;
      },
      get(t, k) {
        if (k === "setProperty") return () => {};
        if (k === "width") return 0;
        return t[k];
      },
    }),
    dataset: {},
    textContent: "",
    hidden: false,
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener(ev, fn) {
      (this._listeners || (this._listeners = {}))[ev] = fn;
    },
    dispatch(ev) {
      (this._listeners && this._listeners[ev] || []).forEach((fn) => fn({ target: this }));
    },
    appendChild() {},
    querySelector() { return el(""); },
    querySelectorAll() { return []; },
    setAttribute() {},
    getAttribute() { return null; },
    removeAttribute() {},
    getContext() { return null; },
    focus() {},
    offsetWidth: 0,
    src: "",
  };
  return node;
}

const ids = new Set();
function getEl(id) {
  if (!ids.has(id)) {
    ids.add(id);
    made.push(el(id));
  }
  return made.find((e) => e.id === id);
}

const store = {};
const ctx = {
  console,
  localStorage: {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => (store[k] = String(v)),
    removeItem: (k) => delete store[k],
  },
  document: {
    getElementById: getEl,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => el(""),
    body: el("body"),
    fonts: { ready: Promise.resolve(), load: () => Promise.resolve() },
    addEventListener() {},
    hidden: false,
  },
  navigator: { mediaDevices: {}, maxTouchPoints: 0, userAgent: "node" },
  window: {},
  requestAnimationFrame: (fn) => setTimeout(fn, 0),
  cancelAnimationFrame() {},
  setTimeout,
  clearTimeout,
  setInterval: () => 0,
  clearInterval: () => 0,
  fetch: () => Promise.reject(new Error("no network")),
  FileReader: function () {},
  URL: { createObjectURL: () => "blob:x", revokeObjectURL() {} },
  Image: function () {},
  DataTransfer: function () {},
  MediaRecorder: undefined,
  navigator_mediaDevices: null,
  performance,
  Date,
  Math,
  JSON,
  Promise,
  setTimeout,
};
ctx.window = ctx;
ctx.window.addEventListener = () => {};
ctx.globalThis = ctx;

// app.js needs a lot of API surface. Stub the pieces it touches at load time.
const pieces = [
  ["MAX_ITEMS", "24"],
  ["PREVIEW_W", "1280"],
  ["PREVIEW_H", "960"],
  ["HOLD_MS", "450"],
  ["FLASH_DELAY", "110"],
  ["PRE_FLASH_END", "60"],
  ["BURST_END", "260"],
];
for (const [k, v] of pieces) ctx[k] = eval(v);

// Stub missing globals used at load
for (const g of ["CSS", "DeviceOrientationEvent", "htmlelement"]) {
  if (!(g in ctx)) ctx[g] = {};
}
ctx.CSS = { supports: () => false };

// pull the DOM helpers the file uses at load: document.getElementById many times
const vmContext = vm.createContext(ctx);
try {
  vm.runInContext(src, vmContext, { filename: "app.js" });
} catch (e) {
  console.log("LOAD ERROR:", e.message);
  process.exit(2);
}

const grain = getEl("edGrain");
const soft = getEl("edSoft");
const grainVal = getEl("edGrainVal");
const softVal = getEl("edSoftVal");
const img = getEl("editorImg");

console.log("elements found:", grain.id, soft.id, grainVal.id, softVal.id, img.id);
console.log("slider defaults in HTML: grain=25 soft=0.4");

// Simulate touching the Grain slider to 90 and Soft focus to 1.
grain.value = "90";
grain._listeners.input();
soft.value = "1";
soft._listeners.input();

const look = ctx.editorLook || ctx.look;
console.log("editorLook:", JSON.stringify(look));
if (!look) {
  console.log("editorLook is not reachable as a global; checking via paint side effects");
}

// The paint function must not throw and must set the value labels.
try {
  ctx.paintEditorPreview && ctx.paintEditorPreview();
  console.log("paintEditorPreview ran");
} catch (e) {
  console.log("paintEditorPreview error:", e.message);
}

console.log("grain label:", grainVal.textContent, "soft label:", softVal.textContent);