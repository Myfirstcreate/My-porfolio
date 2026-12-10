// Sidebar behaviour for the 12 workspace pages. index.html has its own sidebar.
//
// The markup and the styles ship with each page (see sidebar.css), so the column
// and the space it takes are correct on the first paint. This file only adds
// what a click needs: the current-page highlight, the phone drawer and the icons.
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

	// Lucide is in the <head> of every page, so the icons are ready here.
	if (window.lucide) window.lucide.createIcons();
})();
