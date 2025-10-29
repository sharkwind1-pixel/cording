document.addEventListener("DOMContentLoaded", () => {
    const mainNav = document.querySelector(".main-nav");
    const mainVisualArea = document.querySelector(".main-visual-area");

    // Sticky Point 계산: 메인 비주얼 영역의 높이 - 네비게이션 높이의 안전 마진
    const stickyPoint = mainVisualArea.offsetHeight - 60;

    // 1. 부드러운 스크롤 및 Sticky Nav 기능
    document
        .querySelectorAll(".main-nav a, .section-button")
        .forEach((link) => {
            link.addEventListener("click", function (e) {
                const href = this.getAttribute("href");

                // 내부 링크(#으로 시작)만 스크롤 처리
                if (href && href.startsWith("#")) {
                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();

                        // Sticky 네비게이션 높이를 고려하여 스크롤 위치 보정
                        const navHeight = mainNav.classList.contains("sticky")
                            ? mainNav.offsetHeight
                            : 0;
                        const targetPosition =
                            target.offsetTop - navHeight - 20; // 20px 추가 여백

                        window.scrollTo({
                            top: targetPosition,
                            behavior: "smooth",
                        });
                    }
                }
            });
        });

    // 2. 스티키 네비게이션 적용 로직
    function handleScroll() {
        if (window.scrollY > stickyPoint) {
            mainNav.classList.add("sticky");
        } else {
            mainNav.classList.remove("sticky");
        }
    }

    window.addEventListener("scroll", handleScroll);

    // 3. 로그인 버튼 처리 (모달 구현 시작점)
    const authBtn = document.querySelector(".top-auth-btn");
    authBtn.addEventListener("click", (e) => {
        // e.preventDefault()를 제거하여 기본 링크 이동 기능은 유지
        console.log("로그인/회원가입 페이지로 이동");
    });

    console.log("✨ 기억 속에서 다시 만나는 집 초기화 완료");
});
