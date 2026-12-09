const WHATSAPP_URL = "https://chat.whatsapp.com/ExPsQBleS1I7YBLDA3XM1g?s=cl&p=a&iam=2";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const toggleBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Active Link Highlight
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Start Live Clock on Every Page
  updateLiveClock();
  setInterval(updateLiveClock, 1000);
});

function updateLiveClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  const dateStr = now.toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const navClock = document.getElementById("navClock");
  if (navClock) navClock.textContent = timeStr;

  const heroTime = document.getElementById("heroClockTime");
  if (heroTime) heroTime.textContent = timeStr;

  const heroDate = document.getElementById("heroClockDate");
  if (heroDate) heroDate.textContent = dateStr;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  let toast = document.getElementById("kgcscToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "kgcscToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

async function copyText(text, label = "কপি হয়েছে!") {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    showToast("কপি করা যায়নি, ম্যানুয়ালি কপি করো।");
  }
}

function updateBestScore(gameKey, score) {
  const key = `kgcsc_best_${gameKey}`;
  const prev = Number(localStorage.getItem(key) || 0);
  if (score > prev) {
    localStorage.setItem(key, String(score));
    return score;
  }
  return prev;
}

function getBestScore(gameKey) {
  return Number(localStorage.getItem(`kgcsc_best_${gameKey}`) || 0);
}
