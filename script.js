const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  siteNav.classList.toggle('open', !expanded);
});
siteNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

const tabs = Array.from(document.querySelectorAll('.demo-tab'));
function showTab(name, focus = false) {
  tabs.forEach(tab => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.querySelector(`#panel-${tab.dataset.tab}`).hidden = !active;
    if(active && focus) tab.focus();
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showTab(tab.dataset.tab));
  tab.addEventListener('keydown', event => {
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length-1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    showTab(tabs[next].dataset.tab, true);
  });
});
document.querySelectorAll('[data-tab-target]').forEach(btn => btn.addEventListener('click', () => showTab(btn.dataset.tabTarget, true)));

const impactContent = {
  electricity: {title:'Electricity and utility costs',summary:'Residents may want to know whether a facility will place extra demand on the electricity grid or affect household bills.',questions:'What is the expected electricity demand? How will costs and grid capacity be addressed?'},
  water: {title:'Water resources',summary:'Some data centers may require water for cooling. Water demand depends on the facility design and cooling system.',questions:'How much water would the facility use? Where would it come from, and what conservation measures are planned?'},
  environment: {title:'Environmental and neighborhood effects',summary:'Potential neighborhood issues include construction traffic, noise, air quality, and environmental protections.',questions:'What assessments are available? How will noise, traffic, and environmental commitments be monitored?'},
  jobs: {title:'Employment and local benefits',summary:'Residents may want to understand the difference between temporary construction roles and long-term jobs, and who can access them.',questions:'How many positions are expected? Will local residents have training or hiring opportunities?'}
};
document.querySelectorAll('.impact-button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.impact-button').forEach(other => {other.classList.toggle('active',other===btn);other.setAttribute('aria-pressed', String(other===btn));});
  const content = impactContent[btn.dataset.impact];
  const detail = document.querySelector('#impact-detail');
  detail.replaceChildren();
  const kicker=document.createElement('span');kicker.className='impact-kicker';kicker.textContent='POTENTIAL IMPACT';
  const heading=document.createElement('h5');heading.textContent=content.title;
  const paragraph=document.createElement('p');paragraph.textContent=content.summary;
  const callout=document.createElement('div');callout.className='question-callout';
  const bold=document.createElement('b');bold.textContent='Questions to ask';
  const span=document.createElement('span');span.textContent=content.questions;
  callout.append(bold,span);
  const foot=document.createElement('small');foot.textContent='Information shown is general guidance, not a forecast for any county project.';
  detail.append(kicker,heading,paragraph,callout,foot);
}));

const feedbackForm = document.querySelector('#feedback-form');
const message = document.querySelector('#concern-message');
const charCount = document.querySelector('#char-count');
message?.addEventListener('input', () => {charCount.textContent = `${message.value.length} / 500 characters`;});
feedbackForm?.addEventListener('submit', event => {
  event.preventDefault();
  if(!feedbackForm.reportValidity())return;
  const topic = document.querySelector('#concern-topic').value;
  const result = document.querySelector('#form-result');
  // This is intentionally a local-only demonstration. Nothing is stored or transmitted.
  result.replaceChildren();
  const strong = document.createElement('strong');strong.textContent='Demo preview only — no message was sent.';
  const detail = document.createElement('div');detail.textContent = `Topic: ${topic}. In a future system, a real submission could receive a reference number and public response status.`;
  result.append(strong,document.createElement('br'),detail);
  result.hidden=false;
});

const radius = document.querySelector('#radius');
const zipForm = document.querySelector('#zip-form');
const zipInput = document.querySelector('#zip-input');
const zipResult = document.querySelector('#zip-result');
function filterDemoProjects(){
  const limit=Number(radius.value);
  document.querySelectorAll('[data-distance]').forEach(el=>{el.hidden=Number(el.dataset.distance)>limit;});
  const count=document.querySelectorAll('#map-results li:not([hidden])').length;
  const location=zipInput.value && zipInput.checkValidity() ? ' for ZIP '+zipInput.value : '';
  zipResult.textContent=count+' fictional example '+(count===1?'project':'projects')+' within '+limit+' illustrative miles'+location+'. No real locations or distance calculations.';
}
radius?.addEventListener('change',filterDemoProjects);
zipForm?.addEventListener('submit',e=>{e.preventDefault();if(zipForm.reportValidity())filterDemoProjects();});
