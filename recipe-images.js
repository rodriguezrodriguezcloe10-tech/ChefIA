/* CHEFIA_RECIPE_SPECIFIC_IMAGES_V2
   Fotografías desde TheMealDB: se usa una imagen solo si la búsqueda devuelve
   un plato cuyo nombre coincide suficientemente. Si no hay coincidencia,
   se conserva el icono de la receta; nunca se sustituye por una foto aleatoria.
*/
(()=>{
"use strict";
const aliases={
1:"Spanish omelette",2:"Gazpacho",3:"Vegetarian paella",4:"Ham croquettes",5:"Patatas bravas",6:"Salmorejo",7:"Pisto",8:"Tuna empanada",9:"Yogurt cake",10:"Brownie",11:"Cheesecake",12:"Oatmeal cookies",13:"Rice pudding",14:"Lemon mousse",15:"French toast",
16:"Quinoa salad",17:"Salmon",18:"Pumpkin soup",19:"Chicken and vegetables",20:"Lentil stew",21:"Avocado toast",22:"Banana pancakes",23:"Yogurt granola",24:"Strawberry smoothie",25:"Blueberry muffins",26:"Vegetable sandwich",27:"Pesto pasta",28:"Lasagne",29:"Pizza",30:"Hake",31:"Chicken rice",32:"Beef burger",33:"Vegetable quiche",34:"Chickpea salad",35:"Veggie burger",36:"Chickpea curry",
51:"Lentil stew",52:"Meatballs",53:"Garlic chicken",54:"Potatoes",55:"Flan",56:"Apple tart",57:"Muffins",58:"Porridge",59:"Avocado egg toast",60:"Banana pancakes",61:"Pesto pasta",62:"Chicken rice",63:"Baked hake",64:"Vegetable lasagna",65:"Chickpea burger",66:"Stuffed eggplant",67:"Vegetable pizza",68:"Bean burrito",69:"Vegetable soup",70:"Chickpea salad",
71:"Spaghetti pesto",72:"Mushroom risotto",73:"Bean tacos",74:"Vegetable quesadilla",75:"Fried rice",76:"Miso soup",77:"Crepes",78:"Ratatouille",79:"Chickpea curry",80:"Japanese omelette"
};
const cache=new Map();
const norm=s=>(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
function score(a,b){
 const x=norm(a),y=norm(b);
 if(!x||!y)return 0;
 if(x===y||x.includes(y)||y.includes(x))return 1;
 const words=x.split(/(?=[a-z])/) ; // exact equality/containment preferred; no loose image guessing
 return 0;
}
async function photoFor(recipe){
 if(cache.has(recipe.id))return cache.get(recipe.id);
 const task=(async()=>{
   const term=aliases[recipe.id]||recipe.name;
   try{
     const url="https://www.themealdb.com/api/json/v1/1/search.php?s="+encodeURIComponent(term);
     const response=await fetch(url,{headers:{Accept:"application/json"}});
     if(!response.ok) return null;
     const data=await response.json();
     const meals=Array.isArray(data.meals)?data.meals:[];
     if(!meals.length)return null;
     const exact=meals.find(m=>score(m.strMeal,term)===1);
     // No mostramos un plato distinto solo porque la búsqueda sea parecida.
     return exact&&exact.strMealThumb?exact.strMealThumb:null;
   }catch(_){return null}
 })();
 cache.set(recipe.id,task);
 return task;
}
function attachCardImages(){
 const cards=document.querySelectorAll("#recipeGrid .card,#featured .card,#favoritesGrid .card");
 cards.forEach(card=>{
   if(card.dataset.photoLookup==="1")return;
   const title=card.querySelector("h3");
   const slot=card.querySelector(".food");
   if(!title||!slot)return;
   const recipe=(typeof RECIPES!=="undefined"?RECIPES:[]).find(r=>r.name===title.textContent.trim());
   if(!recipe)return;
   card.dataset.photoLookup="1";
   photoFor(recipe).then(url=>{
     if(!url||!slot.isConnected)return;
     const img=document.createElement("img");
     img.src=url;img.alt="Fotografía de "+recipe.name;img.loading="lazy";
     img.style.cssText="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit";
     img.onerror=()=>img.remove();
     slot.replaceChildren(img);
   });
 });
}
function attachDetailImage(){
 const detail=document.querySelector("#detailPage");
 if(!detail||detail.classList.contains("hidden"))return;
 const recipe=typeof current!=="undefined"?current:null;
 const hero=detail.querySelector(".recipe-hero");
 if(!recipe||!hero||hero.dataset.photoLookup==="1")return;
 hero.dataset.photoLookup="1";
 photoFor(recipe).then(url=>{
   if(!url||!hero.isConnected)return;
   const img=document.createElement("img");
   img.src=url;img.alt="Fotografía de "+recipe.name;img.loading="lazy";
   img.style.cssText="width:100%;height:250px;object-fit:cover;border-radius:18px";
   img.onerror=()=>img.remove();
   hero.replaceChildren(img);
 });
}
const observer=new MutationObserver(()=>{
 attachCardImages();
 attachDetailImage();
});
observer.observe(document.body,{childList:true,subtree:true});
window.addEventListener("load",()=>{attachCardImages();attachDetailImage()});
attachCardImages();
})();
