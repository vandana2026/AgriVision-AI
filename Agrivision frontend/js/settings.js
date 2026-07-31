const saveSettings =
document.getElementById("saveSettings");

const resetSettings =
document.getElementById("resetSettings");

const exportSettings =
document.getElementById("exportSettings");

const importSettings =
document.getElementById("importSettings");

const importFile =
document.getElementById("importFile");

const toast =
document.getElementById("toast");

const toastMessage =
document.getElementById("toastMessage");

const pageLoader =
document.getElementById("pageLoader");

const scrollTopBtn =
document.getElementById("scrollTopBtn");

let settingsData={};

window.addEventListener("load",()=>{

    setTimeout(()=>{

        pageLoader.classList.add("hidden");

        showToast(

            "Settings Loaded Successfully"

        );

        loadSettings();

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

function loadSettings(){

    const saved=

    localStorage.getItem(

        "AgriVisionSettings"

    );

    if(!saved){

        return;

    }

    settingsData=

    JSON.parse(saved);

    Object.keys(settingsData).forEach(key=>{

        const element=

        document.getElementById(key);

        if(!element){

            return;

        }

        if(element.type==="checkbox"){

            element.checked=settingsData[key];

        }

        else{

            element.value=settingsData[key];

        }

    });

}
resetSettings.addEventListener("click",()=>{

    if(!confirm(

        "Reset all settings to default?"

    )){

        return;

    }

    localStorage.removeItem(

        "AgriVisionSettings"

    );

    document

    .querySelectorAll(

        "input"

    )

    .forEach(input=>{

        if(input.type==="checkbox"){

            input.checked=false;

        }

        else if(

            input.type!=="file"

        ){

            input.value="";

        }

    });

    document

    .querySelectorAll(

        "select"

    )

    .forEach(select=>{

        select.selectedIndex=0;

    });

    document.getElementById(

        "weatherAlert"

    ).checked=true;

    document.getElementById(

        "marketAlert"

    ).checked=true;

    document.getElementById(

        "diseaseAlert"

    ).checked=true;

    document.getElementById(

        "locationAccess"

    ).checked=true;

    document.getElementById(

        "analyticsSharing"

    ).checked=true;

    document.getElementById(

        "aiSuggestions"

    ).checked=true;

    document.getElementById(

        "twoFactor"

    ).checked=true;

    document.getElementById(

        "animation"

    ).checked=true;

    showToast(

        "Settings Reset Successfully"

    );

});

exportSettings.addEventListener("click",()=>{

    saveSettingsData();

    const blob=

    new Blob(

        [

            JSON.stringify(

                settingsData,

                null,

                4

            )

        ],

        {

            type:"application/json"

        }

    );

    const url=

    URL.createObjectURL(blob);

    const link=

    document.createElement("a");

    link.href=url;

    link.download=

    "AgriVision_Settings.json";

    link.click();

    URL.revokeObjectURL(url);

    showToast(

        "Settings Exported"

    );

});

importSettings.addEventListener("click",()=>{

    importFile.click();

});
importFile.addEventListener("change",(event)=>{

    const file=

    event.target.files[0];

    if(!file){

        return;

    }

    const reader=

    new FileReader();

    reader.onload=(e)=>{

        try{

            settingsData=

            JSON.parse(

                e.target.result

            );

            localStorage.setItem(

                "AgriVisionSettings",

                JSON.stringify(

                    settingsData

                )

            );

            restoreSettings();

            showToast(

                "Settings Imported Successfully"

            );

        }

        catch{

            showToast(

                "Invalid Settings File"

            );

        }

    };

    reader.readAsText(file);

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

document.querySelectorAll(".menu-btn")

.forEach(button=>{

    button.addEventListener("click",()=>{

        document

        .querySelectorAll(".menu-btn")

        .forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        showToast(

            button.textContent.trim()

        );

    });

});

document.querySelectorAll(

    "select,input"

).forEach(element=>{

    element.addEventListener("change",()=>{

        saveSettingsData();

    });

});
window.addEventListener("online",()=>{

    showToast(

        "Internet Connected"

    );

});

window.addEventListener("offline",()=>{

    showToast(

        "Internet Disconnected"

    );

});

document.addEventListener("keydown",(event)=>{

    if(event.ctrlKey&&event.key==="s"){

        event.preventDefault();

        saveSettingsData();

    }

    if(event.key==="Escape"){

        document.activeElement.blur();

    }

});

window.addEventListener("beforeunload",()=>{

    localStorage.setItem(

        "lastSettingsUpdate",

        new Date().toLocaleString()

    );

});

window.addEventListener("error",(event)=>{

    console.error(

        "Settings Module Error:",

        event.message

    );

});

console.table({

    module:"Settings",

    version:"1.0",

    frontend:"Ready",

    backend:"Pending",

    storage:"LocalStorage",

    status:"Running"

});

/*

Future Backend APIs

GET    /api/settings

PUT    /api/settings

POST   /api/settings/export

POST   /api/settings/import

POST   /api/settings/backup

POST   /api/settings/restore

DELETE /api/settings/cache

*/

console.log("--------------------------------");

console.log("AgriVision AI");

console.log("Settings Module Loaded");

console.log("Frontend Version : 1.0");

console.log("Backend : Ready For Integration");

console.log("Status : Running");

console.log("--------------------------------");