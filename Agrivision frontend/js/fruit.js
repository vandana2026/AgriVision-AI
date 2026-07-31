/*====================================================
    AGRIVISION AI
    Fruit Disease Detection
    fruit.js
    Section 1/5
====================================================*/

/*=========================================
    ELEMENTS
=========================================*/

const uploadBox = document.getElementById("uploadBox");
const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");

const browseBtn = document.getElementById("browseBtn");
const cameraBtn = document.getElementById("cameraBtn");

const analyzeBtn = document.getElementById("analyzeBtn");
const resetBtn = document.getElementById("resetBtn");

const aiLoader = document.getElementById("aiLoader");
const predictionCard = document.getElementById("predictionCard");

const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");
const fileType = document.getElementById("fileType");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

/*=========================================
    RESULT ELEMENTS
=========================================*/

const fruitName = document.getElementById("fruitName");
const fruitScientific = document.getElementById("fruitScientific");

const diseaseName = document.getElementById("diseaseName");
const confidenceValue = document.getElementById("confidenceValue");
const confidencePercent = document.getElementById("confidencePercent");
const confidenceBar = document.getElementById("confidenceBar");

const severityValue = document.getElementById("severityValue");
const statusValue = document.getElementById("statusValue");

/*=========================================
    DETAILS
=========================================*/

const detailFruit = document.getElementById("detailFruit");
const detailScientific = document.getElementById("detailScientific");
const detailDisease = document.getElementById("detailDisease");
const detailConfidence = document.getElementById("detailConfidence");

/*=========================================
    TREATMENT
=========================================*/

const treatmentTitle = document.getElementById("treatmentTitle");
const treatmentText = document.getElementById("treatmentText");

/*=========================================
    AI INSIGHTS
=========================================*/

const diseaseInsight = document.getElementById("diseaseInsight");
const riskInsight = document.getElementById("riskInsight");
const aiRecommendation = document.getElementById("aiRecommendation");

const healthScore = document.getElementById("healthScore");
const summaryText = document.getElementById("summaryText");

/*=========================================
    VARIABLES
=========================================*/

let selectedFile = null;
let predictionHistory = [];

/*=========================================
    BROWSE IMAGE
=========================================*/

browseBtn.addEventListener("click", () => {

    imageInput.click();

});

/*=========================================
    CAMERA
=========================================*/

cameraBtn.addEventListener("click", () => {

    imageInput.setAttribute("capture", "environment");

    imageInput.click();

});

/*=========================================
    IMAGE SELECT
=========================================*/

imageInput.addEventListener("change", (event) => {

    if (!event.target.files.length) return;

    loadImage(event.target.files[0]);

});

/*=========================================
    LOAD IMAGE
=========================================*/

function loadImage(file) {

    selectedFile = file;

    fileName.textContent = file.name;

    fileSize.textContent =
        (file.size / (1024 * 1024)).toFixed(2) + " MB";

    fileType.textContent = file.type;

    const reader = new FileReader();

    reader.onload = function (e) {

        previewImage.src = e.target.result;

        previewImage.style.display = "block";

        const placeholder =
            uploadBox.querySelector(".image-placeholder");

        if (placeholder) {

            placeholder.style.display = "none";

        }

    };

    reader.readAsDataURL(file);

}

/*=========================================
    DRAG & DROP
=========================================*/

uploadBox.addEventListener("dragover", (e) => {

    e.preventDefault();

    uploadBox.classList.add("dragging");

});

uploadBox.addEventListener("dragleave", () => {

    uploadBox.classList.remove("dragging");

});

uploadBox.addEventListener("drop", (e) => {

    e.preventDefault();

    uploadBox.classList.remove("dragging");

    if (!e.dataTransfer.files.length) return;

    loadImage(e.dataTransfer.files[0]);

});
/*====================================================
    AGRIVISION AI
    Fruit Disease Detection
    fruit.js
    Section 2/5
====================================================*/

/*=========================================
    ANALYZE BUTTON
=========================================*/

analyzeBtn.addEventListener("click", () => {

    if (!selectedFile) {

        showToast("Please upload a fruit image first.");

        return;

    }

    startPrediction();

});

/*=========================================
    START AI PREDICTION
=========================================*/

function startPrediction() {

    predictionCard.classList.add("hidden");

    aiLoader.classList.remove("hidden");

    setTimeout(() => {

        aiLoader.classList.add("hidden");

        predictionCard.classList.remove("hidden");

        const result = generatePrediction();

        updatePrediction(result);

        saveHistory(result);

    }, 2500);

}

/*=========================================
    DEMO AI DATASET
=========================================*/

function generatePrediction() {

    const fruits = [

        {

            fruit: "Apple",

            scientific: "Malus domestica",

            disease: "Apple Scab",

            confidence: 98,

            severity: "Medium",

            status: "Diseased",

            treatmentTitle: "Fungicide Required",

            treatmentText:
            "Spray Mancozeb or Captan every 7–10 days and remove infected leaves.",

            diseaseInsight:
            "Typical dark olive lesions detected on leaves and fruit.",

            riskInsight:
            "Disease spread risk is moderate under humid conditions.",

            recommendation:
            "Start treatment immediately to prevent further spread.",

            healthScore: "74%",

            summary:
            "Apple Scab detected with medium severity. Early fungicide application is recommended."

        },

        {

            fruit: "Tomato",

            scientific: "Solanum lycopersicum",

            disease: "Healthy",

            confidence: 99,

            severity: "Low",

            status: "Healthy",

            treatmentTitle: "No Treatment Needed",

            treatmentText:
            "The fruit appears healthy. Continue proper irrigation and nutrition.",

            diseaseInsight:
            "No disease symptoms detected.",

            riskInsight:
            "Very low disease risk.",

            recommendation:
            "Maintain current crop management practices.",

            healthScore: "99%",

            summary:
            "Healthy tomato detected with excellent quality."

        },

        {

            fruit: "Mango",

            scientific: "Mangifera indica",

            disease: "Anthracnose",

            confidence: 96,

            severity: "High",

            status: "Diseased",

            treatmentTitle: "Copper Fungicide",

            treatmentText:
            "Apply copper-based fungicide and remove infected fruits immediately.",

            diseaseInsight:
            "Black sunken lesions indicate Anthracnose infection.",

            riskInsight:
            "High disease spread during rainy weather.",

            recommendation:
            "Immediate treatment is strongly recommended.",

            healthScore: "42%",

            summary:
            "Severe Anthracnose infection detected."

        },

        {

            fruit: "Grape",

            scientific: "Vitis vinifera",

            disease: "Powdery Mildew",

            confidence: 95,

            severity: "Medium",

            status: "Diseased",

            treatmentTitle: "Sulfur Spray",

            treatmentText:
            "Apply sulfur fungicide and improve air circulation around vines.",

            diseaseInsight:
            "White powder-like fungal growth detected.",

            riskInsight:
            "Moderate infection with possible spread.",

            recommendation:
            "Monitor vineyard and repeat treatment after one week.",

            healthScore: "68%",

            summary:
            "Powdery Mildew detected with moderate severity."

        }

    ];

    return fruits[
        Math.floor(Math.random() * fruits.length)
    ];

}
/*====================================================
    AGRIVISION AI
    Fruit Disease Detection
    fruit.js
    Section 3/5
====================================================*/

/*=========================================
    UPDATE PREDICTION UI
=========================================*/

function updatePrediction(data){

    /* Main Result */

    fruitName.textContent = data.fruit;

    fruitScientific.textContent = data.scientific;

    diseaseName.textContent = data.disease;

    confidenceValue.textContent = data.confidence + "%";

    confidencePercent.textContent = data.confidence + "%";

    severityValue.textContent = data.severity;

    statusValue.textContent = data.status;

    /* Details */

    detailFruit.textContent = data.fruit;

    detailScientific.textContent = data.scientific;

    detailDisease.textContent = data.disease;

    detailConfidence.textContent = data.confidence + "%";

    /* Treatment */

    treatmentTitle.textContent = data.treatmentTitle;

    treatmentText.textContent = data.treatmentText;

    /* AI Insights */

    diseaseInsight.textContent = data.diseaseInsight;

    riskInsight.textContent = data.riskInsight;

    aiRecommendation.textContent = data.recommendation;

    /* Health Score */

    healthScore.textContent = data.healthScore;

    summaryText.textContent = data.summary;

    /* Confidence Animation */

    confidenceBar.style.width = "0%";

    setTimeout(() => {

        confidenceBar.style.width = data.confidence + "%";

    },150);

    /* Status Badge */

    statusValue.className = "";

    if(data.status === "Healthy"){

        statusValue.classList.add("badge-healthy");

    }else{

        statusValue.classList.add("badge-high");

    }

    /* Severity Badge */

    severityValue.className = "";

    switch(data.severity){

        case "Low":

            severityValue.classList.add("badge-low");

            break;

        case "Medium":

            severityValue.classList.add("badge-medium");

            break;

        case "High":

            severityValue.classList.add("badge-high");

            break;

        default:

            severityValue.classList.add("badge-low");

    }

    predictionCard.classList.add("fade-in");

}
/*====================================================
    AGRIVISION AI
    Fruit Disease Detection
    fruit.js
    Section 4/5
====================================================*/

/*=========================================
    SAVE HISTORY
=========================================*/

function saveHistory(data){

    predictionHistory.unshift({

        fruit:data.fruit,

        disease:data.disease,

        confidence:data.confidence,

        severity:data.severity,

        time:new Date().toLocaleString()

    });

    if(predictionHistory.length>5){

        predictionHistory.pop();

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

    if(predictionHistory.length===0){

        historyList.innerHTML=`

        <div class="history-empty">

            <i class="fa-solid fa-clock-rotate-left"></i>

            <p>No detection history available.</p>

        </div>

        `;

        return;

    }

    predictionHistory.forEach(item=>{

        historyList.innerHTML+=`

        <div class="history-item">

            <div class="history-left">

                <h4>${item.fruit}</h4>

                <p>${item.disease}</p>

                <small>${item.time}</small>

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

const downloadBtn=document.getElementById("downloadBtn");

if(downloadBtn){

downloadBtn.addEventListener("click",()=>{

const report=`

==============================

AGRIVISION AI REPORT

==============================

Fruit : ${fruitName.textContent}

Scientific Name : ${fruitScientific.textContent}

Disease : ${diseaseName.textContent}

Confidence : ${confidenceValue.textContent}

Severity : ${severityValue.textContent}

Status : ${statusValue.textContent}

Treatment :

${treatmentTitle.textContent}

${treatmentText.textContent}

Health Score :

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

a.download="AgriVision_Fruit_Report.txt";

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

selectedFile=null;

imageInput.value="";

previewImage.src="";

previewImage.style.display="none";

predictionCard.classList.add("hidden");

aiLoader.classList.add("hidden");

confidenceBar.style.width="0%";

fileName.textContent="No File";

fileSize.textContent="0 MB";

fileType.textContent="-";

healthScore.textContent="100%";

summaryText.textContent=
"Upload a fruit image to receive a complete AI-generated disease summary, treatment suggestions, and preventive measures.";

const placeholder=uploadBox.querySelector(".image-placeholder");

if(placeholder){

placeholder.style.display="block";

}

showToast("Form Reset Successfully");

});
/*====================================================
    AGRIVISION AI
    Fruit Disease Detection
    fruit.js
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

    /* Ctrl + O = Browse */

    if(e.ctrlKey && e.key.toLowerCase()==="o"){

        e.preventDefault();

        imageInput.click();

    }

    /* Ctrl + R = Reset */

    if(e.ctrlKey && e.key.toLowerCase()==="r"){

        e.preventDefault();

        resetBtn.click();

    }

});

/*=========================================
    IMAGE VALIDATION
=========================================*/

imageInput.addEventListener("change",(e)=>{

    const file = e.target.files[0];

    if(!file) return;

    const validTypes = [

        "image/jpeg",

        "image/png",

        "image/jpg",

        "image/webp"

    ];

    if(!validTypes.includes(file.type)){

        showToast("Only JPG, PNG and WEBP images are allowed.");

        imageInput.value="";

        return;

    }

    if(file.size > 10 * 1024 * 1024){

        showToast("Maximum file size is 10 MB.");

        imageInput.value="";

        return;

    }

});

/*=========================================
    INITIALIZE
=========================================*/

renderHistory();

console.log("🍎 AgriVision Fruit Disease Detection Loaded Successfully");

/*====================================================
    END OF FILE
====================================================*/