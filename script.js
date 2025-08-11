const priceRange = document.getElementById('priceRange');
const rangeValue = document.getElementById('rangeValue');

priceRange.addEventListener('input', () => {
    rangeValue.textContent = `Selected: KSH ${priceRange.value}`;
});

const cars = [
    {
        id: 1,
        name: "Toyota Camry",
        type: "sedan",
        price: 45,
        image: "https://via.placeholder.com/300x200?text=Toyota+Camry",
        features: "4 seats, Automatic, 35 MPG"
    },
    {
        id: 2,
        name: "Honda CR-V",
        type: "suv",
        price: 60,
        image: "https://via.placeholder.com/300x200?text=Honda+CR-V",
        features: "5 seats, Automatic, 30 MPG"
    },
    {
        id: 3,
        name: "Mercedes S-Class",
        type: "luxury",
        price: 120,
        image: "https://via.placeholder.com/300x200?text=Mercedes+S-Class",
        features: "4 seats, Automatic, 25 MPG"
    },
    // Add more cars as needed
];

function displayCars(carsToDisplay) {
    const carGrid = document.getElementById('car-grid');
    carGrid.innerHTML = '';

    carsToDisplay.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}" class="car-image">
            <div class="car-info">
                <h3>${car.name}</h3>
                <p>Type: ${car.type.charAt(0).toUpperCase() + car.type.slice(1)}</p>
                <p>Price: $${car.price}/day</p>
                <p>${car.features}</p>
                <button class="rent-button">Rent Now</button>
            </div>
        `;
        carGrid.appendChild(carCard);
    });
}

function filterCars() {
    const typeFilter = document.getElementById('car-type-filter').value;
    const priceFilter = document.getElementById('price-filter').value;

    let filteredCars = cars;

    // Filter by type
    if (typeFilter !== 'all') {
        filteredCars = filteredCars.filter(car => car.type === typeFilter);
    }

    // Filter by price
    if (priceFilter !== 'all') {
        filteredCars = filteredCars.filter(car => {
            if (priceFilter === 'low') return car.price < 50;
            if (priceFilter === 'medium') return car.price >= 50 && car.price <= 100;
            if (priceFilter === 'high') return car.price > 100;
            return true;
        });
    }

    displayCars(filteredCars);
}

// Event listeners for filters
document.getElementById('car-type-filter').addEventListener('change', filterCars);
document.getElementById('price-filter').addEventListener('change', filterCars);

// Initial display
displayCars(cars);
<script src="script.js"></script>
