const irrigationForm =
document.getElementById("irrigationForm");

const analyzeBtn =
document.getElementById("analyzeBtn");

const resetBtn =
document.getElementById("resetBtn");

const aiLoader =
document.getElementById("aiLoader");

const predictionCard =
document.getElementById("predictionCard");

const toast =
document.getElementById("toast");

const toastMessage =
document.getElementById("toastMessage");

const pageLoader =
document.getElementById("pageLoader");

const scrollTopBtn =
document.getElementById("scrollTopBtn");

window.addEventListener("load",()=>{

    setTimeout(()=>{

        pageLoader.classList.add("hidden");

        showToast("Smart Irrigation Module Loaded");

    },1000);

});

function showToast(message){

    toastMessage.textContent=message;

    toast.classList.remove("hidden");

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

        toast.classList.add("hidden");

    },3000);

}

analyzeBtn.addEventListener("click",generateRecommendation);

function generateRecommendation(){

    const crop=
    document.getElementById("cropName").value;

    const soil=
    document.getElementById("soilType").value;

    const moisture=
    Number(document.getElementById("soilMoisture").value);

    const temperature=
    Number(document.getElementById("temperature").value);

    const humidity=
    Number(document.getElementById("humidity").value);

    const rainfall=
    Number(document.getElementById("rainfall").value);

    const area=
    Number(document.getElementById("fieldArea").value);

    const source=
    document.getElementById("waterSource").value;

    const method=
    document.getElementById("irrigationMethod").value;

    const location=
    document.getElementById("location").value.trim();

    if(

        !crop ||

        !soil ||

        moisture===""

    ){

        showToast("Please fill all required fields.");

        return;

    }

    if(

        !temperature ||

        !humidity ||

        !rainfall ||

        !area ||

        !source ||

        !method ||

        location===""

    ){

        showToast("Complete the irrigation form.");

        return;

    }

    aiLoader.classList.remove("hidden");

    predictionCard.classList.add("hidden");

    setTimeout(()=>{

        aiLoader.classList.add("hidden");

        predictionCard.classList.remove("hidden");

        calculateRecommendation({

            crop,

            soil,

            moisture,

            temperature,

            humidity,

            rainfall,

            area,

            source,

            method,

            location

        });

    },2500);

}

resetBtn.addEventListener("click",()=>{

    predictionCard.classList.add("hidden");

    showToast("Form Reset Successfully");

});
function calculateRecommendation(data){

    let waterRequired = 0;

    let irrigationTime = "06:00 AM";

    let duration = "20 Minutes";

    let confidence = 96;

    let status = "Optimal Irrigation";

    let recommendation = "";

    if(data.moisture < 30){

        waterRequired = Math.round(data.area * 1800);

        duration = "45 Minutes";

        status = "High Water Required";

        recommendation =
        "Soil moisture is very low. Irrigate immediately using the selected irrigation method.";

    }

    else if(data.moisture < 50){

        waterRequired = Math.round(data.area * 1200);

        duration = "30 Minutes";

        status = "Moderate Irrigation";

        recommendation =
        "Provide a moderate amount of water to maintain healthy soil moisture.";

    }

    else if(data.moisture < 70){

        waterRequired = Math.round(data.area * 700);

        duration = "18 Minutes";

        status = "Light Irrigation";

        recommendation =
        "Current moisture is sufficient. Apply only a light irrigation cycle.";

    }

    else{

        waterRequired = Math.round(data.area * 250);

        duration = "10 Minutes";

        status = "No Immediate Irrigation";

        recommendation =
        "Soil already contains adequate moisture. Delay irrigation for now.";

    }

    if(data.rainfall > 40){

        waterRequired = Math.round(waterRequired * 0.5);

        recommendation +=
        " Heavy rainfall is expected, so reduce irrigation.";

    }

    if(data.temperature > 35){

        waterRequired += 300;

        recommendation +=
        " High temperature may increase evaporation.";

    }

    if(data.humidity > 80){

        waterRequired -= 150;

        recommendation +=
        " High humidity helps retain soil moisture.";

    }

    if(waterRequired < 0){

        waterRequired = 0;

    }

    updateResult({

        crop:data.crop,

        soil:data.soil,

        moisture:data.moisture,

        temperature:data.temperature,

        humidity:data.humidity,

        rainfall:data.rainfall,

        waterRequired,

        irrigationTime,

        duration,

        confidence,

        status,

        recommendation

    });

}

function updateResult(result){

    document.getElementById("waterStatus").textContent =
    result.status;

    document.getElementById("cropResult").textContent =
    "Crop : " + result.crop;

    document.getElementById("waterAmount").textContent =
    result.waterRequired + " L";

    document.getElementById("irrigationTime").textContent =
    result.irrigationTime;

    document.getElementById("durationValue").textContent =
    result.duration;

    document.getElementById("confidenceValue").textContent =
    result.confidence + "%";

    document.getElementById("waterPercent").textContent =
    result.moisture + "%";

    document.getElementById("waterProgress").style.width =
    result.moisture + "%";

    document.getElementById("detailCrop").textContent =
    result.crop;

    document.getElementById("detailSoil").textContent =
    result.soil;

    document.getElementById("detailMoisture").textContent =
    result.moisture + "%";

    document.getElementById("detailTemperature").textContent =
    result.temperature + "°C";

    document.getElementById("detailHumidity").textContent =
    result.humidity + "%";

    document.getElementById("detailRainfall").textContent =
    result.rainfall + " mm";

    document.getElementById("recommendationTitle").textContent =
    result.status;

    document.getElementById("recommendationText").textContent =
    result.recommendation;

    showToast("AI Recommendation Generated Successfully");

}
function updateInsights(result){

    let efficiency = 100 - result.moisture;

    if(efficiency < 20){

        efficiency = 20;

    }

    document.getElementById("efficiencyText").textContent =

    efficiency +
    "% water efficiency can be achieved using the recommended irrigation schedule.";

    let cropHealth = "Excellent";

    if(result.moisture < 35){

        cropHealth = "Poor";

    }

    else if(result.moisture < 55){

        cropHealth = "Average";

    }

    else if(result.moisture < 75){

        cropHealth = "Good";

    }

    document.getElementById("healthText").textContent =

    cropHealth +
    " crop health is expected with the current irrigation plan.";

    let yield = "High";

    if(result.moisture < 35){

        yield = "Low";

    }

    else if(result.moisture < 55){

        yield = "Medium";

    }

    document.getElementById("yieldText").textContent =

    yield +
    " crop yield is expected if the recommendation is followed.";

}

function updateSchedule(result){

    const body =

    document.getElementById("scheduleTableBody");

    body.innerHTML = "";

    const days = [

        "Monday",

        "Tuesday",

        "Wednesday",

        "Thursday",

        "Friday",

        "Saturday",

        "Sunday"

    ];

    days.forEach((day,index)=>{

        const moisture =

        Math.max(

            20,

            result.moisture -

            (index*3)

        );

        const water =

        Math.max(

            0,

            Math.round(

                result.waterRequired -

                (index*40)

            )

        );

        const row =

        document.createElement("tr");

        row.innerHTML = `

        <td>${day}</td>

        <td>${moisture}%</td>

        <td>${water} L</td>

        <td>${result.status}</td>

        `;

        body.appendChild(row);

    });

}

function addHistory(result){

    const table =

    document.getElementById("historyTable");

    const row =

    document.createElement("tr");

    const today =

    new Date().toLocaleDateString();

    row.innerHTML = `

    <td>${today}</td>

    <td>${result.crop}</td>

    <td>${result.waterRequired} L</td>

    <td>

        <span class="status success">

        Completed

        </span>

    </td>

    `;

    table.prepend(row);

    while(table.rows.length > 5){

        table.deleteRow(

            table.rows.length-1

        );

    }

}

const oldUpdateResult = updateResult;

updateResult = function(result){

    oldUpdateResult(result);

    updateInsights(result);

    updateSchedule(result);

    addHistory(result);

}
document.getElementById("downloadBtn").addEventListener("click",()=>{

    const crop =
    document.getElementById("detailCrop").textContent;

    if(crop==="--"){

        showToast("Generate recommendation first.");

        return;

    }

    const report = `

AGRIVISION AI
SMART IRRIGATION REPORT

--------------------------------

Crop : ${crop}

Soil :
${document.getElementById("detailSoil").textContent}

Soil Moisture :
${document.getElementById("detailMoisture").textContent}

Temperature :
${document.getElementById("detailTemperature").textContent}

Humidity :
${document.getElementById("detailHumidity").textContent}

Rainfall :
${document.getElementById("detailRainfall").textContent}

Water Required :
${document.getElementById("waterAmount").textContent}

Irrigation Time :
${document.getElementById("irrigationTime").textContent}

Duration :
${document.getElementById("durationValue").textContent}

AI Confidence :
${document.getElementById("confidenceValue").textContent}

Recommendation :

${document.getElementById("recommendationText").textContent}

Generated :
${new Date().toLocaleString()}

`;

    const blob =

    new Blob([report],{

        type:"text/plain"

    });

    const url =

    URL.createObjectURL(blob);

    const link =

    document.createElement("a");

    link.href = url;

    link.download =

    "Irrigation_Report.txt";

    link.click();

    URL.revokeObjectURL(url);

    showToast("Report Downloaded");

});

window.addEventListener("scroll",()=>{

    if(window.scrollY>250){

        scrollTopBtn.classList.add("show");

    }

    else{

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

document.querySelectorAll("input,select").forEach(field=>{

    field.addEventListener("focus",()=>{

        field.style.borderColor="#16A34A";

    });

    field.addEventListener("blur",()=>{

        field.style.borderColor="";

    });

});

document.addEventListener("keydown",(event)=>{

    if(event.ctrlKey && event.key==="Enter"){

        event.preventDefault();

        analyzeBtn.click();

    }

    if(event.key==="Escape"){

        irrigationForm.reset();

        predictionCard.classList.add("hidden");

    }

});

window.addEventListener("online",()=>{

    showToast("Internet Connected");

});

window.addEventListener("offline",()=>{

    showToast("Internet Disconnected");

});
setInterval(()=>{

    const status =

    document.getElementById("waterStatus");

    if(!status) return;

    status.style.opacity=".6";

    setTimeout(()=>{

        status.style.opacity="1";

    },500);

},10000);

const dashboardPreferences={

    notifications:true,

    animations:true,

    autoRefresh:true

};

localStorage.setItem(

    "irrigationPreferences",

    JSON.stringify(dashboardPreferences)

);

setInterval(()=>{

    console.log(

        "Auto Refreshing Irrigation Dashboard..."

    );

},60000);

window.addEventListener("beforeunload",()=>{

    localStorage.setItem(

        "lastIrrigationVisit",

        new Date().toLocaleString()

    );

});

const lastVisit=

localStorage.getItem(

    "lastIrrigationVisit"

);

if(lastVisit){

    console.log(

        "Last Visit:",

        lastVisit

    );

}

console.table({

    module:"Smart Irrigation",

    version:"1.0",

    backend:"Ready",

    weatherAPI:"Pending",

    aiModel:"Ready"

});

/*

Future Backend APIs

GET  /api/irrigation/history

POST /api/irrigation/predict

GET  /api/weather

GET  /api/soil

POST /api/report

*/

window.addEventListener("error",(event)=>{

    console.error(

        "Irrigation Error:",

        event.message

    );

});

console.log("--------------------------------");

console.log("AgriVision AI");

console.log("Smart Irrigation Module Loaded");

console.log("Frontend Version : 1.0");

console.log("Status : Running");

console.log("--------------------------------");