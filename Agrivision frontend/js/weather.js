/*====================================================
    AGRIVISION AI
    Weather Forecast
    weather.js
    PART 1
====================================================*/

/*=========================================
    DOM ELEMENTS
=========================================*/

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const aiLoader = document.getElementById("aiLoader");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const rain = document.getElementById("rain");
const uvIndex = document.getElementById("uvIndex");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const cropAdvice = document.getElementById("cropAdvice");
const rainAdvice = document.getElementById("rainAdvice");
const temperatureAdvice = document.getElementById("temperatureAdvice");

const irrigationAdvice = document.getElementById("irrigationAdvice");
const sprayAdvice = document.getElementById("sprayAdvice");
const fieldAdvice = document.getElementById("fieldAdvice");

const summaryText = document.getElementById("summaryText");

const historyList = document.getElementById("historyList");
const forecastGrid = document.getElementById("forecastGrid");

const rainAlert = document.getElementById("rainAlert");
const heatAlert = document.getElementById("heatAlert");
const windAlert = document.getElementById("windAlert");

const avgTemp = document.getElementById("avgTemp");
const avgHumidity = document.getElementById("avgHumidity");
const avgRain = document.getElementById("avgRain");
const avgWind = document.getElementById("avgWind");

const downloadBtn = document.getElementById("downloadBtn");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const pageLoader = document.getElementById("pageLoader");

/*=========================================
    WEATHER CONFIG
=========================================*/

// API Key baad me yahan dalna
const WEATHER_API_KEY = "9e397f381eba4b8466d2518e8b36eb24";

// Backend/API URL baad me yahan replace karna
const WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

// Last searched city
let currentCity = "";

// Last GPS
let currentLatitude = null;
let currentLongitude = null;

/*=========================================
    WEATHER HISTORY
=========================================*/

let weatherHistory = [];

/*=========================================
    SEARCH EVENTS
=========================================*/

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city===""){

        showToast("Please enter a city name.");

        return;

    }

    currentCity = city;

    fetchWeather(city);

});

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});

/*=========================================
    CURRENT LOCATION
=========================================*/

locationBtn.addEventListener("click",()=>{

    if(!navigator.geolocation){

        showToast("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        (position)=>{

            currentLatitude = position.coords.latitude;
            currentLongitude = position.coords.longitude;

            fetchWeatherByLocation(

                currentLatitude,

                currentLongitude

            );

        },

        ()=>{

            showToast("Unable to access your location.");

        }

    );

});

/*=========================================
    FETCH WEATHER
=========================================*/

async function fetchWeather(city){

    aiLoader.classList.remove("hidden");
    weatherResult.classList.add("hidden");

    try{

        // ===============================
        // API CALL YAHAN KARNA HAI
        // ===============================

        /*
        const response = await fetch(...);
        const weatherData = await response.json();
        */

        const weatherData = {};

        aiLoader.classList.add("hidden");
        weatherResult.classList.remove("hidden");

        // updateWeather(weatherData);
        // saveHistory(weatherData);
        // renderForecast(weatherData.forecast);

    }

    catch(error){

        console.error(error);

        aiLoader.classList.add("hidden");

        showToast("Unable to fetch weather.");

    }

}

/*=========================================
    FETCH WEATHER BY GPS
=========================================*/

async function fetchWeatherByLocation(latitude,longitude){

    aiLoader.classList.remove("hidden");
    weatherResult.classList.add("hidden");

    try{

        // ===============================
        // GPS WEATHER API YAHAN LAGEGI
        // ===============================

        /*
        const response = await fetch(...);
        const weatherData = await response.json();
        */

        const weatherData = {};

        aiLoader.classList.add("hidden");
        weatherResult.classList.remove("hidden");

        // updateWeather(weatherData);
        // saveHistory(weatherData);
        // renderForecast(weatherData.forecast);

    }

    catch(error){

        console.error(error);

        aiLoader.classList.add("hidden");

        showToast("Unable to fetch current location weather.");

    }

}
/*====================================================
    AGRIVISION AI
    Weather Forecast
    PART 2
====================================================*/

/*=========================================
    WEATHER ICON MAPPER
=========================================*/

function getWeatherIcon(code){

    // OpenWeather Condition Codes

    if(code>=200 && code<=232)
        return "fa-bolt";

    if(code>=300 && code<=321)
        return "fa-cloud-rain";

    if(code>=500 && code<=531)
        return "fa-cloud-showers-heavy";

    if(code>=600 && code<=622)
        return "fa-snowflake";

    if(code>=701 && code<=781)
        return "fa-smog";

    if(code===800)
        return "fa-sun";

    if(code>=801 && code<=804)
        return "fa-cloud";

    return "fa-cloud-sun";

}

/*=========================================
    PARSE CURRENT WEATHER
=========================================*/

function parseWeatherData(json){

    return{

        city: json.name,

        condition: json.weather[0].main,

        icon: getWeatherIcon(

            json.weather[0].id

        ),

        temperature: Math.round(

            json.main.temp

        ),

        feelsLike: Math.round(

            json.main.feels_like

        ),

        humidity: json.main.humidity,

        wind: Math.round(

            json.wind.speed * 3.6

        ),

        rain:

            json.clouds?.all ?? 0,

        uv:0,

        sunrise:new Date(

            json.sys.sunrise*1000

        ).toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        }),

        sunset:new Date(

            json.sys.sunset*1000

        ).toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        }),

        forecast:[]

    };

}

/*=========================================
    PARSE FORECAST DATA
=========================================*/

function parseForecastData(list){

    const daily=[];

    const usedDays=[];

    list.forEach(item=>{

        const date=new Date(item.dt*1000);

        const day=date.toLocaleDateString(

            "en-US",

            {

                weekday:"short"

            }

        );

        if(usedDays.includes(day))
            return;

        usedDays.push(day);

        daily.push({

            day:day,

            temp:Math.round(

                item.main.temp

            ),

            icon:getWeatherIcon(

                item.weather[0].id

            )

        });

    });

    return daily.slice(0,7);

}

/*=========================================
    WEATHER STATUS COLOR
=========================================*/

function getWeatherTheme(condition){

    condition=condition.toLowerCase();

    if(condition.includes("rain"))
        return "#3498db";

    if(condition.includes("cloud"))
        return "#7f8c8d";

    if(condition.includes("storm"))
        return "#8e44ad";

    if(condition.includes("snow"))
        return "#5dade2";

    return "#f39c12";

}

/*=========================================
    UPDATE HEADER COLOR
=========================================*/

function updateTheme(condition){

    const color=getWeatherTheme(condition);

    document.documentElement.style.setProperty(

        "--weather-color",

        color

    );

}

/*=========================================
    FORECAST CARD
=========================================*/

function renderForecast(forecast){

    forecastGrid.innerHTML="";

    if(!forecast.length){

        forecastGrid.innerHTML=`

        <div class="forecast-card">

            <h3>No Forecast</h3>

        </div>

        `;

        return;

    }

    forecast.forEach(day=>{

        forecastGrid.innerHTML+=`

        <div class="forecast-card">

            <h3>${day.day}</h3>

            <i class="fa-solid ${day.icon}"></i>

            <h2>${day.temp}°C</h2>

        </div>

        `;

    });

}
/*====================================================
    AGRIVISION AI
    Weather Forecast
    PART 3
====================================================*/


/*=========================================
    UPDATE WEATHER UI
=========================================*/

function updateWeather(data){


    if(!data)
        return;


    cityName.innerHTML = data.city;


    weatherCondition.innerHTML =
        data.condition;


    temperature.innerHTML =
        `${data.temperature}°C`;


    feelsLike.innerHTML =
        `Feels like ${data.feelsLike}°C`;


    humidity.innerHTML =
        `${data.humidity}%`;


    wind.innerHTML =
        `${data.wind} km/h`;


    rain.innerHTML =
        `${data.rain}%`;


    uvIndex.innerHTML =
        data.uv || "N/A";


    sunrise.innerHTML =
        data.sunrise;


    sunset.innerHTML =
        data.sunset;



    weatherIcon.className =
        `fa-solid ${data.icon}`;



    updateTheme(

        data.condition

    );



    generateAIRecommendation(data);



    generateWeatherAlerts(data);



    generateStatistics(data);



    generateSummary(data);


}



/*=========================================
    AI FARMING RECOMMENDATION
=========================================*/

function generateAIRecommendation(data){


    let crop="";


    let irrigation="";


    let spray="";


    let field="";



    if(data.rain > 60){


        crop =
        "Rain tolerant crops like rice and maize are suitable.";


        irrigation =
        "Avoid irrigation because rainfall is sufficient.";


        spray =
        "Avoid pesticide spraying before rainfall.";


        field =
        "Ensure proper drainage in fields.";


    }


    else if(data.temperature > 35){


        crop =
        "Heat resistant crops are recommended.";


        irrigation =
        "Increase irrigation frequency during hot weather.";


        spray =
        "Spray pesticides during morning or evening.";


        field =
        "Provide shade protection for sensitive crops.";


    }


    else{


        crop =
        "Weather conditions are suitable for normal farming.";


        irrigation =
        "Maintain regular irrigation schedule.";


        spray =
        "Good conditions for crop protection activities.";


        field =
        "Continue regular field monitoring.";


    }



    cropAdvice.innerHTML =
        crop;


    irrigationAdvice.innerHTML =
        irrigation;


    sprayAdvice.innerHTML =
        spray;


    fieldAdvice.innerHTML =
        field;



    rainAdvice.innerHTML =
        data.rain > 50

        ?

        "High rain possibility detected."

        :

        "Low rain possibility detected.";



    temperatureAdvice.innerHTML =
        data.temperature > 35

        ?

        "High temperature alert."

        :

        "Temperature is normal.";

}



/*=========================================
    WEATHER ALERT SYSTEM
=========================================*/

function generateWeatherAlerts(data){


    rainAlert.innerHTML="";


    heatAlert.innerHTML="";


    windAlert.innerHTML="";



    if(data.rain > 70){


        rainAlert.innerHTML =
        "⚠ Heavy rainfall expected";


    }

    else{


        rainAlert.innerHTML =
        "✓ Rain condition normal";


    }




    if(data.temperature > 38){


        heatAlert.innerHTML =
        "⚠ Heat wave possibility";


    }

    else{


        heatAlert.innerHTML =
        "✓ Temperature normal";


    }




    if(data.wind > 50){


        windAlert.innerHTML =
        "⚠ Strong wind alert";


    }

    else{


        windAlert.innerHTML =
        "✓ Wind speed normal";


    }


}



/*=========================================
    WEATHER STATISTICS
=========================================*/

function generateStatistics(data){


    let temperatureValue =
        Number(data.temperature);



    let humidityValue =
        Number(data.humidity);



    let rainValue =
        Number(data.rain);



    let windValue =
        Number(data.wind);



    avgTemp.innerHTML =
        `${temperatureValue}°C`;



    avgHumidity.innerHTML =
        `${humidityValue}%`;



    avgRain.innerHTML =
        `${rainValue}%`;



    avgWind.innerHTML =
        `${windValue} km/h`;


}



/*=========================================
    WEATHER SUMMARY
=========================================*/

function generateSummary(data){


    let message="";



    if(data.rain > 60){


        message =
        `Today's weather in ${data.city} shows high rainfall chances. Farmers should protect crops from water logging.`;


    }


    else if(data.temperature > 35){


        message =
        `High temperature detected in ${data.city}. Proper irrigation and crop monitoring is recommended.`;


    }


    else{


        message =
        `Weather conditions in ${data.city} are favorable for farming activities.`;


    }



    summaryText.innerHTML =
        message;


}



/*=========================================
    WEATHER DATA PROCESSOR
=========================================*/

function processWeatherResponse(weatherJSON,forecastJSON){


    const weatherData =
        parseWeatherData(weatherJSON);



    if(forecastJSON){


        weatherData.forecast =
            parseForecastData(

                forecastJSON.list

            );


    }



    updateWeather(

        weatherData

    );



    renderForecast(

        weatherData.forecast

    );



    saveHistory(

        weatherData

    );


}
/*====================================================
    AGRIVISION AI
    Weather Forecast
    PART 4
====================================================*/


/*=========================================
    WEATHER HISTORY STORAGE
=========================================*/

function saveHistory(data){


    if(!data)
        return;



    const historyItem={

        city:data.city,

        temperature:data.temperature,

        condition:data.condition,

        humidity:data.humidity,

        rain:data.rain,

        wind:data.wind,

        date:new Date().toLocaleString()

    };



    weatherHistory.unshift(

        historyItem

    );



    if(weatherHistory.length > 10){


        weatherHistory =

        weatherHistory.slice(0,10);


    }



    localStorage.setItem(

        "weatherHistory",

        JSON.stringify(weatherHistory)

    );



    renderHistory();


}



/*=========================================
    LOAD HISTORY
=========================================*/

function loadHistory(){


    const saved =

    localStorage.getItem(

        "weatherHistory"

    );



    if(saved){


        weatherHistory =

        JSON.parse(saved);



    }



    renderHistory();


}



/*=========================================
    RENDER HISTORY
=========================================*/

function renderHistory(){


    if(!historyList)

        return;



    historyList.innerHTML="";



    if(weatherHistory.length===0){


        historyList.innerHTML=`

        <div class="history-card">

            <p>No search history available</p>

        </div>

        `;


        return;


    }



    weatherHistory.forEach(item=>{


        historyList.innerHTML += `


        <div class="history-card">


            <h3>

            ${item.city}

            </h3>



            <p>

            🌡 ${item.temperature}°C

            </p>



            <p>

            ☁ ${item.condition}

            </p>



            <p>

            💧 ${item.humidity}%

            </p>



            <p>

            🌧 ${item.rain}%

            </p>



            <small>

            ${item.date}

            </small>


        </div>


        `;


    });


}



/*=========================================
    DOWNLOAD WEATHER REPORT
=========================================*/

downloadBtn.addEventListener(

"click",

()=>{


    if(!currentCity){


        showToast(

        "First search weather data."

        );


        return;


    }



    const report = `

AGRIVISION AI WEATHER REPORT

City:
${currentCity}


Temperature:
${temperature.innerText}


Condition:
${weatherCondition.innerText}


Humidity:
${humidity.innerText}


Wind Speed:
${wind.innerText}


Rain Chance:
${rain.innerText}


Sunrise:
${sunrise.innerText}


Sunset:
${sunset.innerText}


AI Recommendation:

${summaryText.innerText}


Generated:
${new Date().toLocaleString()}

`;



    const blob =

    new Blob(

        [report],

        {

            type:"text/plain"

        }

    );



    const url =

    URL.createObjectURL(blob);



    const link =

    document.createElement("a");



    link.href=url;



    link.download=

    "Agrivision_Weather_Report.txt";



    link.click();



    URL.revokeObjectURL(url);



    showToast(

    "Weather report downloaded."

    );


});



/*=========================================
    TOAST SYSTEM
=========================================*/

function showToast(message){


    if(!toast)

        return;



    toastMessage.innerHTML =

        message;



    toast.classList.add(

        "show"

    );



    setTimeout(()=>{


        toast.classList.remove(

            "show"

        );


    },3000);


}



/*=========================================
    LOADER CONTROL
=========================================*/

function showLoader(){


    if(pageLoader)

        pageLoader.classList.remove(

            "hidden"

        );


}



function hideLoader(){


    if(pageLoader)

        pageLoader.classList.add(

            "hidden"

        );


}



/*=========================================
    ERROR HANDLER
=========================================*/

function handleWeatherError(error){


    console.error(

        "Weather Error:",

        error

    );



    hideLoader();



    showToast(

    "Something went wrong while loading weather."

    );


}



/*=========================================
    RESTORE SAVED DATA
=========================================*/

window.addEventListener(

"DOMContentLoaded",

()=>{


    loadHistory();


});



/*=========================================
    CLEAR HISTORY
=========================================*/

function clearHistory(){


    weatherHistory=[];



    localStorage.removeItem(

        "weatherHistory"

    );



    renderHistory();



    showToast(

    "History cleared."

    );


}
/*====================================================
    AGRIVISION AI
    Weather Forecast
    PART 5 FINAL
====================================================*/


/*=========================================
    API REQUEST HANDLER
=========================================*/

async function getWeatherAPI(city){


    try{


        /*
        Example API Structure

        const response = await fetch(

        `${WEATHER_BASE_URL}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`

        );


        return await response.json();

        */


        const response = await fetch(

            `${WEATHER_BASE_URL}/weather?q=${city}`

        );



        const data = await response.json();



        return data;



    }


    catch(error){


        handleWeatherError(error);


    }


}



/*=========================================
    FORECAST API HANDLER
=========================================*/

async function getForecastAPI(city){


    try{


        /*
        Forecast API Example


        const response = await fetch(

        `${WEATHER_BASE_URL}/forecast?q=${city}&appid=${WEATHER_API_KEY}&units=metric`

        );


        return await response.json();


        */



        return null;



    }


    catch(error){


        handleWeatherError(error);


    }


}



/*=========================================
    COMPLETE WEATHER LOADER
=========================================*/

async function loadWeather(city){



    showLoader();



    try{


        const weatherJSON =

        await getWeatherAPI(city);



        const forecastJSON =

        await getForecastAPI(city);



        if(weatherJSON){


            processWeatherResponse(

                weatherJSON,

                forecastJSON

            );


        }



        hideLoader();



    }


    catch(error){


        handleWeatherError(error);


    }


}



/*=========================================
    GPS DEFAULT WEATHER
=========================================*/

function loadDefaultLocation(){



    if(!navigator.geolocation){


        loadWeather("Delhi");


        return;


    }



    navigator.geolocation.getCurrentPosition(


        async(position)=>{


            currentLatitude =

            position.coords.latitude;



            currentLongitude =

            position.coords.longitude;



            fetchWeatherByLocation(

                currentLatitude,

                currentLongitude

            );


        },


        ()=>{


            loadWeather("Delhi");


        }


    );



}



/*=========================================
    AUTO REFRESH WEATHER
=========================================*/

let refreshInterval;



function startAutoRefresh(){



    clearInterval(

        refreshInterval

    );



    refreshInterval =

    setInterval(()=>{


        if(currentCity){


            loadWeather(

                currentCity

            );


        }


    },300000);



}



/*=========================================
    WEATHER SEARCH OVERRIDE
=========================================*/

searchBtn.addEventListener(

"click",

()=>{


    const city =

    cityInput.value.trim();



    if(city){


        currentCity = city;



        loadWeather(

            city

        );



        startAutoRefresh();


    }


});



/*=========================================
    INITIAL APPLICATION START
=========================================*/

function initWeatherApp(){



    loadHistory();



    loadDefaultLocation();



    startAutoRefresh();



}



/*=========================================
    START APP
=========================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{


    initWeatherApp();


});



/*=========================================
    API KEY VALIDATION
=========================================*/

function checkAPI(){



    if(WEATHER_API_KEY===""){


        console.warn(

        "Weather API key is empty. Add your API key."

        );


    }



}



/*=========================================
    FINAL SECURITY CHECK
=========================================*/

checkAPI();



/*====================================================
    AGRIVISION AI WEATHER MODULE COMPLETE
====================================================*/