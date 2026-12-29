(function(g){
const TYPES=['man','canh','rau','one'];
const mealTime=m=>m.reduce((s,r)=>s+r.prep,0)+Math.max(0,...m.map(r=>r.cook));
const localDate=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const dayNo=s=>Date.parse(s+'T00:00:00Z')/864e5;
const weekendOk=(r,day)=>!r.weekend||[0,6].includes(new Date(day+'T00:00:00Z').getUTCDay());
const eaten=(r,h,day)=>h.filter(e=>{const n=dayNo(day)-dayNo(e.date);return n>0&&n<7&&e.recipeIds.includes(r.id)}).length;
const allowed=(r,h,day)=>weekendOk(r,day)&&eaten(r,h,day)<2;
const weight=(r,h)=>1+(r.likes||0)+h.reduce((s,e)=>s+(e.recipeIds.includes(r.id)?1:0)+(e.votedIds||[]).filter(i=>i===r.id).length,0);
function take(list,w,rng){let x=rng()*list.reduce((s,i)=>s+w(i),0);let i=0;while(i<list.length-1&&(x-=w(list[i]))>0)i++;return list.splice(i,1)[0]}
function build(pool,limit){
  const fit=m=>limit==null||mealTime(m)<=limit, by=t=>pool.filter(r=>r.type===t&&fit([r]));
  const missing=[];let sets=[[]];
  for(const t of TYPES.slice(0,3)){const l=by(t);if(!l.length){missing.push(t);continue}sets=sets.flatMap(s=>l.map(r=>[...s,r]))}
  return {missing,meals:[...sets.filter(s=>s.length&&fit(s)),...by('one').map(r=>[r])]};
}
function suggest(recipes,h,day,limit,rng=Math.random){
  let res=build(recipes.filter(r=>allowed(r,h,day)),limit),relaxed=false;
  if(res.meals.length<3){const all=build(recipes.filter(r=>weekendOk(r,day)),limit);if(all.meals.length>res.meals.length||all.missing.length<res.missing.length){res=all;relaxed=true}}
  const left=res.meals.slice(),out=[],used=new Set();
  while(left.length&&out.length<3){
    const fresh=left.filter(m=>!m.some(r=>used.has(r.id)));
    const list=fresh.length?fresh:left.slice();
    const m=take(list,x=>x.reduce((s,r)=>s+weight(r,h),0)/x.length,rng);
    left.splice(left.indexOf(m),1);m.forEach(r=>used.add(r.id));out.push(m);
  }
  return {meals:out,relaxed,missing:res.missing};
}
function swap(meal,id,recipes,h,day,limit,rng=Math.random){
  const old=meal.find(r=>r.id===id),put=n=>meal.map(r=>r.id===id?n:r);
  const c=recipes.filter(r=>r.type===old.type&&weekendOk(r,day)&&!meal.some(m=>m.id===r.id)&&(limit==null||mealTime(put(r))<=limit));
  const ok=c.filter(r=>allowed(r,h,day)),list=ok.length?ok:c;
  return list.length?put(take(list,r=>weight(r,h),rng)):meal;
}
function tally(v){const c={};v.forEach(i=>c[i]=(c[i]||0)+1);const top=Math.max(...Object.values(c));return Object.keys(c).filter(k=>c[k]===top).map(Number)}
function parseBackup(text){
  const d=JSON.parse(text);
  const ok=d&&d.app==='meals'&&Array.isArray(d.recipes)&&Array.isArray(d.history)
    &&d.recipes.every(r=>r&&r.id&&r.name&&TYPES.includes(r.type)&&r.prep>=0&&r.cook>=0&&(!r.photo||/^data:image\/[a-z]+;base64,[A-Za-z0-9+\/=]+$/.test(r.photo)))
    &&d.history.every(e=>e&&/^\d{4}-\d\d-\d\d$/.test(e.date)&&Array.isArray(e.recipeIds));
  if(!ok)throw new Error('Not a backup file');
  return d;
}
const api={mealTime,localDate,allowed,suggest,swap,tally,parseBackup};
if(typeof module!=='undefined')module.exports=api;else g.L=api;
})(this);
