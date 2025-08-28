let randomBtn = document.querySelector(".randomBtn");
let applyBtn = document.querySelector(".applyBtn");
let inputValue = document.querySelector("#input");
let currentColorValue = document.querySelector(".currentColorValue");
let containerColor = document.querySelector(".container");

const colorArray = ['yelow','red','gray','blue','orange','white','black','purple','pink','graylight','brown']

const randomColorGenerator = ()=>{
const randomNumber =  Math.floor(Math.random()*colorArray.length)
 return colorArray[randomNumber]
  
}

const colorChange = (color) => {
  containerColor.style.backgroundColor = color;
  currentColorValue.innerText = color;
};

const randomBtnClicked = () => {
  let color = randomColorGenerator();
  colorChange(color);
};

const applyBtnClicked = () => {
  let color = inputValue.value;
  colorChange(color);
};

randomBtn.addEventListener("click", randomBtnClicked);
applyBtn.addEventListener("click", applyBtnClicked);

colorChange("red");
