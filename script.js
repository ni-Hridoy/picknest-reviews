
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  /* FAQ uses native <details> (wave7) — no JS toggle. */
})();
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href*="amazon."]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof window.va === 'function') {
        window.va('event', { name: 'amazon_click', data: { page: location.pathname, href: a.href } });
      }
    });
  });
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof window.va === 'function' && a.hostname !== location.hostname) {
        window.va('event', { name: 'outbound_click', data: { page: location.pathname, host: a.hostname } });
      }
    });
  });
});
(function () {
  var KEY = 'picknest-cookie-consent';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  function show() {
    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<p>We use cookies to improve your experience and measure traffic. ' +
      'See our <a href="/privacy">Privacy Policy</a>.</p>' +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="cookie-accept">Accept</button>' +
      '<button type="button" class="cookie-decline">Decline</button>' +
      '</div>';
    function choose(value) {
      try { localStorage.setItem(KEY, value); } catch (e) {}
      banner.remove();
    }
    banner.querySelector('.cookie-accept').addEventListener('click', function () { choose('accepted'); });
    banner.querySelector('.cookie-decline').addEventListener('click', function () { choose('declined'); });
    document.body.appendChild(banner);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', show);
  } else { show(); }
})();

/* Image fallback: never show a broken-image alt box */
(function(){function fix(img){if(img.dataset.pnFallback)return;img.dataset.pnFallback='1';img.src='/og-image.svg';}
document.querySelectorAll('img').forEach(function(img){if(img.complete&&img.naturalWidth===0&&img.src)fix(img);img.addEventListener('error',function(){fix(img);});});
document.addEventListener('error',function(e){if(e.target&&e.target.tagName==='IMG')fix(e.target);},true);})();

document.querySelectorAll('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print();});});
document.querySelectorAll('[data-copy-url]').forEach(function(b){b.addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(b.getAttribute('data-copy-url'));b.textContent='Link copied';});});

/* wave9 lane-b: tool form validation — error text linked via aria-describedby (W3-096) */
(function () {
  document.querySelectorAll('form[data-tool-form]').forEach(function (form) {
    var err = form.querySelector('.tool-error');
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    function labelFor(el) {
      if (el.id) {
        var lab = form.querySelector('label[for="' + el.id + '"]');
        if (lab) return lab.textContent.trim().replace(/\s+/g, ' ');
      }
      return el.getAttribute('aria-label') || 'This field';
    }
    function problem(el) {
      var v = (el.value || '').trim();
      if (!v) return null;
      if (el.type === 'number') {
        var n = parseFloat(v);
        if (isNaN(n)) return labelFor(el) + ': enter a number.';
        if (el.min !== '' && n < parseFloat(el.min)) return labelFor(el) + ': enter a number from ' + el.min + (el.max !== '' ? ' to ' + el.max : ' or more') + '.';
        if (el.max !== '' && n > parseFloat(el.max)) return labelFor(el) + ': enter a number ' + (el.min !== '' ? 'from ' + el.min + ' to ' : 'up to ') + el.max + '.';
      }
      if (el.type === 'url') {
        try { var u = new URL(v); if (u.protocol !== 'http:' && u.protocol !== 'https:') throw 0; }
        catch (e) { return labelFor(el) + ': enter a full URL, starting with https://'; }
      }
      return null;
    }
    function check(el) {
      if (err && !el.getAttribute('aria-describedby')) el.setAttribute('aria-describedby', err.id);
      var msg = problem(el);
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (!err) return;
      if (msg) { err.textContent = msg; err.hidden = false; }
      else if (!form.querySelector('[aria-invalid="true"]')) { err.textContent = ''; err.hidden = true; }
    }
    form.addEventListener('input', function (e) { if (e.target.matches('input,select,textarea')) check(e.target); });
    form.addEventListener('change', function (e) { if (e.target.matches('input,select,textarea')) check(e.target); });
    form.addEventListener('focusout', function (e) { if (e.target.matches('input,select,textarea')) check(e.target); });
  });
})();

/* wave9 lane-b: tool scripts externalized from inline blocks (W3-096/W3-105); each block runs only on its own page, code unchanged from the inline original. */
(function(){var pnPath=location.pathname.replace(/\.html$/,"").replace(/\/$/,"")||"/";
if(pnPath==="/15-minute-timer"){
(function(){var total=900,left=900,int=null,endAt=null;
var d=document.getElementById('tDisplay'),bar=document.getElementById('tBar');
function fmt(s){s=Math.max(0,Math.ceil(s));var m=Math.floor(s/60),ss=s%60;return (m<10?'0':'')+m+':'+(ss<10?'0':'')+ss;}
function draw(){d.textContent=fmt(left);bar.style.width=(total?left/total*100:0)+'%';document.title=fmt(left)+' — Timer | PickNest';}
function beep(){if(!document.getElementById('tSound').checked)return;try{var C=new(window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(function(t){var o=C.createOscillator(),g=C.createGain();o.frequency.value=880;o.connect(g);g.connect(C.destination);g.gain.setValueAtTime(.25,C.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,C.currentTime+t+.3);o.start(C.currentTime+t);o.stop(C.currentTime+t+.32);});}catch(e){}}
function tick(){left=(endAt-Date.now())/1000;if(left<=0){left=0;clearInterval(int);int=null;draw();beep();d.textContent='00:00';var st=document.getElementById('tStatus');if(st)st.textContent='Timer finished.';return;}draw();}
function setMin(m){total=left=m*60;clearInterval(int);int=null;document.querySelectorAll('.preset-btn').forEach(function(b){b.classList.toggle('active',+b.dataset.min===m);});draw();}
document.querySelectorAll('.preset-btn').forEach(function(b){b.addEventListener('click',function(){setMin(+b.dataset.min);});});
document.getElementById('tSetCustom').addEventListener('click',function(){var v=Math.min(480,Math.max(1,+document.getElementById('tCustom').value||15));setMin(v);});
document.getElementById('tStart').addEventListener('click',function(){if(int)return;if(left<=0)left=total;endAt=Date.now()+left*1000;int=setInterval(tick,200);var st=document.getElementById('tStatus');if(st)st.textContent='Timer started, '+fmt(left)+' remaining.';tick();});
document.getElementById('tPause').addEventListener('click',function(){if(int){left=(endAt-Date.now())/1000;clearInterval(int);int=null;draw();var st=document.getElementById('tStatus');if(st)st.textContent='Timer paused, '+fmt(left)+' remaining.';}});
document.getElementById('tReset').addEventListener('click',function(){left=total;clearInterval(int);int=null;draw();var st=document.getElementById('tStatus');if(st)st.textContent='Timer reset to '+fmt(left)+'.';});
draw();})();
}
if(pnPath==="/15-minute-timer"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var d=txt('tDisplay');
 set('digital kitchen timer loud alarm','Compare digital kitchen timers','Using a timer often? A dedicated kitchen timer keeps working when your phone is busy elsewhere.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/air-fryer-cooking-time-converter"){
(function(){var d=document.getElementById('afDir'),t=document.getElementById('afTemp'),u=document.getElementById('afUnit'),m=document.getElementById('afMins');
function calc(){var temp=parseFloat(t.value)||0,mins=parseFloat(m.value)||0,f=u.value==='F';
var drop=f?25:15,out,ot;
if(d.value==='o2a'){out=temp-drop;ot=mins*0.8;document.getElementById('afOutTempLabel').textContent='Air fryer temperature';}
else{out=temp+drop;ot=mins/0.8;document.getElementById('afOutTempLabel').textContent='Oven temperature';}
var maxF=400,maxC=200,note='Rule: \u221225\u00B0F / \u221215\u00B0C and \u00D70.8 time. Most home air fryers max out at 400\u00B0F (200\u00B0C).';
if(d.value==='o2a'&&((f&&out>maxF)||(!f&&out>maxC))){out=f?maxF:maxC;note='Capped at a typical air fryer maximum of 400\u00B0F (200\u00B0C) \u2014 check doneness early and expect a few extra minutes.';}
document.getElementById('afOutTemp').textContent=Math.round(out)+'\u00B0'+u.value;
document.getElementById('afOutTime').textContent=Math.round(ot)+' min';
document.getElementById('afCheck').textContent=Math.max(1,Math.round(ot*0.875))+' min';
document.getElementById('afSaved').textContent=Math.round(Math.abs(mins-ot))+' min';
document.getElementById('afNote').textContent=note;}
[d,t,u,m].forEach(function(el){el.addEventListener('input',calc);el.addEventListener('change',calc);});calc();})();
}
if(pnPath==="/air-fryer-cooking-time-converter"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var m=num('afOutTime')||num('afMins');
 if(m>=30) set('XL air fryer family size','Compare XL family-size air fryers','Your converted cook time is '+m+' minutes — a larger basket usually means fewer batches for family portions.');
 else if(m>0&&m<=12) set('compact air fryer small','Compare compact air fryers','Your converted cook time is only '+m+' minutes — a compact model heats fast and suits small portions.');
 else set('air fryer parchment paper liners','Compare air fryer parchment liners','For a '+m+'-minute cook, liners make cleanup easier without changing the timing.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/appliance-running-cost-calculator"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var y=num('costYearA'),w=num('wattsA');
 if(y>=300) set('energy efficient space heater thermostat','Compare energy-efficient heaters with thermostats','Your result is about $'+y.toFixed(0)+'/year — at that level, a more efficient replacement or thermostat control can matter more than small savings.');
 else if(y>=100) set('plug in energy usage monitor meter','Compare plug-in energy usage monitors','Your result is about $'+y.toFixed(0)+'/year. A plug-in meter shows the real draw (including cycling) before you replace anything.');
 else set('smart plug energy monitoring','Compare smart plugs with energy monitoring','Your result is about $'+y.toFixed(0)+'/year — monitoring standby and scheduling off-hours is the sensible first step.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/appliance-running-cost-calculator"){
(function(){
  var PRESETS = {
    airfryer:   {name:"Air fryer",       watts:1700, hours:0.5,  days:5, basis:"Preset: Cosori 5.8-qt manual rating, 1,700 W."},
    espresso:   {name:"Espresso machine",watts:1560, hours:0.25, days:7, basis:"Preset: Breville Bambino Plus specification, 1,560 W."},
    mixer:      {name:"Stand mixer",     watts:325,  hours:0.25, days:3, basis:"Preset: KitchenAid Artisan Series 5 specification, 325 W."},
    microwave:  {name:"Microwave",       watts:1000, hours:0.25, days:7, basis:"Preset: mid-range of the US DOE typical range, 750–1,100 W."},
    washer:     {name:"Washing machine", watts:500,  hours:1,    days:3, basis:"Preset: top of the US DOE typical range, 350–500 W."},
    dehumidifier:{name:"Dehumidifier",   watts:785,  hours:10,   days:7, basis:"Preset: US DOE typical wattage table, 785 W."},
    purifier:   {name:"Air purifier",    watts:77,   hours:12,   days:7, basis:"Preset: Coway Airmega Mighty maximum, 77 W (lower speeds draw less)."},
    heater:     {name:"Space heater",    watts:1500, hours:5,    days:7, basis:"Preset: standard plug-in heater maximum, 1,500 W on high."},
    treadmill:  {name:"Treadmill",       watts:650,  hours:0.75, days:4, basis:"Preset: EnergySage average in use, about 600–700 W."}
  };
  var order = ["airfryer","espresso","mixer","microwave","washer","dehumidifier","purifier","heater","treadmill"];
  var sel = {A:"airfryer", B:"heater"};
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }
  function buildChips(side){
    var wrap = document.getElementById("chips" + side);
    order.forEach(function(k){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip app-chip";
      b.setAttribute("aria-pressed", k === sel[side] ? "true" : "false");
      b.innerHTML = PRESETS[k].name + "<small>" + PRESETS[k].watts + " W</small>";
      b.addEventListener("click", function(){
        sel[side] = k;
        each(wrap.querySelectorAll(".app-chip"), function(c, i){
          c.setAttribute("aria-pressed", order[i] === k ? "true" : "false");
        });
        applyPreset(side, k);
        update();
      });
      wrap.appendChild(b);
    });
  }
  function num(id){ var v = parseFloat(document.getElementById(id).value); return isNaN(v) || v < 0 ? 0 : v; }
  function money(v){ return "$" + v.toFixed(2); }
  function calc(watts, hours, days, rate){
    var dailyKwh = watts * hours / 1000;
    var monthKwh = dailyKwh * days * (52/12);
    var yearKwh  = dailyKwh * days * 52;
    return {monthKwh: monthKwh, monthCost: monthKwh * rate, yearCost: yearKwh * rate};
  }
  function applyPreset(side, key){
    var p = PRESETS[key];
    document.getElementById("watts" + side).value = p.watts;
    document.getElementById("hours" + side).value = p.hours;
    document.getElementById("days" + side).value  = p.days;
    document.getElementById("basis" + side).textContent = p.basis;
  }
  function update(){
    var rate = num("rate");
    var a = calc(num("wattsA"), num("hoursA"), num("daysA"), rate);
    var b = calc(num("wattsB"), num("hoursB"), num("daysB"), rate);
    document.getElementById("kwhA").textContent = a.monthKwh.toFixed(1);
    document.getElementById("costMonthA").textContent = money(a.monthCost);
    document.getElementById("costYearA").textContent = money(a.yearCost);
    document.getElementById("kwhB").textContent = b.monthKwh.toFixed(1);
    document.getElementById("costMonthB").textContent = money(b.monthCost);
    document.getElementById("costYearB").textContent = money(b.yearCost);
    var nameA = PRESETS[sel.A].name;
    var nameB = PRESETS[sel.B].name;
    var diff = a.yearCost - b.yearCost;
    var v = document.getElementById("verdict");
    if (Math.abs(diff) < 0.005) {
      v.innerHTML = "Good news: at your settings these two cost about the same to run — <strong>" + money(a.yearCost) + " a year</strong> each.";
    } else if (diff > 0) {
      v.innerHTML = "Plainly put: the <strong>" + nameA + "</strong> costs <strong>" + money(diff) + " more per year</strong> to run than the " + nameB + " (" + money(a.yearCost) + " vs " + money(b.yearCost) + ").";
    } else {
      v.innerHTML = "Plainly put: the <strong>" + nameB + "</strong> costs <strong>" + money(-diff) + " more per year</strong> to run than the " + nameA + " (" + money(b.yearCost) + " vs " + money(a.yearCost) + ").";
    }
  }
  /* Steppers */
  each(document.querySelectorAll(".step-btn"), function(btn){
    btn.addEventListener("click", function(){
      var input = document.getElementById(btn.getAttribute("data-target"));
      var step = parseFloat(btn.getAttribute("data-step"));
      var min = parseFloat(input.min), max = parseFloat(input.max);
      var v = (parseFloat(input.value) || 0) + step;
      v = Math.round(v * 100) / 100;
      if (!isNaN(min) && v < min) v = min;
      if (!isNaN(max) && v > max) v = max;
      input.value = v;
      update();
    });
  });
  /* Rate presets */
  var rateInput = document.getElementById("rate");
  var rateCustom = document.getElementById("rateCustom");
  var rateChips = document.querySelectorAll(".rate-chip");
  function markRate(chip){
    each(rateChips, function(c){ c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
  }
  each(rateChips, function(chip){
    chip.addEventListener("click", function(){
      var r = chip.getAttribute("data-rate");
      markRate(chip);
      if (r === "custom") {
        rateCustom.hidden = false;
        rateInput.focus();
      } else {
        rateCustom.hidden = true;
        rateInput.value = r;
      }
      update();
    });
  });
  rateInput.addEventListener("input", update);
  /* Compare toggle (mobile) */
  var toggle = document.getElementById("compareToggle");
  var panelB = document.getElementById("panelB");
  toggle.addEventListener("click", function(){
    var open = panelB.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "− Hide the comparison" : "+ Compare another appliance";
  });
  /* Init */
  buildChips("A");
  buildChips("B");
  applyPreset("A", sel.A);
  applyPreset("B", sel.B);
  ["wattsA","hoursA","daysA","wattsB","hoursB","daysB"].forEach(function(id){
    document.getElementById(id).addEventListener("input", update);
  });
  update();
})();
}
if(pnPath==="/coffee-ratio-calculator"){
(function(){var me=document.getElementById('cfMethod'),w=document.getElementById('cfWater'),s=document.getElementById('cfStrength');
function calc(){var ratio=parseFloat(me.value)*parseFloat(s.value),water=parseFloat(w.value)||0,coffee=water/ratio;
document.getElementById('cfCoffee').textContent=coffee.toFixed(coffee<10?1:0)+' g';
document.getElementById('cfTbsp').textContent=(coffee/5).toFixed(1)+' tbsp';
document.getElementById('cfScoops').textContent=(coffee/10).toFixed(1);
document.getElementById('cfYield').textContent=Math.max(0,Math.round(water-coffee*2))+' ml';}
[me,w,s].forEach(function(el){el.addEventListener('input',calc);el.addEventListener('change',calc);});calc();})();
}
if(pnPath==="/coffee-ratio-calculator"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var sel=document.getElementById('cfMethod'),method=sel?sel.options[sel.selectedIndex].text:'',g=num('cfCoffee');
 if(/French press/i.test(method)) set('french press coffee maker','Compare French press coffee makers','You selected French press ('+g+' g coffee) — press size and filter quality affect the result most.');
 else if(/Cold brew/i.test(method)) set('cold brew coffee maker','Compare cold brew coffee makers','You selected cold brew concentrate ('+g+' g coffee) — a dedicated cold-brew maker simplifies filtering.');
 else if(/Moka/i.test(method)) set('moka pot espresso maker','Compare moka pots','You selected moka pot ('+g+' g coffee) — match the pot size to your usual serving.');
 else if(g>=40) set('burr coffee grinder large hopper','Compare burr grinders for larger batches','Your recipe needs '+g+' g of coffee — a burr grinder gives a more consistent grind at that volume.');
 else set('coffee scale with timer grams','Compare coffee scales with timers','Your recipe needs '+g+' g of coffee — weighing grams is more repeatable than scoops.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/cursive-generator"){
(function(){var styles=[
{name:'Bold script',upper:'𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',lower:'𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃'},
{name:'Script',upper:'𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',lower:'𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'},
{name:'Fraktur',upper:'𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',lower:'𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷'},
{name:'Double-struck',upper:'𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',lower:'𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫'}];
styles.forEach(function(s){s.U=Array.from(s.upper);s.L=Array.from(s.lower);});
var wrap=document.getElementById('cgStyles'),input=document.getElementById('cgInput');
styles.forEach(function(s,i){var d=document.createElement('div');d.style.marginBottom='16px';
d.innerHTML='<p style="font-weight:700;margin:0 0 6px">'+s.name+' <button type="button" class="tool-btn cg-copy" data-i="'+i+'">Copy</button></p><div class="cursive-out" aria-live="polite" id="cgOut'+i+'"></div>';
wrap.appendChild(d);});
function conv(text,s){return Array.from(text).map(function(ch){if(ch>='A'&&ch<='Z')return s.U[ch.charCodeAt(0)-65];if(ch>='a'&&ch<='z')return s.L[ch.charCodeAt(0)-97];return ch;}).join('');}
function render(){styles.forEach(function(s,i){document.getElementById('cgOut'+i).textContent=conv(input.value,s)||' ';});}
input.addEventListener('input',render);render();
wrap.addEventListener('click',function(e){if(!e.target.classList.contains('cg-copy'))return;var t=document.getElementById('cgOut'+e.target.dataset.i).textContent;
if(navigator.clipboard)navigator.clipboard.writeText(t);e.target.textContent='Copied!';setTimeout(function(){e.target.textContent='Copy';},1500);});
})();
}
if(pnPath==="/cursive-generator"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var e=document.getElementById('cgInput'),n=e?e.value.length:0;
 if(n>40) set('calligraphy pen set beginner','Compare beginner calligraphy pen sets','You generated a longer cursive text — a calligraphy set lets you write it by hand for cards and notes.');
 else set('cursive handwriting practice workbook','Compare cursive practice workbooks','Like the cursive look? A practice workbook helps you reproduce it by hand.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/mattress-size-guide"){
(function(){var sizes=[['Twin',38,75],['Twin XL',38,80],['Full',54,75],['Queen',60,80],['King',76,80],['California King',72,84]];
var rw=document.getElementById('mtRoomW'),rl=document.getElementById('mtRoomL'),cl=document.getElementById('mtClear');
function calc(){var W=(parseFloat(rw.value)||0)*12,L=(parseFloat(rl.value)||0)*12,c=parseFloat(cl.value)||0;
var fits=sizes.filter(function(s){return s[1]+2*c<=W&&s[2]+c<=L;});
var best=fits.length?fits[fits.length-1][0]:'None';
document.getElementById('mtBest').textContent=best;
document.getElementById('mtCount').textContent=fits.length+' of 6';
document.getElementById('mtList').textContent=fits.length?('Fits with '+c+' in clearance: '+fits.map(function(s){return s[0];}).join(', ')+'.'):'No standard size fits with that clearance \u2014 reduce clearance or check the room measurements.';}
[rw,rl,cl].forEach(function(el){el.addEventListener('input',calc);});calc();})();
}
if(pnPath==="/mattress-size-guide"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var s=txt('mtBest')||'Queen';
 set(s.toLowerCase()+' mattress', 'Compare '+s+' mattresses','Your room\'s largest comfortable fit is '+s+' — so we suggest '+s+' mattresses, not a size that crowds the room.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/seo-tools"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var f=num('flesch');
 if(f>0&&f<50) set('seo writing book beginner','Compare beginner SEO writing books','Your readability score is '+f+' (hard to read) — shorter sentences usually help both readers and rankings.');
 else set('search engine optimization book 2026','Compare current SEO books','Your text is readable — a current SEO reference helps with the next steps: intent, titles and internal links.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
if(pnPath==="/seo-tools"){
(function(){
var $=function(id){return document.getElementById(id)};
function px(s,size){var c=document.createElement('canvas').getContext('2d');c.font=size+'px Arial';return Math.round(c.measureText(s).width)}
function meta(){
 var t=$('mt').value,d=$('md').value,u=$('mu').value;
 $('mtc').textContent=t.length;$('mdc').textContent=d.length;
 var tp=px(t,20),dp=px(d,14);$('mtp').textContent=tp+'px';$('mdp').textContent=dp+'px';
 $('su').textContent=u.replace(/^https?:\/\//,'').replace(/\//g,' › ');
 $('st').textContent=tp>580?t.slice(0,57)+'…':t;
 $('sd').textContent=dp>920?d.slice(0,157)+'…':d;
 var v=[];
 v.push(t.length===0?'Add a title.':tp>580?'Title may truncate in results (over ~580px).':t.length<30?'Title is short — room for a keyword or benefit.':'Title length looks good.');
 v.push(d.length===0?'Add a description.':dp>920?'Description may truncate (over ~920px).':d.length<120?'Description is short — use the space to earn the click.':'Description length looks good.');
 $('mverdict').textContent=v.join(' ');
}
['mt','md','mu'].forEach(function(id){$(id).addEventListener('input',meta)});meta();

$('genkw').addEventListener('click',function(){
 var s=$('seed').value.trim().toLowerCase();if(!s){$('kwout').textContent='Enter a seed keyword first.';return}
 var groups={
 'Questions':['what is the best '+s,'how to use '+s,'how does '+s+' work','why is '+s+' important','when to replace '+s,'can '+s+' be used daily','is '+s+' worth it'],
 'Buying intent':['best '+s,'best '+s+' for beginners','best '+s+' under $100','best '+s+' under $300','cheap '+s+' that works','premium '+s+' worth buying',s+' buying guide',s+' reviews'],
 'Comparisons':[s+' vs alternative',s+' comparison chart','which '+s+' should you buy',s+' pros and cons'],
 'Use cases':[s+' for small spaces',s+' for families',s+' for apartments',s+' for beginners at home',s+' for daily use'],
 'Problems & fixes':[s+' not working fix','common '+s+' mistakes',s+' maintenance tips','how to clean '+s,'how long does '+s+' last'],
 'Guides':['how to choose '+s,s+' size guide',s+' features explained',s+' checklist before buying']};
 var out='Keyword ideas for "'+s+'" (check volume/difficulty in Semrush, Ahrefs or Keyword Planner before writing)\n';
 Object.keys(groups).forEach(function(g){out+='\n'+g+':\n'+groups[g].map(function(k){return '• '+k}).join('\n')+'\n'});
 $('kwout').textContent=out;
});
$('copykw').addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText($('kwout').textContent)});

function syllables(w){w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w)return 0;if(w.length<=3)return 1;w=w.replace(/(?:[^laeiouy]e|ed|es)$/,'').replace(/^y/,'');var m=w.match(/[aeiouy]{1,2}/g);return m?m.length:1}
function read(){
 var t=$('txt').value.trim();
 var words=t?t.split(/\s+/).filter(Boolean):[];
 var sents=t?(t.match(/[.!?]+(\s|$)/g)||[]).length||1:0;
 $('wc').textContent=words.length;$('sc').textContent=sents;
 $('rt').textContent=words.length?Math.max(1,Math.round(words.length/200))+' min':'0 min';
 if(words.length&&sents){
  var syl=words.reduce(function(a,w){return a+syllables(w)},0);
  var f=206.835-1.015*(words.length/sents)-84.6*(syl/words.length);
  f=Math.max(0,Math.min(100,Math.round(f)));$('flesch').textContent=f;
  $('avg').textContent=(words.length/sents).toFixed(1);
  $('rverdict').textContent=f>=70?'Easy to read — good for a general audience.':f>=60?'Plain English — a solid target for guides and reviews.':f>=50?'Fairly difficult — shorten sentences where you can.':'Difficult — long sentences or jargon. Simplify before publishing.';
 }else{$('flesch').textContent='–';$('avg').textContent='–';$('rverdict').textContent='';}
 var k=$('kw').value.trim().toLowerCase();
 if(k&&words.length){
  var count=t.toLowerCase().split(k).length-1;
  $('density').textContent=(count*k.split(/\s+/).length/words.length*100).toFixed(1)+'% ('+count+'×)';
 }else $('density').textContent='–';
}
$('txt').addEventListener('input',read);$('kw').addEventListener('input',read);

$('checkhtml').addEventListener('click',function(){
 var src=$('htmlin').value;if(!src.trim()){$('htmlout').textContent='Paste HTML first.';return}
 var doc=new DOMParser().parseFromString(src,'text/html');
 var lines=[];
 var title=doc.querySelector('title');lines.push('Title: '+(title?title.textContent.trim()+' ('+title.textContent.trim().length+' chars)':'MISSING'));
 var md=doc.querySelector('meta[name="description"]');lines.push('Meta description: '+(md?md.getAttribute('content')+' ('+(md.getAttribute('content')||'').length+' chars)':'MISSING'));
 var can=doc.querySelector('link[rel="canonical"]');lines.push('Canonical: '+(can?can.getAttribute('href'):'MISSING'));
 var robots=doc.querySelector('meta[name="robots"]');lines.push('Robots meta: '+(robots?robots.getAttribute('content'):'(none — indexable by default)'));
 var h1=doc.querySelectorAll('h1');lines.push('\nH1 count: '+h1.length+(h1.length!==1?'  ⚠ aim for exactly one':'  ✓'));
 lines.push('\nHeading outline:');
 doc.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(function(h){lines.push('  '+h.tagName+'  '+h.textContent.trim().slice(0,90))});
 var imgs=doc.querySelectorAll('img'),noalt=0;imgs.forEach(function(i){if(!i.getAttribute('alt'))noalt++});
 lines.push('\nImages: '+imgs.length+' total, '+noalt+' missing alt text'+(noalt?'  ⚠':'  ✓'));
 var links=doc.querySelectorAll('a[href]'),int=0,ext=0,nof=0;
 links.forEach(function(a){var h=a.getAttribute('href');if(/^https?:\/\//.test(h))ext++;else int++;if(/nofollow|sponsored/.test(a.getAttribute('rel')||''))nof++});
 lines.push('Links: '+links.length+' total — '+int+' internal/relative, '+ext+' external, '+nof+' nofollow/sponsored');
 lines.push('JSON-LD blocks: '+doc.querySelectorAll('script[type="application/ld+json"]').length);
 $('htmlout').textContent=lines.join('\n');
});

function slugUtm(){
 var s=$('headline').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
 $('slugout').textContent='/'+s+'  ('+s.length+' characters)';
 var base=$('ubase').value.trim();
 var p=new URLSearchParams();
 if($('usource').value.trim())p.set('utm_source',$('usource').value.trim());
 if($('umedium').value.trim())p.set('utm_medium',$('umedium').value.trim());
 if($('ucampaign').value.trim())p.set('utm_campaign',$('ucampaign').value.trim());
 $('utmout').textContent=base+(base.indexOf('?')>-1?'&':'?')+p.toString();
}
['headline','ubase','usource','umedium','ucampaign'].forEach(function(id){$(id).addEventListener('input',slugUtm)});slugUtm();

var boxes=document.querySelectorAll('#health input[type=checkbox]');
function health(){
 var n=0;boxes.forEach(function(b){if(b.checked)n++});
 $('hscore').textContent=n+'/'+boxes.length;
 $('hverdict').textContent=n===boxes.length?'All basics covered — now run a real crawl audit to catch per-URL errors.':n>=8?'Good foundation. Fix the unticked items before chasing backlinks.':n>=4?'Several basics missing — these usually matter more than new content.':'Start with HTTPS, titles, sitemap and internal links, in that order.';
}
boxes.forEach(function(b){b.addEventListener('change',health)});health();
})();
}
if(pnPath==="/time-card-calculator"){
(function(){var rows=document.getElementById('tcRows'),days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function addRow(day,start,end,brk){var div=document.createElement('div');div.className='tc-row';
div.innerHTML='<label>'+day+' start<input type="time" class="tc-start" aria-label="Start time" value="'+start+'"></label><label>End<input type="time" class="tc-end" aria-label="End time" value="'+end+'"></label><label>Break (min)<input type="number" class="tc-break" aria-label="Break minutes" value="'+brk+'" min="0" max="480"></label><button type="button" class="tool-btn tc-del" aria-label="Remove day">×</button>';
rows.appendChild(div);div.querySelectorAll('input').forEach(function(i){i.addEventListener('input',calc);});
div.querySelector('.tc-del').addEventListener('click',function(){div.remove();calc();});}
function mins(t){if(!t)return null;var p=t.split(':');return +p[0]*60+ +p[1];}
function calc(){var total=0;rows.querySelectorAll('.tc-row').forEach(function(r){var s=mins(r.querySelector('.tc-start').value),e=mins(r.querySelector('.tc-end').value),b=+r.querySelector('.tc-break').value||0;
if(s===null||e===null)return;var d=e-s;if(d<0)d+=1440;d=Math.max(0,d-b);total+=d/60;});
var rate=+document.getElementById('tcRate').value||0,thr=+document.getElementById('tcOT').value||40,mult=+document.getElementById('tcMult').value;
var ot=Math.max(0,total-thr),reg=total-ot,pay=reg*rate+ot*rate*mult;
document.getElementById('tcTotal').textContent=total.toFixed(2)+' h';
document.getElementById('tcDec').textContent=total.toFixed(2);
document.getElementById('tcOTH').textContent=ot.toFixed(2)+' h';
document.getElementById('tcPay').textContent='$'+pay.toFixed(2);}
document.getElementById('tcAdd').addEventListener('click',function(){addRow(days[rows.children.length%7],'09:00','17:00',30);calc();});
document.getElementById('tcWeek').addEventListener('click',function(){rows.innerHTML='';for(var i=0;i<5;i++)addRow(days[i],'09:00','17:00',30);calc();});
['tcRate','tcOT','tcMult'].forEach(function(id){document.getElementById(id).addEventListener('input',calc);});
for(var i=0;i<5;i++)addRow(days[i],'09:00','17:00',30);calc();})();
}
if(pnPath==="/time-card-calculator"){
(function(){
 var link=document.getElementById('pnSuggestLink'),why=document.getElementById('pnSuggestWhy');
 function num(id){var e=document.getElementById(id);return e?parseFloat((e.textContent||e.value||'').replace(/[^0-9.]/g,''))||0:0}
 function txt(id){var e=document.getElementById(id);return e?(e.textContent||e.value||'').trim():''}
 function set(q,label,reason){link.href='https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag=picknest053-20';link.textContent=label+' →';why.textContent=reason}
 function update(){ 
 var h=num('tcTotal'),ot=num('tcOTH');
 if(ot>0) set('weekly planner notebook overtime tracker','Compare weekly planner notebooks','Your result includes '+ot+' overtime hours — tracking them weekly helps you verify your pay stub.');
 else if(h>=35) set('employee time clock punch','Compare small-business time clocks','At '+h+' hours, an automatic time clock reduces manual time-card errors.');
 else set('timesheet log book','Compare timesheet log books','At '+h+' hours, a simple log book keeps your shifts and breaks in one place.');
 }
 document.addEventListener('input',update);document.addEventListener('change',update);
 update();setInterval(update,1000);
})();
}
})();

/* wave11 lane-b: sticky buy-bar (W3-098/W12-041) — mobile only via CSS,
   shows after the verdict CTA leaves the viewport, close remembered for
   the session, suppressed while the cookie banner is present. */
(function () {
  var bar = document.querySelector('.pn-buybar');
  if (!bar) return;
  var KEY = 'picknest-buybar-closed';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var verdict = document.querySelector('a[data-position="verdict"]');
  if (!verdict || !('IntersectionObserver' in window)) return;
  var pastVerdict = false;
  function render() {
    var cookie = document.querySelector('.cookie-banner');
    bar.hidden = !(pastVerdict && !cookie);
  }
  new IntersectionObserver(function (entries) {
    var e = entries[0];
    pastVerdict = !e.isIntersecting && e.boundingClientRect.top < 0;
    render();
  }).observe(verdict);
  new MutationObserver(render).observe(document.body, { childList: true });
  bar.querySelector('.pn-buybar-close').addEventListener('click', function () {
    bar.hidden = true;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  });
})();
