const marketForm =
document.getElementById("marketForm");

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

        showToast("Market Intelligence Module Loaded");

    },1000);

});

function showToast(message){

    toastMessage.textContent = message;

    toast.classList.remove("hidden");

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

        toast.classList.add("hidden");

    },3000);

}

analyzeBtn.addEventListener("click",analyzeMarket);

function analyzeMarket(){

    const crop =
    document.getElementById("cropName").value;

    const state =
    document.getElementById("state").value;

    const district =
    document.getElementById("district").value.trim();

    const market =
    document.getElementById("market").value.trim();

    const date =
    document.getElementById("priceDate").value;

    const quantity =
    Number(document.getElementById("quantity").value);

    const grade =
    document.getElementById("grade").value;

    const marketType =
    document.getElementById("marketType").value;

    if(

        !crop ||

        !state ||

        district === "" ||

        market === "" ||

        !date ||

        !quantity ||

        !grade ||

        !marketType

    ){

        showToast("Please fill all required fields.");

        return;

    }

    aiLoader.classList.remove("hidden");

    predictionCard.classList.add("hidden");

    setTimeout(()=>{

        aiLoader.classList.add("hidden");

        predictionCard.classList.remove("hidden");

        generateMarketPrediction({

            crop,

            state,

            district,

            market,

            date,

            quantity,

            grade,

            marketType

        });

    },2500);

}

resetBtn.addEventListener("click",()=>{

    predictionCard.classList.add("hidden");

    marketForm.reset();

    showToast("Market form reset successfully.");

});
function generateMarketPrediction(data){

    let currentPrice = 0;

    let predictedPrice = 0;

    let confidence = 97;

    let marketStrength = 85;

    let marketStatus = "Strong Market";

    let recommendation = "";

    switch(data.crop){

        case "Rice":

            currentPrice = 2450;

            break;

        case "Wheat":

            currentPrice = 2320;

            break;

        case "Maize":

            currentPrice = 1980;

            break;

        case "Cotton":

            currentPrice = 7350;

            break;

        case "Soybean":

            currentPrice = 4680;

            break;

        case "Potato":

            currentPrice = 1680;

            break;

        case "Onion":

            currentPrice = 2210;

            break;

        case "Tomato":

            currentPrice = 1950;

            break;

        default:

            currentPrice = 3000;

    }

    predictedPrice =

    currentPrice +

    Math.floor(Math.random()*500);

    let bestMarket = data.market;

    let lowestPrice = currentPrice - 220;

    let averagePrice =

    Math.round(

        (currentPrice + predictedPrice)/2

    );

    let highestPrice = predictedPrice + 180;

    if(predictedPrice > currentPrice){

        marketStatus = "Bullish Market";

        recommendation =

        "Prices are expected to rise. Holding the crop for a few more days may increase profit.";

    }

    else{

        marketStatus = "Stable Market";

        recommendation =

        "Current prices are stable. Selling now is a good option.";

    }

    updateMarketResult({

        crop:data.crop,

        state:data.state,

        district:data.district,

        market:data.market,

        marketType:data.marketType,

        grade:data.grade,

        currentPrice,

        predictedPrice,

        bestMarket,

        lowestPrice,

        averagePrice,

        highestPrice,

        confidence,

        marketStrength,

        marketStatus,

        recommendation

    });

}

function updateMarketResult(result){

    document.getElementById("marketStatus").textContent =

    result.marketStatus;

    document.getElementById("selectedCrop").textContent =

    "Crop : " + result.crop;

    document.getElementById("currentPrice").textContent =

    "₹" + result.currentPrice + "/Qtl";

    document.getElementById("predictedPrice").textContent =

    "₹" + result.predictedPrice + "/Qtl";

    document.getElementById("bestMarket").textContent =

    result.bestMarket;

    document.getElementById("confidenceValue").textContent =

    result.confidence + "%";

    document.getElementById("marketStrength").textContent =

    result.marketStrength + "%";

    document.getElementById("marketProgress").style.width =

    result.marketStrength + "%";
        document.getElementById("detailCrop").textContent =

    result.crop;

    document.getElementById("detailState").textContent =

    result.state;

    document.getElementById("detailDistrict").textContent =

    result.district;

    document.getElementById("detailMarket").textContent =

    result.market;

    document.getElementById("detailMarketType").textContent =

    result.marketType;

    document.getElementById("detailGrade").textContent =

    result.grade;

    document.getElementById("recommendationTitle").textContent =

    result.marketStatus;

    document.getElementById("recommendationText").textContent =

    result.recommendation;

    document.getElementById("lowestPrice").textContent =

    "₹" + result.lowestPrice + "/Qtl";

    document.getElementById("averagePrice").textContent =

    "₹" + result.averagePrice + "/Qtl";

    document.getElementById("highestPrice").textContent =

    "₹" + result.highestPrice + "/Qtl";

    updateInsights(result);

    updateTrendTable(result);

    addMarketHistory(result);

    showToast("Market Analysis Generated Successfully");

}

function updateInsights(result){

    let trend =

    result.predictedPrice >

    result.currentPrice ?

    "Prices are expected to increase over the next few days." :

    "Prices are expected to remain stable.";

    document.getElementById("trendText").textContent =

    trend;

    let demand =

    result.marketStrength > 80 ?

    "High market demand. Good time to sell." :

    "Average demand. Monitor prices before selling.";

    document.getElementById("demandText").textContent =

    demand;

    let advice =

    "Sell your crop at " +

    result.bestMarket +

    " for better returns.";

    document.getElementById("adviceText").textContent =

    advice;

}

function updateTrendTable(result){

    const tbody =

    document.getElementById("trendTableBody");

    tbody.innerHTML = "";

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

        const price =

        result.currentPrice +

        (index*30);

        const demand =

        index > 3 ?

        "High" :

        "Medium";

        const trend =

        price >

        result.currentPrice ?

        "▲ Up" :

        "Stable";

        const row =

        document.createElement("tr");

        row.innerHTML = `

        <td>${day}</td>

        <td>₹${price}/Qtl</td>

        <td>${demand}</td>

        <td>${trend}</td>

        `;

        tbody.appendChild(row);

    });

}
function addMarketHistory(result){

    const table =

    document.getElementById("historyTable");

    const row =

    document.createElement("tr");

    row.innerHTML = `

    <td>${new Date().toLocaleDateString()}</td>

    <td>${result.crop}</td>

    <td>${result.market}</td>

    <td>₹${result.predictedPrice}/Qtl</td>

    <td>

        <span class="status success">

            Completed

        </span>

    </td>

    `;

    table.prepend(row);

    while(table.rows.length > 5){

        table.deleteRow(table.rows.length-1);

    }

}

document.getElementById("downloadBtn")

.addEventListener("click",()=>{

    if(

        document.getElementById("detailCrop")

        .textContent==="--"

    ){

        showToast(

            "Generate analysis first."

        );

        return;

    }

    const report = `

AGRIVISION AI

MARKET PRICE REPORT

--------------------------------

Crop :
${document.getElementById("detailCrop").textContent}

State :
${document.getElementById("detailState").textContent}

District :
${document.getElementById("detailDistrict").textContent}

Market :
${document.getElementById("detailMarket").textContent}

Current Price :
${document.getElementById("currentPrice").textContent}

Predicted Price :
${document.getElementById("predictedPrice").textContent}

Lowest Price :
${document.getElementById("lowestPrice").textContent}

Average Price :
${document.getElementById("averagePrice").textContent}

Highest Price :
${document.getElementById("highestPrice").textContent}

Recommendation :

${document.getElementById("recommendationText").textContent}

Generated :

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

    link.href = url;

    link.download =

    "Market_Report.txt";

    link.click();

    URL.revokeObjectURL(url);

    showToast(

        "Market report downloaded."

    );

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

        marketForm.reset();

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

    const status=

    document.getElementById("marketStatus");

    if(status){

        status.style.opacity=".6";

        setTimeout(()=>{

            status.style.opacity="1";

        },500);

    }

},10000);

const marketPreferences={

    notifications:true,

    animations:true,

    autoRefresh:true

};

localStorage.setItem(

    "marketPreferences",

    JSON.stringify(marketPreferences)

);

window.addEventListener("beforeunload",()=>{

    localStorage.setItem(

        "lastMarketVisit",

        new Date().toLocaleString()

    );

});

console.table({

    module:"Market Price Intelligence",

    version:"1.0",

    backend:"Ready",

    marketAPI:"Pending",

    aiPrediction:"Ready"

});

/*

Future Backend APIs

GET  /api/market/prices

POST /api/market/predict

GET  /api/market/history

GET  /api/market/trends

POST /api/report

*/

window.addEventListener("error",(event)=>{

    console.error(

        "Market Module Error:",

        event.message

    );

});

console.log("--------------------------------");

console.log("AgriVision AI");

console.log("Market Price Intelligence Loaded");

console.log("Frontend Version : 1.0");

console.log("Status : Running");

console.log("--------------------------------");