const profileImage =
document.getElementById("profileImage");

const profilePreview =
document.getElementById("profilePreview");

const saveProfile =
document.getElementById("saveProfile");

const resetProfile =
document.getElementById("resetProfile");

const exportProfile =
document.getElementById("exportProfile");

const importProfile =
document.getElementById("importProfile");

const importFile =
document.getElementById("importFile");

const pageLoader =
document.getElementById("pageLoader");

const toast =
document.getElementById("toast");

const toastMessage =
document.getElementById("toastMessage");

const scrollTopBtn =
document.getElementById("scrollTopBtn");

const profileForm =
document.getElementById("profileForm");

let profileData = {};

window.addEventListener("load",()=>{

    setTimeout(()=>{

        pageLoader.classList.add("hidden");

        showToast("Profile Loaded Successfully");

        loadProfile();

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

profileImage.addEventListener("change",(event)=>{

    const file = event.target.files[0];

    if(!file){

        return;

    }

    const reader = new FileReader();

    reader.onload=function(e){

        profilePreview.src=e.target.result;

        localStorage.setItem(

            "profileImage",

            e.target.result

        );

        showToast("Profile Photo Updated");

    };

    reader.readAsDataURL(file);

});

function loadProfile(){

    const savedImage =

    localStorage.getItem("profileImage");

    if(savedImage){

        profilePreview.src = savedImage;

    }

}
function saveProfileData(){

    profileData={

        fullName:

        document.getElementById("fullName").value,

        email:

        document.getElementById("email").value,

        mobile:

        document.getElementById("mobile").value,

        dob:

        document.getElementById("dob").value,

        gender:

        document.getElementById("gender").value,

        experience:

        document.getElementById("experience").value,

        state:

        document.getElementById("state").value,

        district:

        document.getElementById("district").value,

        village:

        document.getElementById("village").value,

        pincode:

        document.getElementById("pincode").value,

        farmSize:

        document.getElementById("farmSize").value,

        soilType:

        document.getElementById("soilType").value,

        primaryCrop:

        document.getElementById("primaryCrop").value,

        irrigationMethod:

        document.getElementById("irrigationMethod").value,

        language:

        document.getElementById("language").value,

        weatherLocation:

        document.getElementById("weatherLocation").value,

        notification:

        document.getElementById("notification").value,

        aiLevel:

        document.getElementById("aiLevel").value

    };

    localStorage.setItem(

        "AgriVisionProfile",

        JSON.stringify(profileData)

    );

    document.getElementById("profileName").textContent=

    profileData.fullName || "Farmer Name";

    showToast("Profile Saved Successfully");

}

saveProfile.addEventListener(

    "click",

    saveProfileData

);

function restoreProfile(){

    const data=

    localStorage.getItem(

        "AgriVisionProfile"

    );

    if(!data){

        return;

    }

    profileData=

    JSON.parse(data);

    Object.keys(profileData).forEach(key=>{

        const field=

        document.getElementById(key);

        if(field){

            field.value=

            profileData[key];

        }

    });

    if(profileData.fullName){

        document.getElementById(

            "profileName"

        ).textContent=

        profileData.fullName;

    }

}

restoreProfile();
resetProfile.addEventListener("click",()=>{

    if(!confirm(

        "Reset all profile information?"

    )){

        return;

    }

    profileForm.reset();

    document.getElementById(

        "profileName"

    ).textContent="Farmer Name";

    profilePreview.src=

    "images/profile.png";

    localStorage.removeItem(

        "AgriVisionProfile"

    );

    localStorage.removeItem(

        "profileImage"

    );

    showToast(

        "Profile Reset Successfully"

    );

});

exportProfile.addEventListener("click",()=>{

    saveProfileData();

    const data=

    JSON.stringify(

        profileData,

        null,

        4

    );

    const blob=

    new Blob(

        [data],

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

    "AgriVision_Profile.json";

    link.click();

    URL.revokeObjectURL(url);

    showToast(

        "Profile Exported"

    );

});

importProfile.addEventListener("click",()=>{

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

            profileData=

            JSON.parse(

                e.target.result

            );

            localStorage.setItem(

                "AgriVisionProfile",

                JSON.stringify(profileData)

            );

            restoreProfile();

            showToast(

                "Profile Imported Successfully"

            );

        }

        catch{

            showToast(

                "Invalid Profile File"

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

    if(event.ctrlKey && event.key==="s"){

        event.preventDefault();

        saveProfileData();

    }

    if(event.key==="Escape"){

        document.activeElement.blur();

    }

});

document.querySelectorAll(

    "input,select"

).forEach(field=>{

    field.addEventListener("change",()=>{

        const percent=

        Math.min(

            100,

            Math.floor(

                (document.querySelectorAll(

                    "input:not([type='file']), select"

                ).length*5.5)

            )

        );

        document.getElementById(

            "profilePercent"

        ).textContent=

        percent+"%";

        document.querySelector(

            ".progress-fill"

        ).style.width=

        percent+"%";

    });

});
window.addEventListener("beforeunload",()=>{

    localStorage.setItem(

        "lastProfileUpdate",

        new Date().toLocaleString()

    );

});

window.addEventListener("error",(event)=>{

    console.error(

        "Profile Module Error:",

        event.message

    );

});

console.table({

    module:"Farmer Profile",

    version:"1.0",

    frontend:"Ready",

    backend:"Pending",

    storage:"LocalStorage",

    status:"Running"

});

/*

Future Backend APIs

GET    /api/profile

PUT    /api/profile

POST   /api/profile/image

POST   /api/profile/export

POST   /api/profile/import

PUT    /api/profile/password

GET    /api/profile/statistics

GET    /api/profile/activity

*/

console.log("--------------------------------");

console.log("AgriVision AI");

console.log("Farmer Profile Module Loaded");

console.log("Frontend Version : 1.0");

console.log("Backend : Ready For Integration");

console.log("Status : Running");

console.log("--------------------------------");