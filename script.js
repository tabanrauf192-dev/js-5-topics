// JavaScript Practice Problems (Objects, Arrays,Loops, If/Else, Constructor)
// question 1
let student = { name: "Ali", marks: 45 };

if (student.marks >= 50) {
    console.log(student.name + " is Pass");
} else {
    console.log(student.name + " is Fail");
}


// question 2
let cart = [100, 250, 50, 600];
let total = 0;

for (let i = 0; i < cart.length; i++) {
    total += cart[i];
}
console.log("Total Bill: " + total);
 

// question 3
let email = "user@example.com";
let pass = "12345";

if (email === "user@example.com" && pass === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}


// question 4
let products = [
    { name: "Laptop", stock: 5 },
    { name: "Mouse", stock: 0 },
    { name: "Keyboard", stock: 12 }
];

products.forEach(item => {
    if (item.stock > 0) {
        console.log(item.name + " is Available");
    } else {
        console.log(item.name + " is Out of Stock");
    }
});


// question 5
let usernames = ["taban", "ali", "sara", "hadi"];
let search = "sara";

if (usernames.includes(search)) {
    console.log(search + " found!");
} else {
    console.log("Not found");
}


// question 6
let isMember = true;
let bill = 1000;

if (isMember) {
    bill = bill - (bill * 0.10); // 10% discount
    console.log("Discount Applied. New Bill: " + bill);
} else {
    console.log("No discount. Bill: " + bill);
}


// question 7
function User(name, age) {
    this.name = name;
    this.age = age;
}

let user1 = new User("Taban", 20);
let user2 = new User("Hadi", 22);
console.log(user1, user2);


// question 8
function BankAccount(initialBalance) {
    this.balance = initialBalance;
    this.deposit = function(amount) {
        this.balance += amount;
    };
    this.withdraw = function(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient funds");
        }
    };
}

let myAcc = new BankAccount(1000);
myAcc.deposit(500);
myAcc.withdraw(200);
console.log("Current Balance: " + myAcc.balance);


// question 9
let cars = [
    { model: "Civic", available: true },
    { model: "Corolla", available: false },
    { model: "Mehran", available: true }
];

let availableCars = cars.filter(car => car.available);
console.log(availableCars);


// question 10
// question 11
let todos = [];

function addTask(task) { todos.push(task); }
function deleteTask() { todos.pop(); }

addTask("Coding");
addTask("Gym");
console.log(todos);


// question 12
let classList = [
    { name: "A", marks: 80 },
    { name: "B", marks: 95 },
    { name: "C", marks: 40 }
];

let topper = classList.reduce((prev, current) => (prev.marks > current.marks) ? prev : current);
console.log("Topper is: " + topper.name);


// question 13
let cartObj = {
    items: [{ name: "Pen", price: 20, qty: 2 }],
    updateQty: function(index, newQty) {
        this.items[index].qty = newQty;
    }
};
cartObj.updateQty(0, 5);
console.log(cartObj.items[0]);


// question 14
let movies = [
    { title: "Inception", rating: 4.8 },
    { title: "The Room", rating: 2.1 },
    { title: "Batman", rating: 4.5 }
];

let recommended = movies.filter(m => m.rating > 3);
console.log(recommended);


// question 15
let attendance = ["Present", "Absent", "Present", "Present", "Absent"];
let count = attendance.filter(status => status === "Present").length;

console.log("Total Present Students: " + count);


