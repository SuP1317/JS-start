const trafficLightEl = document.querySelector('#trafficLight');
const trafficLightE2 = document.querySelector ('#trafficLight2');
const trafficLightE3 = document.querySelector('#trafficLight3');


function makeGreen() {
    trafficLightEl.style.background = ('green');
    trafficLightE2.style.background  = "";
    trafficLightE3.style.background  = "";
    trafficLightEl.removeEventListener('click', makeGreen);
    trafficLightEl.addEventListener('click', makeYellow);

}


    
function makeYellow() {

     trafficLightE2.style.background = ('yellow');
    trafficLightE2.removeEventListener('click', makeYellow);
    trafficLightE2.addEventListener('click', makeRed);
    trafficLightEl.style.background  = "";
    trafficLightE3.style.background  = "";
   
}



function makeRed() {

   trafficLightE3.style.background = ('red');
    trafficLightE3.removeEventListener('click', makeRed);
    trafficLightE3.addEventListener('click', makeGreen);
    trafficLightEl.style.background  = "";
    trafficLightE2.style.background  = "";


}


let lights = document.querySelector('.trafficLight');


function changeColor() {

    trafficLightEl.addEventListener('click', makeGreen);
    trafficLightE2.addEventListener('click', makeYellow);
   trafficLightE3.addEventListener('click', makeRed);

}

lights.addEventListener('click', changeColor);