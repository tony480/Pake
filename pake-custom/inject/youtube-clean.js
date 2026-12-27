/* Clean ad nodes and auto-click skip button. */
/* AUTO_SKIP = true: click the skip-ad button when it appears. */
/* Unskippable ads still play. */

const AUTO_SKIP = true;

const AD_SELECTORS = [
  "#masthead-ad",
  "ytd-ad-slot-renderer",
  ".ytd-ad-slot-renderer",
  "ytd-banner-ad-renderer",
  ".ytd-banner-ad-renderer",
  "ytd-companion-ad-renderer",
  "ytd-promoted-video-renderer",
  ".ytd-promoted-video-renderer",
  ".ytp-ad-overlay-container",
  ".ytp-ad-module",
];

function cleanAds() {
  AD_SELECTORS.forEach((sel) => {
    document.querySelectorAll(sel).forEach((node) => node.remove());
  });

  if (AUTO_SKIP) {
    const skipBtn = document.querySelector(
      ".ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button, button.ytp-ad-skip-button-modern",
    );
    if (skipBtn) skipBtn.click();
  }
}

const observer = new MutationObserver(cleanAds);
observer.observe(document.documentElement, { childList: true, subtree: true });
cleanAds();
