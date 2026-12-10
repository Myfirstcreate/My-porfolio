// The sidebar markup is written into 12 pages, so it is on screen at the first
// paint. This guard fails when one copy drifts from the others.
// Run: node check-sidebar.js
const fs = require('fs');

const pages = [
	'daily-report-service.html', 'Fleetauditreports.html', 'maintenance.html',
	'motorcycles.html', 'mrakcars.html', 'project.html', 'vehicles.html',
	'vipplates.html', 'vipmoto.html', 'vvipboss.html', 'warehouse.html',
	'weekly-report.html'
];

const problems = [];
let reference = '';

for (const page of pages) {
	const html = fs.readFileSync(page, 'utf8');
	const start = html.indexOf('<aside id="ak-sidebar"');
	const end = html.indexOf('</aside>', start);
	if (start === -1 || end === -1) {
		problems.push(page + ': no <aside id="ak-sidebar"> block');
		continue;
	}
	const aside = html.slice(start, end + '</aside>'.length);
	if (!reference) reference = aside;
	else if (aside !== reference) problems.push(page + ': sidebar block differs from ' + pages[0]);
	if (!/<html[^>]+class="[^"]*ak-sidebar-on/.test(html)) problems.push(page + ': <html> needs class="ak-sidebar-on"');
	if (!/<link[^>]+href="sidebar\.css"/.test(html)) problems.push(page + ': no sidebar.css link');
	if (!/<script src="sidebar\.js"><\/script>/.test(html)) problems.push(page + ': no sidebar.js script');
	if (!/unpkg\.com\/lucide/.test(html)) problems.push(page + ': no Lucide script tag');
}

if (problems.length) {
	console.log(problems.join('\n'));
	process.exit(1);
}
console.log('Sidebar is the same on all ' + pages.length + ' pages.');
