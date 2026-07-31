/*====================================================
    AGRIVISION AI
    Vegetable Detection
    vegetable.js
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

const vegetableName = document.getElementById("vegetableName");
const vegetableScientific = document.getElementById("vegetableScientific");

const confidenceValue = document.getElementById("confidenceValue");
const confidencePercent = document.getElementById("confidencePercent");
const confidenceBar = document.getElementById("confidenceBar");

const freshnessValue = document.getElementById("freshnessValue");
const qualityValue = document.getElementById("qualityValue");
const categoryValue = document.getElementById("categoryValue");

/*=========================================
    DETAILS
=========================================*/

const detailName = document.getElementById("detailName");
const detailScientific = document.getElementById("detailScientific");
const detailFreshness = document.getElementById("detailFreshness");
const detailConfidence = document.getElementById("detailConfidence");

/*=========================================
    NUTRITION
=========================================*/

const caloriesValue = document.getElementById("caloriesValue");
const proteinValue = document.getElementById("proteinValue");
const fiberValue = document.getElementById("fiberValue");
const vitaminValue = document.getElementById("vitaminValue");

/*=========================================
    STORAGE & AI
=========================================*/

const storageTitle = document.getElementById("storageTitle");
const storageText = document.getElementById("storageText");

const freshnessInsight = document.getElementById("freshnessInsight");
const qualityInsight = document.getElementById("qualityInsight");
const aiRecommendation = document.getElementById("aiRecommendation");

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
    Vegetable Detection
    vegetable.js
    Section 2/5
====================================================*/

/*=========================================
    ANALYZE BUTTON
=========================================*/

analyzeBtn.addEventListener("click", () => {

    if (!selectedFile) {

        showToast("Please upload a vegetable image first.");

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

    const vegetables = [

        {

            name: "Tomato",

            scientific: "Solanum lycopersicum",

            confidence: 98,

            freshness: "Fresh",

            quality: "Premium",

            category: "Fruit Vegetable",

            calories: "18 kcal",

            protein: "0.9 g",

            fiber: "1.2 g",

            vitamin: "Vitamin C",

            storageTitle: "Cool & Dry Place",

            storageText:
                "Store at room temperature until ripe. Refrigerate only after ripening.",

            freshnessInsight:
                "Excellent freshness detected with bright natural color.",

            qualityInsight:
                "Premium quality suitable for market sale.",

            recommendation:
                "Best consumed within 3–5 days."

        },

        {

            name: "Carrot",

            scientific: "Daucus carota",

            confidence: 96,

            freshness: "Fresh",

            quality: "Good",

            category: "Root Vegetable",

            calories: "41 kcal",

            protein: "0.9 g",

            fiber: "2.8 g",

            vitamin: "Vitamin A",

            storageTitle: "Refrigerator",

            storageText:
                "Store in the refrigerator inside a perforated plastic bag.",

            freshnessInsight:
                "Fresh carrot with healthy orange pigmentation.",

            qualityInsight:
                "Good market quality with minor surface defects.",

            recommendation:
                "Suitable for salads, juice, and cooking."

        },

        {

            name: "Potato",

            scientific: "Solanum tuberosum",

            confidence: 95,

            freshness: "Average",

            quality: "Average",

            category: "Tuber",

            calories: "77 kcal",

            protein: "2 g",

            fiber: "2.2 g",

            vitamin: "Vitamin B6",

            storageTitle: "Dark Storage",

            storageText:
                "Keep potatoes in a cool, dark, and dry place away from sunlight.",

            freshnessInsight:
                "Moderate freshness detected.",

            qualityInsight:
                "Average quality. Minor skin damage observed.",

            recommendation:
                "Use soon to avoid sprouting."

        },

        {

            name: "Cabbage",

            scientific: "Brassica oleracea",

            confidence: 94,

            freshness: "Fresh",

            quality: "Good",

            category: "Leafy Vegetable",

            calories: "25 kcal",

            protein: "1.3 g",

            fiber: "2.5 g",

            vitamin: "Vitamin K",

            storageTitle: "Refrigerator",

            storageText:
                "Wrap in paper and refrigerate to maintain freshness.",

            freshnessInsight:
                "Healthy green leaves detected.",

            qualityInsight:
                "Suitable for long storage.",

            recommendation:
                "Consume within one week."

        }

    ];

    return vegetables[
        Math.floor(Math.random() * vegetables.length)
    ];

}
/*====================================================
    AGRIVISION AI
    Vegetable Detection
    vegetable.js
    Section 3/5
====================================================*/

/*=========================================
    UPDATE PREDICTION UI
=========================================*/

function updatePrediction(data){

    /* Main Result */

    vegetableName.textContent = data.name;

    vegetableScientific.textContent = data.scientific;

    confidenceValue.textContent = data.confidence + "%";

    confidencePercent.textContent = data.confidence + "%";

    freshnessValue.textContent = data.freshness;

    qualityValue.textContent = data.quality;

    categoryValue.textContent = data.category;

    /* Details */

    detailName.textContent = data.name;

    detailScientific.textContent = data.scientific;

    detailFreshness.textContent = data.freshness;

    detailConfidence.textContent = data.confidence + "%";

    /* Nutrition */

    caloriesValue.textContent = data.calories;

    proteinValue.textContent = data.protein;

    fiberValue.textContent = data.fiber;

    vitaminValue.textContent = data.vitamin;

    /* Storage */

    storageTitle.textContent = data.storageTitle;

    storageText.textContent = data.storageText;

    /* AI Insights */

    freshnessInsight.textContent = data.freshnessInsight;

    qualityInsight.textContent = data.qualityInsight;

    aiRecommendation.textContent = data.recommendation;

    /* Progress Animation */

    confidenceBar.style.width = "0%";

    setTimeout(() => {

        confidenceBar.style.width = data.confidence + "%";

    }, 150);

    /* Quality Badge */

    qualityValue.className = "";

    switch(data.quality){

        case "Premium":

            qualityValue.classList.add("badge-premium");

            break;

        case "Good":

            qualityValue.classList.add("badge-good");

            break;

        case "Average":

            qualityValue.classList.add("badge-average");

            break;

        default:

            qualityValue.classList.add("badge-poor");

    }

    /* Freshness Color */

    freshnessValue.className = "";

    if(data.freshness === "Fresh"){

        freshnessValue.classList.add("badge-premium");

    }

    else if(data.freshness === "Average"){

        freshnessValue.classList.add("badge-average");

    }

    else{

        freshnessValue.classList.add("badge-poor");

    }

    predictionCard.classList.add("fade-in");

}
/*====================================================
    AGRIVISION AI
    Vegetable Detection
    vegetable.js
    Section 4/5
====================================================*/

/*=========================================
    SAVE HISTORY
=========================================*/

function saveHistory(data){

    predictionHistory.unshift({

        vegetable: data.name,

        confidence: data.confidence,

        quality: data.quality,

        time: new Date().toLocaleString()

    });

    if(predictionHistory.length > 5){

        predictionHistory.pop();

    }

    renderHistory();

}

/*=========================================
    RENDER HISTORY
=========================================*/

function renderHistory(){

    const historyList = document.getElementById("historyList");

    if(!historyList) return;

    historyList.innerHTML = "";

    if(predictionHistory.length === 0){

        historyList.innerHTML = `

        <div class="history-empty">

            <i class="fa-solid fa-clock-rotate-left"></i>

            <p>No detection history available.</p>

        </div>

        `;

        return;

    }

    predictionHistory.forEach(item=>{

        historyList.innerHTML += `

        <div class="history-item">

            <div class="history-left">

                <h4>${item.vegetable}</h4>

                <p>${item.time}</p>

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

const downloadBtn = document.getElementById("downloadBtn");

if(downloadBtn){

downloadBtn.addEventListener("click",()=>{

const report = `

==============================

AGRIVISION AI REPORT

==============================

Vegetable : ${vegetableName.textContent}

Scientific Name : ${vegetableScientific.textContent}

Confidence : ${confidenceValue.textContent}

Freshness : ${freshnessValue.textContent}

Quality : ${qualityValue.textContent}

Category : ${categoryValue.textContent}

Calories : ${caloriesValue.textContent}

Protein : ${proteinValue.textContent}

Fiber : ${fiberValue.textContent}

Vitamin : ${vitaminValue.textContent}

Storage :

${storageTitle.textContent}

${storageText.textContent}

Generated :

${new Date().toLocaleString()}

`;

const blob = new Blob([report],{

type:"text/plain"

});

const url = URL.createObjectURL(blob);

const a = document.createElement("a");

a.href = url;

a.download = "AgriVision_Vegetable_Report.txt";

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

URL.revokeObjectURL(url);

showToast("Report Downloaded Successfully");

});

}

/*=========================================
    RESET
=========================================*/

resetBtn.addEventListener("click",()=>{

selectedFile = null;

imageInput.value = "";

previewImage.src = "";

previewImage.style.display = "none";

predictionCard.classList.add("hidden");

aiLoader.classList.add("hidden");

confidenceBar.style.width = "0%";

fileName.textContent = "No File";

fileSize.textContent = "0 MB";

fileType.textContent = "-";

const placeholder = uploadBox.querySelector(".image-placeholder");

if(placeholder){

placeholder.style.display = "block";

}

showToast("Form Reset Successfully");

});
/*====================================================
    AGRIVISION AI
    Vegetable Detection
    vegetable.js
    Section 4/5
====================================================*/

/*=========================================
    SAVE HISTORY
=========================================*/

function saveHistory(data){

    predictionHistory.unshift({

        vegetable: data.name,

        confidence: data.confidence,

        quality: data.quality,

        time: new Date().toLocaleString()

    });

    if(predictionHistory.length > 5){

        predictionHistory.pop();

    }

    renderHistory();

}

/*=========================================
    RENDER HISTORY
=========================================*/

function renderHistory(){

    const historyList = document.getElementById("historyList");

    if(!historyList) return;

    historyList.innerHTML = "";

    if(predictionHistory.length === 0){

        historyList.innerHTML = `

        <div class="history-empty">

            <i class="fa-solid fa-clock-rotate-left"></i>

            <p>No detection history available.</p>

        </div>

        `;

        return;

    }

    predictionHistory.forEach(item=>{

        historyList.innerHTML += `

        <div class="history-item">

            <div class="history-left">

                <h4>${item.vegetable}</h4>

                <p>${item.time}</p>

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

const downloadBtn = document.getElementById("downloadBtn");

if(downloadBtn){

downloadBtn.addEventListener("click",()=>{

const report = `

==============================

AGRIVISION AI REPORT

==============================

Vegetable : ${vegetableName.textContent}

Scientific Name : ${vegetableScientific.textContent}

Confidence : ${confidenceValue.textContent}

Freshness : ${freshnessValue.textContent}

Quality : ${qualityValue.textContent}

Category : ${categoryValue.textContent}

Calories : ${caloriesValue.textContent}

Protein : ${proteinValue.textContent}

Fiber : ${fiberValue.textContent}

Vitamin : ${vitaminValue.textContent}

Storage :

${storageTitle.textContent}

${storageText.textContent}

Generated :

${new Date().toLocaleString()}

`;

const blob = new Blob([report],{

type:"text/plain"

});

const url = URL.createObjectURL(blob);

const a = document.createElement("a");

a.href = url;

a.download = "AgriVision_Vegetable_Report.txt";

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

URL.revokeObjectURL(url);

showToast("Report Downloaded Successfully");

});

}

/*=========================================
    RESET
=========================================*/

resetBtn.addEventListener("click",()=>{

selectedFile = null;

imageInput.value = "";

previewImage.src = "";

previewImage.style.display = "none";

predictionCard.classList.add("hidden");

aiLoader.classList.add("hidden");

confidenceBar.style.width = "0%";

fileName.textContent = "No File";

fileSize.textContent = "0 MB";

fileType.textContent = "-";

const placeholder = uploadBox.querySelector(".image-placeholder");

if(placeholder){

placeholder.style.display = "block";

}

showToast("Form Reset Successfully");

});
/*====================================================
    AGRIVISION AI
    Vegetable Detection
    vegetable.js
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

    /* Ctrl + O = Browse Image */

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

        imageInput.value = "";

        return;

    }

    if(file.size > 10 * 1024 * 1024){

        showToast("Maximum file size is 10 MB.");

        imageInput.value = "";

        return;

    }

});

/*=========================================
    INITIALIZE
=========================================*/

renderHistory();

console.log(
    "🥕 AgriVision Vegetable Detection Loaded Successfully"
);

/*====================================================
    END OF FILE
====================================================*/