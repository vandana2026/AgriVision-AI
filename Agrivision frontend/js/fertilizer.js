/*====================================================
    AGRIVISION AI
    Fertilizer Recommendation
    fertilizer.js
    Section 1/5
====================================================*/

/*=========================================
    DOM ELEMENTS
=========================================*/

const cropType = document.getElementById("cropType");
const soilType = document.getElementById("soilType");

const nitrogen = document.getElementById("nitrogen");
const phosphorus = document.getElementById("phosphorus");
const potassium = document.getElementById("potassium");

const phValue = document.getElementById("phValue");

const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const rainfall = document.getElementById("rainfall");

const recommendBtn = document.getElementById("recommendBtn");
const resetBtn = document.getElementById("resetBtn");

const aiLoader = document.getElementById("aiLoader");
const predictionCard = document.getElementById("predictionCard");

const fertilizerName = document.getElementById("fertilizerName");
const fertilizerCategory = document.getElementById("fertilizerCategory");

const confidenceValue = document.getElementById("confidenceValue");
const confidencePercent = document.getElementById("confidencePercent");
const confidenceBar = document.getElementById("confidenceBar");

const soilStatus = document.getElementById("soilStatus");
const nutrientLevel = document.getElementById("nutrientLevel");
const priorityLevel = document.getElementById("priorityLevel");

const detailFertilizer = document.getElementById("detailFertilizer");
const detailCategory = document.getElementById("detailCategory");
const applicationRate = document.getElementById("applicationRate");
const applicationTime = document.getElementById("applicationTime");

const nitrogenStatus = document.getElementById("nitrogenStatus");
const phosphorusStatus = document.getElementById("phosphorusStatus");
const potassiumStatus = document.getElementById("potassiumStatus");
const soilPhStatus = document.getElementById("soilPhStatus");

const guideTitle = document.getElementById("guideTitle");
const guideText = document.getElementById("guideText");

const nutrientInsight = document.getElementById("nutrientInsight");
const cropInsight = document.getElementById("cropInsight");
const soilInsight = document.getElementById("soilInsight");

const fertilityScore = document.getElementById("fertilityScore");

const summaryText = document.getElementById("summaryText");

const historyList = document.getElementById("historyList");

const downloadBtn = document.getElementById("downloadBtn");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const pageLoader = document.getElementById("pageLoader");

/*=========================================
    HISTORY ARRAY
=========================================*/

let fertilizerHistory = [];

/*=========================================
    RECOMMEND BUTTON
=========================================*/

recommendBtn.addEventListener("click",()=>{

    if(

        cropType.value==="" ||

        soilType.value==="" ||

        nitrogen.value==="" ||

        phosphorus.value==="" ||

        potassium.value==="" ||

        phValue.value===""

    ){

        showToast("Please fill all required fields.");

        return;

    }

    generateRecommendation();

});

/*=========================================
    RESET BUTTON
=========================================*/

resetBtn.addEventListener("click",()=>{

    document.querySelectorAll("input").forEach(input=>{

        input.value="";

    });

    cropType.selectedIndex=0;
    soilType.selectedIndex=0;

    predictionCard.classList.add("hidden");

    showToast("Form Reset Successfully");

});
/*====================================================
    AGRIVISION AI
    Fertilizer Recommendation
    fertilizer.js
    Section 2/5
====================================================*/

/*=========================================
    GENERATE RECOMMENDATION
=========================================*/

function generateRecommendation(){

    aiLoader.classList.remove("hidden");

    predictionCard.classList.add("hidden");

    setTimeout(()=>{

        aiLoader.classList.add("hidden");

        predictionCard.classList.remove("hidden");

        const result = analyzeSoil();

        updateRecommendation(result);

        saveHistory(result);

    },2000);

}

/*=========================================
    SOIL ANALYSIS ENGINE
=========================================*/

function analyzeSoil(){

    const n = Number(nitrogen.value);

    const p = Number(phosphorus.value);

    const k = Number(potassium.value);

    const ph = Number(phValue.value);

    let fertilizer = "NPK 19-19-19";

    let category = "Balanced Fertilizer";

    let confidence = 95;

    let status = "Healthy";

    let nutrient = "Balanced";

    let priority = "Normal";

    if(n < 40){

        fertilizer = "Urea";

        category = "Nitrogen Fertilizer";

        nutrient = "Nitrogen Deficient";

        priority = "High";

        confidence = 97;

    }

    else if(p < 35){

        fertilizer = "DAP";

        category = "Phosphorus Fertilizer";

        nutrient = "Phosphorus Deficient";

        priority = "Medium";

        confidence = 96;

    }

    else if(k < 35){

        fertilizer = "MOP";

        category = "Potassium Fertilizer";

        nutrient = "Potassium Deficient";

        priority = "Medium";

        confidence = 95;

    }

    if(ph < 5.5){

        status = "Acidic Soil";

    }

    else if(ph > 7.8){

        status = "Alkaline Soil";

    }

    return{

        fertilizer,

        category,

        confidence,

        status,

        nutrient,

        priority,

        applicationRate:"50 kg / hectare",

        applicationTime:"Morning or Evening"

    };

}

/*=========================================
    UPDATE UI
=========================================*/

function updateRecommendation(data){

    fertilizerName.textContent = data.fertilizer;

    fertilizerCategory.textContent = data.category;

    confidenceValue.textContent = data.confidence + "%";

    confidencePercent.textContent = data.confidence + "%";

    confidenceBar.style.width = data.confidence + "%";

    soilStatus.textContent = data.status;

    nutrientLevel.textContent = data.nutrient;

    priorityLevel.textContent = data.priority;

    detailFertilizer.textContent = data.fertilizer;

    detailCategory.textContent = data.category;

    applicationRate.textContent = data.applicationRate;

    applicationTime.textContent = data.applicationTime;

}
/*====================================================
    AGRIVISION AI
    Fertilizer Recommendation
    fertilizer.js
    Section 3/5
====================================================*/

/*=========================================
    UPDATE SOIL ANALYSIS
=========================================*/

function updateSoilAnalysis(data){

    /* Nutrient Status */

    nitrogenStatus.textContent =
        Number(nitrogen.value) < 40 ? "Low" : "Normal";

    phosphorusStatus.textContent =
        Number(phosphorus.value) < 35 ? "Low" : "Normal";

    potassiumStatus.textContent =
        Number(potassium.value) < 35 ? "Low" : "Normal";

    /* Soil pH */

    const ph = Number(phValue.value);

    if(ph < 5.5){

        soilPhStatus.textContent = "Acidic";

    }

    else if(ph > 7.8){

        soilPhStatus.textContent = "Alkaline";

    }

    else{

        soilPhStatus.textContent = "Neutral";

    }

    /* Fertility Score */

    let score = data.confidence;

    if(ph < 5.5 || ph > 7.8){

        score -= 10;

    }

    if(Number(nitrogen.value) < 40){

        score -= 5;

    }

    if(Number(phosphorus.value) < 35){

        score -= 5;

    }

    if(Number(potassium.value) < 35){

        score -= 5;

    }

    if(score < 50){

        score = 50;

    }

    fertilityScore.textContent = score + "%";

}

/*=========================================
    APPLICATION GUIDE
=========================================*/

function updateGuide(data){

    guideTitle.textContent = data.fertilizer;

    guideText.textContent =

        `${data.fertilizer} is recommended for ${cropType.value}. Apply approximately ${data.applicationRate} during ${data.applicationTime}. Always irrigate after application and avoid overuse to maintain long-term soil health.`;

}

/*=========================================
    AI INSIGHTS
=========================================*/

function updateInsights(data){

    nutrientInsight.textContent =

        `${data.nutrient}. AI detected that ${data.fertilizer} will provide the required nutrients for better crop growth.`;

    cropInsight.textContent =

        `${data.fertilizer} is suitable for ${cropType.value} grown in ${soilType.value}.`;

    soilInsight.textContent =

        `${data.status}. Maintain balanced nutrients and monitor soil regularly for higher productivity.`;

}

/*=========================================
    AI SUMMARY
=========================================*/

function updateSummary(data){

    summaryText.textContent =

        `AgriVision AI recommends ${data.fertilizer} (${data.category}) for ${cropType.value}. Soil condition is ${data.status} with ${data.nutrient.toLowerCase()}. Recommendation confidence is ${data.confidence}%. Follow the suggested application rate and timing for the best results.`;

}

/*=========================================
    COMPLETE RESULT UPDATE
=========================================*/

updateSoilAnalysis(result);

updateGuide(result);

updateInsights(result);

updateSummary(result);
/*====================================================
    AGRIVISION AI
    Fertilizer Recommendation
    fertilizer.js
    Section 4/5
====================================================*/

/*=========================================
    SAVE HISTORY
=========================================*/

function saveHistory(data){

    fertilizerHistory.unshift({

        crop:cropType.value,

        fertilizer:data.fertilizer,

        confidence:data.confidence,

        date:new Date().toLocaleString()

    });

    if(fertilizerHistory.length>5){

        fertilizerHistory.pop();

    }

    localStorage.setItem(

        "fertilizerHistory",

        JSON.stringify(fertilizerHistory)

    );

    renderHistory();

}

/*=========================================
    LOAD HISTORY
=========================================*/

function loadHistory(){

    const saved=localStorage.getItem("fertilizerHistory");

    if(saved){

        fertilizerHistory=JSON.parse(saved);

    }

    renderHistory();

}

/*=========================================
    RENDER HISTORY
=========================================*/

function renderHistory(){

    historyList.innerHTML="";

    if(fertilizerHistory.length===0){

        historyList.innerHTML=`

        <div class="history-empty">

            <i class="fa-solid fa-clock-rotate-left"></i>

            <p>No recommendation history available.</p>

        </div>

        `;

        return;

    }

    fertilizerHistory.forEach(item=>{

        historyList.innerHTML+=`

        <div class="history-item">

            <div class="history-left">

                <h4>${item.crop}</h4>

                <p>${item.fertilizer}</p>

                <small>${item.date}</small>

            </div>

            <div class="history-right">

                ${item.confidence}%

            </div>

        </div>

        `;

    });

}

/*=========================================
    DOWNLOAD REPORT
=========================================*/

downloadBtn.addEventListener("click",()=>{

const report=`

==============================

AGRIVISION AI

FERTILIZER REPORT

==============================

Crop : ${cropType.value}

Soil : ${soilType.value}

Recommended Fertilizer :

${fertilizerName.textContent}

Category :

${fertilizerCategory.textContent}

Confidence :

${confidenceValue.textContent}

Soil Status :

${soilStatus.textContent}

Nutrient Level :

${nutrientLevel.textContent}

Application Rate :

${applicationRate.textContent}

Application Time :

${applicationTime.textContent}

AI Summary :

${summaryText.textContent}

Generated :

${new Date().toLocaleString()}

`;

const blob=new Blob([report],{

type:"text/plain"

});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="AgriVision_Fertilizer_Report.txt";

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

URL.revokeObjectURL(url);

showToast("Report Downloaded Successfully");

});
/*====================================================
    AGRIVISION AI
    Fertilizer Recommendation
    fertilizer.js
    Section 5/5
====================================================*/

/*=========================================
    TOAST NOTIFICATION
=========================================*/

function showToast(message){

    toastMessage.textContent = message;

    toast.classList.remove("hidden");
    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");
        toast.classList.add("hidden");

    },3000);

}

/*=========================================
    PAGE LOADER
=========================================*/

function showLoader(){

    pageLoader.classList.remove("hidden");

}

function hideLoader(){

    pageLoader.classList.add("hidden");

}

/*=========================================
    KEYBOARD SHORTCUT
=========================================*/

document.addEventListener("keydown",(event)=>{

    if(event.key==="Escape"){

        document.querySelectorAll("input").forEach(input=>{

            input.value="";

        });

        cropType.selectedIndex=0;
        soilType.selectedIndex=0;

        predictionCard.classList.add("hidden");

        showToast("Form Cleared");

    }

});

/*=========================================
    ONLINE / OFFLINE STATUS
=========================================*/

window.addEventListener("online",()=>{

    showToast("Internet Connected");

});

window.addEventListener("offline",()=>{

    showToast("Internet Disconnected");

});

/*=========================================
    INITIALIZE APP
=========================================*/

window.addEventListener("load",()=>{

    showLoader();

    loadHistory();

    setTimeout(()=>{

        hideLoader();

    },1000);

});

/*=========================================
    AUTO SAVE INPUTS
=========================================*/

document.querySelectorAll("input, select").forEach(element=>{

    element.addEventListener("change",()=>{

        localStorage.setItem("fertilizerDraft",JSON.stringify({

            crop:cropType.value,

            soil:soilType.value,

            nitrogen:nitrogen.value,

            phosphorus:phosphorus.value,

            potassium:potassium.value,

            ph:phValue.value,

            temperature:temperature.value,

            humidity:humidity.value,

            rainfall:rainfall.value

        }));

    });

});

/*=========================================
    RESTORE DRAFT
=========================================*/

const draft=localStorage.getItem("fertilizerDraft");

if(draft){

    const data=JSON.parse(draft);

    cropType.value=data.crop || "";

    soilType.value=data.soil || "";

    nitrogen.value=data.nitrogen || "";

    phosphorus.value=data.phosphorus || "";

    potassium.value=data.potassium || "";

    phValue.value=data.ph || "";

    temperature.value=data.temperature || "";

    humidity.value=data.humidity || "";

    rainfall.value=data.rainfall || "";

}

/*=========================================
    END OF FILE
=========================================*/

console.log("AgriVision Fertilizer Recommendation Loaded Successfully");