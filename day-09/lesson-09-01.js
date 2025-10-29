let user = {
    name: "alice",
    age: 25,
    email: "alice@example.com",
    address: {
        도시: "seoul",
        우편번호: "12345",
    },
};

console.log(user);

let userCopy = { ...user };

userCopy.name = "bob";

console.log("original user name:", user.name);
console.log("copied user name:", userCopy.name);

userCopy = {
    name: "bob",
    age: "25",
    email: "alice@example.com",
    address: {
        도시: "seoul",
        우편번호: "123456",
    },
};

let userstring = JSON.stringify(userCopy);
console.log("직렬화된 문자열:", userstring);

let newuser = JSON.parse(userstring);
console.log("역직렬화된 객체:", newuser);

console.log("두 객체가 같은가?", userCopy === newuser);
