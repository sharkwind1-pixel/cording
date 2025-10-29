const p = document.querySelector("p");
console.log(p.textContent);

p.textContent = "좆까";
console.log(p.textContent);

p.textContent = "미안";
console.log(p.textContent);

const p2 = document.querySelector(".comment");

console.log(p2.textContent);
const p3 = document.querySelector("#goal");
console.log(p3.textContent);

const nameelement = document.querySelector("#name");
let name = prompt("이름을 밝히세요");
nameelement.textContent = name;
const hobbyelement = document.querySelector("#hobby");
let hobby = prompt("당신의 취미는?");
hobbyelement.textContent = `취미는 ${hobby}입니다`;

document.querySelector("#song").textContent = `좋아하는 곡은 ${prompt(
    "좋아하는 노래는?"
)}입니다`;
