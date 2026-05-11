
function signup() {
    let username = document.getElementById("signupUsername").value;
    let password = document.getElementById("signupPassword").value;

    if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("kayana", username);
    localStorage.setItem("123456", password);

    alert("Account created successfully!");
    window.location.href = "login.html";
}


function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (username === storedUser && password === storedPass) {
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid username or password");
    }
}

let links = document.querySelectorAll(".tab a");
links.forEach(link =>{
    if(link.href === window.location.href){
        link.classList.add("active");
    }
});
let cart=[];
let total =0;
function addToCart(name,price) {
    cart.push({name,price});
    total +=price;
    displayCart();
}

function displayCart(){
    let list = document.getElementById("cartList");
    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - " + item.price + " RWF";
        list.appendChild(li);
    });

    document.getElementById("total").textContent = "Total: " + total + " RWF";
}

function printCart(){
    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    let receipt = "🐾 MY PET SHOP RECEIPT 🐾\n\n";

    cart.forEach(item => {
        receipt += item.name + " - " + item.price + " RWF\n";
    });

    receipt += "\nTotal: " + total + " RWF";

    let newWindow = window.open("", "", "width=400,height=600");
    newWindow.document.write("<pre>" + receipt + "</pre>");
    newWindow.print();
}
function checkout() {
    if (cart.length=== 0){
        alert("your cart is empty!");
    } else {
        alert("thank you for shopping! Total:$" + total);
        cart = [];
        total = 0;
        document.getElementById("cart").innerHTML = "";
        Document.getElementById("total").textContent ="0";
    }
}
