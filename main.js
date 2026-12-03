import {
  bootstrapCameraKit,
  createMediaStreamSource,
  Transform2D,
} from "./camera-kit.js"; // نسخة محلية من @snap/camera-kit 1.23.1
import { CONFIG } from "./config.js";

const canvas     = document.getElementById("ck-canvas");
const startScreen = document.getElementById("start-screen");
const startBtn   = document.getElementById("start-btn");
const statusBox  = document.getElementById("status");
const statusText = document.getElementById("status-text");
const controls   = document.getElementById("controls");
const flipBtn    = document.getElementById("flip-btn");
const captureBtn = document.getElementById("capture-btn");

let session = null;
let currentStream = null;
let facing = CONFIG.defaultFacing;

// ---------- UI helpers ----------
function showStatus(msg) {
  statusBox.classList.remove("hidden", "error");
  statusText.textContent = msg;
}
function hideStatus() {
  statusBox.classList.add("hidden");
}
function showError(msg, err) {
  console.error(msg, err);
  statusBox.classList.remove("hidden");
  statusBox.classList.add("error");
  statusText.textContent = msg + (err?.message ? `\n\n${err.message}` : "");
}

// ---------- Camera ----------
async function setCamera(facingMode) {
  // اقفل الكاميرا القديمة
  currentStream?.getTracks().forEach((t) => t.stop());

  currentStream = await navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: { ideal: facingMode },
      width: { ideal: 1280 },
      height: { ideal: 720 },
    },
    audio: false,
  });

  const isFront = facingMode === "user";
  const source = createMediaStreamSource(currentStream, {
    // الأمامية بتتعكس، الخلفية لأ
    transform: isFront ? Transform2D.MirrorX : Transform2D.Identity,
    cameraType: isFront ? "user" : "environment",
  });

  await session.setSource(source);
  await source.setRenderSize(window.innerWidth, window.innerHeight);
  facing = facingMode;
}

// ---------- Init ----------
async function init() {
  startScreen.classList.add("hidden");

  try {
    showStatus("جاري تشغيل Camera Kit...");
    const cameraKit = await bootstrapCameraKit({ apiToken: CONFIG.apiToken });

    session = await cameraKit.createSession({ liveRenderTarget: canvas });
    session.events.addEventListener("error", (event) => {
      if (event.detail.error.name === "LensExecutionError") {
        showError("الـ Lens وقعت أثناء التشغيل — غالباً فيها feature مش مدعومة على الويب.", event.detail.error);
      }
    });

    showStatus("جاري فتح الكاميرا...");
    await setCamera(facing);

    showStatus("جاري تحميل الـ Lens...");
    const lens = await loadLens(cameraKit);
    await session.applyLens(lens);

    session.play("live");
    hideStatus();
    controls.classList.remove("hidden");
  } catch (err) {
    if (err?.name === "NotAllowedError") {
      showError("لازم تسمح بالوصول للكاميرا.", err);
    } else {
      showError("حصل خطأ في التشغيل — راجع التوكن والـ IDs في config.js", err);
    }
  }
}

async function loadLens(cameraKit) {
  if (CONFIG.lensId) {
    return cameraKit.lensRepository.loadLens(CONFIG.lensId, CONFIG.lensGroupId);
  }
  // لو مفيش Lens ID: هات أول Lens في الجروب
  const { lenses } = await cameraKit.lensRepository.loadLensGroups([CONFIG.lensGroupId]);
  if (!lenses.length) throw new Error("الـ Lens Group فاضي");
  return lenses[0];
}

// ---------- Controls ----------
flipBtn.addEventListener("click", async () => {
  try {
    await setCamera(facing === "user" ? "environment" : "user");
  } catch (err) {
    showError("مقدرناش نبدّل الكاميرا", err);
  }
});

captureBtn.addEventListener("click", () => {
  canvas.toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `shoe-tryon-${Date.now()}.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  }, "image/png");
});

window.addEventListener("resize", () => {
  session?.source?.setRenderSize?.(window.innerWidth, window.innerHeight);
});

startBtn.addEventListener("click", init);
window.__ckReady = true; // علامة إن الكود اتحمّل
