//문제 1: forEach()와 map()의 차이 이해

let data = [10, 20, 30];
let mapResult = [];
let forEachresult = [];

mapResult = data.map((item) => item * 2);

data.forEach((item) => {
    forEachresult.push(item * 2);
});

console.log(mapResult); //20,40,60
console.log(forEachresult); //20,40,60

// 3) map()과 forEach()의 주요 차이점은 무엇인가요? (반환값, 원본 배열 수정 여부)
// 답변: map은 새로 만들어 내기 때문에 새로운 배열을 반환하지만,
//      foreach는 undefined을 반환함
//      map은 기존 배열을 새로운 배열로 만들어 사용함.
//      foreach는 기존 배열에 단순히 작업을 수행할 뿐임.

// 문제 2: filter()와 find()의 동작 방식 비교

let nums = [5, 12, 8, 15, 20];

let filtered = nums.filter((x) => x > 10);
let found = nums.find((x) => x > 10);

console.log("===== 문제 2 결과 예측 =====");

console.log("1) filtered:" /* 예측 */); // [12,15,20]
// 이유:10보다 큰 수를 찾는 거기 때문에 5는 걸러지고 그 나머지가 정렬됨

console.log("2) found:" /* 예측 */); //12
// 이유:find는 10보다 큰 수 중 제일 첫번째를 찾자마자 찾기를 멈춤

// 3) find()가 filter()와 달리 '순회를 멈추는 시점'은 언제인가요?
// 답변: find는 true에 해당하는 첫번째 요소를 찾는 즉시 멈추고 filter는 해당하는 요소를 다 찾음.

//문제 3: every(), some() 및 성긴 배열 (Sparse Array) 처리

let sparseArray = [1, , 3]; // 인덱스 1은 빈 슬롯 (empty slot)

let forEachCount = 0;
sparseArray.forEach((item) => {
    forEachCount++;
});

let everyResult = sparseArray.every((item) => item !== undefined);
// every()는 모든 요소가 undefined가 아닐 때만 true를 반환?

let someResult = sparseArray.some((item) => item === undefined);
// some()은 undefined인 요소가 하나라도 있으면 true를 반환?

console.log("===== 문제 3 결과 예측 =====");

console.log("1) forEachCount:" /* 예측 */); //2
// 이유: 비어 있는 요소는 건너 뛰고 1과 3반만 방문하기 때문에

console.log("2) everyResult:" /* 예측 */);
// 이유: 비어 있는 요소는 건너 뛰고 1번 true 2번 true > true

console.log("3) someResult:" /* 예측 */);
// 이유: 역시 비어 있는 요소를 건너 뛰기 때문에 조건에 맞는 undefined와 일치하는 값이 없으므로 false
