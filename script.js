// Edit these two lists to add a project or change a role.
const projects = [
  {
    title: 'Spotify redesign', img: 'spotify',
    tech: 'React, Next.js, Recoil, Tailwind CSS',
    text: "A responsive music player that runs on Spotify's API.",
    code: 'https://github.com/brodriguezh/Spotify-Redesign',
  },
  {
    title: 'Web 3.0 portfolio', img: 'spline',
    tech: 'React, Spline, Framer Motion, Tailwind CSS, Firebase',
    text: 'A personal site built around a 3D scene you can drag to orbit.',
    code: 'https://github.com/brodriguezh/web-3.0-Spline',
  },
  {
    title: 'Unichat', img: 'unichat',
    tech: 'React, Firebase, Chat Engine',
    text: 'A messenger with Google and Facebook sign-in, multiple rooms, image support and online status.',
    code: 'https://github.com/brodriguezh/Chat-Engine-Messager-Clone',
  },
  {
    title: 'YouTube rebuild', img: 'youtube',
    tech: 'React, TypeScript, Redux, RapidAPI, Tailwind CSS',
    text: 'Browse categories and channel pages, and play videos inside the app.',
    code: 'https://github.com/brodriguezh/youtube-clone',
  },
];

// "from" is [year, month]. A role with no "to" is drawn as running to today.
const roles = [
  {
    title: 'Support analyst', org: 'PAR OPS (Delaget), remote',
    about: 'Restaurant analytics and back-office software, part of PAR Technology.', from: [2023, 3], since: 'Since March 2023',
    text: 'Support fast food franchises. Monitor daily data from POS systems, API and FTP polling, and drive-thru timers, and correct it when it is wrong. Lead team meetings, keep the knowledge base current and work with IT teams on upgrades.',
  },
  {
    title: 'Client support technician', org: 'Softdocs, remote',
    about: 'Document management and process automation for education and government.', from: [2024, 8], since: 'Since Aug 2024',
    text: 'Support school systems on Central, Content and Doc e Serve: custom forms and workflows, SQL and API integrations, document storage, check printing, and user roles and permissions.',
  },
  {
    title: 'Frontend developer', org: 'Self-employed, remote', from: [2020, 9], to: [2025, 2], since: 'Sept 2020 to early 2025',
    text: 'Built interfaces, form builders and API integrations for 50+ client projects.',
  },
];

// How data moves at each job, and what Brandon troubleshoots there.
const flows = [
  {
    title: 'Restaurant data', org: 'PAR OPS (Delaget)',
    steps: ['Restaurant POS system', 'FTP and SFTP servers', 'File processing', 'Coach, Detect and Recovery platforms'],
    fix: 'Incorrect data points and polling failures. I remote into servers, check SFTP sites and work with POS support teams.',
  },
  {
    title: 'School forms and records', org: 'Softdocs Central and Content',
    steps: ['Custom form in Central', 'Student or employee submits', 'Business workflow', 'Filed in Content'],
    fix: 'Field mapping, form HTML and JavaScript, and workflows that route to the wrong place.',
  },
  {
    title: 'Checks and purchase orders', org: 'Softdocs Doc e Serve',
    steps: ['ERP system data', 'Processing', 'Custom template', 'Printed check or emailed PDF'],
    fix: 'I build the templates that turn ERP data into AP checks, purchase orders and direct deposit notices.',
    label: 'What I do',
  },
];

{
  const $ = id => document.getElementById(id);

  $('shots').innerHTML = projects.map(p => `<article>
    <img src="img/${p.img}.webp" alt="Screenshot of ${p.title}" loading="lazy" width="1400" height="780">
    <h3>${p.title}</h3><p class="tech">${p.tech}</p><p>${p.text}</p>
    <a href="${p.code}" aria-label="${p.title} code on GitHub">View code on GitHub</a></article>`).join('');

  $('flows').innerHTML = flows.map(f => `<article>
    <header><h3>${f.title}</h3><p>${f.org}</p></header>
    <ol>${f.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <p><strong>${f.label || 'What I troubleshoot'}:</strong> ${f.fix}</p></article>`).join('');

  const today = new Date();
  const months = ([y, m]) => (today.getFullYear() - y) * 12 + today.getMonth() + 1 - m;
  const ended = r => r.to ? months(r.to) : 0;
  const longest = Math.max(...roles.map(r => months(r.from)));
  $('roles').innerHTML = roles.map(r => `<article class="role">
    <div class="bar"><b${r.to ? ' class="ended"' : ''} style="width:${(months(r.from) - ended(r)) / longest * 100}%;right:${ended(r) / longest * 100}%">${r.since}</b></div>
    <header><h3>${r.title}</h3><p>${r.org}</p>${r.about ? `<p class="about">${r.about}</p>` : ''}</header><p>${r.text}</p></article>`).join('');
  $('year').textContent = today.getFullYear();

  // Skyline. Colours are CSS variables, so each scene recolours the same drawing.
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const box = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:var(--${f})"/>`;
  const windows = (x, y, w, h, sx = 13, sy = 17) => {
    let s = '';
    for (let j = y + 14; j < y + h - 10; j += sy)
      for (let i = x + 9; i < x + w - 9; i += sx)
        s += `<rect class="win" data-n="${Math.floor(rnd() * 100)}" x="${i}" y="${j}" width="6" height="9" fill="#ffd84a"/>`;
    return s;
  };
  // A block has a lit face, a shaded right side and windows on both.
  const block = (x, w, h, f) => {
    const y = 560 - h;
    return box(x, y, w, h, f) + `<path d="M${x + w * .68} ${y}h${w * .32}v${h}h${-w * .32}z" fill="#1d0f38" opacity=".2"/>` + windows(x, y, w, h);
  };
  const far = [[0, 90, 120], [80, 70, 165], [170, 100, 130], [290, 60, 190], [370, 90, 150], [470, 70, 230], [560, 80, 180], [690, 60, 270], [900, 80, 240], [1000, 70, 300], [1090, 90, 210], [1200, 60, 280], [1280, 80, 200], [1370, 70, 250]]
    .map(([x, w, h]) => box(x, 560 - h, w, h, 'far')).join('');
  // Tall tower with stepped crown, open pyramid and spire.
  const spire = box(796, 170, 96, 390, 'mid') + '<path d="M861 170h31v390h-31z" fill="#1d0f38" opacity=".2"/>' + windows(796, 170, 96, 390)
    + box(806, 150, 76, 22, 'mid') + box(816, 134, 56, 18, 'mid')
    + '<path d="M818 134 844 62l26 72z" fill="#ffb347"/><path d="M844 62l26 72h-17z" fill="#d9772e"/><path d="M826 112h36M832 95h24" stroke="#6b2445" stroke-width="3"/><path d="M844 66V22" stroke="#ffb347" stroke-width="4"/>';
  // Round glass hotel tower.
  const round = '<path d="M612 262q38-16 76 0v298h-76z" style="fill:var(--mid)"/><path d="M664 254q14 2 24 8v298h-24z" fill="#1d0f38" opacity=".2"/><path d="M626 262v298M640 258v302M654 257v303M668 258v302" stroke="#fff" stroke-opacity=".22" stroke-width="3"/>'
    + '<path d="M620 246h60v14h-60z" style="fill:var(--near)"/><path d="M620 252h60" stroke="#ffd84a" stroke-width="4"/>';
  const mid = block(30, 84, 170, 'mid') + block(210, 70, 205, 'mid') + block(400, 96, 215, 'mid') + block(520, 68, 270, 'mid') + round + block(706, 74, 320, 'mid') + spire
    + block(1030, 92, 330, 'mid') + '<path d="M1030 230 1076 180l46 50z" style="fill:var(--mid)"/>' + block(1150, 80, 400, 'mid') + box(1168, 140, 44, 22, 'mid') + block(1260, 74, 270, 'mid') + block(1350, 90, 340, 'mid');
  const near = block(-10, 90, 90, 'near') + block(110, 120, 125, 'near') + block(290, 130, 110, 'near') + block(455, 100, 150, 'near') + block(575, 110, 100, 'near') + block(700, 90, 140, 'near')
    + block(1080, 130, 150, 'near') + block(1235, 100, 190, 'near') + block(1350, 100, 130, 'near');
  const cx = 940, cy = 424, R = 88, ang = [...Array(16).keys()].map(i => i * Math.PI / 8);
  const at = (a, r) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  const wheel = `<path d="M${cx} ${cy} ${cx - 46} 560M${cx} ${cy} ${cx + 46} 560" stroke="#fff" stroke-width="7"/>
    <g class="spin" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${R - 14}" fill="none" stroke="#fff" stroke-width="2"/>
    <path d="${ang.map(a => `M${cx} ${cy}L${at(a, R)}`).join('')}" stroke="#fff" stroke-width="1.6"/>
    ${ang.map(a => { const [x, y] = at(a, R + 3).split(' '); return `<circle cx="${x}" cy="${y}" r="8" fill="#ffd84a" stroke="#6b2445" stroke-width="2"/>`; }).join('')}</g><circle cx="${cx}" cy="${cy}" r="9" fill="#fff"/>`;
  const trees = [...Array(64).keys()].map(i => `<circle cx="${i * 23 + rnd() * 8}" cy="${556 - rnd() * 8}" r="${14 + rnd() * 11}" style="fill:var(--near)"/>`).join('');
  $('town').innerHTML = far + mid + near + wheel + trees;

  const wins = [...document.querySelectorAll('#town .win')];
  const hour = $('hour'), lights = $('lights'), hero = $('top'), sun = $('sun');
  const paint = () => {
    const h = +hour.value, H = Math.floor(h), m = String(Math.round(h % 1 * 60)).padStart(2, '0');
    const label = `${H % 12 || 12}:${m} ${H < 12 ? 'am' : 'pm'}`;
    $('clock').textContent = 'Atlanta, ' + label;
    hour.setAttribute('aria-valuetext', label);
    hero.dataset.scene = h < 6 ? 'night' : h < 9 ? 'dawn' : h < 16.5 ? 'noon' : h < 19.25 ? 'golden' : h < 20.75 ? 'dusk' : 'night';
    // The sun crosses from 6 am to 8:45 pm, then the moon takes over.
    const day = h >= 6 && h < 20.75, t = day ? (h - 6) / 14.75 : h < 6 ? .82 : .55 + (h - 20.75) / 12;
    // On wide screens it stays right of the headline; on narrow ones it stays inside the crop.
    const [from, to] = matchMedia('(max-width:1000px)').matches ? [520, 930] : [740, 1330];
    sun.setAttribute('cx', from + t * (to - from));
    sun.setAttribute('cy', 330 - Math.sin(Math.PI * t) * 240);
    sun.setAttribute('r', day ? 54 : 34);
  };
  const light = () => wins.forEach(w => w.setAttribute('opacity', +w.dataset.n < +lights.value ? 1 : .12));
  hour.addEventListener('input', paint);
  lights.addEventListener('input', light);
  $('wheel-on').addEventListener('change', e => document.body.classList.toggle('still', !e.target.checked));
  $('console').addEventListener('submit', e => e.preventDefault());
  $('now').addEventListener('click', () => {
    const [H, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number);
    // Between midnight and 5 am the scene is the same night sky, so only the label needs the real hour.
    hour.value = H < 5 ? 23.75 : H + m / 60;
    paint();
    $('clock').textContent = `Atlanta, ${H % 12 || 12}:${String(m).padStart(2, '0')} ${H < 12 ? 'am' : 'pm'}`;
  });
  paint();
  light();

  $('copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText('brdzh.business@gmail.com'); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select the address to copy'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 2500);
  });
}
