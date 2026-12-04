(()=>{
const P=["#b96f50","#d5a84e","#87936a","#e6c9a8","#8e5e45","#d98d78","#a8ad83"];
const safe=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function draw(r){
const n=r.name.toLowerCase(),id=+r.id||1,a=P[id%7],b=P[(id+2)%7],d=P[(id+4)%7];
const c=(x,y,z,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+col+'"/>';
const e=(x,y,rx,ry,col,rot=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" transform="rotate('+rot+' '+x+' '+y+')"/>';
const path=(v,col,st="#8e5e45")=>'<path d="'+v+'" fill="'+col+'" stroke="'+st+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
let f="";
if(/gazpacho|salmorejo|sopa|crema/.test(n))f=c(100,82,45,a)+e(82,68,9,5,b,25)+e(116,91,11,6,d,-20)+c(103,59,4,"#87936a");
else if(/paella|arroz|risotto/.test(n))f=Array.from({length:30},(_,i)=>c(62+i*17%76,55+i*29%57,2.8,[a,b,d][i%3])).join("");
else if(/croquetas/.test(n))f=Array.from({length:5},(_,i)=>e(65+i%3*26,65+Math.floor(i/3)*28,13,7,a,i*13)).join("");
else if(/patatas/.test(n))f=Array.from({length:6},(_,i)=>'<rect x="'+(58+i%3*24)+'" y="'+(57+Math.floor(i/3)*28)+'" width="20" height="13" rx="4" fill="'+(i%2?a:b)+'" transform="rotate('+(i*13)+' 70 70)"/>').join("");
else if(/tortilla/.test(n))f=path("M45 91 Q52 38 100 40 Q148 42 155 91 Q116 120 45 91",a)+c(75,72,3,b)+c(105,85,3,d);
else if(/ensalada|quinoa|caprese|verduras|pisto|ratatouille/.test(n))f=Array.from({length:8},(_,i)=>e(70+i*19%62,57+i*27%54,10,7,[a,b,d][i%3],i*33)).join("")+c(100,82,7,"#87936a");
else if(/pasta|espaguetis|noodles/.test(n))f=Array.from({length:6},(_,i)=>path("M"+(64+i*10)+" 60 Q"+(50+i*12)+" 83 "+(70+i*8)+" 105 Q"+(95+i*7)+" 120 "+(125-i*4)+" 80","none",i%2?a:b)).join("")+c(98,79,5,d);
else if(/pizza/.test(n))f=c(100,82,44,a)+c(100,82,36,"#e6c9a8")+c(78,59,5,d)+c(110,75,5,d)+c(90,99,5,d)+c(125,96,5,d);
else if(/hamburguesa|sándwich|bocadillo|pita|wrap/.test(n))f=path("M58 67 L100 45 L142 67 L100 91 Z",a)+path("M58 83 L100 107 L142 83 L100 60 Z",b)+path("M65 75 L100 95 L135 75","none","#87936a");
else if(/tacos/.test(n))f=[0,1,2].map(i=>path("M"+(58+i*29)+" 99 Q"+(75+i*29)+" 44 "+(91+i*29)+" 99 Z",a)).join("")+c(70,82,3,"#87936a")+c(100,75,3,b)+c(130,83,3,"#87936a");
else if(/quesadilla|crepes|empanada|quiche/.test(n))f=path("M57 106 L100 47 L143 106 Z",a)+path("M69 99 L100 57 L131 99 Z",b,"none")+c(88,89,3,d);
else if(/tortitas|crepes/.test(n))f=e(100,65,36,13,a)+e(100,80,36,13,b)+e(100,95,36,13,d);
else if(/salmón|merluza|pescado/.test(n))f=path("M55 82 Q80 48 127 72 L146 58 L146 105 L127 92 Q80 116 55 82",a)+c(83,77,3,"#fffaf2");
else if(/pollo/.test(n))f=e(96,83,34,23,a,-18)+c(130,92,9,"#f2dfc6")+e(75,58,8,4,b);
else if(/falafel/.test(n))f=Array.from({length:6},(_,i)=>c(70+i%3*25,63+Math.floor(i/3)*30,11,a)).join("");
else if(/nachos/.test(n))f=[0,1,2,3,4].map(i=>path("M"+(62+i*13)+" 102 L"+(76+i*11)+" 59 L"+(101+i*6)+" 105 Z",a)).join("")+c(102,83,9,b);
else if(/berenjena/.test(n))f=e(100,83,22,42,a,-25)+path("M83 47 L94 39 L104 48 L96 55","none","#87936a");
else if(/yogur|mousse|smoothie/.test(n))f=path("M66 52 L134 52 L125 112 Q100 124 75 112 Z",a)+c(82,68,4,b)+c(105,78,4,d)+c(120,67,4,"#87936a");
else if(/bizcocho|brownie|tarta|muffin|galletas|torrijas|postre|arroz con leche/.test(n))f=c(100,82,39,a)+c(100,82,26,b)+c(78,75,3,d)+c(120,92,3,d);
else if(/lentejas|curry|garbanzos/.test(n))f=c(100,82,43,a)+c(70,60,6,b)+c(99,80,6,d)+c(122,99,6,"#87936a")+c(86,105,5,b);
else f=c(100,82,35,a)+c(78,75,7,b)+c(118,90,8,d)+c(98,58,6,"#87936a");
return '<span class="dish-illustration"><svg viewBox="0 0 200 200" role="img" aria-label="Ilustración de '+safe(r.name)+'"><circle cx="100" cy="100" r="87" fill="#f3e8d9"/><circle cx="100" cy="100" r="72" fill="#fffaf2" stroke="#dfcbb5" stroke-width="3"/><circle cx="100" cy="100" r="57" fill="#f8f0e5"/>'+f+'</svg></span>';
}
function apply(){
 document.querySelectorAll(".card").forEach(card=>{
  const food=card.querySelector(".food"),title=card.querySelector("h3");
  if(!food||!title||food.dataset.illustrated==="yes")return;
  const btn=card.querySelector('button[onclick*="openRecipe("]');
  const match=btn&&btn.getAttribute("onclick").match(/openRecipe\\((\\d+)\\)/);
  food.innerHTML=draw({id:match?+match[1]:1,name:title.textContent.trim()});
  food.dataset.illustrated="yes";
 });
 document.querySelectorAll(".recipe-hero").forEach(hero=>{
  const detail=hero.closest("#detailPage")||document.querySelector("#detailPage");
  const title=detail&&detail.querySelector(".section-head h2");
  if(!title||hero.dataset.illustrated==="yes")return;
  const buttons=detail.querySelectorAll('button[onclick*="openRecipe("]');
  const name=title.textContent.trim();
  const idMatch=detail.innerHTML.match(/toggleFav\\((\\d+)\\)/);
  hero.innerHTML=draw({id:idMatch?+idMatch[1]:1,name});
  hero.dataset.illustrated="yes";
 });
}
const style=document.createElement("style");
style.textContent=".food{height:auto!important;aspect-ratio:1/1!important;padding:12px;background:#f1e5d6!important;display:grid;place-items:center;overflow:hidden}.dish-illustration{display:block;width:100%;height:100%;max-width:250px;max-height:250px}.dish-illustration svg{width:100%;height:100%;display:block}.recipe-hero{aspect-ratio:1/1;min-height:0!important;max-width:480px;margin:auto;padding:16px;background:#f1e5d6!important;display:grid;place-items:center}.recipe-hero .dish-illustration{max-width:100%;max-height:100%}";
document.head.appendChild(style);
const observer=new MutationObserver(()=>apply());
observer.observe(document.body,{childList:true,subtree:true});
apply();
})();
