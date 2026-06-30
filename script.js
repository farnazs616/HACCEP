/*=================================
        Sticky Navbar
=================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if(window.scrollY > 80){

header.style.padding = "0";
header.style.background = "rgba(255,255,255,.98)";
header.style.boxShadow = "0 8px 20px rgba(0,0,0,.08)";

}else{

header.style.background = "rgba(255,255,255,.95)";
header.style.boxShadow = "none";

}

});

/*=================================
        Back To Top
=================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*=================================
        Smooth Menu
=================================*/
/*=================================
        Mobile Menu
=================================*/

const hamburger = document.getElementById("hamburger");

const menu = document.querySelector(".menu");

hamburger.addEventListener("click",()=>{

hamburger.classList.toggle("active");

menu.classList.toggle("show");

});

document.querySelectorAll(".menu a").forEach(link=>{

link.addEventListener("click",()=>{

hamburger.classList.remove("active");

menu.classList.remove("show");

});

});
document.querySelectorAll(".menu a").forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

target.scrollIntoView({

behavior:"smooth"

});

});

});

/*=================================
        Active Menu
=================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(sec=>{

const top=sec.offsetTop-120;

if(pageYOffset>=top){

current=sec.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/*=================================
        Fade Animation
=================================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

document.querySelectorAll(".card,.step,.ccp-card,.summary").forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition=".8s";

observer.observe(item);

});

/*=================================
        Counter
=================================*/

const stats=document.querySelectorAll(".stat h3");

stats.forEach(stat=>{

let value=parseInt(stat.innerText);

if(isNaN(value)) return;

let start=0;

const timer=setInterval(()=>{

start++;

stat.innerText=start;

if(start>=value){

clearInterval(timer);

stat.innerText=value;

}

},30);

});

/*=================================
        Hover Sound (Optional)
=================================*/

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

/*=================================
        Loading Screen
=================================*/

window.onload=()=>{

document.body.style.opacity="1";

};

document.body.style.opacity="0";

document.body.style.transition=".7s";

/*=================================
        Console Message
=================================*/

console.log("HACCP Pistachio Website Loaded Successfully");

/*=================================
        Current Year
=================================*/

const year=document.querySelector("#year");

if(year){

year.innerHTML=new Date().getFullYear();

}

/*=================================
        Keyboard Shortcut
=================================*/

document.addEventListener("keydown",(e)=>{

if(e.key==="Home"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}
/*=================================
        Dark Mode
=================================*/

const themeBtn = document.getElementById("themeBtn");

if(localStorage.getItem("theme") === "dark"){

document.body.classList.add("dark");

themeBtn.innerHTML="☀️";

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

themeBtn.innerHTML="☀️";

}else{

localStorage.setItem("theme","light");

themeBtn.innerHTML="🌙";

}

});

});

