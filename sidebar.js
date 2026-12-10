// Sidebar behaviour for every page except index.html, which has its own.
//
// The sidebar markup and its CSS are already in the page (see sidebar.css), so
// the column and the space it takes are correct on the first paint. This file
// only adds what a click needs: the phone drawer, the current-page highlight
// and the icons.
(function () {
	var sidebar = document.getElementById('ak-sidebar');
	if (!sidebar) return;

	var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
	var links = sidebar.querySelectorAll('a');
	for (var i = 0; i < links.length; i++) {
		var href = (links[i].getAttribute('href') || '').toLowerCase();
		if (href === current) {
			links[i].classList.add('active');
			links[i].setAttribute('aria-current', 'page');
		}
	}

	var toggle = document.querySelector('.ak-nav-toggle');
	var backdrop = document.querySelector('.ak-nav-backdrop');

	function setOpen(open) {
		document.body.classList.toggle('ak-nav-open', open);
		if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
	}

	if (toggle) toggle.addEventListener('click', function () { setOpen(!document.body.classList.contains('ak-nav-open')); });
	if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape') setOpen(false);
	});
	// A link tap closes the drawer, so the next page is not hidden behind it.
	sidebar.addEventListener('click', function (event) {
		if (event.target.closest('a')) setOpen(false);
	});

	function drawIcons() {
		if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
	}
	if (window.lucide) {
		drawIcons();
	} else {
		// The four pages without Lucide get it now, so every sidebar has icons.
		var script = document.createElement('script');
		script.src = 'https://unpkg.com/lucide@1.55.0/dist/umd/lucide.min.js';
		script.onload = drawIcons;
		document.head.appendChild(script);
	}
})();
