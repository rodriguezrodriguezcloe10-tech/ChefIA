(()=>{
"use strict";
const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key="chefia_intolerances";
const get=()=>{try{return JSON.parse(localStorage.getItem(key))||[]}catch{return[]}};
const set=a=>localStorage.setItem(key,JSON.stringify(a));
const names={egg:"Huevo",lactose:"Lactosa/leche",gluten:"Gluten"};
const aliases={
egg:["huevo","huevos","clara","yema","mayonesa","mahonesa","albumina"],
lactose:["leche","nata","crema de leche","mantequilla","mantequilla","queso","yogur","yogurt","suero lacteo","lactosa","bechamel","mozzarella","parmesano"],
gluten:["trigo","harina","pan","pasta","espagueti","espaguetis","macarrones","fideos","cuscus","cuscús","cebada","centeno","avena","hojaldre","tortilla de trigo","pan rallado","placas de lasaña","lasaña"]
};
const suggestions={
egg:["En masas y bizcochos, valorar un sustituto comercial de huevo o una mezcla de lino molido hidratado; el resultado cambia y no sirve para todas las recetas.","En rebozados, puede funcionar una mezcla de harina y agua o bebida vegetal, según la preparación.","En tortillas o recetas donde el huevo es el ingrediente principal, no hay sustitución directa equivalente: conviene elegir otra receta o una versión específicamente desarrollada sin huevo."],
lactose:["Sustituye leche por bebida vegetal sin azúcar adecuada para cocinar; puede cambiar sabor y textura.","En salsas, usa una alternativa vegetal para cocinar y comprueba que no contenga leche ni suero.","Sustituye yogur o queso solo por alternativas vegetales etiquetadas sin leche; comprueba ingredientes y trazas."],
gluten:["Usa pasta certificada sin gluten y sigue su tiempo de cocción específico.","Sustituye pan, harina, pan rallado o masa por productos certificados sin gluten adecuados para esa receta.","Comprueba caldos, salsas, especias preparadas, pesto y otros productos envasados: pueden contener gluten."]
};
function detected(r,k){let tags=(r.allergens||[]).map(x=>String(x).toLowerCase());let text=(r.name+" "+(r.ingredients||[]).join(" ")).toLowerCase();return tags.some(t=>k==="egg"?/huevo|egg/.test(t):k==="lactose"?/leche|lactosa|milk|dairy/.test(t):/gluten|trigo|wheat/.test(t))||aliases[k].some(x=>text.includes(x))}
function issues(r,selected=get()){return selected.filter(k=>detected(r,k))}
function insertPanel(){
 const profile=$("#profilePage .panel");
 if(profile&&!$("#intolerancePanel"))profile.insertAdjacentHTML("beforeend",'<div class="section-head"><h3>🥗 Mis intolerancias y preferencias</h3></div><div id="intolerancePanel" class="panel"><p class="muted">Selecciona los ingredientes que necesitas evitar. ChefIA marcará recetas incompatibles y mostrará propuestas de adaptación.</p>'+Object.entries(names).map(([k,n])=>'<label class="checkline" style="display:flex;gap:10px;align-items:center;margin:10px 0"><input type="checkbox" data-intolerance="'+k+'"><span>'+n+'</span></label>').join("")+'<button id="saveIntolerances">Guardar preferencias</button><p class="muted" id="intoleranceMsg">Se guardan solo en este dispositivo.</p></div>');
 const advanced=$("#advancedPage .featgrid");
 if(advanced&&!$("#intoleranceAdvanced"))advanced.insertAdjacentHTML("afterbegin",'<div class="panel" id="intoleranceAdvanced"><h3>🥗 Adaptación según intolerancias</h3><p class="muted">Tus preferencias se aplican al buscar recetas y a sus fichas.</p><div id="intoleranceSummary"></div><button class="secondary" id="editIntolerances">Editar en Mi perfil</button></div>');
 const chosen=get();
 document.querySelectorAll("[data-intolerance]").forEach(x=>x.checked=chosen.includes(x.dataset.intolerance));
 const sum=$("#intoleranceSummary");if(sum)sum.textContent=chosen.length?chosen.map(k=>names[k]).join(" · "):"No has seleccionado ninguna.";
}
function savePreferences(){let a=[...document.querySelectorAll("[data-intolerance]:checked")].map(x=>x.dataset.intolerance);set(a);let m=$("#intoleranceMsg");if(m)m.textContent="Preferencias guardadas. Se actualizarán las recetas.";insertPanel();if(typeof renderRecipes==="function")renderRecipes();if(typeof renderHome==="function")renderHome();if(typeof renderDetail==="function"&&$("#detailPage")&&!$("#detailPage").classList.contains("hidden"))renderDetail()}
function renderWarnings(){
 const grid=$("#recipeGrid");if(grid){grid.querySelectorAll(".card").forEach(card=>{let b=card.querySelector("[onclick^='openRecipe']");let id=b?Number((b.getAttribute("onclick").match(/\d+/)||[])[0]):0;let r=RECIPES.find(x=>x.id===id);let bad=r?issues(r):[];let old=card.querySelector(".intolerance-warning");if(old)old.remove();if(bad.length){let note=document.createElement("p");note.className="intolerance-warning";note.style.cssText="font-size:12px;color:var(--danger,#a33);padding:0 12px 8px;margin:0";note.textContent="⚠ Revisar: "+bad.map(k=>names[k]).join(", ");card.querySelector(".cardbody")?.append(note)}})}
 const sum=$("#intoleranceSummary");if(sum)sum.textContent=get().length?get().map(k=>names[k]).join(" · "):"No has seleccionado ninguna.";
}
function renderAdaptation(){
 const box=$("#detailPage");if(!box||box.classList.contains("hidden"))return;
 const id=typeof current!=="undefined"&&current?current.id:0;const r=RECIPES.find(x=>x.id===id);if(!r)return;
 box.querySelector("#intoleranceAdaptation")?.remove();
 const selected=get();if(!selected.length)return;
 const bad=issues(r,selected);let panel=document.createElement("div");panel.id="intoleranceAdaptation";panel.className="panel";
 if(!bad.length){panel.innerHTML='<h3>✓ Según los ingredientes registrados</h3><p>No se han detectado los ingredientes que has marcado. Aun así, revisa las etiquetas de todos los productos y posibles trazas.</p>'}
 else{
 let advice=bad.map(k=>'<div><b>'+names[k]+'</b><ul>'+suggestions[k].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>').join("");
 panel.innerHTML='<h3>⚠ Esta receta necesita adaptación</h3><p>Se han detectado: <b>'+bad.map(k=>names[k]).join(", ")+'</b>.</p><h4>Propuestas para adaptar</h4>'+advice+'<p class="notice"><b>Importante:</b> estas son ideas generales, no una garantía de que la receta sea apta. Comprueba ingredientes, etiquetado y advertencias de trazas. Evita la contaminación cruzada con utensilios, superficies y aceite compartido. Si la indicación es médica o hay alergia, confirma cada sustitución con un profesional cualificado y el fabricante.</p>';
 }
 const head=box.querySelector(".recipe-layout");if(head)head.before(panel);else box.append(panel);
}
const oldRender=window.renderRecipes;window.renderRecipes=function(){oldRender();renderWarnings()};
const oldDetail=window.renderDetail;window.renderDetail=function(){oldDetail();renderAdaptation()};
const oldPage=window.page;window.page=function(p){oldPage(p);if(p==="profile"||p==="advanced")insertPanel();};
document.addEventListener("click",e=>{if(e.target.id==="saveIntolerances")savePreferences();if(e.target.id==="editIntolerances"){page("profile");insertPanel()}});
insertPanel();if(typeof renderRecipes==="function")renderRecipes();
})();
