/* HERO SLIDER */

const slides=document.querySelectorAll(".slide")

let slideIndex=0

function nextSlide(){

slides.forEach(s=>s.classList.remove("active"))

slideIndex=(slideIndex+1)%slides.length

slides[slideIndex].classList.add("active")

}

setInterval(nextSlide,5000)


/* REVIEW SLIDER */

const reviewSlider=document.querySelector(".review-slider")
const reviews=document.querySelectorAll(".review")

let reviewIndex=0

function nextReview(){

reviewIndex++

if(reviewIndex>=reviews.length){
reviewIndex=0
}

reviewSlider.style.transform=`translateX(-${reviewIndex*100}%)`

}

setInterval(nextReview,4500)


/* APPLE STYLE SCROLL */

const reveals=document.querySelectorAll(".reveal")

function reveal(){

const windowHeight=window.innerHeight

reveals.forEach(el=>{

const top=el.getBoundingClientRect().top

if(top<windowHeight-100){
el.classList.add("active")
}

})

}

window.addEventListener("scroll",reveal)

reveal()