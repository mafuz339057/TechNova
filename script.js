// =========================
// PAGE LOADER
// =========================

window.addEventListener("load",()=>{

    document.querySelector(".loader").style.display="none";

});



// =========================
// DARK / LIGHT MODE
// =========================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");


    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem("theme","dark");

    }
    else{

        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem("theme","light");

    }

});


// Load saved theme

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}



// =========================
// MOBILE MENU
// =========================

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");


menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});


// Close menu after click

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});




// =========================
// TYPING EFFECT
// =========================


const words = [

"Websites",
"Applications",
"Creative Designs",
"Digital Solutions"

];


let wordIndex=0;
let charIndex=0;
let deleting=false;


function typing(){


let currentWord = words[wordIndex];


if(!deleting){

    document.getElementById("typing")
    .textContent =
    currentWord.substring(0,charIndex++);


    if(charIndex > currentWord.length){

        deleting=true;

        setTimeout(typing,1000);

        return;

    }

}
else{


    document.getElementById("typing")
    .textContent =
    currentWord.substring(0,charIndex--);


    if(charIndex===0){

        deleting=false;

        wordIndex++;

        if(wordIndex===words.length){

            wordIndex=0;

        }

    }

}


setTimeout(typing,100);

}


typing();





// =========================
// BACK TO TOP BUTTON
// =========================


const topBtn =
document.getElementById("topBtn");


window.addEventListener("scroll",()=>{


if(window.scrollY > 400){

    topBtn.style.display="block";

}
else{

    topBtn.style.display="none";

}


});



topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});





// =========================
// SCROLL REVEAL ANIMATION
// =========================


const revealElements =
document.querySelectorAll(
".card,.box,#about p"
);



window.addEventListener("scroll",()=>{


revealElements.forEach(element=>{


let position =
element.getBoundingClientRect().top;


let screen =
window.innerHeight - 100;


if(position < screen){

    element.style.opacity="1";

    element.style.transform=
    "translateY(0)";

}


});


});



// Initial Animation Style

revealElements.forEach(element=>{

element.style.opacity="0";

element.style.transform=
"translateY(50px)";

element.style.transition=
"0.7s";

});





// =========================
// CONTACT FORM
// =========================


const form =
document.querySelector("form");


form.addEventListener("submit",(e)=>{

    e.preventDefault();


    alert(
    "Message Sent Successfully!"
    );


    form.reset();


});




// =========================
// ACTIVE NAV LINK
// =========================


const sections =
document.querySelectorAll("section");


window.addEventListener("scroll",()=>{


let current="";


sections.forEach(section=>{


let top =
window.scrollY;


let offset =
section.offsetTop-150;


let height =
section.offsetHeight;



if(top >= offset &&
top < offset+height){

    current=section.getAttribute("id");

}


});


document.querySelectorAll(".nav-links a")
.forEach(link=>{


link.classList.remove("active");


if(link.getAttribute("href")
==
"#"+current){

link.classList.add("active");

}


});


});
// =========================
// PRODUCT DATA
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =========================
// ADD TO CART
// =========================

const cartButtons = document.querySelectorAll(".add-cart");


cartButtons.forEach((button)=>{


button.addEventListener("click",()=>{


let product = button.parentElement;


let name =
product.querySelector("h3").innerText;


let price =
product.querySelector(".price")
.innerText.replace("tk","");


let image =
product.querySelector("img").src;



let existing =
cart.find(item=>item.name===name);



if(existing){

    existing.quantity++;

}

else{

    cart.push({

        name:name,
        price:Number(price),
        image:image,
        quantity:1

    });

}



saveCart();

showCart();


alert(name+" Added To Cart");


});


});





// =========================
// SAVE CART
// =========================


function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}





// =========================
// DISPLAY CART
// =========================


function showCart(){


let cartBox =
document.getElementById("cartItems");


let total =
document.getElementById("total");


if(cart.length===0){


cartBox.innerHTML =
"<p>Your cart is empty</p>";

total.innerHTML =
"Total: 0 ";

return;


}



cartBox.innerHTML="";


let sum=0;


cart.forEach((item,index)=>{


sum += item.price * item.quantity;



cartBox.innerHTML += `

<div class="cart-item">


<div>

<h3>${item.name}</h3>

<p>
tk${item.price}
</p>

</div>



<div>


<button onclick="decrease(${index})">
-
</button>


<span>
${item.quantity}
</span>


<button onclick="increase(${index})">
+
</button>



<button onclick="removeCart(${index})">
Delete
</button>


</div>


</div>

`;

});



total.innerHTML =
"Total: tk"+sum;


}




// =========================
// INCREASE QUANTITY
// =========================


function increase(index){

cart[index].quantity++;

saveCart();

showCart();

}




// =========================
// DECREASE QUANTITY
// =========================


function decrease(index){


if(cart[index].quantity>1){

cart[index].quantity--;

}

else{

cart.splice(index,1);

}


saveCart();

showCart();


}





// =========================
// REMOVE CART
// =========================


function removeCart(index){


cart.splice(index,1);


saveCart();

showCart();


}





// Load Cart

showCart();






// =========================
// PRODUCT SEARCH
// =========================


const searchInput =
document.getElementById("searchInput");


searchInput.addEventListener("keyup",()=>{


let value =
searchInput.value.toLowerCase();



document.querySelectorAll(".product-card")
.forEach(card=>{


let name =
card.querySelector("h3")
.innerText
.toLowerCase();



if(name.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}


});


});





// =========================
// WISHLIST
// =========================


const wishlistButtons =
document.querySelectorAll(".wishlist");



wishlistButtons.forEach(button=>{


button.addEventListener("click",()=>{


button.classList.toggle("active");



if(button.classList.contains("active")){

button.style.background="red";

button.style.color="white";

}

else{

button.style.background="white";

button.style.color="red";

}



});


});
// =========================
// REGISTER SYSTEM
// =========================


const registerBtn =
document.getElementById("registerBtn");


if(registerBtn){


registerBtn.addEventListener("click",()=>{


let name =
document.getElementById("regName").value;


let email =
document.getElementById("regEmail").value;


let password =
document.getElementById("regPassword").value;



if(name==="" || email==="" || password===""){

alert("Please fill all fields");

return;

}



let user = {

name:name,
email:email,
password:password

};



localStorage.setItem(
"user",
JSON.stringify(user)
);



alert("Registration Successful");



});


}





// =========================
// LOGIN SYSTEM
// =========================


const loginBtn =
document.getElementById("loginBtn");



if(loginBtn){


loginBtn.addEventListener("click",()=>{


let email =
document.getElementById("loginEmail").value;


let password =
document.getElementById("loginPassword").value;



let savedUser =
JSON.parse(
localStorage.getItem("user")
);



if(!savedUser){

alert("No account found. Please register.");

return;

}



if(
email === savedUser.email &&
password === savedUser.password
){


localStorage.setItem(
"login",
"true"
);



alert(
"Welcome "+savedUser.name
);



showUser();



}

else{


alert(
"Invalid Email or Password"
);


}



});


}





// =========================
// SHOW USER
// =========================


function showUser(){


let userInfo =
document.getElementById("userInfo");



let user =
JSON.parse(
localStorage.getItem("user")
);



if(
user &&
localStorage.getItem("login")==="true"
){


userInfo.innerHTML = `

<h3>
Welcome, ${user.name}
</h3>


<button 
class="btn"
onclick="logout()">

Logout

</button>

`;

}


}




// =========================
// LOGOUT
// =========================


function logout(){


localStorage.removeItem("login");


document.getElementById("userInfo")
.innerHTML =
"<p>You are logged out</p>";

alert("Logout Successful");


}





// CHECK LOGIN

showUser();// =========================
// CHECKOUT SYSTEM
// =========================


const orderList =
document.getElementById("orderList");


const checkoutTotal =
document.getElementById("checkoutTotal");



function loadCheckout(){


if(!orderList) return;



if(cart.length===0){


orderList.innerHTML =
"<p>No Product Selected</p>";

checkoutTotal.innerHTML =
"Total: 0 tk";

return;

}



orderList.innerHTML="";


let totalPrice=0;



cart.forEach((item)=>{


let itemTotal =
item.price * item.quantity;


totalPrice += itemTotal;



orderList.innerHTML += `

<p>
${item.name} 
(${item.quantity})
-
$${itemTotal}
</p>

`;



});



checkoutTotal.innerHTML =
"Total: tk"+totalPrice;


}




loadCheckout();





// =========================
// PLACE ORDER
// =========================


const placeOrder =
document.getElementById("placeOrder");



if(placeOrder){


placeOrder.addEventListener("click",()=>{



let name =
document.getElementById("customerName").value;


let phone =
document.getElementById("customerPhone").value;


let address =
document.getElementById("customerAddress").value;


let email =
document.getElementById("customerEmail").value;



if(
name==="" ||
phone==="" ||
address==="" ||
email===""
){


alert(
"Please fill all billing information"
);


return;

}




if(cart.length===0){


alert(
"Your cart is empty"
);


return;


}





let order = {


customer:name,

phone:phone,

address:address,

email:email,

products:cart,

date:new Date()
.toLocaleDateString()



};




let orders =
JSON.parse(
localStorage.getItem("orders")
) || [];



orders.push(order);



localStorage.setItem(
"orders",
JSON.stringify(orders)
);





// Clear Cart

cart=[];


saveCart();


showCart();


loadCheckout();




document.getElementById("orderMessage")
.innerHTML = `

<h2>
🎉 Order Placed Successfully!
</h2>

<p>
Thank you ${name}
</p>

`;



});



}
// =========================
// USER DASHBOARD
// =========================


function loadDashboard(){


let profileInfo =
document.getElementById("profileInfo");


let orderHistory =
document.getElementById("orderHistory");



if(!profileInfo || !orderHistory) return;



let user =
JSON.parse(
localStorage.getItem("user")
);



let login =
localStorage.getItem("login");




if(user && login==="true"){


profileInfo.innerHTML = `

<h4>
Name: ${user.name}
</h4>

<p>
Email: ${user.email}
</p>


<button 
class="btn"
onclick="logout()">

Logout

</button>

`;


}

else{


profileInfo.innerHTML = `

<p>
Please Login First
</p>

`;

}





// =========================
// ORDER HISTORY
// =========================


let orders =
JSON.parse(
localStorage.getItem("orders")
) || [];



if(orders.length===0){


orderHistory.innerHTML =

"<p>No Orders Found</p>";


return;


}



orderHistory.innerHTML="";



orders.forEach((order,index)=>{


let products="";



order.products.forEach(item=>{


products += `

<li>
${item.name} 
x ${item.quantity}
</li>

`;



});




orderHistory.innerHTML += `


<div class="order-box">


<h4>
Order #${index+1}
</h4>


<p>
Customer:
${order.customer}
</p>


<p>
Date:
${order.date}
</p>



<strong>
Products:
</strong>


<ul>

${products}

</ul>


</div>



`;



});


}





// Load Dashboard

loadDashboard();




// Update Dashboard After Login

if(loginBtn){

loginBtn.addEventListener("click",()=>{

setTimeout(()=>{

loadDashboard();

},500);


});


}
/* =========================
   SCROLL PROGRESS BAR
========================= */


const progressBar =
document.getElementById("progressBar");


window.addEventListener("scroll",()=>{


if(progressBar){


let scrollTop =
document.documentElement.scrollTop;


let height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;


let progress =
(scrollTop / height) * 100;


progressBar.style.width =
progress + "%";


}


});





/* =========================
   COUNTER ANIMATION
========================= */


const counters =
document.querySelectorAll(".counter");



let started = false;



function startCounter(){


if(started) return;



let stats =
document.getElementById("stats");


if(!stats) return;



let position =
stats.getBoundingClientRect().top;



if(position <
window.innerHeight - 100){


started=true;



counters.forEach(counter=>{


let target =
Number(counter.innerText);



let count=0;


let speed =
target / 100;



let update=()=>{


if(count < target){


count += speed;


counter.innerText =
Math.ceil(count);


setTimeout(update,20);


}

else{


counter.innerText =
target;


}


};


update();



});



}


}



window.addEventListener(
"scroll",
startCounter
);






/* =========================
   NAVBAR BACKGROUND ON SCROLL
========================= */


const navbar =
document.querySelector(".navbar");



window.addEventListener("scroll",()=>{


if(window.scrollY > 50){


navbar.style.background =
"var(--card)";


navbar.style.padding =
"15px 20px";


navbar.style.borderRadius =
"20px";


navbar.style.boxShadow =
"var(--shadow)";


}

else{


navbar.style.background =
"transparent";


navbar.style.boxShadow =
"none";


}


});






/* =========================
   AUTO CLOSE LOADER FIX
========================= */


setTimeout(()=>{


let loader =
document.querySelector(".loader");


if(loader){

loader.style.opacity="0";


setTimeout(()=>{

loader.style.display="none";

},500);


}


},1500);
/* =========================
   FAQ ACCORDION
========================= */


const faqItems =
document.querySelectorAll(".faq-item");


faqItems.forEach(item=>{


item.addEventListener("click",()=>{


item.classList.toggle("active");



let icon =
item.querySelector("span");



if(item.classList.contains("active")){

icon.innerHTML="-";

}
else{

icon.innerHTML="+";

}



});


});





/* =========================
   TOAST NOTIFICATION
========================= */


function showToast(message){


let toast =
document.getElementById("toast");



if(!toast) return;



toast.innerHTML=message;


toast.classList.add("show");



setTimeout(()=>{


toast.classList.remove("show");


},2500);



}





/* =========================
   CART TOAST UPDATE
========================= */


document.querySelectorAll(".add-cart")
.forEach(button=>{


button.addEventListener("click",()=>{


showToast(
"Product Added To Cart 🛒"
);


});


});






/* =========================
   WISHLIST TOAST
========================= */


document.querySelectorAll(".wishlist")
.forEach(button=>{


button.addEventListener("click",()=>{


showToast(
"Added To Wishlist ❤️"
);


});


});





/* =========================
   IMAGE CLICK PREVIEW
========================= */


document.querySelectorAll(".product-card img")
.forEach(image=>{


image.addEventListener("click",()=>{


showToast(
"Product Image Preview"
);


});


});