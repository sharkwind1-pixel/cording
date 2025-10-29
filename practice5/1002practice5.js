// for (let i = 1; i <= 5; i += 1) {
//     document.write("good<br>");
// // }

// for (let i = 0; i < 5; i += 1) {
//     document.write(`반복중...이다!${i + 1}번째!<br />`);
//     document.write(`잘못됐...다!<br />`);
// }

for (let i = 0; i < 10; i += 1) {
    console.log(i);
    document.write(`${i + 1}번째! <br />`);
}

let foods = ["떡볶이", "김밥", "치킨"];

for (let food of foods) {
    console.log(food);
    document.write(`${foods}`);
}
