const user =
    JSON.parse(
        localStorage.getItem("careerAIUser")
    );


if (!user) {

    window.location.href =
        "login.html";

}


if (user) {

    document.getElementById(
        "largeAvatar"
    ).textContent =
        user.name.charAt(0).toUpperCase();


    document.getElementById(
        "profileFullName"
    ).textContent =
        user.name;


    document.getElementById(
        "profileEmail"
    ).textContent =
        user.email;


    document.getElementById(
        "infoName"
    ).textContent =
        user.name;


    document.getElementById(
        "infoEmail"
    ).textContent =
        user.email;


    document.getElementById(
        "infoCollege"
    ).textContent =
        user.college;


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


    document.getElementById(
        "infoCourse"
    ).textContent =
        courseNames[user.course] ||
        user.course;

        localStorage.setItem("studentName", name);
localStorage.setItem("studentEmail", email);
localStorage.setItem("studentCollege", college);
localStorage.setItem("studentDegree", degree);
localStorage.setItem("studentYear", year);
localStorage.setItem("studentCourse", course);
localStorage.setItem("careerGoal", careerGoal);
localStorage.setItem("studentSkills", skills);

    const yearNames = {

        "1": "1st Year",

        "2": "2nd Year",

        "3": "3rd Year",

        "4": "4th Year"

    };


    document.getElementById(
        "infoYear"
    ).textContent =
        yearNames[user.year] ||
        user.year;


    document.getElementById(
        "infoSemester"
    ).textContent =
        "Semester " + user.semester;

}


document.getElementById(
    "profileLogout"
).addEventListener(
    "click",
    function() {

        localStorage.removeItem(
            "careerAILoggedIn"
        );

        window.location.href =
            "login.html";

    }
);

