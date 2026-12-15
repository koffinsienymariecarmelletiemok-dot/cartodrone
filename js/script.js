// ===== MENU =====
// ===== HEADER =====
const boutonMenu = document.querySelector(".boutonNav");
const navLinks = document.querySelector(".navLinks");
const icon = document.getElementById("menuBtn");
 boutonMenu.addEventListener("click",() => {
    navLinks.classList.toggle("active")
    if(icon.classList.contains("fa-bars-staggered")){
      icon.classList.remove("fa-bars-staggered");
      icon.classList.add("fa-xmark");
    } else{
       icon.classList.add("fa-bars-staggered");
       icon.classList.remove("fa-xmark");
     
    }
    
 })
// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====
// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
