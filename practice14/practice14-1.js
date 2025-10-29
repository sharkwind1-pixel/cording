// 로컬 스토리지 키
const STORAGE_KEY = "memorial_pets";
const CURRENT_PET_KEY = "current_pet_id";

// 데이터 구조
let petsData = {
    pets: [],
    currentPetId: null,
};

// 페이지 로드 시 초기화
document.addEventListener("DOMContentLoaded", () => {
    loadData();
    initializeUI();
    setupEventListeners();
    renderPetSwitcher();

    if (petsData.pets.length > 0) {
        showMemorialSpace();
        renderCurrentPet();
    } else {
        showEmptyState();
    }

    startPetalAnimation();
});

// 데이터 로드
function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        petsData.pets = JSON.parse(saved);
    }

    const currentId = localStorage.getItem(CURRENT_PET_KEY);
    if (currentId && petsData.pets.find((p) => p.id === currentId)) {
        petsData.currentPetId = currentId;
    } else if (petsData.pets.length > 0) {
        petsData.currentPetId = petsData.pets[0].id;
    }
}

// 데이터 저장
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(petsData.pets));
    if (petsData.currentPetId) {
        localStorage.setItem(CURRENT_PET_KEY, petsData.currentPetId);
    }
}

// 현재 반려동물 가져오기
function getCurrentPet() {
    return petsData.pets.find((p) => p.id === petsData.currentPetId);
}

// UI 초기화
function initializeUI() {
    // 탭 전환
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const tabName = btn.dataset.tab;

            tabBtns.forEach((b) => b.classList.remove("active"));
            tabContents.forEach((c) => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(`${tabName}-tab`).classList.add("active");
        });
    });
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // 첫 추모 공간 만들기
    document
        .getElementById("createFirstBtn")
        ?.addEventListener("click", openCreateModal);

    // 다른 친구 추가
    document
        .getElementById("addAnotherBtn")
        ?.addEventListener("click", openCreateModal);

    // 추모 공간 생성 모달
    document
        .getElementById("closeCreateModal")
        ?.addEventListener("click", closeCreateModal);
    document
        .getElementById("cancelCreateBtn")
        ?.addEventListener("click", closeCreateModal);
    document
        .getElementById("createPetForm")
        ?.addEventListener("submit", handleCreatePet);

    // 사진 업로드
    const photoUploadArea = document.getElementById("photoUploadArea");
    const photoInput = document.getElementById("petPhotoInput");

    photoUploadArea?.addEventListener("click", () => photoInput?.click());
    photoInput?.addEventListener("change", handlePhotoUpload);

    // 편지 쓰기 모달
    document
        .getElementById("writeLetterBtn")
        ?.addEventListener("click", openLetterModal);
    document
        .getElementById("closeLetterModal")
        ?.addEventListener("click", closeLetterModal);
    document
        .getElementById("cancelLetterBtn")
        ?.addEventListener("click", closeLetterModal);
    document
        .getElementById("submitLetterBtn")
        ?.addEventListener("click", handleSubmitLetter);

    // 헌화하기
    document.querySelectorAll(".flower-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const flower = btn.dataset.flower;
            addFlower(flower);
        });
    });

    // 사진 추가 버튼
    document.getElementById("addPhotoBtn")?.addEventListener("click", () => {
        alert("사진 업로드 기능\n(실제 구현 시 파일 선택 및 저장)");
    });

    // 모달 외부 클릭 시 닫기
    document
        .getElementById("createPetModal")
        ?.addEventListener("click", (e) => {
            if (e.target.id === "createPetModal") closeCreateModal();
        });
    document.getElementById("letterModal")?.addEventListener("click", (e) => {
        if (e.target.id === "letterModal") closeLetterModal();
    });
}

// 빈 상태 표시
function showEmptyState() {
    document.getElementById("emptyMemorial").style.display = "flex";
    document.getElementById("memorialSpace").style.display = "none";
    document.getElementById("memorialTabs").style.display = "none";
    document.getElementById("tabContentContainer").style.display = "none";
    document.getElementById("addAnotherSection").style.display = "none";
}

// 추모 공간 표시
function showMemorialSpace() {
    document.getElementById("emptyMemorial").style.display = "none";
    document.getElementById("memorialSpace").style.display = "block";
    document.getElementById("memorialTabs").style.display = "flex";
    document.getElementById("tabContentContainer").style.display = "block";
    document.getElementById("addAnotherSection").style.display = "block";
}

// 반려동물 전환 탭 렌더링
function renderPetSwitcher() {
    const switcher = document.getElementById("petSwitcher");
    if (!switcher) return;

    if (petsData.pets.length <= 1) {
        switcher.style.display = "none";
        return;
    }

    switcher.style.display = "flex";
    switcher.innerHTML = petsData.pets
        .map(
            (pet) => `
        <button class="pet-switch-btn ${
            pet.id === petsData.currentPetId ? "active" : ""
        }" data-pet-id="${pet.id}">
            ${pet.name}
        </button>
    `
        )
        .join("");

    // 전환 버튼 이벤트
    switcher.querySelectorAll(".pet-switch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            petsData.currentPetId = btn.dataset.petId;
            saveData();
            renderPetSwitcher();
            renderCurrentPet();
        });
    });
}

// 현재 반려동물 정보 렌더링
function renderCurrentPet() {
    const pet = getCurrentPet();
    if (!pet) return;

    // 기본 정보
    document.getElementById("petName").textContent = pet.name;
    document.getElementById("petDates").textContent = formatDateRange(
        pet.birthDate,
        pet.passDate
    );
    document.getElementById("petBreed").textContent = formatBreedInfo(pet);

    // 대표 사진
    const mainPhoto = document.getElementById("mainPhoto");
    if (pet.photo) {
        mainPhoto.src = pet.photo;
        mainPhoto.alt = pet.name;
    } else {
        mainPhoto.src = `https://via.placeholder.com/800x400/FFE4E1/8B4513?text=${encodeURIComponent(
            pet.name
        )}`;
    }

    // 최근 편지
    renderRecentLetter(pet);

    // 사진 앨범
    renderPhotoAlbum(pet);

    // 편지함
    renderLetters(pet);

    // 헌화
    renderFlowers(pet);

    // 편지 쓰기 버튼 텍스트
    document.getElementById(
        "letterModalTitle"
    ).textContent = `${pet.name}에게 편지 쓰기`;
    document.getElementById(
        "flowerGuide"
    ).textContent = `${pet.name}에게 꽃을 올려주세요`;
}

// 날짜 범위 포맷
function formatDateRange(birth, pass) {
    if (!birth && !pass) return "";
    if (!birth) return pass;
    if (!pass) return birth + " —";

    const b = new Date(birth);
    const p = new Date(pass);

    return `${b.getFullYear()}. ${String(b.getMonth() + 1).padStart(
        2,
        "0"
    )}. ${String(b.getDate()).padStart(2, "0")} — ${p.getFullYear()}. ${String(
        p.getMonth() + 1
    ).padStart(2, "0")}. ${String(p.getDate()).padStart(2, "0")}`;
}

// 품종 정보 포맷
function formatBreedInfo(pet) {
    const parts = [];
    if (pet.breed) parts.push(pet.breed);
    if (pet.type) parts.push(pet.type);

    if (pet.birthDate && pet.passDate) {
        const b = new Date(pet.birthDate);
        const p = new Date(pet.passDate);
        const years = p.getFullYear() - b.getFullYear();
        const months = p.getMonth() - b.getMonth();
        const totalMonths = years * 12 + months;
        const y = Math.floor(totalMonths / 12);
        const m = totalMonths % 12;

        if (y > 0) parts.push(`함께한 시간 ${y}년 ${m}개월`);
        else parts.push(`함께한 시간 ${m}개월`);
    }

    return parts.join(" • ");
}

// 최근 편지 렌더링
function renderRecentLetter(pet) {
    const preview = document.getElementById("recentLetterPreview");
    if (!pet.letters || pet.letters.length === 0) {
        document.getElementById("recentLetterDate").textContent = "";
        document.getElementById("recentLetterContent").innerHTML =
            "아직 작성된 편지가 없습니다.<br>첫 편지를 작성해보세요.";
        return;
    }

    const recent = pet.letters[0];
    document.getElementById("recentLetterDate").textContent = recent.date;
    document.getElementById("recentLetterContent").innerHTML =
        recent.content.replace(/\n/g, "<br>");
}

// 사진 앨범 렌더링
function renderPhotoAlbum(pet) {
    const grid = document.getElementById("photoGrid");
    if (!pet.photos || pet.photos.length === 0) {
        grid.innerHTML =
            '<p style="text-align: center; color: #a1887f; grid-column: 1/-1;">아직 사진이 없습니다.</p>';
        return;
    }

    grid.innerHTML = pet.photos
        .map(
            (photo) => `
        <div class="photo-item">
            <img src="${photo.url}" alt="${pet.name}">
            <span class="photo-date">${photo.date}</span>
        </div>
    `
        )
        .join("");
}

// 편지함 렌더링
function renderLetters(pet) {
    const list = document.getElementById("letterList");
    if (!pet.letters || pet.letters.length === 0) {
        list.innerHTML =
            '<p style="text-align: center; color: #a1887f;">아직 편지가 없습니다.</p>';
        return;
    }

    list.innerHTML = pet.letters
        .map(
            (letter) => `
        <div class="letter-item">
            <div class="letter-header">
                <span class="letter-date">${letter.date}</span>
            </div>
            <div class="letter-content">${letter.content.replace(
                /\n/g,
                "<br>"
            )}</div>
        </div>
    `
        )
        .join("");
}

// 헌화 렌더링
function renderFlowers(pet) {
    const display = document.getElementById("flowerDisplay");
    if (!pet.flowers || pet.flowers.length === 0) {
        display.innerHTML = "";
        return;
    }

    display.innerHTML = pet.flowers
        .map(
            (flower) => `
        <div class="flower-item">${flower}</div>
    `
        )
        .join("");
}

// 추모 공간 생성 모달 열기
function openCreateModal() {
    document.getElementById("createPetModal").classList.add("active");
}

// 추모 공간 생성 모달 닫기
function closeCreateModal() {
    document.getElementById("createPetModal").classList.remove("active");
    document.getElementById("createPetForm").reset();
    document.getElementById("photoUploadArea").innerHTML = `
        <div class="upload-placeholder">
            <span class="upload-icon">📷</span>
            <p>클릭하여 사진 업로드</p>
        </div>
    `;
}

// 사진 업로드 처리
function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById("photoUploadArea").innerHTML = `
            <img src="${e.target.result}" style="max-width: 100%; max-height: 200px; border-radius: 10px;">
            <p style="margin-top: 10px; color: #8d6e63;">클릭하여 다른 사진 선택</p>
        `;
    };
    reader.readAsDataURL(file);
}

// 추모 공간 생성 처리
function handleCreatePet(e) {
    e.preventDefault();

    const photoInput = document.getElementById("petPhotoInput");
    const photoData = photoInput.files[0]
        ? document.querySelector("#photoUploadArea img")?.src
        : null;

    const newPet = {
        id: "pet_" + Date.now(),
        name: document.getElementById("petNameInput").value,
        type: document.getElementById("petTypeInput").value,
        breed: document.getElementById("petBreedInput").value,
        birthDate: document.getElementById("birthDateInput").value,
        passDate: document.getElementById("passDateInput").value,
        photo: photoData,
        letters: [],
        photos: [],
        flowers: [],
    };

    petsData.pets.unshift(newPet);
    petsData.currentPetId = newPet.id;
    saveData();

    closeCreateModal();
    showMemorialSpace();
    renderPetSwitcher();
    renderCurrentPet();

    alert(`${newPet.name}의 추모 공간이 만들어졌습니다.`);
}

// 편지 쓰기 모달 열기
function openLetterModal() {
    document.getElementById("letterModal").classList.add("active");
}

// 편지 쓰기 모달 닫기
function closeLetterModal() {
    document.getElementById("letterModal").classList.remove("active");
    document.getElementById("letterTextarea").value = "";
}

// 편지 제출 처리
function handleSubmitLetter() {
    const content = document.getElementById("letterTextarea").value.trim();
    if (!content) return;

    const pet = getCurrentPet();
    if (!pet) return;

    const today = new Date();
    const dateStr = `${today.getFullYear()}년 ${
        today.getMonth() + 1
    }월 ${today.getDate()}일`;

    if (!pet.letters) pet.letters = [];
    pet.letters.unshift({
        date: dateStr,
        content: content,
    });

    saveData();
    renderCurrentPet();
    closeLetterModal();

    alert("편지가 전송되었습니다.");
}

// 헌화 추가
function addFlower(flower) {
    const pet = getCurrentPet();
    if (!pet) return;

    if (!pet.flowers) pet.flowers = [];
    pet.flowers.push(flower);

    saveData();
    renderFlowers(pet);
}

// 떨어지는 꽃잎 애니메이션
function startPetalAnimation() {
    const fallingPetals = document.getElementById("fallingPetals");
    const petals = ["🌸", "🌺", "🌷"];

    function createPetal() {
        const petal = document.createElement("div");
        petal.className = "petal";
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDuration = Math.random() * 3 + 5 + "s";
        petal.style.opacity = Math.random() * 0.3 + 0.2;

        fallingPetals.appendChild(petal);

        setTimeout(() => petal.remove(), 8000);
    }

    // 5초마다 꽃잎 하나씩
    setInterval(createPetal, 5000);

    // 초기 꽃잎 3개
    for (let i = 0; i < 3; i++) {
        setTimeout(createPetal, i * 2000);
    }
}

console.log("✨ 개인화된 추모 공간 시스템 초기화 완료");
document.addEventListener("DOMContentLoaded", () => {
    const createBtn = document.getElementById("createBtn");
    const modal = document.getElementById("createModal");
    const cancelCreate = document.getElementById("cancelCreate");
    const confirmCreate = document.getElementById("confirmCreate");
    const emptyMemorial = document.getElementById("emptyMemorial");
    const memorialSpace = document.getElementById("memorialSpace");

    const petNameEl = document.getElementById("petName");
    const petDatesEl = document.getElementById("petDates");
    const petBreedEl = document.getElementById("petBreed");
    const petPhotoEl = document.getElementById("memorialPhoto");
    const petalsContainer = document.querySelector(".falling-petals");

    // “추모공간 만들기” 클릭 → 폼 열기
    createBtn.addEventListener("click", () => {
        modal.classList.remove("hidden");
    });

    // “취소” → 폼 닫기
    cancelCreate.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    // “생성하기” 클릭 시 → 정보 받아서 추모공간 표시
    confirmCreate.addEventListener("click", () => {
        const name = document.getElementById("inputName").value.trim();
        const breed = document.getElementById("inputBreed").value.trim();
        const birth = document.getElementById("inputBirth").value;
        const death = document.getElementById("inputDeath").value;
        const photo = document.getElementById("inputPhoto").value.trim();

        if (!name || !breed || !birth || !death) {
            alert("모든 필드를 입력해주세요.");
            return;
        }

        petNameEl.textContent = name;
        petBreedEl.textContent = breed;
        petDatesEl.textContent = `${birth} - ${death}`;
        petPhotoEl.src = photo || "https://placekitten.com/1000/600";

        // 화면 전환
        modal.classList.add("hidden");
        emptyMemorial.style.display = "none";
        memorialSpace.style.display = "block";

        generatePetals();
    });

    // 꽃잎 애니메이션
    function generatePetals() {
        for (let i = 0; i < 25; i++) {
            const petal = document.createElement("div");
            petal.classList.add("petal");
            const size = Math.random() * 10 + 10 + "px";
            const left = Math.random() * 100 + "vw";
            const duration = Math.random() * 5 + 5 + "s";
            const delay = Math.random() * 5 + "s";
            petal.style.position = "absolute";
            petal.style.left = left;
            petal.style.width = size;
            petal.style.height = size;
            petal.style.animation = `fall ${duration} linear ${delay} infinite`;
            petal.textContent = "🌸";
            petalsContainer.appendChild(petal);
            setTimeout(() => petal.remove(), 10000);
        }
    }
});
