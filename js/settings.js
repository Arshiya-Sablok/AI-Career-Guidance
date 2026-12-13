const userData =
    localStorage.getItem("careerAIUser");

if (userData) {

    const user =
        JSON.parse(userData);

    document.getElementById("settingsName").textContent =
        user.name || "Student";

    document.getElementById("settingsEmail").textContent =
        user.email || "—";

    document.getElementById("settingsCollege").textContent =
        user.college || "—";

    document.getElementById("settingsCourse").textContent =
        user.course || "—";

    document.getElementById("settingsYear").textContent =
        user.year || "—";

    const firstLetter =
        (user.name || "S").charAt(0).toUpperCase();

    document.getElementById("settingsAvatar").textContent =
        firstLetter;

}


const themeToggle =
    document.getElementById("themeToggle");


const savedTheme =
    localStorage.getItem("careerAITheme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.checked = true;

}


themeToggle.addEventListener("change", function() {

    if (themeToggle.checked) {

        document.body.classList.add("dark-mode");

        localStorage.setItem(
            "careerAITheme",
            "dark"
        );

    } else {

        document.body.classList.remove("dark-mode");

        localStorage.setItem(
            "careerAITheme",
            "light"
        );

    }

});


document.getElementById(
    "exportSettingsData"
).addEventListener("click", function() {

    const data = {

        profile:
            JSON.parse(
                localStorage.getItem("careerAIUser")
            ),

        aptitudeScore:
            localStorage.getItem("aptitudeScore"),

        technicalScore:
            localStorage.getItem("technicalScore"),

        targetCareer:
            localStorage.getItem("targetCareer"),

        roadmapProgress:
            localStorage.getItem("roadmapProgress")

    };


    const file = new Blob(
        [JSON.stringify(data, null, 4)],
        {
            type: "application/json"
        }
    );


    const url =
        URL.createObjectURL(file);


    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "FuturePath_Data.json";

    link.click();


    URL.revokeObjectURL(url);

});


document.getElementById(
    "settingsLogout"
).addEventListener("click", function() {

    localStorage.setItem(
        "careerAILoggedIn",
        "false"
    );

    window.location.href =
        "login.html";

});