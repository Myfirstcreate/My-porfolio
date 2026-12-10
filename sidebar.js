// Shared AK Garage sidebar for every page except index.html, which already has
// one. One file keeps the order and the VIP Plates look the same everywhere, so
// the list only has to be edited in one place.
//
// Desktop: a fixed column on the left, and the page moves right by the same
// width. Phone and tablet: the column slides in from the left over a backdrop,
// opened by the "Menu" button. Nothing shows on the printed report.
(function () {
	if (document.getElementById('ak-sidebar') || document.querySelector('.sidebar')) return;

	var NAV = [
		{ href: 'index.html', icon: 'layout-dashboard', label: 'Overview' },
		{ href: 'vipplates.html', icon: 'award', label: 'VIP Plates', plate: true },
		{ href: 'mrakcars.html', icon: 'file-text', label: 'Mr AK Cars' },
		{ href: 'warehouse.html', icon: 'package', label: 'Mr AK Car Service' },
		{ href: 'weekly-report.html', icon: 'calendar-days', label: 'Weekly Report' },
		{ href: 'daily-report-service.html', icon: 'clipboard-list', label: 'Daily Report Service' },
		{ href: 'Fleetauditreports.html', icon: 'file-text', label: 'Fleet Audit Report' },
		{ href: 'project.html', icon: 'wrench', label: 'Build Queue' },
		{ href: 'vehicles.html', icon: 'car-front', label: 'Vehicle Gallery' },
		{ href: 'motorcycles.html', icon: 'bike', label: 'Motorcycles' },
		{ href: 'vipmoto.html', icon: 'gem', label: 'VIP Motorcycle Plates' },
		{ href: 'vvipboss.html', icon: 'car-front', label: 'VVIP Boss' },
		{ href: 'maintenance.html', icon: 'clipboard-check', label: 'VVIP Maintenance Record' }
	];

	var CSS = [
		'html.ak-sidebar-on body{padding-left:236px}',
		'#ak-sidebar{position:fixed;top:0;left:0;bottom:0;width:236px;padding:27px 17px;display:flex;flex-direction:column;overflow-y:auto;background:#090a09;border-right:1px solid #292d29;z-index:9000;font-family:\'Space Grotesk\',sans-serif}',
		'#ak-sidebar .ak-brand{display:flex;align-items:center;gap:11px;padding:0 11px 26px}',
		'#ak-sidebar .ak-mark{width:30px;height:30px;flex:0 0 auto;border-radius:50%;display:grid;place-items:center;background:#c4f04e;color:#070807;font-size:12px;font-weight:700}',
		'#ak-sidebar .ak-brand strong{font-size:14px;letter-spacing:.08em;color:#f0f3ec}',
		'#ak-sidebar .ak-brand small{display:block;margin-top:3px;color:#8b9388;font:10px \'DM Mono\',monospace;letter-spacing:.08em}',
		'#ak-sidebar .ak-label{padding:0 12px 10px;color:#5d655b;font:10px \'DM Mono\',monospace;letter-spacing:.13em;text-transform:uppercase}',
		'#ak-sidebar nav{display:grid;gap:4px}',
		'#ak-sidebar a{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:5px;color:#8b9388;font-size:14px;text-decoration:none}',
		'#ak-sidebar a:hover,#ak-sidebar a:focus-visible{color:#f0f3ec;background:#1d221d;outline:0}',
		'#ak-sidebar a.active{color:#f0f3ec;background:#1d221d;box-shadow:inset 3px 0 #c4f04e}',
		'#ak-sidebar a svg{width:16px;height:16px;flex:0 0 auto}',
		'#ak-sidebar a.ak-plate{margin:3px 0;padding:9px 13px;min-height:43px;border:1px solid #141414;border-radius:7px;background:#fff;color:#141414;box-shadow:0 2px 0 #b9bcb4,0 6px 14px rgba(0,0,0,.35)}',
		'#ak-sidebar a.ak-plate span{font:700 12px \'DM Mono\',monospace;letter-spacing:.12em;text-transform:uppercase}',
		'#ak-sidebar a.ak-plate svg{color:#141414}',
		'#ak-sidebar a.ak-plate:hover,#ak-sidebar a.ak-plate:focus-visible{color:#141414;background:#fff;outline:2px solid #c4f04e;outline-offset:2px}',
		'#ak-sidebar a.ak-plate.active{color:#141414;background:#fff;box-shadow:0 0 0 2px #c4f04e,0 6px 14px rgba(0,0,0,.35)}',
		'.ak-nav-toggle{position:fixed;right:16px;bottom:16px;z-index:9100;display:none;align-items:center;gap:8px;padding:10px 15px;border:1px solid #141414;border-radius:999px;background:#fff;color:#141414;font:700 10px \'DM Mono\',monospace;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;box-shadow:0 2px 0 #b9bcb4,0 6px 14px rgba(0,0,0,.5)}',
		'.ak-nav-toggle:hover{outline:2px solid #c4f04e;outline-offset:2px}',
		'.ak-nav-toggle svg{width:14px;height:14px}',
		'.ak-nav-backdrop{position:fixed;inset:0;z-index:8990;background:rgba(4,5,4,.74);opacity:0;visibility:hidden;transition:opacity .2s ease,visibility .2s ease}',
		'body.ak-nav-open .ak-nav-backdrop{opacity:1;visibility:visible}',
		'body.ak-nav-open{overflow:hidden}',
		'@media (max-width:1023px){html.ak-sidebar-on body{padding-left:0}#ak-sidebar{transform:translateX(-100%);transition:transform .22s ease;box-shadow:0 0 40px rgba(0,0,0,.6)}body.ak-nav-open #ak-sidebar{transform:none}.ak-nav-toggle{display:flex}}',
		'@media print{#ak-sidebar,.ak-nav-toggle,.ak-nav-backdrop{display:none!important}html.ak-sidebar-on body{padding-left:0}}'
	].join('');

	var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
	var links = NAV.map(function (item) {
		var active = item.href.toLowerCase() === current ? ' active' : '';
		var plate = item.plate ? ' ak-plate' : '';
		return '<a class="ak-nav-link' + plate + active + '" href="' + item.href + '"' +
			(active ? ' aria-current="page"' : '') + '>' +
			'<i data-lucide="' + item.icon + '"></i><span>' + item.label + '</span></a>';
	}).join('');

	var style = document.createElement('style');
	style.id = 'ak-sidebar-style';
	style.textContent = CSS;
	document.head.appendChild(style);

	var wrap = document.createElement('div');
	wrap.innerHTML =
		'<aside id="ak-sidebar" aria-label="Workspace navigation">' +
			'<div class="ak-brand"><span class="ak-mark">AK</span><span><strong>AK GARAGE</strong><small>MODIFICATION LAB</small></span></div>' +
			'<div class="ak-label">Workspace</div>' +
			'<nav aria-label="Main navigation">' + links + '</nav>' +
		'</aside>' +
		'<div class="ak-nav-backdrop" data-close aria-hidden="true"></div>' +
		'<button class="ak-nav-toggle" type="button" aria-controls="ak-sidebar" aria-expanded="false" aria-label="Open navigation"><i data-lucide="menu"></i><span>Menu</span></button>';

	var fragment = document.createDocumentFragment();
	while (wrap.firstChild) fragment.appendChild(wrap.firstChild);
	document.body.appendChild(fragment);

	document.documentElement.classList.add('ak-sidebar-on');

	var toggle = document.querySelector('.ak-nav-toggle');
	function setOpen(open) {
		document.body.classList.toggle('ak-nav-open', open);
		if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
	}
	if (toggle) toggle.addEventListener('click', function () { setOpen(!document.body.classList.contains('ak-nav-open')); });
	document.querySelector('.ak-nav-backdrop').addEventListener('click', function () { setOpen(false); });
	document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setOpen(false); });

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
