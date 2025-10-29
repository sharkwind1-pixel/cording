const nameelement = document.querySelector("#name");
let name = prompt("당신의 이름은?");
nameelement.textContent = name;

const hobbyelement = document.querySelector("#hobby");
let hobby = prompt("당신의 취미는?");
hobbyelement.textContent = `취미는 ${hobby}입니다.`;

const songelement = document.querySelector("#song");
songelement.textContent = `좋아하는 곡은 ${prompt("좋아하는 곡은?")}입니다!`;
