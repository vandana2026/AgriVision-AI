/*====================================================
    AGRIVISION AI
    Weed Detection
    weed.js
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

const weedName = document.getElementById("weedName");
const weedScientific = document.getElementById("weedScientific");

const confidenceValue = document.getElementById("confidenceValue");
const confidencePercent = document.getElementById("confidencePercent");
const confidenceBar = document.getElementById("confidenceBar");

const severityValue = document.getElementById("severityValue");
const riskValue = document.getElementById("riskValue");
const herbicideValue = document.getElementById("herbicideValue");

/*=========================================
    DETAILS
=========================================*/

const detailName = document.getElementById("detailName");
const detailScientific = document.getElementById("detailScientific");
const detailSeverity = document.getElementById("detailSeverity");
const detailConfidence = document.getElementById("detailConfidence");

const herbicideName = document.getElementById("herbicideName");
const herbicideDescription = document.getElementById("herbicideDescription");

const treatmentText = document.getElementById("treatmentText");

const fieldObservation = document.getElementById("fieldObservation");
const riskAnalysis = document.getElementById("riskAnalysis");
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
    FILE SELECT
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
    Weed Detection
    weed.js
    Section 2/5
====================================================*/

/*=========================================
    ANALYZE BUTTON
=========================================*/

analyzeBtn.addEventListener("click", () => {

    if (!selectedFile) {

        showToast("Please upload an image first.");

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
    DEMO AI DATA
=========================================*/

function generatePrediction() {

    const weeds = [

        {

            name: "Parthenium Weed",

            scientific: "Parthenium hysterophorus",

            confidence: 97,

            severity: "High",

            risk: "Critical",

            herbicide: "Glyphosate",

            herbicideInfo:
                "Apply Glyphosate (41% SL) at the recommended dosage during early growth stage.",

            treatment:
                "Remove weeds before flowering and spray Glyphosate carefully to avoid damaging nearby crops.",

            observation:
                "Dense weed infestation detected in multiple areas of the field.",

            recommendation:
                "Immediate weed control is recommended to avoid yield loss."

        },

        {

            name: "Barnyard Grass",

            scientific: "Echinochloa crus-galli",

            confidence: 95,

            severity: "Medium",

            risk: "Moderate",

            herbicide: "Pendimethalin",

            herbicideInfo:
                "Use Pendimethalin as a pre-emergence herbicide.",

            treatment:
                "Maintain proper field sanitation and remove young weeds manually when possible.",

            observation:
                "Scattered weed growth observed.",

            recommendation:
                "Monitor the field regularly after irrigation."

        },

        {

            name: "Wild Oats",

            scientific: "Avena fatua",

            confidence: 92,

            severity: "Low",

            risk: "Low",

            herbicide: "Clodinafop",

            herbicideInfo:
                "Spray Clodinafop during active weed growth.",

            treatment:
                "Use crop rotation and timely herbicide application.",

            observation:
                "Light weed presence detected.",

            recommendation:
                "No immediate action required. Continue monitoring."

        }

    ];

    return weeds[Math.floor(Math.random() * weeds.length)];

}
/*====================================================
    AGRIVISION AI
    Weed Detection
    weed.js
    Section 3/5
====================================================*/

/*=========================================
    UPDATE PREDICTION UI
=========================================*/

function updatePrediction(data){

    /* Main Result */

    weedName.textContent = data.name;

    weedScientific.textContent = data.scientific;

    confidenceValue.textContent = data.confidence + "%";

    confidencePercent.textContent = data.confidence + "%";

    severityValue.textContent = data.severity;

    riskValue.textContent = data.risk;

    herbicideValue.textContent = data.herbicide;

    /* Details */

    detailName.textContent = data.name;

    detailScientific.textContent = data.scientific;

    detailSeverity.textContent = data.severity;

    detailConfidence.textContent = data.confidence + "%";

    /* Herbicide */

    herbicideName.textContent = data.herbicide;

    herbicideDescription.textContent = data.herbicideInfo;

    /* Treatment */

    treatmentText.textContent = data.treatment;

    /* AI Insights */

    fieldObservation.textContent = data.observation;

    riskAnalysis.textContent =
        "AI Risk Level : " + data.risk;

    aiRecommendation.textContent =
        data.recommendation;

    /* Animate Progress */

    confidenceBar.style.width = "0%";

    setTimeout(() => {

        confidenceBar.style.width =
            data.confidence + "%";

    },150);

    /* Severity Badge */

    severityValue.className = "";

    if(data.severity === "High"){

        severityValue.classList.add("badge-danger");

    }

    else if(data.severity === "Medium"){

        severityValue.classList.add("badge-warning");

    }

    else{

        severityValue.classList.add("badge-success");

    }

    /* Risk Badge */

    riskValue.className = "";

    if(data.risk === "Critical"){

        riskValue.classList.add("badge-danger");

    }

    else if(data.risk === "Moderate"){

        riskValue.classList.add("badge-warning");

    }

    else{

        riskValue.classList.add("badge-success");

    }

    predictionCard.classList.add("fade-in");

}
/*====================================================
    AGRIVISION AI
    Weed Detection
    weed.js
    Section 4/5
====================================================*/

/*=========================================
    SAVE HISTORY
=========================================*/

function saveHistory(data){

    predictionHistory.unshift({

        weed:data.name,

        confidence:data.confidence,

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

                <h4>${item.weed}</h4>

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

const downloadBtn=document.getElementById("downloadBtn");

if(downloadBtn){

downloadBtn.addEventListener("click",()=>{

    const report=`

==============================

AGRIVISION AI REPORT

==============================

Weed Name : ${weedName.textContent}

Scientific Name : ${weedScientific.textContent}

Confidence : ${confidenceValue.textContent}

Severity : ${severityValue.textContent}

Risk Level : ${riskValue.textContent}

Recommended Herbicide :

${herbicideValue.textContent}

Generated :

${new Date().toLocaleString()}

`;

    const blob=new Blob([report],{

        type:"text/plain"

    });

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;

    a.download="AgriVision_Weed_Report.txt";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);

    showToast("Report Downloaded");

});

}

/*=========================================
    RESET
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

    const placeholder=uploadBox.querySelector(".image-placeholder");

    if(placeholder){

        placeholder.style.display="block";

    }

    showToast("Form Reset Successfully");

});
/*====================================================
    AGRIVISION AI
    Weed Detection
    weed.js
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

        showToast("Only JPG, PNG or WEBP images are allowed.");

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

console.log(
"🌱 AgriVision Weed Detection Loaded Successfully"
);

/*====================================================
    END OF FILE
====================================================*/