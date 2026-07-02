// =============================
// SHAMMAQ FILMS - script.js
// =============================

// Navbar background on scroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background = "rgba(0,0,0,0.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";

    }

    else{

        header.style.background = "rgba(0,0,0,0.75)";
        header.style.boxShadow = "none";

    }

});

// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// Fade Animation

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

// Typing Animation

const title = document.querySelector(".hero h3");

const text = "Professional Film Production | Commercials | Documentaries";

let index = 0;

function typing(){

    if(index < text.length){

        title.textContent += text.charAt(index);

        index++;

        setTimeout(typing,70);

    }

}

title.textContent = "";

typing();

// Active Navigation

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top = window.scrollY;

        const offset = section.offsetTop-120;

        const height = section.offsetHeight;

        if(top>=offset && top<offset+height){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

// Scroll To Top Button

const topButton = document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topBtn";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.bottom="25px";
topButton.style.right="25px";
topButton.style.padding="12px 16px";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.background="#d4af37";
topButton.style.color="#000";
topButton.style.fontSize="22px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// Welcome Message

window.addEventListener("load",()=>{

    console.log("Welcome to SHAMMAQ FILMS");

});
