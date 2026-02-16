class Vehicle {
    #pricePerDay;

    constructor(name, pricePerDay) {
        this.name = name;
        this.setPrice(pricePerDay);
        this.isRented = false;
    }

    setPrice(price) {
        if (price <= 0) {
            alert("Price must be greater than 0");
        }
        this.#pricePerDay = price;
    }

    getPrice() {
        return this.#pricePerDay;
    }

    rent() {
        this.isRented = true;
        return `${this.name} rented`;
    }

    getDetails() {
        return `${this.name} - ₹${this.#pricePerDay}/day`;
    }
}


class Car extends Vehicle {
    constructor(name, pricePerDay) {
        super(name, pricePerDay);
        this.type = "Car";
        this.fuelType = "Petrol";
    }

    rent() {
        this.isRented = true;
        return "Car rented with AC service 🚗";
    }
}

class Bike extends Vehicle {
    constructor(name, pricePerDay) {
        super(name, pricePerDay);
        this.type = "Bike";
        this.helmetIncluded = true;
    }

    rent() {
        this.isRented = true;
        return "Bike rented with helmet 🏍️";
    }
}

class Truck extends Vehicle {
    constructor(name, pricePerDay) {
        super(name, pricePerDay);
        this.type = "Truck";
    }

    rent() {
        this.isRented = true;
        return "Truck rented for heavy load";
    }
}



class RentalSystem {
    constructor() {
        this.vehicles = [];
    }

    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
        this.render();
    }

    deleteVehicle(index) {
        this.vehicles.splice(index, 1);
        this.render();
    }

    render() {
        const container = document.getElementById("vehicleContainer");
        container.innerHTML = "";

        this.vehicles.forEach((v, index) => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${v.name} (${v.type})</h3>
                <p>Price: ₹${v.getPrice()}/day</p>
                <p>Status: ${v.isRented ? "❌ Rented" : "✅ Available"}</p>
                <button class="rent">Rent</button>
                <button class="delete">Delete</button>
            `;


            card.querySelector(".rent").onclick = () => {
                if (v.isRented) {
                    alert("Already rented!");
                } else {
                    alert(v.rent());   // polymorphism working here
                    this.render();
                }
            };


            card.querySelector(".delete").onclick = () => {
                this.deleteVehicle(index);
            };

            container.appendChild(card);
        });
    }
}



const system = new RentalSystem();

// FORM SUBMIT
document.getElementById("vehicleForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const type = document.getElementById("type").value;
    const price = document.getElementById("price").value;

    let vehicle;


    if (type === "Car") {
        vehicle = new Car(name, price);
    }
    else if (type === "Bike") {
        vehicle = new Bike(name, price);
    }
    else {
        vehicle = new Truck(name, price);
    }

    system.addVehicle(vehicle);
    document.getElementById("vehicleForm").reset();


});
