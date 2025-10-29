// let age = 41;

// if (age < 20) {
//     console.log("미성년자입니다");
// } else if (age > 70) {
//     console.log("노인입니다");
// } else if (age > 40) {
//     console.log("틀딱입니다");
// }

const h1 = document.querySelector("h1");
const p = document.querySelector("p");

const isThere = confirm("중간고사 끝!?");

// if (isThere) {
//     h1.textContent = "좆까!!";
// }

// const age = parseInt(prompt("나이가 어떻게 되나요?"));

// if (age >= 20) {
//     p.textContent = "1250원입니다!";
// } else if (age >= 8) {
//     p.textContent = "500원입니다";
// } else {
//     p.textContent = "무료입니다";
// }

const score = parseInt(prompt("성적이 몇점입니까?"));

if (score < 60) {
    p.textContent = "재수강 확정";
} else {
    p.textContent = "합격입니다.";
}
