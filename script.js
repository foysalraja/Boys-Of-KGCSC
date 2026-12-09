document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});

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
