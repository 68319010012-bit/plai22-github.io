// Hover Effect Soundless Animation
document.querySelectorAll(".widget").forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("active");

});

});

// Tag Effect
document.querySelectorAll(".tags span").forEach(tag=>{

tag.addEventListener("click",()=>{

tag.style.background="#ff9800";
tag.style.color="#fff";

});

});

// Product Animation
document.querySelectorAll(".product").forEach(product=>{

product.addEventListener("mouseenter",()=>{

product.style.transform="scale(1.03)";
product.style.transition=".3s";

});

product.addEventListener("mouseleave",()=>{

product.style.transform="scale(1)";

});

});
