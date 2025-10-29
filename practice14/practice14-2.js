const STORAGE_KEY = "memorial_pets";
const CURRENT_PET_KEY = "current_pet_id";

let petsData = { pets: [], currentPetId: null };
let isEditMode = false;
let petToEditId = null;
let currentLightboxIndex = 0;

let cropModal, cropContainer, cropImage;
let isDragging = false;
let startX, startY, startLeft, startTop;

// --- 앱 초기화 ---
document.addEventListener("DOMContentLoaded", () => {
    initializeDOMElements();
    loadData();
    initializeUI();
    setupEventListeners();
    updateDisplay();
    startPetalAnimation();
});

function initializeDOMElements() {
    cropModal = document.getElementById("cropModal");
    cropContainer = document.getElementById("cropContainer");
    cropImage = document.getElementById("cropImage");
}

// --- 데이터 관리 ---
function loadData() {
    const savedPets = localStorage.getItem(STORAGE_KEY);
    if (savedPets) petsData.pets = JSON.parse(savedPets);
    const currentId = localStorage.getItem(CURRENT_PET_KEY);
    petsData.currentPetId =
        currentId && petsData.pets.find((p) => p.id === currentId)
            ? currentId
            : petsData.pets.length > 0
            ? petsData.pets[0].id
            : null;
}
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(petsData.pets));
    if (petsData.currentPetId) {
        localStorage.setItem(CURRENT_PET_KEY, petsData.currentPetId);
    } else {
        localStorage.removeItem(CURRENT_PET_KEY);
    }
}
function getCurrentPet() {
    return petsData.currentPetId
        ? petsData.pets.find((p) => p.id === petsData.currentPetId)
        : null;
}

// --- UI 업데이트 ---
function updateDisplay() {
    const hasPets = petsData.pets.length > 0 && petsData.currentPetId;
    document.getElementById("emptyMemorial").style.display = hasPets
        ? "none"
        : "flex";
    document.getElementById("memorialSpace").style.display = hasPets
        ? "block"
        : "none";
    document.getElementById("memorialTabs").style.display = hasPets
        ? "flex"
        : "none";
    document.getElementById("tabContentContainer").style.display = hasPets
        ? "block"
        : "none";
    document.getElementById("addAnotherSection").style.display = hasPets
        ? "block"
        : "none";

    if (hasPets) {
        renderPetSwitcher();
        renderCurrentPet();
    }
}
function initializeUI() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");
    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabBtns.forEach((b) => b.classList.remove("active"));
            tabContents.forEach((c) => c.classList.remove("active"));
            btn.classList.add("active");
            document
                .getElementById(`${btn.dataset.tab}-tab`)
                .classList.add("active");
        });
    });
}

// --- 이벤트 리스너 설정 ---
function setupEventListeners() {
    // 생성/수정/삭제
    document
        .getElementById("createFirstBtn")
        .addEventListener("click", setupCreateMode);
    document
        .getElementById("addAnotherBtn")
        .addEventListener("click", setupCreateMode);
    document
        .getElementById("editPetBtn")
        .addEventListener("click", setupEditMode);
    document
        .getElementById("deletePetBtn")
        .addEventListener("click", deleteCurrentPet);
    document
        .getElementById("createPetForm")
        .addEventListener("submit", handlePetFormSubmit);
    document
        .getElementById("closeCreateModal")
        .addEventListener("click", closeCreateModal);
    document
        .getElementById("cancelCreateBtn")
        .addEventListener("click", closeCreateModal);

    // 대표 사진
    document
        .getElementById("photoUploadArea")
        .addEventListener("click", () =>
            document.getElementById("petPhotoInput").click()
        );
    document
        .getElementById("petPhotoInput")
        .addEventListener("change", handlePhotoSelect);
    document
        .getElementById("deletePhotoBtn")
        .addEventListener("click", deletePhoto);

    // 앨범
    document
        .getElementById("addPhotoBtn")
        .addEventListener("click", () =>
            document.getElementById("albumFileInput").click()
        );
    document
        .getElementById("albumFileInput")
        .addEventListener("change", handleAlbumUpload);

    // 이벤트 위임
    document
        .getElementById("photoGrid")
        .addEventListener("click", handleAlbumClick);
    document.addEventListener("mousemove", onDrag);
    document.addEventListener("mouseup", endDrag);
    document.addEventListener("mouseleave", endDrag);

    // 라이트박스
    document
        .getElementById("lightboxClose")
        .addEventListener("click", closeLightbox);
    document
        .getElementById("lightboxPrev")
        .addEventListener("click", () => navigateLightbox(-1));
    document
        .getElementById("lightboxNext")
        .addEventListener("click", () => navigateLightbox(1));

    // 사진 조정 모달
    document
        .getElementById("cancelCropBtn")
        .addEventListener("click", closeCropModal);
    document
        .getElementById("applyCropBtn")
        .addEventListener("click", applyCrop);
    cropImage.addEventListener("mousedown", startDrag);

    // 편지/헌화
    document
        .getElementById("writeLetterBtn")
        .addEventListener("click", openLetterModal);
    document
        .querySelectorAll(".flower-btn")
        .forEach((btn) =>
            btn.addEventListener("click", () => addFlower(btn.dataset.flower))
        );
    document
        .getElementById("submitLetterBtn")
        .addEventListener("click", handleSubmitLetter);
    document
        .getElementById("closeLetterModal")
        .addEventListener("click", closeLetterModal);
    document
        .getElementById("cancelLetterBtn")
        .addEventListener("click", closeLetterModal);
}

// --- 핵심 로직 함수 ---

// 생성/수정 모달
function setupCreateMode() {
    isEditMode = false;
    document.getElementById("modalTitle").textContent = "추모 공간 만들기";
    document.getElementById("modalSubmitBtn").textContent = "만들기";
    openCreateModal();
}
function setupEditMode() {
    const pet = getCurrentPet();
    if (!pet) return;
    isEditMode = true;
    petToEditId = pet.id;
    document.getElementById("modalTitle").textContent = "정보 수정하기";
    document.getElementById("modalSubmitBtn").textContent = "수정 완료";

    document.getElementById("petNameInput").value = pet.name;
    document.getElementById("petTypeInput").value = pet.type;
    document.getElementById("petBreedInput").value = pet.breed || "";
    document.getElementById("birthDateInput").value = pet.birthDate || "";
    document.getElementById("passDateInput").value = pet.passDate || "";

    if (pet.photo) {
        document.querySelector("#createPetModal .photo-preview").src =
            pet.photo;
        document.querySelector("#createPetModal .photo-preview").style.display =
            "block";
        document.querySelector(
            "#createPetModal .upload-placeholder"
        ).style.display = "none";
        document.getElementById("deletePhotoBtn").style.display = "block";
    } else {
        deletePhoto();
    }
    openCreateModal();
}
function openCreateModal() {
    document.getElementById("createPetModal").classList.add("active");
}
function closeCreateModal() {
    document.getElementById("createPetModal").classList.remove("active");
    document.getElementById("createPetForm").reset();
    deletePhoto();
}
function handlePetFormSubmit(event) {
    event.preventDefault();
    const photoPreview = document.querySelector(
        "#createPetModal .photo-preview"
    );
    let photoSrc = null;

    if (photoPreview && photoPreview.src.startsWith("data:image")) {
        photoSrc = photoPreview.src;
    } else if (isEditMode) {
        const currentPet = getCurrentPet();
        if (currentPet && photoPreview.style.display !== "none") {
            photoSrc = currentPet.photo;
        }
    }

    const formData = {
        name: document.getElementById("petNameInput").value,
        type: document.getElementById("petTypeInput").value,
        breed: document.getElementById("petBreedInput").value,
        birthDate: document.getElementById("birthDateInput").value,
        passDate: document.getElementById("passDateInput").value,
        photo: photoSrc,
    };

    if (isEditMode) {
        const petIndex = petsData.pets.findIndex((p) => p.id === petToEditId);
        if (petIndex > -1) {
            petsData.pets[petIndex] = {
                ...petsData.pets[petIndex],
                ...formData,
            };
            alert(`${formData.name}의 정보가 수정되었습니다.`);
        }
    } else {
        const newPet = {
            id: `pet_${Date.now()}`,
            ...formData,
            album: [],
            letters: [],
            flowers: [],
        };
        petsData.pets.unshift(newPet);
        petsData.currentPetId = newPet.id;
        alert(`${newPet.name}(와)의 추모 공간이 만들어졌습니다.`);
    }

    saveData();
    closeCreateModal();
    updateDisplay();
}

// 반려동물 삭제
function deleteCurrentPet() {
    const pet = getCurrentPet();
    if (!pet) return;
    if (
        confirm(
            `정말로 ${pet.name}의 추모 공간을 모두 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`
        )
    ) {
        petsData.pets = petsData.pets.filter((p) => p.id !== pet.id);
        petsData.currentPetId =
            petsData.pets.length > 0 ? petsData.pets[0].id : null;
        saveData();
        updateDisplay();
        alert(`${pet.name}의 추모 공간이 삭제되었습니다.`);
    }
}

// 대표 사진 (선택 > 조정 > 적용)
function handlePhotoSelect(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => openCropModal(e.target.result);
        reader.readAsDataURL(file);
    }
    event.target.value = "";
}
function deletePhoto() {
    document.getElementById("petPhotoInput").value = "";
    const photoPreview = document.querySelector(
        "#createPetModal .photo-preview"
    );
    photoPreview.src = "";
    photoPreview.style.display = "none";
    document.querySelector(
        "#createPetModal .upload-placeholder"
    ).style.display = "block";
    document.getElementById("deletePhotoBtn").style.display = "none";
}

// [핵심 수정] 사진 위치 조정 (Crop) 로직 전체 변경
function openCropModal(imageSrc) {
    cropModal.classList.add("active");
    cropImage.src = imageSrc;
    cropImage.onload = () => {
        setTimeout(() => {
            const cont = cropContainer;
            const img = cropImage;
            const contRatio = cont.offsetWidth / cont.offsetHeight;
            const imgRatio = img.naturalWidth / img.naturalHeight;

            if (contRatio > imgRatio) {
                img.style.width = `${cont.offsetWidth}px`;
                img.style.height = "auto";
            } else {
                img.style.height = `${cont.offsetHeight}px`;
                img.style.width = "auto";
            }

            img.style.left = `${(cont.offsetWidth - img.offsetWidth) / 2}px`;
            img.style.top = `${(cont.offsetHeight - img.offsetHeight) / 2}px`;
        }, 50);
    };
}
function closeCropModal() {
    cropModal.classList.remove("active");
    cropImage.src = "";
    cropImage.style.width = "auto";
    cropImage.style.height = "auto";
}
function applyCrop() {
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    const ratio = cropImage.naturalWidth / cropImage.offsetWidth;
    const sourceX = -parseFloat(cropImage.style.left) * ratio;
    const sourceY = -parseFloat(cropImage.style.top) * ratio;
    const sourceWidth = canvas.width * ratio;
    const sourceHeight = canvas.height * ratio;

    ctx.drawImage(
        cropImage,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        canvas.width,
        canvas.height
    );

    const croppedDataUrl = canvas.toDataURL("image/jpeg", 0.9);
    document.querySelector("#createPetModal .photo-preview").src =
        croppedDataUrl;
    document.querySelector("#createPetModal .photo-preview").style.display =
        "block";
    document.querySelector(
        "#createPetModal .upload-placeholder"
    ).style.display = "none";
    document.getElementById("deletePhotoBtn").style.display = "block";
    closeCropModal();
}
function startDrag(e) {
    e.preventDefault();
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startLeft = cropImage.offsetLeft;
    startTop = cropImage.offsetTop;
}
function onDrag(e) {
    if (!isDragging) return;
    let newLeft = startLeft + e.clientX - startX;
    let newTop = startTop + e.clientY - startY;

    if (cropImage.offsetWidth > cropContainer.offsetWidth) {
        newLeft = Math.min(
            0,
            Math.max(cropContainer.offsetWidth - cropImage.offsetWidth, newLeft)
        );
    } else {
        newLeft = (cropContainer.offsetWidth - cropImage.offsetWidth) / 2;
    }

    if (cropImage.offsetHeight > cropContainer.offsetHeight) {
        newTop = Math.min(
            0,
            Math.max(
                cropContainer.offsetHeight - cropImage.offsetHeight,
                newTop
            )
        );
    } else {
        newTop = (cropContainer.offsetHeight - cropImage.offsetHeight) / 2;
    }

    cropImage.style.left = `${newLeft}px`;
    cropImage.style.top = `${newTop}px`;
}
function endDrag() {
    isDragging = false;
}

// 앨범
function handleAlbumUpload(event) {
    const files = event.target.files;
    const numFiles = files.length; // [핵심 수정] 파일 개수를 먼저 저장
    if (numFiles === 0) return;

    const pet = getCurrentPet();
    if (!pet) return;
    if (!pet.album) pet.album = [];

    const promises = Array.from(files).map(
        (file) =>
            new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) =>
                    resolve({
                        type: file.type.startsWith("video/")
                            ? "video"
                            : "photo",
                        url: e.target.result,
                    });
                reader.readAsDataURL(file);
            })
    );

    Promise.all(promises).then((results) => {
        results.forEach((res) =>
            pet.album.push({
                id: `media_${Date.now()}_${Math.random()}`,
                ...res,
            })
        );
        saveData();
        renderAlbum(pet);
        alert(`${numFiles}개의 파일이 앨범에 추가되었습니다.`); // 정확한 개수로 알림
    });
    event.target.value = "";
}
function handleAlbumClick(e) {
    const deleteBtn = e.target.closest(".album-item-delete");
    const item = e.target.closest(".album-item");
    if (deleteBtn) {
        e.stopPropagation();
        deleteAlbumItem(parseInt(deleteBtn.dataset.index, 10));
    } else if (item) {
        openLightbox(parseInt(item.dataset.index, 10));
    }
}
function deleteAlbumItem(index) {
    const pet = getCurrentPet();
    if (!pet || !pet.album) return;
    if (confirm("이 사진/영상을 앨범에서 삭제하시겠습니까?")) {
        pet.album.splice(index, 1);
        saveData();
        renderAlbum(pet);
    }
}

// 라이트박스
function openLightbox(index) {
    const pet = getCurrentPet();
    if (!pet || !pet.album) return;
    currentLightboxIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    showLightboxMedia(index);
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
    const video = document.getElementById("lightboxVideo");
    video.pause();
    video.src = "";
}
function showLightboxMedia(index) {
    const pet = getCurrentPet();
    if (!pet.album[index]) {
        closeLightbox();
        return;
    }
    const item = pet.album[index];
    const imgEl = document.getElementById("lightboxImage");
    const videoEl = document.getElementById("lightboxVideo");
    imgEl.style.display = item.type === "photo" ? "block" : "none";
    videoEl.style.display = item.type === "video" ? "block" : "none";
    if (item.type === "photo") {
        imgEl.src = item.url;
        videoEl.src = "";
        videoEl.pause();
    } else {
        videoEl.src = item.url;
        imgEl.src = "";
        videoEl.play();
    }
}
function navigateLightbox(direction) {
    const pet = getCurrentPet();
    if (!pet.album || pet.album.length === 0) return;
    currentLightboxIndex =
        (currentLightboxIndex + direction + pet.album.length) %
        pet.album.length;
    showLightboxMedia(currentLightboxIndex);
}

// 편지 및 헌화
function openLetterModal() {
    const pet = getCurrentPet();
    if (!pet) return;
    document.getElementById(
        "letterModalTitle"
    ).textContent = `${pet.name}에게 편지 쓰기`;
    document.getElementById("letterModal").classList.add("active");
}
function closeLetterModal() {
    document.getElementById("letterModal").classList.remove("active");
    document.getElementById("letterTextarea").value = "";
}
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
    pet.letters.unshift({ date: dateStr, content: content });
    saveData();
    renderCurrentPet();
    closeLetterModal();
    alert("편지가 전송되었습니다.");
}
function addFlower(flower) {
    const pet = getCurrentPet();
    if (!pet) return;
    if (!pet.flowers) pet.flowers = [];
    pet.flowers.push(flower);
    saveData();
    renderFlowers(pet);
}

// --- 화면 렌더링 함수 ---
function renderCurrentPet() {
    const pet = getCurrentPet();
    if (!pet) return;

    document.getElementById("petName").textContent = pet.name;
    document.getElementById("petDates").textContent = formatDateRange(
        pet.birthDate,
        pet.passDate
    );
    document.getElementById("petBreed").textContent = `${pet.type}${
        pet.breed ? ` / ${pet.breed}` : ""
    }`;

    const mainPhoto = document.getElementById("mainPhoto");
    mainPhoto.src = pet.photo
        ? pet.photo
        : `https://via.placeholder.com/600x600/FFE4E1/8B4513?text=${encodeURIComponent(
              pet.name
          )}`;

    const previewDate = document.getElementById("recentLetterDate");
    const previewContent = document.getElementById("recentLetterContent");
    if (pet.letters && pet.letters.length > 0) {
        previewDate.textContent = pet.letters[0].date;
        previewContent.innerHTML = pet.letters[0].content.replace(
            /\n/g,
            "<br>"
        );
    } else {
        previewDate.textContent = "";
        previewContent.innerHTML =
            "아직 작성된 편지가 없습니다.<br>첫 편지를 작성해보세요.";
    }

    renderLetters(pet);
    renderFlowers(pet);
    renderAlbum(pet);
}
function renderPetSwitcher() {
    const switcher = document.getElementById("petSwitcher");
    if (petsData.pets.length <= 1) {
        switcher.style.display = "none";
        return;
    }
    switcher.style.display = "flex";
    switcher.innerHTML = petsData.pets
        .map(
            (pet) =>
                `<button class="pet-switch-btn ${
                    pet.id === petsData.currentPetId ? "active" : ""
                }" data-pet-id="${pet.id}">${pet.name}</button>`
        )
        .join("");
    switcher.querySelectorAll(".pet-switch-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            petsData.currentPetId = e.target.dataset.petId;
            saveData();
            updateDisplay();
        });
    });
}
function renderLetters(pet) {
    const list = document.getElementById("letterList");
    if (!pet.letters || pet.letters.length === 0) {
        list.innerHTML =
            '<p style="text-align: center; color: #a1887f;">아직 편지가 없습니다.</p>';
        return;
    }
    list.innerHTML = pet.letters
        .map(
            (letter) =>
                `<div class="letter-item"><div class="letter-header"><span class="letter-date">${
                    letter.date
                }</span></div><div class="letter-content">${letter.content.replace(
                    /\n/g,
                    "<br>"
                )}</div></div>`
        )
        .join("");
}
function renderFlowers(pet) {
    const display = document.getElementById("flowerDisplay");
    if (!pet.flowers || pet.flowers.length === 0) {
        display.innerHTML = "";
        return;
    }
    display.innerHTML = pet.flowers
        .map((flower) => `<div class="flower-item">${flower}</div>`)
        .join("");
}
function renderAlbum(pet) {
    const grid = document.getElementById("photoGrid");
    if (!pet.album || pet.album.length === 0) {
        grid.innerHTML =
            '<p style="text-align: center; color: #a1887f; grid-column: 1 / -1;">앨범에 사진이나 영상이 없습니다.</p>';
        return;
    }
    grid.innerHTML = pet.album
        .map((item, index) => {
            const thumbnail =
                item.type === "photo"
                    ? `<img src="${item.url}" alt="앨범 사진">`
                    : `<video src="${item.url}#t=0.5" preload="metadata"></video>`;
            return `<div class="album-item" data-index="${index}" data-type="${item.type}"><button class="album-item-delete" data-index="${index}">&times;</button>${thumbnail}</div>`;
        })
        .join("");
}

// --- 유틸리티 및 애니메이션 ---
function formatDateRange(start, end) {
    if (!start && !end) return "함께한 날들을 기억합니다";
    const formatDate = (dStr) => {
        if (!dStr) return "?";
        const d = new Date(dStr);
        return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(
            2,
            "0"
        )}.${String(d.getDate()).padStart(2, "0")}`;
    };
    return `${formatDate(start)} ~ ${formatDate(end)}`;
}
function startPetalAnimation() {
    const fallingPetals = document.getElementById("fallingPetals");
    if (!fallingPetals) return;
    setInterval(() => {
        const petal = document.createElement("div");
        petal.className = "petal";
        petal.textContent = ["🌸", "🌺", "🌷"][Math.floor(Math.random() * 3)];
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.animationDuration = `${Math.random() * 3 + 5}s`;
        petal.style.opacity = (Math.random() * 0.3 + 0.2).toString();
        fallingPetals.appendChild(petal);
        setTimeout(() => petal.remove(), 8000);
    }, 5000);
}
