/* Default playback speed. DEFAULT_RATE: 0.5 ~ 2.0. */
/* A manually chosen speed is remembered for next launch. */

const DEFAULT_RATE = 1.25;
const STORE_KEY = 'yt-lite-playback-rate';

function getSavedRate() {
  const saved = parseFloat(localStorage.getItem(STORE_KEY));
  return Number.isFinite(saved) && saved > 0 ? saved : DEFAULT_RATE;
}

function applyRate(video) {
  if (!video) return;
  const target = getSavedRate();
  if (Math.abs(video.playbackRate - target) > 0.01) {
    video.playbackRate = target;
  }
}

function watchVideo(video) {
  applyRate(video);
  video.addEventListener('ratechange', () => {
    if (video.playbackRate > 0) {
      localStorage.setItem(STORE_KEY, String(video.playbackRate));
    }
  });
}

function bindAll() {
  document.querySelectorAll('video').forEach((video) => {
    if (!video.__ytLiteWatched) {
      video.__ytLiteWatched = true;
      watchVideo(video);
    }
  });
}

const observer = new MutationObserver(bindAll);
observer.observe(document.documentElement, { childList: true, subtree: true });
bindAll();
