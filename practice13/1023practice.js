/* const user = { name: "홍길동", age: 20 };
console.log("객체:", user);

const jsonString = JSON.stringify(user);
console.log("JSON 문자열:", jsonString);
console.log("문자열 타입", typeof jsonString);

const parsedUser = JSON.parse(jsonString);
console.log("복원 객체:", parsedUser);
console.log("복원 객체 타입:", typeof parsedUser);
 */
/* 
const user = { name: "홍길동", age: 20 };
const userkey = "userProfile";

const jsonUser = JSON.stringify(user);

localStorage.setItem(userkey, jsonUser);
console.log("Local Strong에 JSON 문자열 저장 완료");
const storedstring = localStorage.getItem(userkey);
const storedObject = JSON.parse(storedstring);
console.log("Local storage에서 가져온 name", storedObject.name);
 */
/* 
const sessionKey = "tempMessage";
const message = "Hello Session";

sessionStorage.setItem(sessionKey, message);
console.log("Session Storage에 데이터 저장 완료");

const retrievedmessage = sessionStorage.getItem(sessionKey);
console.log("Session Storage에서 불러온 데이터", retrievedmessage); */

const numbers = [1, 3, 5];
const num1 = numbers.length;

const num2 = numbers.pop();
numbers.push(4);
numbers.unshift(1);

const num3 = numbers.length;

console.log(num1 + num2 + num3);
