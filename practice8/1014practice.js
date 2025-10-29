//console.log(document.querySelector(".jot"));
//console.log(document.getElementsByClassName("jot"));
//const title = document.getElementById("sipal");
//console.log(sipal);

//console.log(title.textContent);
//console.log(title.innerText);
//console.log(title.className);
//console.log(title.style);
//console.log(title.gochu);
// HTML의 첫 번째 <p> 태그를 선택합니다.
const p1 = document.querySelector("p");

// HTML의 두 번째 <p> 태그를 선택합니다.
const p2 = document.querySelectorAll("p")[1];

// 사용자에게 나이를 물어보고 숫자로 변환합니다.
let age = parseInt(prompt("몇살이세요?"));

// 나이가 30살을 초과하는지 확인합니다.
if (age > 30) {
    p1.textContent = "틀딱 출입금지";
    p2.textContent = "늙은이 출입금지";
}
// 나이가 30살 이하일 경우
else {
    p1.textContent = "성인입니다";
    p2.textContent = ""; // 불필요한 문구를 지웁니다.
}
