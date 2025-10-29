let 점심밥 = ["삼계죽", "얼큰삼계", "데미그라스함박"];

점심밥.forEach((밥) => {
    console.log(밥 + "맛있겠다!");
});

//let nums = [2, 4, 6, 8];
//const 결과 = nums.map((nums) => {
//    return nums * 3;
//});
//console.log(결과);

//let 숫자들 = [3, 7, 2, 9, 5, 11];
//const 배수 = 숫자들.filter((숫자들) => {
//   return 숫자들 > 5;
//});
//console.log(배수);
// 짝수만 골라서, 각각 10을 더하세요
let 숫자들 = [1, 2, 3, 4, 5, 6];

const 결과 = 숫자들.filter((숫자) => 숫자 % 2 === 0).map((짝수) => 짝수 + 10);
console.log(결과);
