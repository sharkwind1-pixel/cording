for (let count = 0; count < 10; count++) {
    console.log("현재 count 값: ", count);
}

let data = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let sum = 0;

for (let element of data) {
    console.log("element", element);
    sum = sum + element;
}
console.log(sum);

console.log(Object.keys(obj));
