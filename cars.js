

// Array of car
var makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// object of car
var cars = [
    {
        name: "Beetle",
        type: "Cars",
        make: "VW",
        images: ["beetle.jpg"]
    },
    {
        name: "Cabriolet",
        type: "Cars",
        make: "Ford",
        images: ["cabriolet.jpg"]
    },
    {
        name: "2002",
        type: "Sedan",
        make: "BMW",
        images: ["bmw2002.jpg"]
    },
    {
        name: "280SE",
        type: "Sedan",
        make: "Benz",
        images: ["benz280se.jpg"]
    },
    {
        name: "Quattro",
        type: "Coupe",
        make: "Audi",
        images: ["quattro.jpg"]
    },
    {
        name: "Corolla KE20",
        type: "Sedan",
        make: "Toyota",
        images: ["corollake20.jpg"]
    },
    {
        name: "Golf MK1",
        type: "Hatchback",
        make: "VW",
        images: ["golfmk1.jpg"]
    },
    {
        name: "Hilux N30",
        type: "Bakkie",
        make: "Toyota",
        images: ["hiluxn30.jpg"]
    }
];

//currently displayed cars
var currentCar = null;

//random car
function getRandomCar() 
{
    var index = Math.floor(Math.random() * cars.length);
    return cars[index];
}

//make-list dropdown
function populateMakeList() 
{
    var select = document.getElementById("make-list");
    for (var i = 0; i < makes.length; i++) 
    {
        var option = document.createElement("option");
        option.value = makes[i];
        option.textContent = makes[i];
        select.appendChild(option);
    }
}

//Car details
function displayCar(car) 
{
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("car-type").textContent = car.type;
    var img = document.getElementById("car-img");

    if (car.images.length === 1) 
    {
        img.src = car.images[0];
    } 
    else 
    {
        img.src = car.images[0];
    }
    img.classList.remove("hidden");
}

// Guess btn
function handleGuess() 
{
    var btn = document.getElementById("guess-btn");
    btn.classList.add("disabled");
    btn.disabled = true;
    var selectedMake = document.getElementById("make-list").value;

    if (selectedMake === currentCar.make) 
    {
        var correctSpan = document.getElementById("correct");
        correctSpan.textContent = parseInt(correctSpan.textContent) + 1;
    }

    var totalSpan = document.getElementById("total");
    totalSpan.textContent = parseInt(totalSpan.textContent) + 1;
    currentCar = getRandomCar();
    displayCar(currentCar);

    // btn
    btn.classList.remove("disabled");
    btn.disabled = false;
}

window.onload = function () 
{
    populateMakeList();
    currentCar = getRandomCar();
    displayCar(currentCar);
    var btn = document.getElementById("guess-btn");
    btn.classList.remove("disabled");
    btn.disabled = false;
    btn.addEventListener("click", handleGuess);
};
