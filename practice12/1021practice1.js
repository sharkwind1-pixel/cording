document.addEventListener("DOMContentLoaded", () => {
    const lightCandleBtn = document.getElementById("lightCandle");
    const leaveFlowerBtn = document.getElementById("leaveFlower");
    const candleCountSpan = document.getElementById("candleCount");
    const flowerCountSpan = document.getElementById("flowerCount");
    const messageBoard = document.getElementById("messageBoard");

    let candleCount = 0;
    let flowerCount = 0;

    // 가상 촛불 켜기 기능
    lightCandleBtn.addEventListener("click", () => {
        candleCount++;
        candleCountSpan.textContent = candleCount;
        addTributeMessage(
            "촛불을 켜고 [이름]이를 기억합니다.",
            "익명의 애도자"
        );
    });

    // 따뜻한 꽃 헌화하기 기능
    leaveFlowerBtn.addEventListener("click", () => {
        flowerCount++;
        flowerCountSpan.textContent = flowerCount;
        addTributeMessage(
            "[이름]이에게 예쁜 꽃을 선물합니다.",
            "꽃을 전한 사람"
        );
    });

    // 추모 메시지를 동적으로 추가하는 함수
    function addTributeMessage(content, sender) {
        const newMessage = document.createElement("article");
        newMessage.className = "tribute-message";
        newMessage.innerHTML = `
            <p>${content}</p>
            <small>— ${sender}</small>
        `;
        // 가장 위에 새 메시지 추가
        messageBoard.prepend(newMessage);
    }
});
