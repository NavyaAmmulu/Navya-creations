// MOBILE MENU
const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");

openMenu.onclick = () => {
  sideMenu.classList.add("open");
  overlay.style.display = "block";
};

closeMenu.onclick = () => {
  sideMenu.classList.remove("open");
  overlay.style.display = "none";
};

overlay.onclick = () => {
  sideMenu.classList.remove("open");
  overlay.style.display = "none";
};
// CLOSE MENU WHEN CLICKING ANY SIDE MENU LINK
document.querySelectorAll("#sideMenu a").forEach(link => {
  link.addEventListener("click", () => {
    sideMenu.classList.remove("open");
    overlay.style.display = "none";
  });
});


// TABS
function showTab(tab, element) {
  document
    .querySelectorAll(".tab-content")
    .forEach((t) => t.classList.remove("active"));

  document.getElementById(tab).classList.add("active");

  document
    .querySelectorAll(".tabs button")
    .forEach((b) => b.classList.remove("active"));

  element.classList.add("active");
}


// IMAGE SLIDER
const images = [
  "https://static.vecteezy.com/system/resources/thumbnails/046/171/122/small_2x/collection-of-fashion-dress-on-mannequin-isolated-fashion-dress-on-mannequin-isolated-photo.jpg",
  "https://static.vecteezy.com/system/resources/thumbnails/046/171/118/small_2x/collection-of-fashion-dress-on-mannequin-isolated-fashion-dress-on-mannequin-isolated-photo.jpg",
  "https://i.ytimg.com/vi/Q5Hf8wYcago/maxresdefault.jpg",
];
let i = 0;
setInterval(() => {
  document.getElementById("slider").src = images[i];
  i = (i + 1) % images.length;
}, 2500);

// SCROLL TO TOP
const topBtn = document.getElementById("topBtn");

window.onscroll = () => {
  if (window.scrollY > 200) topBtn.style.display = "block";
  else topBtn.style.display = "none";
};

topBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

//local storage for contact form//


const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const formData = { name, email, message };

    let allData = JSON.parse(localStorage.getItem("contacts")) || [];

    allData.push(formData);

    localStorage.setItem("contacts", JSON.stringify(allData));

    alert("Message Stored Successfully ✅");

    this.reset();
  });
}