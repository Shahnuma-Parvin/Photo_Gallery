const btn = document.querySelector("button");
const imageContainer = document.querySelector(".img-container");

btn.addEventListener("click", ImageGenerate);

function ImageGenerate(){
    console.log("hello");

    let imageNum =  Number(document.querySelector("input").value);
    imageContainer.innerHTML ="";

    for(let i = 1; i<=imageNum; i++){
       
       let newImage = document.createElement("img");
        newImage.src = `https://picsum.photos/300?random=${Math.floor(Math.random()*2000)}`;
        
        imageContainer.appendChild(newImage);

    }
};
