{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 60) : ms));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- content ---------- */
const flows = {
  lead: {label: 'New lead', nodes: [
    {k: 'Notice', t: 'A lead comes in', d: 'A web form, ad or listing enquiry lands at 9:47 PM.'},
    {k: 'Think', t: 'Plan the reply', d: 'The model reads the enquiry and picks the questions that matter.'},
    {k: 'Act', t: 'Text and qualify', d: 'Replies by text within a minute and asks about area, urgency and timing.'},
    {k: 'Check', g: 1, t: 'Rules first', d: 'Never quotes a price, declines out-of-area leads politely, flags anything odd.'},
    {k: 'Result', t: 'Job on the calendar', d: 'Books the slot and sends the owner a one-line summary.'}]},
  call: {label: 'Missed call', nodes: [
    {k: 'Notice', t: 'The phone rings out', d: 'The owner is on a roof, or it is after hours.'},
    {k: 'Think', t: 'Understand the caller', d: 'Works out what they need from the first few sentences.'},
    {k: 'Act', t: 'Answer and book', d: 'Answers common questions and books the appointment.'},
    {k: 'Check', g: 1, t: 'Know when to hand off', d: 'Emergencies and upset callers go straight to the owner.'},
    {k: 'Result', t: 'Nothing slips', d: 'The owner gets a text summary with the caller\u2019s number.'}]},
  invoice: {label: 'Overdue invoice', nodes: [
    {k: 'Notice', t: 'An invoice goes overdue', d: 'Spotted in QuickBooks or Xero the day it passes due.'},
    {k: 'Think', t: 'Pick the tone', d: 'Reads the history: first nudge, second reminder or a firmer note.'},
    {k: 'Act', t: 'Send from your inbox', d: 'A polite reminder from your own email, in your words.'},
    {k: 'Check', g: 1, t: 'You approve the hard ones', d: 'Disputes and large amounts wait for your yes.'},
    {k: 'Result', t: 'Cash comes in', d: 'Promised dates are logged and you get a weekly list of who owes what.'}]}
};

const services = [
  {n: 'Speed-to-lead agent', tag: 'Start here', p: '$1,500 setup', m: '+ $497 a month',
   d: 'Replies to every new enquiry within a minute by text or email, asks your qualifying questions and books the call on your calendar. Leads that go quiet get two or three polite follow-ups.',
   f: 'For roofers, HVAC, solar, real estate agents and clinics that pay for leads.'},
  {n: 'AI phone receptionist', p: '$1,000 setup', m: '+ $397 a month, 400 minutes included',
   d: 'Answers the calls you miss or that come after hours, handles common questions, books the appointment and texts you a summary with the caller\u2019s number.',
   f: 'For HVAC, plumbers, electricians, dentists and vets.'},
  {n: 'Invoice follow-up agent', p: '$1,200 setup', m: '+ $347 a month',
   d: 'Reads unpaid invoices from QuickBooks or Xero, sends reminders from your own email that get firmer over time, logs promised dates and sends you a weekly list. Disputes come to you.',
   f: 'For agencies, IT services and contractors on net-30 terms.'}
];

const road = [
  {w: 'One call', t: 'Map the job', d: 'We pick one job, the tools it touches and the number we want to move.'},
  {w: 'Built on your tools', t: 'Build the agent', d: 'I connect your lead sources, calendar or accounting app and write the agent\u2019s instructions in your voice.'},
  {w: 'You approve every word', t: 'Test it together', d: 'You try to break it. Nothing reaches real customers until you are happy with it.'},
  {w: 'Monthly numbers', t: 'Run and improve', d: 'It goes live, I watch it, and each month you see what it answered, booked or collected.'}
];

const projects = [
  {k: 'AI agents', n: 'Multi-agent marketing system', d: 'A set of agents for SpendGuard\u2019s marketing that draft X and Reddit posts from shared positioning, voice and proof files, with a person approving what goes out.'},
  {k: 'SQL', n: 'Olist e-commerce analysis', d: 'Revenue trends, customer behaviour and seller performance from Brazil\u2019s Olist marketplace data.', u: 'https://github.com/prtmjal/Olist-SQL-Analysis'},
  {k: 'SQL', n: 'Netflix content analysis', d: 'Genre mix, release trends and catalogue patterns in Netflix\u2019s content data.', u: 'https://github.com/prtmjal/netflix_sql_project'},
  {k: 'Python', n: 'COVID-19 India analysis', d: 'Case trends, state-by-state impact and recovery patterns across India.', u: 'https://github.com/prtmjal/Covid_19_India_Analysis'}
];

const bars = [['SQL', 95], ['Power BI', 90], ['Excel', 90], ['Python', 85], ['Snowflake', 80]];
const tools = ['Claude API', 'Tool use and agent loops', 'Prompt design', 'Python', 'SQL', 'Next.js', 'TypeScript', 'Supabase', 'Vercel', 'Snowflake', 'Power BI', 'Web scraping', 'SAP data'];

const time = [
  {now: 1, w: 'July 2025 \u2013 now', t: 'Lead I \u2013 Data Science', c: 'UST \u00b7 Kolkata',
   b: []},
  {w: 'May 2023 \u2013 2025', t: 'Operations & Data Analyst', c: 'MH London, a global home decor brand',
   b: ['Tracked marketplace performance for Anji Mountain on Wayfair, Lowe\u2019s and The Home Depot, finding insights that improved sales and ad returns.',
       'Automated Power BI dashboards for weekly leadership reviews, blending sales, operations and marketing data.',
       'Wrote Python scrapers that kept competitor and product data up to date, and presented findings to the CEO and client partners.',
       'Mentored interns in the new operational analytics unit.']},
  {w: 'May 2018 \u2013 May 2023', t: 'Asst. Manager, Data & Operations', c: 'Powmex Steel (Graphite India Limited)',
   b: ['Built Power BI dashboards and production trackers that gave real-time visibility into daily operations.',
       'Automated reporting across Excel and Power BI, saving teams 10+ hours a week.',
       'Pulled production, inventory and quality data from SAP with SQL and built KPI pipelines for throughput, stock, downtime and dispatch.',
       'Wrote a Python scraper for raw-material prices that fed procurement dashboards.']},
  {w: '2012 \u2013 2016', t: 'B.Tech in Computer Science', c: 'Krupajal Engineering College, Bhubaneswar', b: []}
];

/* ---------- render static sections ---------- */
$('svc').innerHTML = services.map((s, i) => `<article class="card${i ? '' : ' lead'}">
  ${s.tag ? `<span class="tag">${s.tag}</span>` : ''}<h3>${s.n}</h3>
  <div class="price">${s.p}<small>${s.m}</small></div><p>${s.d}</p><p class="for">${s.f}</p></article>`).join('');

$('road').innerHTML = road.map(r => `<li><em>${r.w}</em><b>${r.t}</b><span>${r.d}</span></li>`).join('');

$('projects').innerHTML = projects.map(p => `<article class="card"><span class="tag">${p.k}</span><h3>${p.n}</h3><p>${p.d}</p>
  ${p.u ? `<a class="gh" href="${p.u}" rel="noopener">View on GitHub</a>` : ''}</article>`).join('');
$('projects').style.gridTemplateColumns = 'repeat(auto-fit,minmax(min(100%,250px),1fr))';

$('bars').innerHTML = bars.map(([n, v]) => `<li><span>${n}</span><span class="t"><i style="--v:${v}%"></i></span><b>${v}%</b></li>`).join('');
$('tools').innerHTML = tools.map(t => `<li>${t}</li>`).join('');

$('time').innerHTML = time.map(x => `<li${x.now ? ' class="now"' : ''}><em>${x.w}</em><b>${x.t}</b><span class="co">${x.c}</span>
  ${x.b.length ? `<ul>${x.b.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}</li>`).join('');

$('yr').textContent = new Date().getFullYear();

const barObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); barObs.unobserve(e.target); } }), {threshold: .3});
barObs.observe($('bars'));

/* ---------- agent flow ---------- */
let flowKey = 'lead', flowStep = 0, flowTimer;
const tabs = $('flowTabs');
tabs.innerHTML = Object.entries(flows).map(([k, f]) => `<button role="tab" type="button" data-k="${k}" aria-selected="${k === flowKey}">${f.label}</button>`).join('');
function drawFlow() {
  $('flow').innerHTML = flows[flowKey].nodes.map(n => `<li${n.g ? ' class="guard"' : ''}><span class="k">${n.k}</span><b>${n.t}</b><span>${n.d}</span></li>`).join('');
  flowStep = 0; tickFlow();
}
function tickFlow() {
  const items = $('flow').children;
  [...items].forEach((li, i) => li.classList.toggle('on', i === flowStep));
  flowStep = (flowStep + 1) % items.length;
}
tabs.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  flowKey = b.dataset.k;
  tabs.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b));
  drawFlow();
});
drawFlow();
if (!calm) flowTimer = setInterval(tickFlow, 1400);

/* ---------- console agent ---------- */
const log = $('log'), stateEl = $('agentState');
const KB = [
  {id: 'services', keys: ['build', 'service', 'offer', 'agent', 'sell', 'do you do', 'what do', 'help my business', 'automate'], tool: 'search("services")',
   a: 'I build three agents for small businesses: a <a href="#services">Speed-to-lead agent</a> that texts new leads within a minute and books them, an AI phone receptionist for missed calls, and an invoice follow-up agent. Each one is set up around your own tools and run for a monthly fee.'},
  {id: 'price', keys: ['price', 'pricing', 'cost', 'how much', 'charge', 'fee', 'budget'], tool: 'lookup("pricing")',
   a: 'Speed-to-lead: $1,500 setup + $497 a month. Phone receptionist: $1,000 setup + $397 a month with 400 minutes. Invoice follow-up: $1,200 setup + $347 a month. Details are in <a href="#services">Services</a>.'},
  {id: 'demo', keys: ['demo', 'lead', 'show me', 'run', 'simulat', 'example', 'see it', 'watch'], tool: 'demo.run("speed_to_lead")',
   a: 'Starting the Speed-to-lead simulation. <a href="#demo">Jump to the demo</a> to watch a sample lead get answered, qualified and booked.', act: 'demo'},
  {id: 'stack', keys: ['stack', 'skill', 'tech', 'tool', 'python', 'sql', 'language', 'framework', 'claude', 'llm', 'model'], tool: 'search("skills")',
   a: 'Data core: SQL, Power BI, Excel, Python and Snowflake. Agent stack: the Claude API with tool use, Next.js, TypeScript, Supabase and Vercel, the same stack that runs SpendGuard in production. <a href="#stack">See the full list</a>.'},
  {id: 'exp', keys: ['experience', 'background', 'career', 'ust', 'job', 'years', 'worked', 'resume', 'cv', 'data scien'], tool: 'search("experience")',
   a: '8+ years in data. Pritam has been Lead I \u2013 Data Science at UST since July 2025. Before that he tracked marketplace sales on Wayfair, Lowe\u2019s and The Home Depot at MH London, and spent five years automating reporting on SAP data at Powmex Steel. <a href="#experience">Full timeline</a>.'},
  {id: 'sg', keys: ['spendguard', 'product', 'saas', 'shipped', 'project', 'portfolio', 'built', 'work'], tool: 'search("projects")',
   a: 'His main product is SpendGuard, a live AI personal-finance app with an assistant called Finn, built on Next.js, Supabase and the Claude API. There is also a multi-agent marketing system and several data projects. <a href="#work">See the work</a>.'},
  {id: 'why', keys: ['why', 'different', 'trust', 'safe', 'risk', 'wrong', 'mistake', 'hallucinat', 'better'], tool: 'reason("why_pritam")',
   a: 'Most agent builders stop at the demo. Pritam comes from analytics, so every agent starts with the number you want to move and you see that number every month. Anything risky, like quoting a price or a firm payment reminder, waits for your approval.'},
  {id: 'contact', keys: ['contact', 'hire', 'email', 'start', 'call', 'talk', 'book', 'reach', 'meet'], tool: 'contact.route()',
   a: 'The quickest way is email: <a href="mailto:pritamjal01@gmail.com">pritamjal01@gmail.com</a>. Or describe your job in the <a href="#contact">form below</a> and I\u2019ll write the email for you.'},
  {id: 'where', keys: ['where', 'time zone', 'timezone', 'located', 'india', 'us client', 'america', 'hours', 'available'], tool: 'lookup("location")',
   a: 'Pritam is in Kolkata, India and works with US businesses. Most of the work happens by email, and calls are set for US evenings or Saturday mornings so nothing waits long.'},
  {id: 'who', keys: ['who', 'about', 'pritam', 'yourself', 'you are'], tool: 'search("about")',
   a: 'Pritam Jal is a data scientist turned AI agent builder. He spent eight years making business data useful and now builds agents that do the routine work: answering leads, booking jobs and chasing invoices.'},
  {id: 'hi', keys: ['hi', 'hello', 'hey', 'namaste', 'yo'], tool: null,
   a: 'Hi! Ask me what Pritam builds, what it costs, or say \u201crun the demo\u201d.'}
];
const chipsList = [['What do you build?', 'services'], ['Run the lead demo', 'demo'], ['What does it cost?', 'price'], ['Why a data scientist?', 'why'], ['Show the stack', 'stack'], ['How do we start?', 'contact']];

function add(cls, html) { const p = document.createElement('p'); p.className = cls; p.innerHTML = html; log.appendChild(p); log.scrollTop = log.scrollHeight; return p; }
async function typeInto(el, html) {
  if (calm) { el.innerHTML = html; return; }
  const tmp = document.createElement('div'); tmp.innerHTML = html; const text = tmp.textContent;
  for (let i = 0; i <= text.length; i += 3) { el.textContent = text.slice(0, i); el.insertAdjacentHTML('beforeend', '<span class="cursor"></span>'); log.scrollTop = log.scrollHeight; await wait(12); }
  el.innerHTML = html; log.scrollTop = log.scrollHeight;
}
function match(q) {
  const s = ' ' + q.toLowerCase().replace(/[^a-z0-9$ ]/g, ' ') + ' ';
  let best = null, score = 0;
  for (const k of KB) {
    let n = 0;
    for (const key of k.keys) if (key.length <= 3 ? s.includes(' ' + key + ' ') : s.includes(key)) n += key.length > 4 ? 2 : 1;
    if (n > score) { score = n; best = k; }
  }
  return best;
}
let busy = false;
async function respond(q, forced) {
  if (busy) return; busy = true;
  stateEl.textContent = 'thinking'; stateEl.classList.add('busy');
  add('me', esc(q));
  await wait(350);
  const hit = forced ? KB.find(k => k.id === forced) : match(q);
  if (!hit) {
    add('tool', 'plan \u2192 search(<em>"' + esc(q.slice(0, 40)) + '"</em>) \u2192 0 matches');
    await wait(300);
    await typeInto(add('ans', ''), 'That one isn\u2019t in my memory yet. Try asking what Pritam builds, what it costs, his experience, or say \u201crun the demo\u201d. You can also <a href="#contact">ask him directly</a>.');
  } else {
    if (hit.tool) {
      add('tool', 'plan \u2192 <em>' + hit.tool + '</em>'); await wait(420);
      add('tool', 'observe \u2192 ' + (hit.act ? 'simulation ready' : 'context loaded')); await wait(320);
    }
    await typeInto(add('ans', ''), hit.a);
    if (hit.act === 'demo') { (innerWidth <= 860 ? $('thread').closest('.phone') : $('demo')).scrollIntoView({behavior: calm ? 'auto' : 'smooth'}); setTimeout(runSim, calm ? 0 : 700); }
  }
  stateEl.textContent = 'idle'; stateEl.classList.remove('busy');
  busy = false;
}
$('chips').innerHTML = chipsList.map(([t, id]) => `<button type="button" data-id="${id}">${t}</button>`).join('');
$('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) respond(b.textContent, b.dataset.id); });
$('askForm').addEventListener('submit', e => {
  e.preventDefault(); const q = $('q').value.trim(); if (!q) return;
  if (q.toLowerCase() === 'clear') { log.innerHTML = ''; $('q').value = ''; return; }
  $('q').value = ''; respond(q);
});
$('askBtn').addEventListener('click', () => {
  const c = $('console');
  if (c.getBoundingClientRect().top > innerHeight * .6) c.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'center'});
  $('q').focus({preventScroll: true});
});
(async () => {
  add('sys', '<b>\u2713</b> agent online \u00b7 memory: 8+ yrs data science, 3 agents, 1 live SaaS');
  await wait(450);
  add('sys', '<b>\u2713</b> tools: search \u00b7 demo.run \u00b7 contact.route');
  await wait(450);
  await typeInto(add('ans', ''), 'Hi, I\u2019m Pritam\u2019s agent. Ask me anything about his work, or tap a question below.');
})();

/* ---------- speed-to-lead simulation ---------- */
const stepNames = ['Lead received', 'First reply sent', 'Lead qualified', 'Job booked', 'Owner notified'];
const checkNames = ['In service area', 'Owns the home', 'Urgent need', 'Ready to book'];
const events = [
  {at: 0, form: 'Web form \u00b7 9:47 PM\nJordan Lee \u00b7 ZIP 43215\n\u201cFurnace stopped working and the house is freezing. Can someone come out?\u201d', step: 0},
  {at: 38, out: 'Hi Jordan, this is Bramblewood Heating & Air. Sorry your furnace is out, we can help. Is the home in 43215, and do you own it?', step: 1},
  {at: 80, in: 'Yes, I own it, that\u2019s the address.', check: [0, 1]},
  {at: 91, out: 'Thanks. Is the furnace gas or electric, and is anyone without heat right now?'},
  {at: 125, in: 'Gas. No heat since this afternoon and we have a baby at home.', check: [2]},
  {at: 134, out: 'Understood, we\u2019ll treat this as urgent. A technician can come tomorrow at 9:00 AM or 11:30 AM. Which works?'},
  {at: 160, in: '9 is perfect.', check: [3], step: 2},
  {at: 166, out: 'You\u2019re booked for tomorrow at 9:00 AM. Your technician will text when on the way. If you smell gas at any point, leave the house and call 911.', step: 3, booked: 1},
  {at: 170, step: 4}
];
const fmt = s => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0');
let simRunning = false;
function resetSim() {
  $('thread').innerHTML = ''; $('simClock').textContent = '0:00';
  $('simSteps').innerHTML = stepNames.map(n => `<li><span>${n}</span><time></time></li>`).join('');
  $('checks').innerHTML = checkNames.map(n => `<li>${n}</li>`).join('');
  $('scoreBar').style.width = '0'; $('scoreNum').textContent = '0 / 100'; $('booked').hidden = true;
}
function bubble(cls, text) {
  const d = document.createElement('div'); d.className = 'msg ' + cls; d.textContent = text;
  $('thread').appendChild(d); $('thread').scrollTop = $('thread').scrollHeight;
}
async function tweenClock(from, to, ms) {
  if (calm) { $('simClock').textContent = fmt(to); return; }
  const t0 = performance.now();
  await new Promise(res => { const f = now => { const k = Math.min(1, (now - t0) / ms); $('simClock').textContent = fmt(from + (to - from) * k); k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
}
async function runSim() {
  if (simRunning) return; simRunning = true;
  const btn = $('simBtn'); btn.disabled = true; btn.textContent = 'Agent working\u2026';
  resetSim();
  const steps = $('simSteps').children, checks = $('checks').children;
  let last = 0, ok = 0;
  steps[0].classList.add('run');
  for (const ev of events) {
    let typing;
    if (ev.out && !calm) { typing = document.createElement('div'); typing.className = 'typing'; typing.innerHTML = '<i></i><i></i><i></i>'; $('thread').appendChild(typing); $('thread').scrollTop = $('thread').scrollHeight; }
    await tweenClock(last, ev.at, ev.at === 0 ? 0 : 1100);
    if (typing) typing.remove();
    last = ev.at;
    if (ev.form) bubble('form', ev.form);
    if (ev.out) bubble('out', ev.out);
    if (ev.in) bubble('in', ev.in);
    if (ev.check) { ev.check.forEach(i => checks[i].classList.add('ok')); ok += ev.check.length; $('scoreBar').style.width = ok * 25 + '%'; $('scoreNum').textContent = ok * 25 + ' / 100'; }
    if (ev.step !== undefined) {
      const s = steps[ev.step]; s.classList.remove('run'); s.classList.add('done'); s.querySelector('time').textContent = fmt(ev.at);
      if (steps[ev.step + 1]) steps[ev.step + 1].classList.add('run');
    }
    if (ev.booked) $('booked').hidden = false;
    await wait(250);
  }
  btn.disabled = false; btn.textContent = 'Run it again'; simRunning = false;
}
resetSim();
$('simBtn').addEventListener('click', () => {
  if (innerWidth <= 860) $('thread').closest('.phone').scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'start'});
  runSim();
});

/* ---------- phone menu ---------- */
const menuBtn = $('menuBtn'), mnav = $('mnav');
const setMenu = open => { mnav.hidden = !open; menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
menuBtn.addEventListener('click', () => setMenu(mnav.hidden));
mnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !mnav.hidden) { setMenu(false); menuBtn.focus(); } });

/* ---------- enquiry form ---------- */
$('brief').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('fName').value.trim(), biz = $('fBiz').value.trim(), job = $('fJob').value.trim();
  if (!name || !job) { $('briefErr').textContent = 'Add your name and the job you want handled.'; return; }
  $('briefErr').textContent = '';
  const subject = 'Agent idea from ' + name;
  const body = `Hi Pritam,\n\nI'm ${name}${biz ? ' from ' + biz : ''}.\n\nThe job I'd like an agent to handle:\n${job}\n\nThanks,\n${name}`;
  $('briefText').textContent = 'Subject: ' + subject + '\n\n' + body;
  $('mailLink').href = 'mailto:pritamjal01@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  $('briefOut').hidden = false;
});
$('copyBtn').addEventListener('click', async () => {
  const b = $('copyBtn');
  try { await navigator.clipboard.writeText($('briefText').textContent); b.textContent = 'Copied'; }
  catch { const r = document.createRange(); r.selectNodeContents($('briefText')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, press copy'; }
  setTimeout(() => b.textContent = 'Copy text', 2200);
});
}
