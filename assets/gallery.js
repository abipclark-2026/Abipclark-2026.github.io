/* Screenshot gallery. Each screenshot is a normal link to the full image, so it
   still works without JavaScript. With JavaScript, the link opens a modal
   <dialog>: Esc or Close shuts it, arrow keys or Previous/Next move between
   images, and focus goes back to the screenshot that opened it. */
(function () {
  var galleries = document.querySelectorAll('[data-gallery]');
  if (!galleries.length || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Screenshot viewer');
  dialog.innerHTML =
    '<div class="lightbox-inner">' +
      '<div class="lightbox-bar">' +
        '<span class="lb-count" aria-live="polite"></span>' +
        '<button type="button" class="lb-btn" data-close>Close</button>' +
      '</div>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<div class="lightbox-bar">' +
        '<button type="button" class="lb-btn" data-prev>← Previous</button>' +
        '<button type="button" class="lb-btn" data-next>Next →</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector('img');
  var cap = dialog.querySelector('figcaption');
  var count = dialog.querySelector('.lb-count');
  var items = [], index = 0, opener = null;

  function show(i) {
    index = (i + items.length) % items.length;
    var link = items[index];
    var thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = link.getAttribute('data-caption') || '';
    count.textContent = (index + 1) + ' of ' + items.length;
  }

  galleries.forEach(function (gallery) {
    var links = Array.prototype.slice.call(gallery.querySelectorAll('a.shot-link'));
    links.forEach(function (link, i) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        items = links;
        opener = link;
        show(i);
        dialog.showModal();
        dialog.querySelector('[data-close]').focus();
      });
    });
  });

  dialog.querySelector('[data-close]').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('[data-prev]').addEventListener('click', function () { show(index - 1); });
  dialog.querySelector('[data-next]').addEventListener('click', function () { show(index + 1); });
  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') { show(index - 1); event.preventDefault(); }
    if (event.key === 'ArrowRight') { show(index + 1); event.preventDefault(); }
  });
  // A click on the dark backdrop (outside the content) closes the viewer.
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
