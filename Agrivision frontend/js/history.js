/*==================================================
 AGRIVISION
 history.js
 Part 1
 Load History + Summary + Table
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

"use strict";

/*==========================
ELEMENTS
==========================*/

const historyTable = document.getElementById("historyTable");

const historyModule = document.getElementById("historyModule");
const historyTitle = document.getElementById("historyTitle");
const historyDate = document.getElementById("historyDate");
const historyResult = document.getElementById("historyResult");
const historyRecommendation = document.getElementById("historyRecommendation");

const totalHistory = document.getElementById("totalHistory");
const todayReports = document.getElementById("todayReports");
const cropHistory = document.getElementById("cropHistory");
const marketHistory = document.getElementById("marketHistory");

const loader = document.getElementById("historyLoader");

/*==========================
FILTER ELEMENTS
==========================*/

const historyFilterForm = document.getElementById("historyFilterForm");
const moduleFilter = document.getElementById("moduleFilter");
const dateFilter = document.getElementById("dateFilter");
const searchHistory = document.getElementById("searchHistory");
const sortHistory = document.getElementById("sortHistory");

const pageNumber = document.getElementById("pageNumber");
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");

const downloadHistory = document.getElementById("downloadHistory");
const deleteHistoryBtn = document.getElementById("deleteHistory");
const clearHistoryBtn = document.getElementById("clearHistory");

/*==========================
GLOBAL VARIABLES
==========================*/

let historyData = [];
let filteredData = [];
let selectedRecord = null;

let currentPage = 1;
const rowsPerPage = 8;

/*==========================
LOAD HISTORY
==========================*/

function loadHistory() {

loader.classList.remove("hidden");

historyData = [];

loadModule(
"disease_history",
"Disease Detection",
"disease",
"disease",
"recommendation"
);

loadModule(
"weed_history",
"Weed Detection",
"weed",
"weed",
"recommendation"
);

loadModule(
"vegetable_history",
"Vegetable Detection",
"vegetable",
"vegetable",
"recommendation"
);

loadModule(
"fruit_history",
"Fruit Disease",
"disease",
"disease",
"recommendation"
);

loadModule(
"crop_history",
"Crop Recommendation",
"crop",
"crop",
"recommendation"
);

loadModule(
"fertilizer_history",
"Fertilizer",
"fertilizer",
"fertilizer",
"recommendation"
);

loadModule(
"irrigation_history",
"Irrigation",
"water",
"water",
"recommendation"
);

loadModule(
"weather_history",
"Weather",
"weather",
"weather",
"recommendation"
);

const market =
JSON.parse(localStorage.getItem("market_history")) || [];

market.forEach((item, index) => {

historyData.push({

id: 9000 + index,

module: "Market Price",

title: item.crop || "Crop",

result: item.price || "-",

recommendation:
item.prediction || "AI Market Prediction",

date:
item.date || new Date().toLocaleString(),

status: "Success"

});

});

filteredData = [...historyData];

updateSummary();

renderTable();

updatePagination();

loader.classList.add("hidden");

}

/*==========================
COMMON LOADER
==========================*/

function loadModule(
storageKey,
moduleName,
titleKey,
resultKey,
recommendKey
){

const data =
JSON.parse(localStorage.getItem(storageKey)) || [];

data.forEach((item, index)=>{

historyData.push({

id:
Date.now() + Math.floor(Math.random()*10000) + index,

module: moduleName,

title:
item[titleKey] || moduleName,

result:
item[resultKey] || "-",

recommendation:
item[recommendKey] || "AI Recommendation",

date:
item.date || new Date().toLocaleString(),

status:"Success"

});

});

}

/*==========================
SUMMARY
==========================*/

function updateSummary(){

totalHistory.textContent =
historyData.length;

cropHistory.textContent =
historyData.filter(
item => item.module==="Crop Recommendation"
).length;

marketHistory.textContent =
historyData.filter(
item => item.module==="Market Price"
).length;

const today =
new Date().toLocaleDateString();

todayReports.textContent =
historyData.filter(item=>{

return item.date.includes(today);

}).length;

}

/*==========================
TABLE
==========================*/

function renderTable(){

historyTable.innerHTML = "";

if(filteredData.length===0){

historyTable.innerHTML=`

<tr>

<td colspan="6" class="no-data">

No History Available

</td>

</tr>

`;

return;

}

const start =
(currentPage-1)*rowsPerPage;

const end =
start+rowsPerPage;

const pageData =
filteredData.slice(start,end);

pageData.forEach(item=>{

historyTable.innerHTML += `

<tr>

<td>${item.id}</td>

<td>${item.module}</td>

<td>${item.title}</td>

<td>${item.date}</td>

<td>

<span class="status-success">

${item.status}

</span>

</td>

<td>

<div class="table-actions">

<button
class="view-btn"
onclick="viewHistory(${item.id})">

<i class="fa-solid fa-eye"></i>

</button>

<button
class="delete-btn"
onclick="deleteHistory(${item.id})">

<i class="fa-solid fa-trash"></i>

</button>

<button
class="export-btn"
onclick="exportHistory(${item.id})">

<i class="fa-solid fa-download"></i>

</button>

</div>

</td>

</tr>

`;

});

}
/*==================================================
 AGRIVISION
 history.js
 Part 2
 Search + Filter + Pagination
==================================================*/

/*==========================
FILTER EVENTS
==========================*/

historyFilterForm.addEventListener("submit", function(e){
e.preventDefault();
applyFilters();
});

searchHistory.addEventListener("keyup", applyFilters);
moduleFilter.addEventListener("change", applyFilters);
dateFilter.addEventListener("change", applyFilters);
sortHistory.addEventListener("change", applyFilters);

/*==========================
APPLY FILTERS
==========================*/

function applyFilters(){

const searchValue =
searchHistory.value.toLowerCase().trim();

const moduleValue =
moduleFilter.value;

const dateValue =
dateFilter.value;

/* Reset */

filteredData = [...historyData];

/* Module */

if(moduleValue !== "all"){

filteredData = filteredData.filter(item =>
item.module === moduleValue
);

}

/* Search */

if(searchValue !== ""){

filteredData = filteredData.filter(item =>

(item.title || "")
.toLowerCase()
.includes(searchValue)

||

(item.result || "")
.toLowerCase()
.includes(searchValue)

||

(item.module || "")
.toLowerCase()
.includes(searchValue)

);

}

/* Date */

if(dateValue !== ""){

filteredData = filteredData.filter(item=>{

const d =
new Date(item.date)
.toISOString()
.split("T")[0];

return d === dateValue;

});

}

/* Sorting */

if(sortHistory.value === "Newest First"){

filteredData.sort((a,b)=>

new Date(b.date) -
new Date(a.date)

);

}else{

filteredData.sort((a,b)=>

new Date(a.date) -
new Date(b.date)

);

}

/* Reset Page */

currentPage = 1;

renderTable();

updatePagination();

}

/*==========================
PAGINATION
==========================*/

function updatePagination(){

const totalPages = Math.max(
1,
Math.ceil(
filteredData.length /
rowsPerPage
)
);

pageNumber.textContent =
`Page ${currentPage} of ${totalPages}`;

prevPage.disabled =
currentPage === 1;

nextPage.disabled =
currentPage === totalPages;

}

/*==========================
PREVIOUS
==========================*/

prevPage.addEventListener("click",()=>{

if(currentPage>1){

currentPage--;

renderTable();

updatePagination();

}

});

/*==========================
NEXT
==========================*/

nextPage.addEventListener("click",()=>{

const totalPages = Math.ceil(
filteredData.length /
rowsPerPage
);

if(currentPage < totalPages){

currentPage++;

renderTable();

updatePagination();

}

});

/*==========================
AUTO PAGINATION
==========================*/

updatePagination();

/*==========================
PART 3 STARTS BELOW
==========================*/
/*==================================================
 AGRIVISION
 history.js
 Part 3
 View + Delete + Clear History
==================================================*/

/*==========================
VIEW RECORD
==========================*/

window.viewHistory = function(id){

const item = historyData.find(data => data.id === id);

if(!item) return;

selectedRecord = item;

historyModule.textContent = item.module;
historyTitle.textContent = item.title;
historyDate.textContent = item.date;
historyResult.textContent = item.result;
historyRecommendation.textContent = item.recommendation;

const details = document.querySelector(".history-details");

if(details){

details.scrollIntoView({
behavior:"smooth",
block:"start"
});

}

};

/*==========================
DELETE RECORD
==========================*/

window.deleteHistory = function(id){

const ok = confirm(
"Delete this history record?"
);

if(!ok) return;

historyData =
historyData.filter(item=>item.id!==id);

filteredData =
filteredData.filter(item=>item.id!==id);

saveAllHistory();

updateSummary();

renderTable();

updatePagination();

if(
selectedRecord &&
selectedRecord.id===id
){

selectedRecord = null;

historyModule.textContent="--";
historyTitle.textContent="--";
historyDate.textContent="--";

historyResult.textContent =
"Select any history record to view complete details.";

historyRecommendation.textContent =
"Waiting...";

}

alert("History deleted successfully.");

};

/*==========================
DELETE SELECTED
==========================*/

deleteHistoryBtn.addEventListener("click",()=>{

if(!selectedRecord){

alert("Please select a record first.");

return;

}

deleteHistory(selectedRecord.id);

});

/*==========================
CLEAR HISTORY
==========================*/

clearHistoryBtn.addEventListener("click",()=>{

const ok = confirm(
"Clear all history permanently?"
);

if(!ok) return;

const keys=[

"disease_history",
"weed_history",
"vegetable_history",
"fruit_history",
"crop_history",
"fertilizer_history",
"irrigation_history",
"weather_history",
"market_history"

];

keys.forEach(key=>{

localStorage.removeItem(key);

});

historyData=[];
filteredData=[];
selectedRecord=null;

historyModule.textContent="--";
historyTitle.textContent="--";
historyDate.textContent="--";

historyResult.textContent=
"No History Available.";

historyRecommendation.textContent=
"Waiting...";

updateSummary();

renderTable();

updatePagination();

alert("All history cleared successfully.");

});

/*==========================
SAVE HISTORY
==========================*/

function saveAllHistory(){

const storage={

"Disease Detection":"disease_history",
"Weed Detection":"weed_history",
"Vegetable Detection":"vegetable_history",
"Fruit Disease":"fruit_history",
"Crop Recommendation":"crop_history",
"Fertilizer":"fertilizer_history",
"Irrigation":"irrigation_history",
"Weather":"weather_history",
"Market Price":"market_history"

};

Object.values(storage).forEach(key=>{

localStorage.setItem(
key,
JSON.stringify([])
);

});

Object.keys(storage).forEach(module=>{

const data = historyData.filter(
item=>item.module===module
);

localStorage.setItem(
storage[module],
JSON.stringify(data)
);

});

}

/*==========================
PART 4 STARTS BELOW
==========================*/
/*==================================================
 AGRIVISION
 history.js
 Part 4
 Export + Auto Refresh + Initialization
==================================================*/

/*==========================
EXPORT RECORD
==========================*/

window.exportHistory = function(id){

const item = historyData.find(data=>data.id===id);

if(!item){
alert("Record not found.");
return;
}

const report = `
=========================================
        AGRIVISION HISTORY REPORT
=========================================

Module :
${item.module}

-----------------------------------------

Title :
${item.title}

-----------------------------------------

Date :
${item.date}

-----------------------------------------

Result :
${item.result}

-----------------------------------------

AI Recommendation :
${item.recommendation}

-----------------------------------------

Status :
${item.status}

=========================================
Generated By AgriVision
${new Date().toLocaleString()}
=========================================
`;

const blob = new Blob([report],{
type:"text/plain"
});

const url = URL.createObjectURL(blob);

const link = document.createElement("a");

link.href = url;

link.download =
`${item.module.replace(/\s+/g,"_")}_History.txt`;

document.body.appendChild(link);

link.click();

document.body.removeChild(link);

URL.revokeObjectURL(url);

};

/*==========================
EXPORT SELECTED BUTTON
==========================*/

downloadHistory.addEventListener("click",()=>{

if(!selectedRecord){

alert("Please select a history record.");

return;

}

exportHistory(selectedRecord.id);

});

/*==========================
AUTO REFRESH
==========================*/

window.addEventListener("storage",()=>{

loadHistory();

updatePagination();

});

/*==========================
INITIALIZATION
==========================*/

loadHistory();

updatePagination();

console.log(
"AgriVision History Module Loaded Successfully."
);

});