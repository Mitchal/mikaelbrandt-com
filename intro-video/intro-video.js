// The intro video plays at 1.5x by default and starts on its own, muted,
// with captions showing. Browsers only allow autoplay without sound, so a
// visitor who unmutes keeps watching from where it is. Visitors who asked
// for reduced motion get the poster and press play themselves.
const video = document.querySelector(".intro-video video");

if (video) {
  // The default rate survives the browser reloading the source; the plain
  // rate is set too because some browsers only read the default on load.
  video.defaultPlaybackRate = 1.5;
  video.playbackRate = 1.5;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.muted = true;
    video.play().catch(() => {}); // blocked autoplay just leaves the poster
  }
}
