//let 과일 = ["사과", "바나나", "딸기"];

//과일.forEach((과일이름) => {
//    console.log(과일이름 + "맛있다.");
//});

//let 숫자 = [1, 2, 3];
//let 두배 = 숫자.map((num) => num * 2);

//console.log(숫자);
//console.log(두배);

let 숫자 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let 짝수만 = 숫자.filter((num) => num % 2 === 0);

console.log(짝수만);

let num = [10, 20, 30, 40];

let 찾은값 = num.find((num) => num > 25);

console.log(찾은값);

let 찾은위치 = num.findIndex((num) => num > 25);
console.log(찾은위치);

let 성적 = [80, 90, 95];

let 전부합격 = 성적.every((점수) => 점수 > 60);
console.log(전부합격);

let 성적2 = [30, 50, 90];
let 합격있음 = 성적2.some((점수) => 점수 >= 60);
console.log(합격있음);

let 숫자2 = [1, 2, 3, 4, 5];
let 합계 = 숫자2.reduce((누적값, 현재값) => {
    return 누적값 + 현재값;
}, 0);
console.log(합계);

let 접시 = [];
접시.push("한장");
접시.push("두정");
접시.pop();
