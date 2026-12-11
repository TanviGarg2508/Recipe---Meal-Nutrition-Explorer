/* =========================================================
   1. DATA – every dish is one object. Ingredients are
      [name, quantity for 1 serving, unit].
   ========================================================= */
const dishes = [
 {id:1,name:"Masala Oats",icon:"🥣",cat:"breakfast",veg:true,time:15,cal:220,pro:8,carb:36,fat:5,ing:[["Oats",50,"g"],["Onion",30,"g"],["Tomato",40,"g"],["Green peas",20,"g"]]},
 {id:2,name:"Paneer Bhurji",icon:"🧀",cat:"breakfast",veg:true,time:20,cal:310,pro:20,carb:8,fat:22,ing:[["Paneer",100,"g"],["Onion",40,"g"],["Tomato",50,"g"],["Oil",1,"tbsp"]]},
 {id:3,name:"Egg Omelette Toast",icon:"🍳",cat:"breakfast",veg:false,time:10,cal:290,pro:18,carb:20,fat:15,ing:[["Eggs",2,"pcs"],["Bread",2,"slices"],["Butter",1,"tsp"],["Onion",20,"g"]]},
 {id:4,name:"Veg Poha",icon:"🍚",cat:"breakfast",veg:true,time:20,cal:250,pro:6,carb:42,fat:7,ing:[["Poha",60,"g"],["Peanuts",15,"g"],["Onion",30,"g"],["Oil",1,"tsp"]]},
 {id:5,name:"Chicken Salad Bowl",icon:"🥗",cat:"lunch",veg:false,time:25,cal:340,pro:32,carb:12,fat:18,ing:[["Chicken breast",120,"g"],["Lettuce",50,"g"],["Cucumber",50,"g"],["Olive oil",1,"tbsp"]]},
 {id:6,name:"Dal Tadka with Rice",icon:"🍛",cat:"lunch",veg:true,time:35,cal:420,pro:16,carb:70,fat:8,ing:[["Toor dal",60,"g"],["Rice",70,"g"],["Tomato",40,"g"],["Ghee",1,"tsp"]]},
 {id:7,name:"Rajma Chawal",icon:"🫘",cat:"lunch",veg:true,time:40,cal:450,pro:17,carb:75,fat:9,ing:[["Rajma",60,"g"],["Rice",70,"g"],["Onion",40,"g"],["Tomato",50,"g"]]},
 {id:8,name:"Grilled Fish Plate",icon:"🐟",cat:"dinner",veg:false,time:25,cal:330,pro:34,carb:6,fat:18,ing:[["Fish fillet",150,"g"],["Lemon",0.5,"pcs"],["Olive oil",1,"tsp"],["Garlic",2,"cloves"]]},
 {id:9,name:"Butter Chicken",icon:"🍗",cat:"dinner",veg:false,time:45,cal:480,pro:30,carb:14,fat:34,ing:[["Chicken",150,"g"],["Tomato puree",80,"g"],["Butter",1,"tbsp"],["Cream",30,"ml"]]},
 {id:10,name:"Veg Stir-Fry Noodles",icon:"🍜",cat:"dinner",veg:true,time:20,cal:380,pro:11,carb:62,fat:10,ing:[["Noodles",80,"g"],["Cabbage",50,"g"],["Carrot",40,"g"],["Soy sauce",1,"tbsp"]]},
 {id:11,name:"Palak Tofu",icon:"🥬",cat:"dinner",veg:true,time:25,cal:260,pro:18,carb:12,fat:15,ing:[["Tofu",100,"g"],["Spinach",150,"g"],["Onion",30,"g"],["Oil",1,"tsp"]]},
 {id:12,name:"Roasted Chana",icon:"🥜",cat:"snacks",veg:true,time:10,cal:160,pro:9,carb:22,fat:4,ing:[["Boiled chickpeas",50,"g"],["Lemon",0.25,"pcs"],["Chaat masala",1,"tsp"]]},
 {id:13,name:"Chicken Tikka Skewers",icon:"🍢",cat:"snacks",veg:false,time:30,cal:220,pro:28,carb:4,fat:10,ing:[["Chicken",120,"g"],["Curd",40,"g"],["Tikka masala",1,"tsp"]]},
 {id:14,name:"Fruit &amp; Yogurt Bowl",icon:"🍓",cat:"snacks",veg:true,time:5,cal:180,pro:8,carb:30,fat:3,ing:[["Yogurt",150,"g"],["Banana",1,"pcs"],["Berries",40,"g"],["Honey",1,"tsp"]]},
 {id:15,name:"Rice Kheer",icon:"🍮",cat:"dessert",veg:true,time:40,cal:260,pro:7,carb:40,fat:8,ing:[["Milk",200,"ml"],["Rice",20,"g"],["Sugar",1,"tbsp"],["Cardamom",1,"pcs"]]}
];

/* The diet filters: each is a small test (function) a dish must pass */
const dietRules = {
  "High-protein": d => d.pro >= 20,
  "Low-carb":     d => d.carb <= 20,
  "Quick prep":   d => d.time <= 20,
  "Low-calorie": d => d.cal <= 250
};
const categories = ["all","breakfast","lunch","dinner","snacks","dessert"];

/* =========================================================
   2. STATE – what the visitor has chosen so far
   ========================================================= */
let pref = "both", category = "all", searchText = "", sortMode = "none";
let activeDiets = [], favs = [], savedOnly = false, maxCal = 500;

const grid = document.getElementById("grid");

/* =========================================================
   3. FILTER + SORT  (uses .filter() many times)
   ========================================================= */
function getVisibleDishes(){
  let list = dishes
    .filter(d => pref === "both" || (pref === "veg") === d.veg)          // veg / non-veg choice
    .filter(d => category === "all" || d.cat === category)
    .filter(d => d.cal <= maxCal)                                        // calorie slider
    .filter(d => !savedOnly || favs.includes(d.id))                      // saved hearts               // category chip
    .filter(d => activeDiets.every(name => dietRules[name](d)))          // diet chips
    .filter(d => {                                                       // search bar
      const text = (d.name + " " + d.ing.map(i => i[0]).join(" ")).toLowerCase();
      return text.includes(searchText.toLowerCase());
    });
  if (sortMode === "asc")  list = [...list].sort((a, b) => a.cal - b.cal);
  if (sortMode === "desc") list = [...list].sort((a, b) => b.cal - a.cal);
  return list;
}

/* =========================================================
   4. BUILD CARDS  (uses .map() to turn data into HTML)
   Note the data-* attributes: they store numbers on the HTML itself.
   ========================================================= */
const round = n => Math.round(n * 10) / 10;

function cardHTML(d){
  const items = d.ing.map(i =>
    `<li data-base="${i[1]}" data-unit="${i[2]}">${i[0]}: <b>${round(i[1])}</b> ${i[2]}</li>`
  ).join("");
  return `
  <article class="card" data-id="${d.id}" data-servings="1" data-cal="${d.cal}">
    <div class="card-top">
      <span class="icon">${d.icon}</span>
      <span class="right"><span class="dot ${d.veg ? "veg" : "nonveg"}" title="${d.veg ? "Vegetarian" : "Non-vegetarian"}"></span><button class="fav${favs.includes(d.id) ? " on" : ""}" data-fav="${d.id}" aria-label="Save dish">♥</button></span>
    </div>
    <h2>${d.name}</h2>
    <p class="meta">${d.cat} · ${d.time} min</p>
    <div class="tags">${tagsOf(d)}</div>
    <div class="nutri">
      <div><b>${d.cal}</b>kcal</div><div><b>${d.pro}g</b>protein</div>
      <div><b>${d.carb}g</b>carbs</div><div><b>${d.fat}g</b>fat</div>
    </div>
    <div class="servings">Servings
      <button data-step="-1" aria-label="Fewer servings">−</button>
      <input type="number" min="1" max="12" value="1" aria-label="Servings">
      <button data-step="1" aria-label="More servings">+</button>
    </div>
    <p class="total">Total: <b class="total-cal">${d.cal}</b> kcal</p>
    <ul>${items}</ul>
  </article>`;
}

function render(){
  const list = getVisibleDishes();
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<div class="empty"><b>No dishes match.</b><br>Try removing a filter or searching for something else.</div>`;
  document.getElementById("count").textContent = list.length + " dish" + (list.length === 1 ? "" : "es") + " found";
}

/* =========================================================
   5. SERVING ADJUSTER – live maths when the number changes
   ========================================================= */
function setServings(card, n){
  n = Math.min(12, Math.max(1, Math.round(n) || 1));      // keep between 1 and 12
  card.dataset.servings = n;                              // save on the card (data-*)
  card.querySelector("input").value = n;
  card.querySelectorAll("li").forEach(li => {             // recalculate every ingredient
    li.querySelector("b").textContent = round(li.dataset.base * n);
  });
  card.querySelector(".total-cal").textContent = card.dataset.cal * n;
}

grid.addEventListener("click", e => {                     // + and − buttons
  const btn = e.target.closest("button[data-step]");
  if (!btn) return;
  const card = btn.closest(".card");
  setServings(card, Number(card.dataset.servings) + Number(btn.dataset.step));
});
grid.addEventListener("input", e => {                     // typing a number
  if (e.target.matches("input")) setServings(e.target.closest(".card"), Number(e.target.value));
});

/* =========================================================
   6. CONTROLS – chips, search, sort, veg/non-veg popup
   ========================================================= */
const catBox = document.getElementById("catChips");
categories.forEach(c => {
  const b = document.createElement("button");
  b.className = "chip" + (c === "all" ? " active" : "");
  b.textContent = c === "all" ? "All" : c[0].toUpperCase() + c.slice(1);
  b.addEventListener("click", () => {
    category = c;
    catBox.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
    render();
  });
  catBox.appendChild(b);
});

const dietBox = document.getElementById("dietChips");
Object.keys(dietRules).forEach(name => {
  const b = document.createElement("button");
  b.className = "chip";
  b.textContent = name;
  b.addEventListener("click", () => {
    activeDiets = activeDiets.includes(name) ? activeDiets.filter(n => n !== name) : [...activeDiets, name];
    b.classList.toggle("active");
    render();
  });
  dietBox.appendChild(b);
});

document.getElementById("search").addEventListener("input", e => { searchText = e.target.value; render(); });
document.getElementById("sort").addEventListener("change", e => { sortMode = e.target.value; render(); });

const welcome = document.getElementById("welcome");
const prefNames = {veg:"Showing: vegetarian dishes", nonveg:"Showing: non-vegetarian dishes", both:"Showing: all dishes"};
welcome.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
  pref = b.dataset.pref;
  document.getElementById("prefText").textContent = prefNames[pref];
  welcome.classList.add("hidden");
  startCooking();
  render();
}));
document.getElementById("changePref").addEventListener("click", () => welcome.classList.remove("hidden"));

/* =========================================================
   7. EXTRA OPTIONS – saved dishes, calorie slider, surprise, reset
   ========================================================= */
function tagsOf(d){   // small gold badges (High-protein, Quick prep...) built with .filter() and .map()
  return Object.keys(dietRules).filter(n => dietRules[n](d)).map(n => `<span class="tag">${n}</span>`).join("");
}
grid.addEventListener("click", e => {            // heart button on a card
  const heart = e.target.closest("[data-fav]");
  if (!heart) return;
  const id = Number(heart.dataset.fav);
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  heart.classList.toggle("on");
  if (savedOnly) render();
});
const calRange = document.getElementById("calRange");
calRange.addEventListener("input", () => {
  maxCal = Number(calRange.value);
  document.getElementById("calOut").textContent = maxCal;
  render();
});
const savedBtn = document.getElementById("savedBtn");
savedBtn.addEventListener("click", () => { savedOnly = !savedOnly; savedBtn.classList.toggle("active", savedOnly); render(); });
document.getElementById("surprise").addEventListener("click", () => {   // picks a random visible dish
  const list = getVisibleDishes();
  if (!list.length) return;
  const pick = list[Math.floor(Math.random() * list.length)];
  const card = grid.querySelector(`[data-id="${pick.id}"]`);
  card.scrollIntoView({behavior:"smooth", block:"center"});
  card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
});
document.getElementById("reset").addEventListener("click", () => {      // clears every filter
  category = "all"; activeDiets = []; searchText = ""; sortMode = "none"; maxCal = 500; savedOnly = false;
  document.getElementById("search").value = "";
  document.getElementById("sort").value = "none";
  calRange.value = 500; document.getElementById("calOut").textContent = 500;
  savedBtn.classList.remove("active");
  dietBox.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  catBox.querySelectorAll(".chip").forEach((c, i) => c.classList.toggle("active", i === 0));
  render();
});

/* =========================================================
   8. COOKING ANIMATION – plays after the veg / non-veg choice
   ========================================================= */
const cooking = document.getElementById("cooking");
const foods = {veg:["🥦","🥕","🍅"], nonveg:["🍗","🥩","🍤"], both:["🍳","🥦","🍗"]};
function startCooking(){
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;   // skip long animation if the user prefers
  document.getElementById("bits").innerHTML = foods[pref].map((f, i) =>
    `<span class="bit" style="--x:${95 + i * 40}px;--d:${i * 0.12}s">${f}</span>`).join("");
  document.getElementById("cookSub").textContent =
    pref === "veg" ? "Tossing fresh veggies…" : pref === "nonveg" ? "Searing the good stuff…" : "Cooking up a bit of everything…";
  grid.classList.add("pre");                       // hide cards until the animation ends
  cooking.classList.remove("fade"); cooking.classList.add("show");
  setTimeout(() => cooking.classList.add("fade"), calm ? 300 : 2600);
  setTimeout(() => {
    cooking.classList.remove("show");
    grid.classList.remove("pre");
    grid.querySelectorAll(".card").forEach((c, i) => { c.style.animationDelay = i * 60 + "ms"; c.classList.add("rise"); });
  }, calm ? 800 : 3200);
}

render();   // first draw (hidden behind the popup until a choice is made)
