let logo=document.querySelector("#logo");
let giris=document.querySelector("div#ust_div");

console.log();
logo.style.display="flex";
Array.from(logo.children).forEach((element)=>{
    if(element.tagName==="H2"){
        element.style.fontFamily="Orbitron";
        element.style.marginTop="25px";
        element.style.marginLeft="15px";
    }
});
