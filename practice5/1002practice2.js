const nameelement = document.querySelector("#name");
let name = prompt("이름이 뭐죠?");
nameelement.textContent = name;

const anielement = document.querySelector("#favorani");
let favorani = prompt("좋아하는 동물은?");
anielement.textContent = `좋아하는 동물은 ${favorani}입니다`;

document.querySelector("#favorfru").textContent = `좋아하는 과일은 ${prompt(
    "좋아하는 과일은?"
)}입니다`;
