async function ch() {
   let text = document.getElementById("text").value.trim();
//    console.log(text);
const key=`3e84d8562f65323594df3f5aa5a970ab`;
const url =`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${key}`;
let res = await fetch(url);
// console.log(res);
let data = await res.json();
console.log(data);
temp.innerText=`${(data.main.temp-273.15).toFixed(2)} °C`;
city.innerText=`${data.name}`;
humi.innerText=`${data.main.humidity}%`;
speed.innerText=`${data.wind.speed}km/h`;
let ms=data.weather[0].main;
if(ms=="Haze"){
    img.src="./images/clouds.png";
}
else if(ms=="Clear"){
    img.src="./images/clear.png";
}
else if(ms=="Clouds"){
    img.src="./images/snow.png";
}
}