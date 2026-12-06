// Abstract toggles. Without JavaScript, abstracts are simply visible.
document.querySelectorAll('.abs-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var box = document.getElementById(btn.getAttribute('aria-controls'));
    var open = box.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
