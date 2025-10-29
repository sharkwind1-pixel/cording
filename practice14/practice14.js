document.addEventListener("DOMContentLoaded", () => {
    // 메뉴 클릭 이벤트
    const menuItems = document.querySelectorAll(".menu-item");
    menuItems.forEach((item) => {
        item.addEventListener("click", (e) => {
            e.preventDefault();

            // 활성화 상태 변경
            menuItems.forEach((m) => m.classList.remove("active"));
            item.classList.add("active");

            // 실제로는 다른 페이지로 이동
            const page = item.getAttribute("href").substring(1);
            console.log(`${page} 페이지로 이동합니다.`);
            alert(
                `"${item.textContent.trim()}" 페이지로 이동합니다.\n(실제 구현 시 해당 페이지를 로드합니다)`
            );
        });
    });

    // 로그인 폼 제출
    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("로그인 기능이 실행됩니다.\n(실제 구현 시 서버와 통신합니다)");
    });

    console.log("✨ 기억 속에서 다시 만나는 집 - 초기화 완료");
});
