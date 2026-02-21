// Roles Text
const roles = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Learner"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type() {

    const typing = document.getElementById("typing");

    if (!typing) return; // safety check

    if (!isDeleting && j <= roles[i].length) {
        current = roles[i].substring(0, j++);
    } 
    else if (isDeleting && j >= 0) {
        current = roles[i].substring(0, j--);
    }

    typing.innerHTML = current;

    if (j === roles[i].length) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (j === 0 && isDeleting) {
        isDeleting = false;
        i = (i + 1) % roles.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

// Start typing after page loads
window.onload = type;