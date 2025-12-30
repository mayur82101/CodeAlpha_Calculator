const imgs=document.querySelectorAll(".gallery-item");
const box=document.getElementById("lightbox");
const view=document.getElementById("lightbox-img");
let i=0;
imgs.forEach((img,index)=>img.onclick=()=>{i=index;view.src=img.src;box.style.display="flex"});
document.getElementById("next").onclick=()=>{i=(i+1)%imgs.length;view.src=imgs[i].src;}
document.getElementById("prev").onclick=()=>{i=(i-1+imgs.length)%imgs.length;view.src=imgs[i].src;}
document.getElementById("close").onclick=()=>box.style.display="none";