/*
 * Router sederhana berbasis hash: index.html#/1 ... index.html#/9
 * Memakai hash supaya refresh & tombol "back" browser selalu jalan di GitHub Pages
 * (hosting statis tanpa pengaturan rewrite).
 */
(function () {
  'use strict';

  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var byId = {};
  pages.forEach(function (p) { byId[p.getAttribute('data-page')] = p; });

  function currentId() {
    var m = /^#\/(\d+)/.exec(location.hash);
    return m && byId[m[1]] ? m[1] : '1';
  }

  function show() {
    var id = currentId();
    pages.forEach(function (p) {
      var on = p === byId[id];
      p.classList.toggle('is-active', on);
      if (on) { p.removeAttribute('aria-hidden'); } else { p.setAttribute('aria-hidden', 'true'); }
    });
    window.scrollTo(0, 0);
    var h = byId[id].querySelector('h1');
    if (h) h.focus({ preventScroll: true });
    document.title = id === '1' ? 'I’m Sorry, Love...' : 'I’m Sorry, Love... · ' + id + '/9';
  }

  // Gambar opsional (mis. page5.gif / page8.gif): sembunyikan kalau filenya belum ada.
  document.querySelectorAll('img[data-optional]').forEach(function (img) {
    function hide() { img.hidden = true; }
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });

  // Lagu lokal diputar saat pengunjung pertama kali menekan/menyentuh apa pun di website.
  // (Browser memblokir autoplay suara, jadi kita nunggu interaksi pertama.)
  var bgm = document.getElementById('bgm');
  if (bgm) {
    var started = false;
    function playBgm() {
      if (started) return;
      started = true;
      bgm.volume = 0.6; // 0.0 - 1.0, kecilkan kalau mau pelan
      bgm.play().catch(function () { /* file belum ada/di-blokir: abaikan saja */ });
      removeListeners();
    }
    var events = ['click', 'touchstart', 'keydown'];
    function removeListeners() {
      events.forEach(function (ev) {
        document.removeEventListener(ev, playBgm);
      });
    }
    events.forEach(function (ev) {
      document.addEventListener(ev, playBgm, { passive: true });
    });
  }

  // Tombol Back di page-7 buka WhatsApp dengan pesan siap kirim.
  var WA_NUMBER = '6285119260453';
  var WA_MESSAGE = 'Aku udah baca suratnya... 🤍';
  var backToWa = document.getElementById('back-to-wa');
  if (backToWa) {
    backToWa.addEventListener('click', function (e) {
      e.preventDefault();
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_MESSAGE);
      window.open(url, '_blank');
    });
  }

  window.addEventListener('hashchange', show);
  show();
})();
