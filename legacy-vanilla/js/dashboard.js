const user =
    JSON.parse(
        localStorage.getItem("careerAIUser")
    );


if (!user) {

    window.location.href = "login.html";

}


const profileName =
    document.getElementById("profileName");

const profileAvatar =
    document.getElementById("profileAvatar");

const welcomeMessage =
    document.getElementById("welcomeMessage");

const collegeName =
    document.getElementById("collegeName");

const yearName =
    document.getElementById("yearName");

const semesterName =
    document.getElementById("semesterName");

const courseName =
    document.getElementById("courseName");


if (user) {

    profileName.textContent =
        user.name;

    profileAvatar.textContent =
        user.name.charAt(0).toUpperCase();

    welcomeMessage.textContent =
        "Welcome back, " + user.name + "!";

    collegeName.textContent =
        user.college;

    
        const yearText = {

    "1": "1st Year",

    "2": "2nd Year",

    "3": "3rd Year",

    "4": "4th Year"

};

yearName.textContent =
    yearText[user.year] || user.year;

semesterName.textContent =
    "Semester " + user.semester;

    const courseNames = {

        cse:
            "B.Tech Computer Science Engineering",

        aiml:
            "B.Tech CSE AI & ML",

        datascience:
            "B.Tech AI & Data Science",

        it:
            "B.Tech Information Technology",

        ece:
            "B.Tech Electronics & Communication",

        eee:
            "B.Tech Electrical Engineering",

        mechanical:
            "B.Tech Mechanical Engineering",

        civil:
            "B.Tech Civil Engineering",

        bca:
            "BCA",

        bba:
            "BBA",

        bcom:
            "B.Com",

        "bsc-cs":
            "B.Sc Computer Science",

        "bsc-math":
            "B.Sc Mathematics",

        "bsc-physics":
            "B.Sc Physics",

        "bsc-chemistry":
            "B.Sc Chemistry",

        bdes:
            "B.Des",

        barch:
            "B.Arch"

    };


    courseName.textContent =
        courseNames[user.course] ||
        user.course;

}


const profileButton =
    document.getElementById("profileButton");

const profileDropdown =
    document.getElementById("profileDropdown");


profileButton.addEventListener(
    "click",
    function(event) {

        event.stopPropagation();

        profileDropdown.classList.toggle("show");

    }
);


document.addEventListener(
    "click",
    function() {

        profileDropdown.classList.remove("show");

    }
);


const logoutButton =
    document.getElementById("logoutButton");


logoutButton.addEventListener(
    "click",
    function() {

        localStorage.removeItem(
            "careerAILoggedIn"
        );

        window.location.href =
            "login.html";

    }
);


const exportData =
    document.getElementById("exportData");


exportData.addEventListener(
    "click",
    function() {

        const data = {

            profile:
                JSON.parse(
                    localStorage.getItem("careerAIUser")
                ),

            aptitudeScore:
                localStorage.getItem("aptitudeScore") || null,

            technicalScore:
                localStorage.getItem("technicalScore") || null,

            targetCareer:
                localStorage.getItem("targetCareer") || null

        };


        const file =
            new Blob(
                [JSON.stringify(data, null, 4)],
                {
                    type: "application/json"
                }
            );


        const link =
            document.createElement("a");


        link.href =
            URL.createObjectURL(file);


        link.download =
            "careerAI-data.json";


        link.click();


        URL.revokeObjectURL(
            link.href
        );

    }
);

const aptitudeScore =
    localStorage.getItem("aptitudeScore");

const technicalScore =
    localStorage.getItem("technicalScore");


if (aptitudeScore !== null) {

    document.getElementById(
        "aptitudeScore"
    ).textContent =
        aptitudeScore;

}


if (technicalScore !== null) {

    document.getElementById(
        "technicalScore"
    ).textContent =
        technicalScore;

}