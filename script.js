"use strict";

const audio = document.getElementById("bgAudio");
const muteBtn = document.getElementById("muteBtn");

let isMuted = false;

// إعدادات صوت هادي
audio.volume = 0.25;

// محاولة تشغيل الموسيقى فور فتح الصفحة
function tryAutoPlay() {
  audio.play().catch(() => {
    // لو المتصفح منع التشغيل التلقائي:
    // أول تفاعل من المستخدم هيشغلها مباشرة
    enablePlayOnFirstInteraction();
  });
}

function enablePlayOnFirstInteraction() {
  const start = () => {
    audio.play().catch(() => {});
    window.removeEventListener("click", start);
    window.removeEventListener("keydown", start);
    window.removeEventListener("touchstart", start);
  };

  window.addEventListener("click", start, { once: true });
  window.addEventListener("keydown", start, { once: true });
  window.addEventListener("touchstart", start, { once: true });
}

// زر كتم/تشغيل الصوت
muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  audio.muted = isMuted;
  muteBtn.textContent = isMuted ? "🔇 Muted" : "🔊 Sound";
});

// تشغيل عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", tryAutoPlay);
