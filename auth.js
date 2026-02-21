// ================= REGISTER =================
function registerUser(){

let name = document.getElementById("registerName").value;
let email = document.getElementById("registerEmail").value;
let password = document.getElementById("registerPassword").value;

if(name=="" || email=="" || password==""){
alert("Fill all fields");
return;
}

let user = {name,email,password,orders:[],address:""};
localStorage.setItem(email, JSON.stringify(user));
alert("Registered Successfully ✅");
}

// ================= LOGIN =================
function loginUser(){

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

let user = JSON.parse(localStorage.getItem(email));

if(user && user.password === password){
localStorage.setItem("loggedInUser", email);
alert("Login Successful ✅");
window.location.href="profile.html";
}else{
alert("Invalid Credentials ❌");
}
}

// ================= CHECK LOGIN =================
if(window.location.pathname.includes("profile.html")){
let currentUserEmail = localStorage.getItem("loggedInUser");

if(!currentUserEmail){
window.location.href="login.html";
}

let currentUser = JSON.parse(localStorage.getItem(currentUserEmail));

document.getElementById("displayName").innerText = currentUser.name;
document.getElementById("displayEmail").innerText = currentUser.email;

// Load orders
let orderList = document.getElementById("orderList");
if(currentUser.orders.length === 0){
orderList.innerHTML = "<li>No Orders Yet</li>";
}else{
currentUser.orders.forEach(order=>{
let li = document.createElement("li");
li.innerText = order;
orderList.appendChild(li);
});
}

// Load address
document.getElementById("savedAddress").innerText = currentUser.address;
}

// ================= CHANGE PASSWORD =================
function changePassword(){

let currentUserEmail = localStorage.getItem("loggedInUser");
let currentUser = JSON.parse(localStorage.getItem(currentUserEmail));

let oldPass = document.getElementById("oldPass").value;
let newPass = document.getElementById("newPass").value;

if(currentUser.password === oldPass){
currentUser.password = newPass;
localStorage.setItem(currentUserEmail, JSON.stringify(currentUser));
alert("Password Updated ✅");
}else{
alert("Wrong Old Password ❌");
}
}

// ================= SAVE ADDRESS =================
function saveAddress(){

let currentUserEmail = localStorage.getItem("loggedInUser");
let currentUser = JSON.parse(localStorage.getItem(currentUserEmail));

let address = document.getElementById("addressInput").value;
currentUser.address = address;

localStorage.setItem(currentUserEmail, JSON.stringify(currentUser));
document.getElementById("savedAddress").innerText = address;

alert("Address Saved 🏠");
}

// ================= LOGOUT =================
function logout(){
localStorage.removeItem("loggedInUser");
window.location.href="login.html";
}
