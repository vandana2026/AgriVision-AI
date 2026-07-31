/*==================================================
  AGRIVISION
  reports.js
  Part 1
  Load Reports + Summary + Table
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

/*=========================================
ELEMENTS
=========================================*/

const reportTable = document.getElementById("reportTable");

const reportModule = document.getElementById("reportModule");
const reportTitle = document.getElementById("reportTitle");
const reportDate = document.getElementById("reportDate");
const reportResult = document.getElementById("reportResult");
const reportRecommendation = document.getElementById("reportRecommendation");

const totalReports = document.getElementById("totalReports");
const todayReports = document.getElementById("todayReports");
const cropReports = document.getElementById("cropReports");
const marketReports = document.getElementById("marketReports");

const loader = document.getElementById("reportLoader");

/*=========================================
GLOBAL VARIABLES
=========================================*/

let reportData = [];
let filteredData = [];
let currentPage = 1;
const rowsPerPage = 8;

/*=========================================
LOAD REPORTS
=========================================*/

function loadReports(){

loader.classList.remove("hidden");

reportData = [];

/* Disease */

const disease =
JSON.parse(localStorage.getItem("disease_history")) || [];

disease.forEach((item,index)=>{

reportData.push({

id:1000+index,

module:"Disease Detection",

title:item.title || item.disease || "Disease",

result:item.result || item.disease || "-",

recommendation:item.recommendation || "Treatment Recommended",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Weed */

const weed =
JSON.parse(localStorage.getItem("weed_history")) || [];

weed.forEach((item,index)=>{

reportData.push({

id:2000+index,

module:"Weed Detection",

title:item.title || item.weed || "Weed",

result:item.result || item.weed || "-",

recommendation:item.recommendation || "Remove Weed",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Vegetable */

const vegetable =
JSON.parse(localStorage.getItem("vegetable_history")) || [];

vegetable.forEach((item,index)=>{

reportData.push({

id:3000+index,

module:"Vegetable Detection",

title:item.title || item.vegetable || "Vegetable",

result:item.result || item.vegetable || "-",

recommendation:item.recommendation || "-",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Fruit */

const fruit =
JSON.parse(localStorage.getItem("fruit_history")) || [];

fruit.forEach((item,index)=>{

reportData.push({

id:4000+index,

module:"Fruit Disease",

title:item.title || item.disease || "Fruit",

result:item.result || item.disease || "-",

recommendation:item.recommendation || "-",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Crop */

const crop =
JSON.parse(localStorage.getItem("crop_history")) || [];

crop.forEach((item,index)=>{

reportData.push({

id:5000+index,

module:"Crop Recommendation",

title:item.title || item.crop || "Crop",

result:item.result || item.crop || "-",

recommendation:item.recommendation || "Recommended Crop",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Fertilizer */

const fertilizer =
JSON.parse(localStorage.getItem("fertilizer_history")) || [];

fertilizer.forEach((item,index)=>{

reportData.push({

id:6000+index,

module:"Fertilizer",

title:item.title || item.fertilizer || "Fertilizer",

result:item.result || item.fertilizer || "-",

recommendation:item.recommendation || "Use Recommended Fertilizer",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Irrigation */

const irrigation =
JSON.parse(localStorage.getItem("irrigation_history")) || [];

irrigation.forEach((item,index)=>{

reportData.push({

id:7000+index,

module:"Irrigation",

title:item.title || item.water || "Irrigation",

result:item.result || item.water || "-",

recommendation:item.recommendation || "Maintain Irrigation",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Weather */

const weather =
JSON.parse(localStorage.getItem("weather_history")) || [];

weather.forEach((item,index)=>{

reportData.push({

id:8000+index,

module:"Weather",

title:item.title || item.weather || "Weather",

result:item.result || item.weather || "-",

recommendation:item.recommendation || "Weather Advisory",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

/* Market */

const market =
JSON.parse(localStorage.getItem("market_history")) || [];

market.forEach((item,index)=>{

reportData.push({

id:9000+index,

module:"Market Price",

title:item.title || item.crop || "Market",

result:item.result || item.price || "-",

recommendation:item.recommendation || item.prediction || "-",

date:item.date || new Date().toLocaleString(),

status:"Success"

});

});

filteredData = [...reportData];

updateSummary();

renderTable();

loader.classList.add("hidden");

}

/*=========================================
SUMMARY
=========================================*/

function updateSummary(){

if(totalReports)
totalReports.textContent = reportData.length;

if(todayReports){

const today = new Date().toLocaleDateString();

todayReports.textContent =
reportData.filter(item=>item.date.includes(today)).length;

}

if(cropReports){

cropReports.textContent =
reportData.filter(item=>item.module==="Crop Recommendation").length;

}

if(marketReports){

marketReports.textContent =
reportData.filter(item=>item.module==="Market Price").length;

}

}

/*=========================================
TABLE
=========================================*/

function renderTable(){

reportTable.innerHTML="";

if(filteredData.length===0){

reportTable.innerHTML=`
<tr>
<td colspan="6">No Reports Available</td>
</tr>
`;

return;

}

const start=(currentPage-1)*rowsPerPage;
const end=start+rowsPerPage;

filteredData.slice(start,end).forEach(item=>{

reportTable.innerHTML+=`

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
onclick="viewReport(${item.id})">

<i class="fa-solid fa-eye"></i>

</button>

<button
class="export-btn"
onclick="exportReport(${item.id})">

<i class="fa-solid fa-download"></i>

</button>

<button
class="delete-btn"
onclick="deleteReport(${item.id})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</td>

</tr>

`;

});

}
/*==================================================
  AGRIVISION
  reports.js
  Part 2
  Filter + Search + Sorting + Pagination
==================================================*/

/*=========================================
ELEMENTS
=========================================*/

const reportFilterForm = document.getElementById("reportFilterForm");
const moduleFilter = document.getElementById("moduleFilter");
const dateFilter = document.getElementById("dateFilter");
const searchReport = document.getElementById("searchReport");
const sortReport = document.getElementById("sortReport");

const pageNumber = document.getElementById("pageNumber");
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");

/*=========================================
FILTER FORM
=========================================*/

if(reportFilterForm){

reportFilterForm.addEventListener("submit",(e)=>{

e.preventDefault();

applyFilters();

});

}

/*=========================================
LIVE SEARCH
=========================================*/

if(searchReport){

searchReport.addEventListener("keyup",applyFilters);

}

/*=========================================
MODULE FILTER
=========================================*/

if(moduleFilter){

moduleFilter.addEventListener("change",applyFilters);

}

/*=========================================
DATE FILTER
=========================================*/

if(dateFilter){

dateFilter.addEventListener("change",applyFilters);

}

/*=========================================
SORT
=========================================*/

if(sortReport){

sortReport.addEventListener("change",applyFilters);

}

/*=========================================
APPLY FILTERS
=========================================*/

function applyFilters(){

const searchValue = searchReport ?
searchReport.value.toLowerCase().trim() : "";

const moduleValue = moduleFilter ?
moduleFilter.value : "all";

const dateValue = dateFilter ?
dateFilter.value : "";

filteredData = [...reportData];

/* Module */

if(moduleValue !== "all"){

filteredData = filteredData.filter(item=>

item.module===moduleValue

);

}

/* Search */

if(searchValue !== ""){

filteredData = filteredData.filter(item=>

item.title.toLowerCase().includes(searchValue) ||

item.result.toLowerCase().includes(searchValue) ||

item.module.toLowerCase().includes(searchValue)

);

}

/* Date */

if(dateValue !== ""){

filteredData = filteredData.filter(item=>{

const d = new Date(item.date)

.toISOString()

.split("T")[0];

return d===dateValue;

});

}

/* Sorting */

if(sortReport){

if(sortReport.value==="Newest First"){

filteredData.sort(

(a,b)=>new Date(b.date)-new Date(a.date)

);

}else{

filteredData.sort(

(a,b)=>new Date(a.date)-new Date(b.date)

);

}

}

/* Reset */

currentPage = 1;

renderTable();

updatePagination();

}

/*=========================================
PAGINATION
=========================================*/

function updatePagination(){

const totalPages = Math.max(

1,

Math.ceil(filteredData.length/rowsPerPage)

);

pageNumber.textContent =

`Page ${currentPage} of ${totalPages}`;

prevPage.disabled = currentPage===1;

nextPage.disabled = currentPage===totalPages;

}

/*=========================================
PREVIOUS
=========================================*/

prevPage.addEventListener("click",()=>{

if(currentPage>1){

currentPage--;

renderTable();

updatePagination();

}

});

/*=========================================
NEXT
=========================================*/

nextPage.addEventListener("click",()=>{

const totalPages = Math.ceil(

filteredData.length/rowsPerPage

);

if(currentPage<totalPages){

currentPage++;

renderTable();

updatePagination();

}

});

/*=========================================
INITIAL PAGINATION
=========================================*/

updatePagination();
/*==================================================
  AGRIVISION
  reports.js
  Part 3
  View + Delete + Clear Reports
==================================================*/

/*=========================================
ELEMENTS
=========================================*/

const downloadReport = document.getElementById("downloadReport");
const deleteReportBtn = document.getElementById("deleteReport");
const clearReportBtn = document.getElementById("clearReports");

/*=========================================
SELECTED REPORT
=========================================*/

let selectedReport = null;

/*=========================================
VIEW REPORT
=========================================*/

window.viewReport = function(id){

const report = reportData.find(item => item.id === id);

if(!report) return;

selectedReport = report;

reportModule.textContent = report.module;
reportTitle.textContent = report.title;
reportDate.textContent = report.date;
reportResult.textContent = report.result;
reportRecommendation.textContent = report.recommendation;

document.querySelector(".details-card").scrollIntoView({
    behavior:"smooth",
    block:"start"
});

};

/*=========================================
DELETE SINGLE REPORT
=========================================*/

window.deleteReport = function(id){

if(!confirm("Delete this report?")) return;

reportData = reportData.filter(item => item.id !== id);
filteredData = filteredData.filter(item => item.id !== id);

saveReports();

updateSummary();
renderTable();
updatePagination();

if(selectedReport && selectedReport.id === id){

selectedReport = null;

reportModule.textContent = "--";
reportTitle.textContent = "--";
reportDate.textContent = "--";
reportResult.textContent = "Select a report.";
reportRecommendation.textContent = "Waiting...";

}

alert("Report deleted successfully.");

};

/*=========================================
DELETE SELECTED
=========================================*/

if(deleteReportBtn){

deleteReportBtn.addEventListener("click",()=>{

if(selectedReport===null){

alert("Please select a report first.");

return;

}

deleteReport(selectedReport.id);

});

}

/*=========================================
CLEAR ALL REPORTS
=========================================*/

if(clearReportBtn){

clearReportBtn.addEventListener("click",()=>{

if(!confirm("Clear all reports?")) return;

/* Remove Local Storage */

localStorage.removeItem("disease_history");
localStorage.removeItem("weed_history");
localStorage.removeItem("vegetable_history");
localStorage.removeItem("fruit_history");
localStorage.removeItem("crop_history");
localStorage.removeItem("fertilizer_history");
localStorage.removeItem("irrigation_history");
localStorage.removeItem("weather_history");
localStorage.removeItem("market_history");

/* Reset */

reportData = [];
filteredData = [];
selectedReport = null;

reportModule.textContent="--";
reportTitle.textContent="--";
reportDate.textContent="--";
reportResult.textContent="No Report Available";
reportRecommendation.textContent="Waiting...";

updateSummary();
renderTable();
updatePagination();

alert("All reports cleared successfully.");

});

}

/*=========================================
SAVE REPORTS
=========================================*/

function saveReports(){

const disease=[];
const weed=[];
const vegetable=[];
const fruit=[];
const crop=[];
const fertilizer=[];
const irrigation=[];
const weather=[];
const market=[];

reportData.forEach(item=>{

switch(item.module){

case "Disease Detection":
disease.push(item);
break;

case "Weed Detection":
weed.push(item);
break;

case "Vegetable Detection":
vegetable.push(item);
break;

case "Fruit Disease":
fruit.push(item);
break;

case "Crop Recommendation":
crop.push(item);
break;

case "Fertilizer":
fertilizer.push(item);
break;

case "Irrigation":
irrigation.push(item);
break;

case "Weather":
weather.push(item);
break;

case "Market Price":
market.push(item);
break;

}

});

localStorage.setItem("disease_history",JSON.stringify(disease));
localStorage.setItem("weed_history",JSON.stringify(weed));
localStorage.setItem("vegetable_history",JSON.stringify(vegetable));
localStorage.setItem("fruit_history",JSON.stringify(fruit));
localStorage.setItem("crop_history",JSON.stringify(crop));
localStorage.setItem("fertilizer_history",JSON.stringify(fertilizer));
localStorage.setItem("irrigation_history",JSON.stringify(irrigation));
localStorage.setItem("weather_history",JSON.stringify(weather));
localStorage.setItem("market_history",JSON.stringify(market));

}
/*==================================================
  AGRIVISION
  reports.js
  Part 4
  Export + Auto Refresh + Initialization
==================================================*/

/*=========================================
EXPORT REPORT
=========================================*/

window.exportReport = function(id){

const report = reportData.find(item => item.id === id);

if(!report){

alert("Report not found.");

return;

}

const content = `

====================================================

              AGRIVISION AI REPORT

====================================================

Report ID : ${report.id}

----------------------------------------------------

Module :

${report.module}

----------------------------------------------------

Title :

${report.title}

----------------------------------------------------

Date :

${report.date}

----------------------------------------------------

Result :

${report.result}

----------------------------------------------------

AI Recommendation :

${report.recommendation}

----------------------------------------------------

Status :

${report.status}

====================================================

Generated On :

${new Date().toLocaleString()}

====================================================

`;

const blob = new Blob([content],{

type:"text/plain"

});

const link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download =

`AgriVision_Report_${report.id}.txt`;

document.body.appendChild(link);

link.click();

document.body.removeChild(link);

URL.revokeObjectURL(link.href);

};

/*=========================================
EXPORT SELECTED REPORT
=========================================*/

if(downloadReport){

downloadReport.addEventListener("click",()=>{

if(selectedReport===null){

alert("Please select a report first.");

return;

}

exportReport(selectedReport.id);

});

}

/*=========================================
AUTO REFRESH
=========================================*/

window.addEventListener("storage",()=>{

loadReports();

updatePagination();

});

/*=========================================
INITIALIZATION
=========================================*/

loadReports();

updatePagination();

/*=========================================
FINAL MESSAGE
=========================================*/

console.log(

"======================================"

);

console.log(

" AgriVision Reports Module Loaded"

);

console.log(

" Total Reports : " + reportData.length

);

console.log(

"======================================"

);
});
/*==================================================
END OF FILE
==================================================*/