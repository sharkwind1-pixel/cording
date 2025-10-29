/*for (let i = 0; i < 5; i += 1) {
    document.write(`반복중...${i}번째 <br />`);
}
/*
while (prompt("set number") != 0) {
    document.write("get number<br />");
}*/
/*let i = 0;
while (i < 5) {
    document.write(`반복중이다 ${i + 1}번째<br />`);
    i += 1;
}*/
/*for (let a = 1; a <= 5; a += 1) {
    const div = document.getElementById("container");

    const box = document.createElement("div");
    box.style.color = "blue";
    box.style.width = "200px";
    box.style.height = "200px";
    box.textContent = "헷갈리지만 신기하고 재밌다";

    div.appendChild(box);
}*/

/*let monsterHP = 150;
const container = document.getElementById("container");
const h1 = document.createElement("h1");
h1.textContent = "몬스터를 잡읍시다!";
container.appendChild(h1);

let atk = parseInt(prompt("1회 공격 시 데미지는? (양의 정수)"));
let atkcount = 0;
if (atk > 0) {
    while (monsterHP > 0) {
        monsterHP -= atk;
        atkcount += 1;

        const p = document.createElement("p");
        p.textContent = `몬스터를 ${atkcount}회 공격했다`;
        container.append(p);

        const strong = document.createElement("strong");
        strong.textContent = `몬스터의 남은 HP는 ${monsterHP}입니다`;
        container.append(strong);

        if (monsterHP < 0) {
            monsterHP = 0;
        }
    }

    console.log(atkcount);

    const h2 = document.createElement("h2");
    h2.textContent = "몬스터를 물리쳤다!";
    h2.style.color = "orange";
    h2.title = "게임을 다시 시작하려면 새로고침";
    container.appendChild(h2);
} else {
    alert("데미지를 잘못입력하여 종료합니다.");
}
*/

createP();

function createP() {
    const p = document.createElement("p");
    p.textContent = "새롭게 만들어진 문단 태그";
    document.querySelector("#container").append(p);
}

function sayyes() {
    console.log(1);
    console.log(2);
    alert("yes!");
}

const sayno = function () {
    alert("no!");
    console.log(3);
};
