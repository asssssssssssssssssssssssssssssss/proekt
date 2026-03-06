const cars = [

{
id:1,
name:"Ferrari 488",



brand:"Ferrari",
price:280000,

speed:"0-100: 3.0s",
image:"https://images.unsplash.com/photo-1542362567-b07e54358753"
},

{
id:2,
name:"Lamborghini Huracan",

brand:"Lamborghini",
price:320000,

speed:"0-100: 2.9s",
image:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c"
},

{
id:3,
name:"Porsche 911 Turbo",
brand:"Porsche",

price:210000,
speed:"0-100: 2.7s",

image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70"

},

{
id:4,

name:"BMW M8 Competition",
brand:"BMW",
price:180000,
speed:"0-100: 3.2s",
image:"https://images.unsplash.com/photo-1555215695-3004980ad54a"
},

{
id:5,
name:"Mercedes AMG GT",
brand:"Mercedes",

price:190000,

speed:"0-100: 3.1s",
image:"https://images.unsplash.com/photo-1502877338535-766e1452684a"
},


{
id:6,
name:"Audi R8",
brand:"Audi",
price:200000,

speed:"0-100: 3.0s",

image:"https://images.unsplash.com/photo-1519681393784-d120267933ba"
}

];

function displayCars(list){

const container = document.getElementById("popularCars");

if(!container) return;

container.innerHTML = "";

list.forEach(car => {

const card = document.createElement("div");

card.className = "car-card";

card.innerHTML = `

<img src="${car.image}">

<div class="car-info">

<h3>${car.name}</h3>

<p>${car.speed}</p>

<p class="price">$${car.price}</p>

<button class="btn" onclick="addToFavorites(${car.id})">
В избранное
</button>

</div>

`;

container.appendChild(card);

});

}

document.addEventListener("DOMContentLoaded", function(){

displayCars(cars);

});

function addToFavorites(id){

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if(!favorites.includes(id)){

favorites.push(id);

localStorage.setItem("favorites", JSON.stringify(favorites));

alert("Машина добавлена в избранное ⭐");

}else{

alert("Уже в избранном");

}

}

function searchCars(){

const input = document.getElementById("searchInput");

if(!input) return;

const value = input.value.toLowerCase();

const filtered = cars.filter(car =>

car.name.toLowerCase().includes(value) ||
car.brand.toLowerCase().includes(value)

);

displayCars(filtered);

}

function filterPrice(maxPrice){

const filtered = cars.filter(car => car.price <= maxPrice);

displayCars(filtered);

}

const form = document.getElementById("newsletterForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Спасибо за подписку!");

});



}

function showCar(id){

const car = cars.find(c => c.id === id);

if(!car) return;

alert(

car.name +
"\nЦена: $" + car.price +
"\n" + car.speed

);

}


function loadFavorites(){

const container = document.getElementById("favoritesContainer");

if(!container) return;

const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const favoriteCars = cars.filter(car => favorites.includes(car.id));

container.innerHTML = "";

favoriteCars.forEach(car =>{

const card = document.createElement("div");

card.className = "car-card";

card.innerHTML = `

<img src="${car.image}">

<div class="car-info">

<h3>${car.name}</h3>

<p>${car.speed}</p>

<p class="price">$${car.price}</p>

<button class="btn" onclick="removeFavorite(${car.id})">
Удалить
</button>

</div>

`;

container.appendChild(card);

});

}



function removeFavorite(id){

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

favorites = favorites.filter(carId => carId !== id);

localStorage.setItem("favorites", JSON.stringify(favorites));

loadFavorites();

}



document.addEventListener("DOMContentLoaded", loadFavorites);



function populateCompare(){

const select1 = document.getElementById("car1");
const select2 = document.getElementById("car2");

if(!select1 || !select2) return;

cars.forEach(car =>{

const option1 = document.createElement("option");
option1.value = car.id;
option1.textContent = car.name;

const option2 = document.createElement("option");
option2.value = car.id;
option2.textContent = car.name;

select1.appendChild(option1);
select2.appendChild(option2);

});

}


function compareCars(){

const car1Id = document.getElementById("car1").value;
const car2Id = document.getElementById("car2").value;

const result = document.getElementById("compareResult");

if(!car1Id || !car2Id){

result.innerHTML = "<p>Выберите две машины</p>";
return;

}

const car1 = cars.find(c => c.id == car1Id);
const car2 = cars.find(c => c.id == car2Id);

result.innerHTML = `

<div class="cars-grid">

<div class="car-card">

<img src="${car1.image}">

<div class="car-info">

<h3>${car1.name}</h3>

<p>${car1.speed}</p>

<p class="price">$${car1.price}</p>

</div>

</div>


<div class="car-card">

<img src="${car2.image}">

<div class="car-info">

<h3>${car2.name}</h3>

<p>${car2.speed}</p>

<p class="price">$${car2.price}</p>

</div>

</div>

</div>

`;

}



document.addEventListener("DOMContentLoaded", populateCompare);



function contactFormHandler(){

const form = document.getElementById("contactForm");

if(!form) return;

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

const result = document.getElementById("formMessage");

if(name.length < 2){

result.innerHTML = "Введите корректное имя";
return;

}

if(!email.includes("@")){

result.innerHTML = "Введите корректный email";
return;

}

if(message.length < 5){

result.innerHTML = "Сообщение слишком короткое";
return;

}

result.innerHTML = "Сообщение отправлено ✅";

form.reset();

});

}

document.addEventListener("DOMContentLoaded", contactFormHandler);