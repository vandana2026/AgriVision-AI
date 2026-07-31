/*====================================================
    AGRIVISION AI
    Disease Detection
    disease.js
    Section 1/5
====================================================*/

"use strict";

/*=========================================
    ELEMENTS
=========================================*/

const imageInput = document.getElementById("imageInput");

const uploadBox = document.getElementById("uploadBox");

const previewImage = document.getElementById("previewImage");

const browseBtn = document.getElementById("browseBtn");

const cameraBtn = document.getElementById("cameraBtn");

const analyzeBtn = document.getElementById("analyzeBtn");

const resetBtn = document.getElementById("resetBtn");

const fileName = document.getElementById("fileName");

const fileSize = document.getElementById("fileSize");

const fileType = document.getElementById("fileType");

/*=========================================
    GLOBAL VARIABLES
=========================================*/

let selectedFile = null;

/*=========================================
    OPEN FILE PICKER
=========================================*/

if (browseBtn) {

    browseBtn.addEventListener("click", () => {

        imageInput.click();

    });

}

if (cameraBtn) {

    cameraBtn.addEventListener("click", () => {

        imageInput.setAttribute("capture", "environment");

        imageInput.click();

    });

}

/*=========================================
    FILE SELECT
=========================================*/

if (imageInput) {

    imageInput.addEventListener("change", (event) => {

        const file = event.target.files[0];

        if (!file) return;

        loadImage(file);

    });

}

/*=========================================
    LOAD IMAGE
=========================================*/

function loadImage(file) {

    selectedFile = file;

    fileName.textContent = file.name;

    fileSize.textContent =
        (file.size / 1024 / 1024).toFixed(2) + " MB";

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

if (uploadBox) {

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

        const file = e.dataTransfer.files[0];

        if (!file) return;

        imageInput.files = e.dataTransfer.files;

        loadImage(file);

    });

}

/*=========================================
    IMAGE VALIDATION
=========================================*/

function validateImage() {

    if (!selectedFile) {

        alert("Please select an image first.");

        return false;

    }

    if (!selectedFile.type.startsWith("image/")) {

        alert("Please upload a valid image.");

        return false;

    }

    return true;

}
/*====================================================
    Disease Detection
    disease.js
    Section 2/5
====================================================*/

/*=========================================
    RESULT ELEMENTS
=========================================*/

const aiLoader = document.getElementById("aiLoader");

const predictionCard = document.getElementById("predictionCard");

const diseaseName = document.getElementById("diseaseName");

const confidenceValue = document.getElementById("confidenceValue");

const confidenceValue2 = document.getElementById("confidenceValue2");

const confidenceBar = document.getElementById("confidenceBar");

const severityValue = document.getElementById("severityValue");

const medicineValue = document.getElementById("medicineValue");

const treatmentValue = document.getElementById("treatmentValue");

const detailDisease = document.getElementById("detailDisease");

const detailSeverity = document.getElementById("detailSeverity");

const detailConfidence = document.getElementById("detailConfidence");

const riskLevel = document.getElementById("riskLevel");

const detailMedicine = document.getElementById("detailMedicine");

const medicineDescription = document.getElementById("medicineDescription");

const detailTreatment = document.getElementById("detailTreatment");

/*=========================================
    SAMPLE AI DATA
=========================================*/

const diseaseDatabase = [

{
name:"Healthy Leaf",
confidence:99,
severity:"Healthy",
risk:"Very Low",
medicine:"Not Required",
description:"Your crop looks healthy. Continue regular monitoring.",
treatment:"Maintain proper irrigation and balanced fertilizer."
},

{
name:"Leaf Blight",
confidence:96,
severity:"High",
risk:"High",
medicine:"Mancozeb",
description:"Use Mancozeb fungicide as recommended.",
treatment:"Remove infected leaves and spray fungicide every 7 days."
},

{
name:"Powdery Mildew",
confidence:94,
severity:"Medium",
risk:"Medium",
medicine:"Sulfur Spray",
description:"Apply sulfur based fungicide.",
treatment:"Improve air circulation and avoid excess moisture."
},

{
name:"Bacterial Spot",
confidence:92,
severity:"Medium",
risk:"Medium",
medicine:"Copper Fungicide",
description:"Copper based treatment recommended.",
treatment:"Avoid overhead watering and destroy infected leaves."
},

{
name:"Early Blight",
confidence:95,
severity:"High",
risk:"High",
medicine:"Chlorothalonil",
description:"Use recommended fungicide immediately.",
treatment:"Rotate crops and remove infected plant debris."
}

];

/*=========================================
    ANALYZE BUTTON
=========================================*/

if(analyzeBtn){

analyzeBtn.addEventListener("click",()=>{

if(!validateImage()) return;

startAnalysis();

});

}

/*=========================================
    START AI ANALYSIS
=========================================*/

function startAnalysis(){

predictionCard.classList.add("hidden");

aiLoader.classList.remove("hidden");

analyzeBtn.disabled=true;

setTimeout(()=>{

aiLoader.classList.add("hidden");

predictionCard.classList.remove("hidden");

const result=getRandomPrediction();

showPrediction(result);

analyzeBtn.disabled=false;

},2500);

}

/*=========================================
    RANDOM AI RESULT
=========================================*/

function getRandomPrediction(){

const index=Math.floor(

Math.random()*diseaseDatabase.length

);

return diseaseDatabase[index];

}
/*====================================================
    Disease Detection
    disease.js
    Section 3/5
====================================================*/

/*=========================================
    SHOW AI PREDICTION
=========================================*/

function showPrediction(data){

    // Main Result
    diseaseName.textContent = data.name;

    confidenceValue.textContent = data.confidence + "%";

    confidenceValue2.textContent = data.confidence + "%";

    severityValue.textContent = data.severity;

    medicineValue.textContent = data.medicine;

    treatmentValue.textContent = data.treatment;

    // Details
    detailDisease.textContent = data.name;

    detailSeverity.textContent = data.severity;

    detailConfidence.textContent = data.confidence + "%";

    riskLevel.textContent = data.risk;

    detailMedicine.textContent = data.medicine;

    medicineDescription.textContent = data.description;

    detailTreatment.textContent = data.treatment;

    // Confidence Animation
    animateProgress(data.confidence);

    // Severity Color
    updateSeverityColor(data.severity);

    // Save History
    savePrediction(data);

}

/*=========================================
    PROGRESS BAR
=========================================*/

function animateProgress(percent){

    confidenceBar.style.width = "0%";

    let value = 0;

    const timer = setInterval(()=>{

        value++;

        confidenceBar.style.width = value + "%";

        if(value >= percent){

            clearInterval(timer);

        }

    },15);

}

/*=========================================
    SEVERITY BADGE
=========================================*/

function updateSeverityColor(level){

    severityValue.className = "";

    switch(level){

        case "Healthy":

            severityValue.classList.add("badge-success");

            break;

        case "Low":

            severityValue.classList.add("badge-info");

            break;

        case "Medium":

            severityValue.classList.add("badge-warning");

            break;

        case "High":

            severityValue.classList.add("badge-danger");

            break;

        default:

            severityValue.classList.add("badge-info");

    }

}

/*=========================================
    HISTORY STORAGE
=========================================*/

let predictionHistory = [];

function savePrediction(result){

    predictionHistory.unshift({

        disease: result.name,

        confidence: result.confidence,

        date: new Date().toLocaleString()

    });

    if(predictionHistory.length > 10){

        predictionHistory.pop();

    }

    renderHistory();

}
/*====================================================
    Disease Detection
    disease.js
    Section 4/5
====================================================*/

/*=========================================
    HISTORY RENDER
=========================================*/

const historyList = document.getElementById("historyList");

function renderHistory() {

    if (!historyList) return;

    historyList.innerHTML = "";

    if (predictionHistory.length === 0) {

        historyList.innerHTML = `
            <div class="history-empty">
                No Prediction History
            </div>
        `;

        return;

    }

    predictionHistory.forEach((item) => {

        const div = document.createElement("div");

        div.className = "history-item";

        div.innerHTML = `

            <div class="history-left">

                <h4>${item.disease}</h4>

                <p>${item.date}</p>

            </div>

            <div class="history-right">

                ${item.confidence}%

            </div>

        `;

        historyList.appendChild(div);

    });

}

/*=========================================
    DOWNLOAD REPORT
=========================================*/

const downloadBtn = document.getElementById("downloadBtn");

if (downloadBtn) {

    downloadBtn.addEventListener("click", () => {

        const report = `

===============================
 AGRIVISION AI REPORT
===============================

Disease :
${diseaseName.textContent}

Confidence :
${confidenceValue.textContent}

Severity :
${severityValue.textContent}

Medicine :
${medicineValue.textContent}

Treatment :
${treatmentValue.textContent}

Generated :
${new Date().toLocaleString()}

===============================
        `;

        const blob = new Blob(

            [report],

            {

                type: "text/plain"

            }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "AgriVision_Report.txt";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        showToast("Report Downloaded Successfully");

    });

}

/*=========================================
    RESET
=========================================*/

if (resetBtn) {

    resetBtn.addEventListener("click", resetPage);

}

function resetPage() {

    selectedFile = null;

    imageInput.value = "";

    previewImage.src = "";

    previewImage.style.display = "none";

    const placeholder = uploadBox.querySelector(".image-placeholder");

    if (placeholder) {

        placeholder.style.display = "block";

    }

    fileName.textContent = "No File";

    fileSize.textContent = "0 MB";

    fileType.textContent = "-";

    predictionCard.classList.add("hidden");

    aiLoader.classList.add("hidden");

    confidenceBar.style.width = "0%";

    showToast("Page Reset Successfully");

}