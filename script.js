/* ==========================
   DARK / LIGHT MODE
========================== */

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");
        themeBtn.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "🌙";

    }

});


/* ==========================
   SEARCH ABSEN
========================== */

const search = document.getElementById("search");
const siswa = document.querySelectorAll("#listNama li");

search.addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    siswa.forEach((item) => {

        if (item.textContent.toLowerCase().includes(keyword)) {

            item.style.display = "list-item";

        } else {

            item.style.display = "none";

        }

    });

});


/* ==========================
   SCROLL TO TOP
========================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* ==========================
   MENU ACTIVE
========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================
   SMOOTH SCROLL
========================== */

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const tujuan = document.querySelector(this.getAttribute("href"));

        tujuan.scrollIntoView({

            behavior:"smooth"

        });

    });

});


/* ==========================
   REVEAL ANIMATION
========================== */

const revealElements = document.querySelectorAll("section");

function reveal(){

    revealElements.forEach(el=>{

        const tinggi = window.innerHeight;

        const atas = el.getBoundingClientRect().top;

        if(atas < tinggi - 120){

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(60px)";
    el.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();


/* ==========================
   LIGHTBOX ALBUM
========================== */

const gambar = document.querySelectorAll(".gallery img");

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.innerHTML = "<img>";

document.body.appendChild(lightbox);

const gambarBesar = lightbox.querySelector("img");

gambar.forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.classList.add("show");

        gambarBesar.src = img.src;

    });

});

lightbox.addEventListener("click",()=>{

    lightbox.classList.remove("show");

});


/* ==========================
   HEADER EFFECT
========================== */

const navbar = document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.style.padding = "14px 8%";

        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

    }else{

        navbar.style.padding = "18px 8%";

        navbar.style.boxShadow = "none";

    }

});


/* ==========================
   TYPING TITLE
========================== */

const heroTitle = document.querySelector(".hero h1");

const text = "KELAS 8A";

let index = 0;

heroTitle.textContent = "";

function typing(){

    if(index < text.length){

        heroTitle.textContent += text.charAt(index);

        index++;

        setTimeout(typing,150);

    }

}

typing();