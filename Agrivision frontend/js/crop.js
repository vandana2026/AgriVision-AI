/*====================================================
    AGRIVISION AI
    Crop Recommendation
    crop.js
    Section 1/5
====================================================*/

/*=========================================
    FORM ELEMENTS
=========================================*/

const cropForm = document.getElementById("cropForm");

const nitrogen = document.getElementById("nitrogen");
const phosphorus = document.getElementById("phosphorus");
const potassium = document.getElementById("potassium");

const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const ph = document.getElementById("ph");
const rainfall = document.getElementById("rainfall");
const soilType = document.getElementById("soilType");

const resetBtn = document.getElementById("resetBtn");

/*=========================================
    RESULT ELEMENTS
=========================================*/

const aiLoader = document.getElementById("aiLoader");
const predictionCard = document.getElementById("predictionCard");

const cropName = document.getElementById("cropName");
const cropScientific = document.getElementById("cropScientific");

const suitabilityValue = document.getElementById("suitabilityValue");
const yieldValue = document.getElementById("yieldValue");
const waterValue = document.getElementById("waterValue");
const seasonValue = document.getElementById("seasonValue");

const confidenceBar = document.getElementById("confidenceBar");
const confidencePercent = document.getElementById("confidencePercent");

/*=========================================
    DETAILS
=========================================*/

const detailCrop = document.getElementById("detailCrop");
const detailScientific = document.getElementById("detailScientific");
const detailSeason = document.getElementById("detailSeason");
const detailYield = document.getElementById("detailYield");

/*=========================================
    FERTILIZER
=========================================*/

const fertilizerTitle = document.getElementById("fertilizerTitle");
const fertilizerText = document.getElementById("fertilizerText");

/*=========================================
    AI INSIGHTS
=========================================*/

const cropInsight = document.getElementById("cropInsight");
const climateInsight = document.getElementById("climateInsight");
const aiRecommendation = document.getElementById("aiRecommendation");

const healthScore = document.getElementById("healthScore");
const summaryText = document.getElementById("summaryText");

/*=========================================
    TOAST
=========================================*/

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

/*=========================================
    VARIABLES
=========================================*/

let recommendationHistory = [];

/*=========================================
    FORM SUBMIT
=========================================*/

cropForm.addEventListener("submit", function(e){

    e.preventDefault();

    if(
        nitrogen.value === "" ||
        phosphorus.value === "" ||
        potassium.value === "" ||
        temperature.value === "" ||
        humidity.value === "" ||
        ph.value === "" ||
        rainfall.value === ""
    ){

        showToast("Please fill all required fields.");

        return;

    }

    startRecommendation();

});
/*====================================================
    AGRIVISION AI
    Crop Recommendation
    crop.js
    Section 2/5
====================================================*/

/*=========================================
    START AI RECOMMENDATION
=========================================*/

function startRecommendation(){

    predictionCard.classList.add("hidden");

    aiLoader.classList.remove("hidden");

    setTimeout(()=>{

        aiLoader.classList.add("hidden");

        predictionCard.classList.remove("hidden");

        const result = generateRecommendation();

        updateRecommendation(result);

        saveHistory(result);

    },2500);

}

/*=========================================
    AI DEMO DATASET
=========================================*/

function generateRecommendation(){

    const crops=[

        {

            crop:"Rice",

            scientific:"Oryza sativa",

            suitability:98,

            yield:"6.2 Ton/Ha",

            water:"High",

            season:"Kharif",

            fertilizerTitle:"Nitrogen Rich Fertilizer",

            fertilizerText:"Apply Urea along with DAP during early growth stage for better yield.",

            cropInsight:"Rice is highly suitable for your soil and rainfall conditions.",

            climateInsight:"Warm temperature and high humidity perfectly match Rice cultivation.",

            recommendation:"Maintain standing water during the vegetative stage.",

            healthScore:"98%",

            summary:"Rice is the most suitable crop based on current soil nutrients and climate."

        },

        {

            crop:"Wheat",

            scientific:"Triticum aestivum",

            suitability:94,

            yield:"5.1 Ton/Ha",

            water:"Medium",

            season:"Rabi",

            fertilizerTitle:"Balanced NPK Fertilizer",

            fertilizerText:"Use balanced NPK fertilizer before sowing and during tillering stage.",

            cropInsight:"Wheat shows excellent productivity under your soil conditions.",

            climateInsight:"Cool climate and moderate irrigation are recommended.",

            recommendation:"Avoid waterlogging during grain filling stage.",

            healthScore:"94%",

            summary:"Wheat is highly recommended for your farm."

        },

        {

            crop:"Maize",

            scientific:"Zea mays",

            suitability:92,

            yield:"7.3 Ton/Ha",

            water:"Medium",

            season:"Kharif",

            fertilizerTitle:"High Nitrogen Fertilizer",

            fertilizerText:"Split nitrogen application into three stages for maximum productivity.",

            cropInsight:"Maize has excellent growth potential in your field.",

            climateInsight:"Temperature and rainfall are favorable for maize cultivation.",

            recommendation:"Monitor weeds during the first 30 days.",

            healthScore:"92%",

            summary:"Maize is expected to provide high yield under current conditions."

        },

        {

            crop:"Cotton",

            scientific:"Gossypium hirsutum",

            suitability:89,

            yield:"3.8 Ton/Ha",

            water:"Low",

            season:"Kharif",

            fertilizerTitle:"Potassium Rich Fertilizer",

            fertilizerText:"Increase potassium during flowering stage for better boll development.",

            cropInsight:"Cotton can perform well in your soil type.",

            climateInsight:"Moderate rainfall and warm weather support cotton growth.",

            recommendation:"Regular pest monitoring is strongly recommended.",

            healthScore:"89%",

            summary:"Cotton is a good option with proper nutrient management."

        },

        {

            crop:"Sugarcane",

            scientific:"Saccharum officinarum",

            suitability:96,

            yield:"82 Ton/Ha",

            water:"High",

            season:"Annual",

            fertilizerTitle:"Organic + Nitrogen Fertilizer",

            fertilizerText:"Apply farmyard manure with nitrogen fertilizer for better cane growth.",

            cropInsight:"Sugarcane is highly suitable for your nutrient profile.",

            climateInsight:"Continuous irrigation is required for maximum productivity.",

            recommendation:"Maintain proper drainage to avoid root diseases.",

            healthScore:"96%",

            summary:"Sugarcane offers excellent long-term productivity."

        }

    ];

    return crops[Math.floor(Math.random()*crops.length)];

}
/*====================================================
    AGRIVISION AI
    Crop Recommendation
    crop.js
    Section 3/5
====================================================*/

/*=========================================
    UPDATE RECOMMENDATION UI
=========================================*/

function updateRecommendation(data){

    /* Main Result */

    cropName.textContent = data.crop;

    cropScientific.textContent = data.scientific;

    suitabilityValue.textContent = data.suitability + "%";

    yieldValue.textContent = data.yield;

    waterValue.textContent = data.water;

    seasonValue.textContent = data.season;

    /* Details */

    detailCrop.textContent = data.crop;

    detailScientific.textContent = data.scientific;

    detailSeason.textContent = data.season;

    detailYield.textContent = data.yield;

    /* Fertilizer */

    fertilizerTitle.textContent = data.fertilizerTitle;

    fertilizerText.textContent = data.fertilizerText;

    /* AI Insights */

    cropInsight.textContent = data.cropInsight;

    climateInsight.textContent = data.climateInsight;

    aiRecommendation.textContent = data.recommendation;

    /* Score */

    healthScore.textContent = data.healthScore;

    summaryText.textContent = data.summary;

    confidencePercent.textContent = data.suitability + "%";

    /* Progress Animation */

    confidenceBar.style.width = "0%";

    setTimeout(()=>{

        confidenceBar.style.width = data.suitability + "%";

    },150);

    predictionCard.classList.add("fade-in");

}
/*====================================================
    AGRIVISION AI
    Crop Recommendation
    crop.js
    Section 4/5
====================================================*/

/*=========================================
    SAVE HISTORY
=========================================*/

function saveHistory(data){

    recommendationHistory.unshift({

        crop:data.crop,

        suitability:data.suitability,

        season:data.season,

        yield:data.yield,

        time:new Date().toLocaleString()

    });

    if(recommendationHistory.length>5){

        recommendationHistory.pop();

    }

    renderHistory();

}

/*=========================================
    RENDER HISTORY
=========================================*/

function renderHistory(){

    const historyList=document.getElementById("historyList");

    if(!historyList) return;

    historyList.innerHTML="";

    if(recommendationHistory.length===0){

        historyList.innerHTML=`

        <div class="history-empty">

            <i class="fa-solid fa-clock-rotate-left"></i>

            <p>No recommendation history available.</p>

        </div>

        `;

        return;

    }

    recommendationHistory.forEach(item=>{

        historyList.innerHTML+=`

        <div class="history-item">

            <div class="history-left">

                <h4>${item.crop}</h4>

                <p>${item.season}</p>

                <small>${item.time}</small>

            </div>

            <div class="history-right">

                ${item.suitability}%

            </div>

        </div>

        `;

    });

}

/*=========================================
    DOWNLOAD REPORT
=========================================*/

const downloadBtn=document.getElementById("downloadBtn");

if(downloadBtn){

downloadBtn.addEventListener("click",()=>{

const report=`

==============================

AGRIVISION AI CROP REPORT

==============================

Recommended Crop : ${cropName.textContent}

Scientific Name : ${cropScientific.textContent}

Suitability : ${suitabilityValue.textContent}

Expected Yield : ${yieldValue.textContent}

Water Requirement : ${waterValue.textContent}

Season : ${seasonValue.textContent}

Fertilizer :

${fertilizerTitle.textContent}

${fertilizerText.textContent}

Suitability Score :

${healthScore.textContent}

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

a.download="AgriVision_Crop_Report.txt";

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

URL.revokeObjectURL(url);

showToast("Report Downloaded Successfully");

});

}

/*=========================================
    RESET FORM
=========================================*/

resetBtn.addEventListener("click",()=>{

cropForm.reset();

predictionCard.classList.add("hidden");

aiLoader.classList.add("hidden");

confidenceBar.style.width="0%";

confidencePercent.textContent="0%";

cropName.textContent="Recommended Crop";

cropScientific.textContent="Scientific Name";

suitabilityValue.textContent="0%";

yieldValue.textContent="0 Ton/Ha";

waterValue.textContent="Low";

seasonValue.textContent="Unknown";

detailCrop.textContent="Unknown";

detailScientific.textContent="-";

detailSeason.textContent="Unknown";

detailYield.textContent="0 Ton/Ha";

fertilizerTitle.textContent="Balanced Fertilizer";

fertilizerText.textContent="AI fertilizer recommendation will appear after crop prediction.";

cropInsight.textContent="AI recommended crop will appear here.";

climateInsight.textContent="Climate suitability will appear here.";

aiRecommendation.textContent="Smart farming recommendation will appear here.";

healthScore.textContent="100%";

summaryText.textContent="Enter soil nutrients and weather conditions to receive a complete AI-generated crop recommendation, fertilizer advice, irrigation guidance, and farming suggestions.";

showToast("Form Reset Successfully");

});
/*====================================================
    AGRIVISION AI
    Crop Recommendation
    crop.js
    Section 5/5
====================================================*/

/*=========================================
    TOAST MESSAGE
=========================================*/

function showToast(message){

    if(!toast) return;

    toastMessage.textContent = message;

    toast.classList.remove("hidden");

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.classList.add("hidden");

        },300);

    },2500);

}

/*=========================================
    PAGE LOADER
=========================================*/

const pageLoader = document.getElementById("pageLoader");

window.addEventListener("load",()=>{

    if(!pageLoader) return;

    pageLoader.classList.remove("hidden");

    setTimeout(()=>{

        pageLoader.classList.add("hidden");

    },800);

});

/*=========================================
    KEYBOARD SHORTCUTS
=========================================*/

document.addEventListener("keydown",(e)=>{

    /* Ctrl + Enter = Recommend */

    if(e.ctrlKey && e.key==="Enter"){

        e.preventDefault();

        cropForm.requestSubmit();

    }

    /* Ctrl + R = Reset */

    if(e.ctrlKey && e.key.toLowerCase()==="r"){

        e.preventDefault();

        resetBtn.click();

    }

});

/*=========================================
    INPUT VALIDATION
=========================================*/

const numericInputs = [

    nitrogen,
    phosphorus,
    potassium,
    temperature,
    humidity,
    ph,
    rainfall

];

numericInputs.forEach(input=>{

    input.addEventListener("input",()=>{

        if(Number(input.value)<0){

            input.value=0;

        }

    });

});

/*=========================================
    INITIALIZE
=========================================*/

renderHistory();

console.log("🌾 AgriVision Crop Recommendation Loaded Successfully");

/*====================================================
    END OF FILE
====================================================*/