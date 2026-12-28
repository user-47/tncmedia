// Showreel player. To change the film, replace assets/showreel.mp4 and assets/showreel-poster.jpg.
(function () {
  var FPS = 24;
  var box = document.getElementById('player'), video = box.querySelector('video');
  var play = document.getElementById('p-play'), big = document.getElementById('p-big');
  var seek = document.getElementById('p-seek'), time = document.getElementById('p-time');
  var mute = document.getElementById('p-mute'), full = document.getElementById('p-full');

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function timecode(s) {
    var f = Math.floor(s * FPS + 0.01);
    return [Math.floor(f / FPS / 3600), Math.floor(f / FPS / 60) % 60, Math.floor(f / FPS) % 60, f % FPS].map(two).join(':');
  }
  function draw() {
    var d = video.duration || 0, p = d ? video.currentTime / d : 0;
    seek.value = Math.round(p * 1000);
    seek.style.setProperty('--p', p * 100 + '%');
    seek.setAttribute('aria-valuetext', Math.floor(video.currentTime) + ' of ' + Math.round(d) + ' seconds');
    time.textContent = timecode(video.currentTime);
  }
  function loop() { draw(); if (!video.paused) requestAnimationFrame(loop); }
  function toggle() {
    if (!video.paused) { video.pause(); return; }
    var started = video.play();
    if (started) started.catch(function () { /* the browser blocked playback; the play button stays available */ });
  }
  function state() {
    box.classList.toggle('playing', !video.paused);
    play.setAttribute('aria-label', video.paused ? 'Play' : 'Pause');
  }

  video.addEventListener('play', function () { box.classList.add('started'); state(); loop(); });
  video.addEventListener('pause', state);
  video.addEventListener('timeupdate', draw);
  video.addEventListener('loadedmetadata', draw);
  play.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  big.addEventListener('click', function () { toggle(); play.focus({ preventScroll: true }); });
  seek.addEventListener('input', function () {
    if (!video.duration) return;
    box.classList.add('started');
    video.currentTime = seek.value / 1000 * video.duration;
  });
  mute.addEventListener('click', function () {
    video.muted = !video.muted;
    box.classList.toggle('muted', video.muted);
    mute.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute');
  });
  full.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.requestFullscreen) box.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen(); // iPhone
  });
  var dialog = document.getElementById('showreel');
  function openReel() {
    if (!dialog.open) dialog.showModal();
    if (video.paused) toggle();
  }
  document.querySelectorAll('[data-play]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      // The mobile navigation collapses as the player opens. Return focus to its toggle on close.
      if (link.closest('.nav.open')) document.querySelector('.menu-toggle').focus({ preventScroll: true });
      openReel();
    });
  });
  dialog.querySelector('.close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', function () {
    video.pause();
    if (location.hash === '#showreel') history.replaceState(history.state, '', location.href.split('#')[0]);
  });
  function checkHash() {
    if (location.hash === '#showreel') openReel();
  }
  window.addEventListener('hashchange', checkHash);
  checkHash();
})();
