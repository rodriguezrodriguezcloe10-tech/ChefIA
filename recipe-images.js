/* CHEFIA_RECIPE_SPECIFIC_IMAGES_V1
   Busca una fotografía por plato (no una imagen genérica por categoría).
   Servicio externo gratuito; necesita conexión a Internet.
*/
(()=>{
"use strict";
const $=s=>document.querySelector(s);
const imageUrl=r=>{
  const aliases={
    1:"Spanish potato omelette tortilla de patatas",2:"Spanish gazpacho soup",3:"Spanish vegetable paella rice",4:"Spanish ham croquettes croquetas",5:"patatas bravas Spanish potatoes",6:"salmorejo Spanish tomato soup",7:"pisto manchego Spanish ratatouille",8:"Spanish tuna empanada",9:"Spanish yogurt sponge cake bizcocho",10:"chocolate brownie",11:"Spanish baked cheesecake",12:"oatmeal cookies",13:"Spanish rice pudding arroz con leche",14:"lemon mousse dessert",15:"Spanish torrijas French toast",
    16:"quinoa salad avocado cucumber",17:"baked salmon lemon broccoli",18:"pumpkin soup cream",19:"chicken vegetable stir fry",20:"Spanish lentil stew lentejas",21:"avocado toast",22:"banana pancakes",23:"yogurt fruit granola bowl",24:"strawberry banana smoothie",25:"blueberry muffins",26:"vegetable sandwich bocadillo",27:"pasta pesto",28:"meat lasagna",29:"homemade pizza mushrooms mozzarella",30:"hake green sauce merluza",31:"Spanish chicken rice arroz con pollo",32:"homemade cheeseburger",33:"vegetable quiche",34:"chickpea salad",35:"vegetarian chickpea burger",36:"chickpea curry",51:"Spanish lentil stew",52:"Spanish meatballs tomato sauce",53:"Spanish garlic chicken pollo al ajillo",54:"Spanish poor potatoes patatas a lo pobre",55:"Spanish egg flan custard",56:"apple tart",57:"Spanish homemade muffins magdalenas",58:"banana oatmeal porridge",59:"avocado egg toast",60:"banana pancakes",61:"pesto pasta",62:"chicken rice",63:"baked hake fish potatoes",64:"vegetable lasagna",65:"chickpea patties burger",66:"stuffed eggplant berenjenas rellenas",67:"vegetable pizza",68:"bean burrito",69:"vegetable soup",70:"chickpea salad",
    71:"spaghetti pesto pasta",72:"mushroom risotto",73:"Mexican bean tacos",74:"vegetable quesadillas",75:"Chinese vegetable egg fried rice",76:"Japanese miso soup tofu",77:"French crepes",78:"French ratatouille",79:"chickpea coconut curry",80:"Japanese tamagoyaki omelette"
  };
  const term=aliases[r.id]||r.name;
  return "https://loremflickr.com/900/650/"+encodeURIComponent(term)+ "?lock="+r.id;
};
const fallback=r=>"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80";
const applyCard=(html,r)=>{
  const src=imageUrl(r);
  if(/<img class="foodimg"/.test(html))
    return html.replace(/<img class="foodimg"[^>]*>/,()=>'<img class="foodimg" loading="lazy" src="'+src+'" alt="Fotografía de '+String(r.name).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))+'" data-recipe-photo="'+r.id+'" onerror="this.onerror=null;this.src=\''+fallback(r)+'\'">');
  return html.replace(/<div class="food">[\s\S]*?<\/div>/,'<img class="foodimg" loading="lazy" src="'+src+'" alt="Fotografía de '+r.name+'" data-recipe-photo="'+r.id+'" onerror="this.onerror=null;this.src=\''+fallback(r)+'\'">');
};
const previousCard=window.card;
if(typeof previousCard==="function"){
  window.card=function(r){return applyCard(previousCard(r),r)};
}
const previousDetail=window.renderDetail;
if(typeof previousDetail==="function"){
  window.renderDetail=function(){
    previousDetail();
    const r=window.current|| (typeof current!=="undefined"?current:null);
    const hero=$("#detailPage .recipe-hero");
    if(!r||!hero)return;
    const img=document.createElement("img");
    img.className="foodimg recipe-photo";
    img.style.height="250px";
    img.style.objectFit="cover";
    img.src=imageUrl(r);
    img.alt="Fotografía de "+r.name;
    img.dataset.recipePhoto=r.id;
    img.onerror=()=>{img.onerror=null;img.src=fallback(r)};
    hero.replaceWith(img);
  };
}
if(typeof renderHome==="function")renderHome();
if(typeof renderRecipes==="function")renderRecipes();
})();
