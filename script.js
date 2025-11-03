document.getElementById("animateBtn").addEventListener("click", function(){
    let  image = document.querySelector("img");

    image.classList.add("animate");
    setTimeout(() =>{
        image.classList.remove("animate");
    },10);
});