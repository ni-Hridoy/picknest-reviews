(function(){
var guides={
 airfryer:{t:"Air fryer",u:"/reviews/best-compact-air-fryer-for-one-person",uxl:"/reviews/best-xl-air-fryer-for-family",w:"Fast, crisp weeknight cooking with little preheat."},
 pressure:{t:"Pressure cooker",u:"/reviews/best-pressure-cooker",w:"Beans, stews and grains in a fraction of the time."},
 mixer:{t:"Stand mixer",u:"/reviews/best-stand-mixer-for-bread",u2:"/reviews/best-stand-mixer-under-300",w:"The dough machine: kneading is where stand mixers earn their space."},
 espresso:{t:"Espresso machine",u:"/reviews/best-espresso-machine-for-beginners",u2:"/reviews/best-espresso-machine",w:"Daily espresso at home, matched to your budget tier."},
 drip:{t:"Drip coffee maker",u:"/reviews/best-drip-coffee-maker",w:"Reliable daily coffee without the espresso learning curve."},
 grinder:{t:"Burr coffee grinder",u:"/reviews/best-burr-coffee-grinder-for-espresso",w:"Grind consistency decides the cup before the machine does."},
 blender:{t:"Blender for smoothies",u:"/reviews/best-blender-for-smoothies",w:"Built for daily blending, ice and frozen fruit."},
 juicer:{t:"Juicer",u:"/reviews/best-juicer",w:"Fresh juice with cleanup you will actually do."},
 slow:{t:"Slow cooker",u:"/reviews/best-slow-cooker",u2:"/reviews/best-slow-cooker-for-two-people",w:"Hands-off batch cooking while you do something else."},
 rice:{t:"Rice cooker",u:"/reviews/best-rice-cooker-for-families",w:"Set-and-forget grains for family-sized batches."},
 dishwasher:{t:"Dishwasher",u:"/reviews/best-countertop-dishwasher-for-apartment",u2:"/reviews/best-dishwasher",w:"If washing up is the bottleneck, this is the fix."},
 kettle:{t:"Electric kettle",u:"/reviews/best-electric-kettle-for-pour-over",w:"Fast water for tea, pour over and instant meals."}
};
function pick(){
 var b=document.getElementById('fBudget').value,k=document.getElementById('fKitchen').value,h=document.getElementById('fHabit').value,n=parseInt(document.getElementById('fHouse').value,10);
 var out=[];
 if(h==='quick'){out.push('airfryer','pressure','kettle');}
 if(h==='bake'){out.push('mixer','airfryer','kettle');}
 if(h==='coffee'){out.push(b==='low'?'drip':'espresso','grinder','kettle');}
 if(h==='healthy'){out.push('blender','juicer','airfryer');}
 if(h==='batch'){out.push('slow','pressure','rice');}
 if(h==='cleanup'){out.push('dishwasher','airfryer','pressure');}
 var html='<h3 style="margin:4px 0">Your matches</h3>';
 out.forEach(function(key,i){
  var g=guides[key];var url=g.u;
  if(key==='airfryer'&&n>=4)url=g.uxl;
  if(key==='mixer'&&b==='low'&&g.u2)url=g.u2;
  if(key==='espresso'&&(b==='high'||b==='premium')&&g.u2)url=g.u2;
  if(key==='slow'&&n<=2&&g.u2)url=g.u2;
  if(key==='dishwasher'&&k!=='small'&&(b==='high'||b==='premium')&&g.u2)url=g.u2;
  var note='';
  if(k==='small')note=' Small kitchen: check the footprint in the guide before you buy.';
  if(n>=5)note+=' Large household: choose the family/XL capacity in the guide.';
  html+='<div class="finder-card"><h3>'+(i+1)+'. '+g.t+'</h3><p>'+g.w+note+'</p><a href="'+url+'">Read the PickNest '+g.t.toLowerCase()+' guide →</a></div>';
 });
 html+='<p class="small">Matched by transparent rules from your four answers — not a language model, and nothing was sent anywhere. Check running costs with the <a href="/appliance-running-cost-calculator">running cost calculator</a>.</p>';
 document.getElementById('finderResults').innerHTML=html;
}
document.getElementById('finder').addEventListener('submit',function(e){e.preventDefault();pick();});
pick();
})();