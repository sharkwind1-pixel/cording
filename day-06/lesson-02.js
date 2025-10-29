// let num5 = 123;

// console.log(typeof num5);
// console.log(num5 + undefined);
// console.log(typeof (num5 + undefined));
// console.log(typeof NaN);

// let str1 = "";
// let str2 = "test code";
// let str3 = "3.14";
// let str4 = "Hello, world!";
// let str5 = "hello";
// let str6 = "world~!";
// let str7 = "${str5} ${str6}";
// console.log(str7);
// const trythy = true;
// const falsy = false;

// if (trythy) {
//     console.log("참 입니다.");
// } else {
//     console.log("거잿 입니다.");
// }
// let value1 = null;
// console.log(value1);

// let value2;
// console.log(value2);

// const user = {
//     name: "개발자 sex",
//     email: "sex@sex.net",
// };

// console.log(user.name);
// console.log(user.email);
// console.log(user.password);
// console.log(user.age);

// const animals = ["호랑이", "사자", "토끼", "늑대", "낙지"];

// console.log(animals);
// console.log(animals[0]);
// console.log(animals.length);
// console.log(animals[animals.length - 1]);

// const newuser = new Object();

// console.log("내부 속성값을 추가하기 전: ", newuser);

// newuser.name = "개발자 승빈";
// newuser.email = "sharkwind1@gmail.com";
// newuser.job = "programmer";

// console.log("내부 속성값을 추가 후: ", newuser);

const member = {
    name: "승빈",
    job: "programmer",
    age: 100,
};

console.log(member.name);

const userA = {
    name: "유저A",
    age: 10,
    gender: "male",
};

const userB = {
    name: "유저 B",
    age: 20,
    brother: userA,
};

console.log(userA.name);
console.log(userB.brother);
console.log(userB.brother["age"]);
console.log(userB["brother"].gender);

const family = [userA, userB];
console.log(family);
console.log(family[0].gender);
console.log(family[1]["name"]);
