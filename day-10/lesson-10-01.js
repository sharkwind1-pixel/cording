//다음 코드를 실행했을 때, 각 배열의 길이와 배열의 세 번째 요소([2])의 값을
// 예측하고 이유를 설명하세요.

let sparse1 = [1, , , 4];
let sparse2 = [, ,];

console.log("===== 문제 1 결과 예측 =====");

// 1. sparse1
console.log("1) sparse1의 길이:" /* 예측 */); //4
console.log("2) sparse1[2]의 값:" /* 예측 */); //undefined
// 이유: 1. 0부터 인덱스 카운트가 적용되고 빈칸들도 카운트가 적용되기 때문에
//      2. 내부 배열 상태가 empty이기 때문에 반환되는 값은 undefined일 것이다

// 2. sparse2
console.log("3) sparse2의 길이:" /* 예측 */); //2
console.log("4) sparse2[2]의 값:" /* 예측 */); //undefined
// 이유: 1. 쉼표로 비어있는 공간이 2개이고 맨 마지막 빈칸은 카운트에 치지 않기 때문에
//      2. 인덱스 칸이 2칸밖에 없는데 [2]는 세번째 칸이므로 존재하지 않는다. 따라서
//         존재하지 않는 공간의 값을 반환 요청하기 때문에 undefined 값이 나온다.

//Array() 생성자와 Array.of() 팩토리 메서드의 차이를 확인하는 문제입니다.
// 다음 코드의 실행 결과를 예측하고 그 이유를 설명하세요.

let result1 = new Array(3); // Array()에 숫자 인자 하나만 전달
let result2 = Array.of(3); // Array.of()에 숫자 인자 하나만 전달
let result3 = new Array("3"); // Array()에 문자열 인자 하나만 전달

console.log("===== 문제 2 결과 예측 =====");

console.log("1) result1:" /* 예측 */); // empty length:3
// 이유: new Array에선 괄호 안 숫자가 하나 뿐일 경우 배열 요소로 보지 않고 길이로 보기 때문

console.log("2) result2:" /* 예측 */); // 3
// 이유: Array.of에선 괄호 안 숫자를 길이로 보지 않고 요소로 보기 때문

console.log("3) result3:" /* 예측 */); // 3
// 이유: 큰따옴표를 침으로 문자로 파악되기 때문

//다음 문자열을 Array.from() 메서드를 사용하여 변환하세요.
// 두 번째 인자로 매핑 함수를 전달하여,
// 새 배열의 각 요소가 "문자열_인덱스" 형태가 되도록 만드세요.

//원본 문자열: "Array"

let str = "Array";

// Array.from()을 사용하여 요구사항에 맞는 배열 arrResult를 생성하세요.
let arrResult = Array.from(str, (Char, index) => `${Char}_${index}`);

console.log("arrResult:", arrResult);
// 예측: [ 'A_0', 'r_1', 'r_2', 'a_3', 'y_4' ]
