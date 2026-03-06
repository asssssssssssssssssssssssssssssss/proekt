const carsContainer = document.getElementById("popularCars");

async function loadCarsFromAPI(){

if(!carsContainer) return;

try{

carsContainer.innerHTML = "<p>Загрузка автомобилей...</p>";

const response = await fetch("https://freetestapi.com/api/v1/cars");

if(!response.ok){

throw new Error("Ошибка загрузки API");

}


const data = await response.json();



carsContainer.innerHTML = "";



const cars = data.slice(0,6);



cars.forEach(car =>{

const card = document.createElement("div");

card.className = "car-card";

card.innerHTML = `

<img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70">

<div class="car-info">

<h3>${car.make} ${car.model}</h3>

<p>Год: ${car.year}</p>

<p class="price">$${car.price}</p>

<button class="btn">
Подробнее
</button>

</div>

`;

carsContainer.appendChild(card);

});

}catch(error){


carsContainer.innerHTML = "<p>Ошибка загрузки автомобилей</p>";

console.error(error);

}

}



document.addEventListener("DOMContentLoaded", function(){

loadCarsFromAPI();

});