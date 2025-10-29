let score = 83;

if (score >= 90) {
    console.log("A학점");
} else if (score >= 80) {
    console.log("B학점");
} else if (score >= 70) {
    console.log("C학점");
} else if (score >= 60) {
    console.log("D학점");
} else {
    console.log("F학점");
}

let days = "saturday"; // 예시로 'saturday' 변수 선언

switch (days) {
    case "monday":
        console.log("월요병");
        break;
    case "friday":
        console.log("불금");
        break;
    case "saturday":
        console.log("불토");
        break;
    case "sunday":
        console.log("월요일 싫어");
        break;
    default:
        console.log("아무것도 아닌 날");
        break;
}
