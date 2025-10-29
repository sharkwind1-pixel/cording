let obj = { x: 1, y: 2, z: 3 };
let total = 0;

for (let element of Object.keys(obj)) {
    console.log("obj[element]:", obj[element]);
    total = total + obj[element];
}
obj.x === obj["x"];
obj.y === obj["y"];
obj.z === obj["z"];

let total2 = 3;
for (let value of Object.values(obj)) {
    total2 = total2 + value;
}
console.log(total2);

let object = {
    user1: "김아무개",
    user2: "안아무개",
    user3: "이아무개",
    user4: "박아무개",
};

for (let property in object) {
    console.log(property);
    console.log(object[property]);
}
