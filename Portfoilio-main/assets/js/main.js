

/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

  sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)

/*===== BACK TO TOP =====*/
const backToTop = document.getElementById('back-to-top')
window.addEventListener('scroll', () => {
    if(window.scrollY >= 300){
        backToTop.classList.add('visible')
    } else {
        backToTop.classList.remove('visible')
    }
})

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
//     reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .work__img:not(.work-hidden), .contact__input',{interval: 200}); 
function downloadFile() {
    const link = document.createElement('a');
    link.href = 'assets/img/Athul-resume.jpg';
    link.download = 'Athul-resume.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/*===== SHOW MORE CERTIFICATES =====*/
function toggleCerts() {
    const hiddenCerts = document.querySelectorAll('.cert-hidden')
    const btn = document.getElementById('showMoreCerts')
    const isExpanded = btn.classList.contains('expanded')

    hiddenCerts.forEach(card => {
        card.style.display = isExpanded ? 'none' : 'flex'
    })

    btn.classList.toggle('expanded')
    btn.innerHTML = isExpanded
        ? "<i class='bx bx-chevron-down'></i> Show More Projects"
        : "<i class='bx bx-chevron-up'></i> Show Less"
}




/*===== LIGHTBOX =====*/
function openLightbox(imgSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgSrc;
    lightbox.style.display = 'flex';
    setTimeout(() => {
        lightbox.classList.add('show');
    }, 10);
}

function closeLightbox(event) {
    // Only close if clicking the background or the close button, not the image itself
    if (event.target.id === 'lightbox-img') return;
    
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 300);
}


/*===== SHOW MORE PROJECTS =====*/
function toggleWork() {
    const hiddenWork = document.querySelectorAll('.work-hidden')
    const btn = document.getElementById('showMoreWork')
    const isExpanded = btn.classList.contains('expanded')

    hiddenWork.forEach(card => {
        card.style.display = isExpanded ? 'none' : 'flex'
        if (!isExpanded) { card.style.opacity = '1'; card.style.transform = 'none' }
    })
    if (!isExpanded && hiddenWork[0]) hiddenWork[0].scrollIntoView({behavior:'smooth', block:'center'})

    btn.classList.toggle('expanded')
    btn.innerHTML = isExpanded
        ? "<i class='bx bx-chevron-down'></i> Show More Projects"
        : "<i class='bx bx-chevron-up'></i> Show Less"
}
