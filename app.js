const API_KEY = "2f1bd7499e4e5712edd2ed652fed223e";

const input = document.querySelector("input");
const searchBtn = document.querySelector(".search-container img");
const city = document.querySelector(".city");
const temp = document.querySelector(".temp");
const condition = document.querySelector(".condi");
const feels = document.querySelector(".feels");
const humidity = document.querySelector(".humidity p:last-child");
const wind = document.querySelector(".wind p:last-child");
const pressure = document.querySelector(".pressure p:last-child");

async function getWeather(cityName) {
    try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);

        if(data.cod != 200){
            throw new Error(data.message);
        }

        city.innerText = data.name;
        temp.innerText = `${data.main.temp}°C`;
        condition.innerText = data.weather[0].main;
        feels.innerText = `Feel like ${data.main.feels_like}°C`;
        humidity.innerText = `${data.main.humidity}%`;
        wind.innerText = `${(data.wind.speed*3.6).toFixed(1)}Km/H`;
        pressure.innerText = `${data.main.pressure}hPa`;       
        input.value = "";
    }
    catch(error){
        alert(error.message);
    }

}
searchBtn.addEventListener("click",()=>{
        const cityName = input.value.trim();
        if(cityName === ""){
            alert("City not found");
            return;
        }
        getWeather(cityName);
})

input.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        const cityName = input.value.trim();

        if(cityName === ""){
            alert("Please enter a city name");
            return;
        }

        getWeather(cityName);
    }
});

getWeather("New delhi");