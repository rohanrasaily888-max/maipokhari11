import {
  GOLD_REGIONAL_ADJUSTMENT,
  SILVER_REGIONAL_ADJUSTMENT,
  DEFAULT_GOLD_RATE,
  DEFAULT_SILVER_RATE,
} from './calculations';

/**
 * Generates a self-contained single-file HTML backup of मैपोखरी ज्वेलर
 * with current saved rates embedded, offline calculations, dual Gold/Silver themes,
 * localStorage persistence, and GitHub Raw JSON fetch placeholder.
 */
export function downloadBackupHtml(goldRate: number, silverRate: number) {
  const safeGold = Number.isFinite(goldRate) && goldRate > 0 ? Math.round(goldRate) : DEFAULT_GOLD_RATE;
  const safeSilver =
    Number.isFinite(silverRate) && silverRate > 0 ? Math.round(silverRate) : DEFAULT_SILVER_RATE;

  const html = `<!doctype html>
<html lang="ne">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>मैपोखरी ज्वेलर — अफलाइन ब्याकअप</title>
<style>
  :root { --accent:#d97706; --dark:#1e1710; --gold:#d4a017; --bg:#f6f3ed; --text:#1c1917; --muted:#57534e; --card:#fff; --border:#e7e5e4; }
  body.silver { --accent:#1e293b; --bg:#f1f5f9; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:"Noto Sans Devanagari", system-ui, sans-serif; background:var(--bg); color:var(--text); padding-bottom:84px; }
  header { background:var(--dark); color:#fff; border-bottom:2px solid var(--gold); padding:10px 16px; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:20; }
  .brand { display:flex; align-items:center; gap:10px; }
  .logo { width:38px; height:38px; border-radius:999px; border:2px solid var(--gold); display:flex; align-items:center; justify-content:center; font-size:18px; background:#2b2012; }
  body.silver .logo { border-color:#cbd5e1; background:#1e293b; }
  .brand h1 { margin:0; font-size:17px; line-height:1.15; }
  .brand p { margin:0; font-size:11px; color:#d6d3d1; }
  .ext { color:#fde68a; text-decoration:none; font-size:12px; border:1px solid rgba(212,160,23,.5); padding:6px 10px; border-radius:8px; }
  main { max-width:540px; margin:0 auto; padding:12px 14px 20px; display:flex; flex-direction:column; gap:14px; }
  .status { display:flex; justify-content:space-between; font-size:12px; color:var(--muted); background:#fff; padding:8px 12px; border-radius:10px; border:1px solid var(--border); }
  .rate-card { border-radius:16px; padding:16px; color:#fff; background:linear-gradient(140deg,#3d2b0b 0%,#2a1d08 55%,#1c1406 100%); box-shadow:0 8px 24px rgba(0,0,0,.12); }
  body.silver .rate-card { background:linear-gradient(140deg,#1e293b 0%,#151f30 55%,#0f172a 100%); }
  .rate-top { display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; font-size:13px; color:#fde68a; }
  body.silver .rate-top { color:#cbd5e1; }
  .rate-input-row { display:flex; align-items:center; gap:8px; }
  .rate-input-row input { width:100%; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.25); color:#fff; font-size:24px; font-weight:700; padding:8px 12px; border-radius:10px; font-variant-numeric:tabular-nums; }
  .btn-reset { background:rgba(255,255,255,.14); color:#fff; border:1px solid rgba(255,255,255,.25); padding:6px 10px; border-radius:8px; cursor:pointer; font-size:12px; }
  .note { margin:10px 0 0; font-size:11.5px; color:rgba(255,255,255,.78); }
  .panel { background:var(--card); border:1px solid var(--border); border-radius:16px; padding:16px; display:flex; flex-direction:column; gap:12px; }
  label { font-size:13px; font-weight:600; display:block; margin-bottom:5px; }
  input[type=number] { width:100%; padding:11px 12px; font-size:16px; border:1px solid #d6d3d1; border-radius:10px; font-variant-numeric:tabular-nums; }
  .pills { display:flex; flex-wrap:wrap; gap:6px; }
  .pill { padding:8px 12px; border-radius:999px; border:1px solid #d6d3d1; background:#fafaf9; font-size:13px; font-weight:600; cursor:pointer; }
  .pill.active { background:var(--accent); color:#fff; border-color:var(--accent); }
  .row2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .calc-btn { width:100%; padding:13px; border:none; border-radius:12px; background:var(--accent); color:#fff; font-size:16px; font-weight:700; cursor:pointer; }
  .res-row { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #f5f5f4; font-size:14px; font-variant-numeric:tabular-nums; }
  .total { display:flex; justify-content:space-between; align-items:center; padding-top:10px; font-size:18px; font-weight:700; color:var(--accent); font-variant-numeric:tabular-nums; }
  .ref-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px 12px; font-size:12.5px; color:#44403c; }
  nav { position:fixed; bottom:0; left:0; right:0; background:#fff; border-top:1px solid #e7e5e4; display:grid; grid-template-columns:1fr 1fr; z-index:20; }
  nav button { padding:12px 8px; background:none; border:none; border-top:3px solid transparent; font-size:15px; font-weight:700; color:#78716c; cursor:pointer; }
  nav button.active-gold { border-top-color:#d97706; color:#d97706; background:#fffbeb; }
  nav button.active-silver { border-top-color:#1e293b; color:#1e293b; background:#f8fafc; }
</style>
</head>
<body>
<header>
  <div class="brand">
    <div class="logo">◆</div>
    <div><h1>मैपोखरी ज्वेलर</h1><p>सुनचाँदी क्यालकुलेटर (अफलाइन ब्याकअप)</p></div>
  </div>
  <a class="ext" href="https://www.fenegosida.org/" target="_blank" rel="noopener noreferrer">↗ FENEGOSIDA</a>
</header>
<main>
  <div class="status"><span id="clock">—</span><span id="rateStatus">ब्याकअप सुरक्षित</span></div>
  <section class="rate-card">
    <div class="rate-top">
      <span id="rateLabel">छापावाल सुन (प्रतितोला भाउ)</span>
      <button type="button" class="btn-reset" onclick="resetRate()">रिसेट</button>
    </div>
    <div class="rate-input-row">
      <span style="font-size:20px;font-weight:700;">रु.</span>
      <input id="rateInput" type="number" step="1" onchange="saveRate()" oninput="saveRate()" />
    </div>
    <p class="note">तपाईंले राख्नुभएको भाउ मोबाइलमा आफैं सेभ (Save) भएर बस्छ।</p>
  </section>
  <section class="panel">
    <div>
      <label id="weightLabel" for="weightInput">सुनको तौल (Weight)</label>
      <input id="weightInput" type="number" step="any" placeholder="जस्तै: 10 वा 1.5" />
    </div>
    <div class="pills" id="unitPills"></div>
    <div class="row2" id="extraFields">
      <div id="jartiWrap">
        <label for="jartiInput">जर्ती (Jarti %)</label>
        <input id="jartiInput" type="number" step="any" value="0" />
      </div>
      <div>
        <label for="jyalaInput">ज्याला (Jyala रु.)</label>
        <input id="jyalaInput" type="number" step="any" value="0" />
      </div>
    </div>
    <button type="button" class="calc-btn" onclick="calculate()">हिसाब गर्नुहोस् (Enter)</button>
  </section>
  <section class="panel" id="resultBox" style="display:none;"></section>
  <section class="panel">
    <strong style="font-size:14px;">⚖️ तौल रूपान्तरण तालिका (नेपाली प्रचलन)</strong>
    <div class="ref-grid">
      <span>१ तोला = ११.६६४ ग्राम</span><span>१ ग्राम = १०० पोइन्ट</span>
      <span>१ तोला = १६ आना</span><span>१ ग्राम = १००० मिलिग्राम</span>
      <span>१ तोला = १०० लाल</span><span>१ तोला = १२ मासा / ९६ रती</span>
    </div>
  </section>
</main>
<nav>
  <button id="tabGold" class="active-gold" onclick="setMode('gold')">सुन (Gold)</button>
  <button id="tabSilver" onclick="setMode('silver')">चाँदी (Silver)</button>
</nav>
<script>
const GITHUB_RATES_URL = 'https://raw.githubusercontent.com/USERNAME/REPO/main/rates.json';
const DEFAULTS = { gold: ${safeGold}, silver: ${safeSilver} };
const ADJ = { gold: ${GOLD_REGIONAL_ADJUSTMENT}, silver: ${SILVER_REGIONAL_ADJUSTMENT} };
const UNITS = [
  { id:'tola', label:'तोला', perTola:1 },
  { id:'gram', label:'ग्राम', perTola:11.664 },
  { id:'aana', label:'आना', perTola:16 },
  { id:'lal', label:'लाल', perTola:100 },
  { id:'point', label:'पोइन्ट', perTola:1166.4 },
  { id:'mg', label:'mg', perTola:11664 },
  { id:'masa', label:'मासा', perTola:12 },
  { id:'rati', label:'रती', perTola:96 }
];
let mode = 'gold', unit = 'tola';
const fmt = (n, d=0) => new Intl.NumberFormat('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
function getRate(m){ return Number(localStorage.getItem('maipokhari_'+m+'_rate')) || DEFAULTS[m]; }
function saveRate(){ const v = Number(document.getElementById('rateInput').value); if(v>0) localStorage.setItem('maipokhari_'+mode+'_rate', String(Math.round(v))); }
function resetRate(){ localStorage.setItem('maipokhari_'+mode+'_rate', String(DEFAULTS[mode])); document.getElementById('rateInput').value = DEFAULTS[mode]; }
function renderPills(){
  document.getElementById('unitPills').innerHTML = UNITS.map(u => '<button type="button" class="pill '+(u.id===unit?'active':'')+'" onclick="setUnit(\\''+u.id+'\\')">'+u.label+'</button>').join('');
}
function setUnit(u){ unit = u; renderPills(); }
function setMode(m){
  mode = m;
  document.body.classList.toggle('silver', m==='silver');
  document.getElementById('tabGold').className = m==='gold'?'active-gold':'';
  document.getElementById('tabSilver').className = m==='silver'?'active-silver':'';
  document.getElementById('rateLabel').textContent = m==='gold'?'छापावाल सुन (प्रतितोला भाउ)':'चाँदी (प्रतितोला भाउ)';
  document.getElementById('weightLabel').textContent = m==='gold'?'सुनको तौल (Weight)':'चाँदीको तौल (Weight)';
  document.getElementById('jartiWrap').style.display = m==='gold'?'block':'none';
  document.getElementById('extraFields').style.gridTemplateColumns = m==='gold'?'1fr 1fr':'1fr';
  document.getElementById('rateInput').value = getRate(m);
  document.getElementById('resultBox').style.display = 'none';
}
function calculate(){
  const w = Number(document.getElementById('weightInput').value);
  if(!w || w <= 0) return;
  const uMeta = UNITS.find(x => x.id === unit);
  const tola = w / uMeta.perTola;
  const baseRate = Number(document.getElementById('rateInput').value) || getRate(mode);
  const effRate = baseRate + ADJ[mode];
  const metalVal = tola * effRate;
  const jartiPct = mode==='gold' ? Math.max(0, Number(document.getElementById('jartiInput').value)||0) : 0;
  const jartiAmt = metalVal * jartiPct / 100;
  const jyala = Math.max(0, Number(document.getElementById('jyalaInput').value)||0);
  const total = metalVal + jartiAmt + jyala;
  const adjLabel = mode==='gold' ? 'स्थानीय समायोजन (+ रु. ५००/तोला)' : 'स्थानीय समायोजन (+ रु. १५/तोला)';
  document.getElementById('resultBox').style.display = 'flex';
  document.getElementById('resultBox').innerHTML =
    '<div class="res-row"><span>तौल</span><strong>'+w+' '+uMeta.label+' ('+tola.toFixed(4)+' तोला)</strong></div>'+
    '<div class="res-row"><span>आधार भाउ (प्रतितोला)</span><span>रु. '+fmt(baseRate)+'</span></div>'+
    '<div class="res-row"><span>'+adjLabel+'</span><span>रु. '+fmt(effRate)+'</span></div>'+
    '<div class="res-row"><span>धातु मूल्य</span><span>रु. '+fmt(metalVal,2)+'</span></div>'+
    (mode==='gold'?'<div class="res-row"><span>जर्ती ('+jartiPct+'%)</span><span>रु. '+fmt(jartiAmt,2)+'</span></div>':'')+
    '<div class="res-row"><span>ज्याला</span><span>रु. '+fmt(jyala,2)+'</span></div>'+
    '<div class="total"><span>जम्मा रकम</span><span>रु. '+fmt(total,2)+'</span></div>';
}
document.addEventListener('keydown', e => { if(e.key==='Enter') calculate(); });
function tick(){ document.getElementById('clock').textContent = new Date().toLocaleString('en-GB', { dateStyle:'medium', timeStyle:'short' }); }
tick(); setInterval(tick, 10000);
renderPills(); setMode('gold');
if(!GITHUB_RATES_URL.includes('/USERNAME/REPO/')){
  fetch(GITHUB_RATES_URL).then(r=>r.json()).then(d=>{
    if(d.gold) localStorage.setItem('maipokhari_gold_rate', String(d.gold));
    if(d.silver) localStorage.setItem('maipokhari_silver_rate', String(d.silver));
    document.getElementById('rateInput').value = getRate(mode);
    document.getElementById('rateStatus').textContent = 'लाइभ अपडेट भयो';
  }).catch(()=>{});
}
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'maipokhari-jeweller-backup.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
