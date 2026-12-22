const data={pt:[[.21739,.65517],[.43750,.55556],[.18519,.83871],[.26471,.54286],[.10714,.42308],[.29167,.71875],[.36667,.40625],[.20690,.56000],[.20000,.46429],[.21212,.58065],[.15385,.43333],[.37500,.78571]],tal:[[.37931,.28000],[1,.5],[.72,.5],[.66667,.17241],[.6,.25],[.64516,.17647],[.32143,.18750],[.62963,.15152],[.92857,.61538],[.82609,.44737],[.48649,.26667],[.71429,.36]]};
const chart=document.querySelector('#chart');
function add(tag,obj,title){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for (const [k,v] of Object.entries(obj)) el.setAttribute(k,v);
 if(title) el.textContent=title;
 chart.appendChild(el);
}
function render(segment){
 chart.replaceChildren();
 const rows=data[segment];
 for (let i=0;i<=4;i++){
  const x=30+98*i;
  add('line',{x1:x,x2:x,y1:15,y2:244,stroke:'#3c5362','stroke-dasharray':'3 5'});
  add('text',{x,y:267,fill:'#b9d1da','text-anchor':'middle','font-size':13,'font-family':'monospace'},25*i+'%');
 }
 rows.forEach(([a,b],i)=>{
  const x=30+392*a,u=30+392*b,y=24+i*19;
  add('line',{x1:x,x2:u,y1:y,y2:y,stroke:'#80bcc3','stroke-width':2});
  add('circle',{cx:x,cy:y,r:5,stroke:'#eef8fa','stroke-width':1.9,fill:'#102738'});
  add('circle',{cx:u,cy:y,r:5.4,fill:'#55dfd0'});
 });
 const diffs=rows.map(r=>r[1]-r[0]).sort((a,b)=>a-b);
 const med=50*(diffs[5]+diffs[6]);
 document.querySelector('#delta').textContent=(segment==='pt'?'G001 · PT':'G002 · TAL')+' · '+(med>0?'+':'')+med.toFixed(2)+' pp';
 for(const key of Object.keys(data))document.getElementById(key).setAttribute('aria-pressed',String(key===segment));
}
for (const key of Object.keys(data))document.getElementById(key).onclick=()=>render(key);
render('pt');

for (const btn of document.querySelectorAll('[data-copy]')) {
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    const content = document.getElementById(btn.dataset.copy);
    try {
      await navigator.clipboard.writeText(content.textContent);
      btn.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(content);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      btn.textContent = 'Selected';
    }
    setTimeout(() => {btn.textContent = label}, 1800);
  });
}
