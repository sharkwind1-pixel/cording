// =========================
// 1. DOM 요소 선택 (HTML 구조에 맞게 수정됨)
// =========================
const inputField = document.querySelector(".input_box .search-box");
const createBtn = document.querySelector(".input_box button");
const listContainer = document.querySelector(".todo-list");
const remainingCountSpan = document.querySelector(".remaining-count");
// 7. 할 일이 없을 때 전체 문구를 숨기기 위한 선택자
const remainingTodosMessage = document.querySelector(
    ".remaining-todos-message"
);

// 데이터 구조: 문자열 배열 -> 객체 배열로 변경하여 '완료 여부'를 저장
// { content: '할일 내용', completed: false }
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// 로컬 스토리지에 todos 배열을 저장하는 함수
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// =========================
// 기능 - 1. 할 일 추가하기
// =========================
createBtn.addEventListener("click", () => {
    const inputValue = inputField.value.trim(); // 9. 공백 제거 후 값 확인

    if (!inputValue) {
        alert("할 일을 입력하세요.");
        return;
    }

    // 새로운 할 일을 객체 형태로 배열에 추가
    const newTodo = {
        content: inputValue,
        completed: false,
    };

    todos.push(newTodo);
    saveTodos();

    inputField.value = ""; // 입력 필드 초기화
    renderTodos(); // 목록 갱신
});

// =========================
// 기능 - 2, 3, 4, 5, 7. 할 일 목록 렌더링 및 이벤트 처리
// =========================
function renderTodos() {
    listContainer.innerHTML = ""; // 기존 목록 초기화

    // 3. 남은 할 일(미완료) 갯수 계산
    const remainingCount = todos.filter((todo) => !todo.completed).length;
    remainingCountSpan.textContent = remainingCount;

    // 7. 할 일 목록이 없는 경우 (UX)
    if (todos.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent =
            "조회 가능한 할 일이 없습니다. 할 일을 추가하세요!";

        remainingTodosMessage.style.display = "none"; // Footer의 남은 할 일 문구 숨김

        listContainer.appendChild(emptyMessage);
        return;
    }

    // 7. 할 일 목록이 있을 때 Footer 문구 표시
    remainingTodosMessage.style.display = "block";

    // 할 일 목록이 있는 경우
    // 10. (추가 기능) 우선순위 처리가 필요하다면, 이 지점에서 todos 배열을 정렬할 수 있습니다.

    todos.forEach((todo, index) => {
        const listItem = document.createElement("li");
        listItem.classList.add("task-item");

        // 4. 완료된 할 일 스타일 적용 (CSS 클래스)
        if (todo.completed) {
            listItem.classList.add("completed");
        }

        // 고유 ID 생성 (label과 input 연결용)
        const taskId = `task_${index}_${Date.now()}`;

        // 체크박스 생성
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = taskId;
        checkbox.checked = todo.completed; // 데이터의 완료 여부 반영

        // 라벨 생성 (할 일 내용)
        const todoTextLabel = document.createElement("label");
        todoTextLabel.htmlFor = taskId;
        todoTextLabel.textContent = todo.content;

        // 삭제 버튼 생성
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerHTML = '<i data-lucide="x"></i>';

        // 4, 5. 체크박스 이벤트 리스너: 완료/복구 처리
        checkbox.addEventListener("change", (e) => {
            const isCompleted = e.target.checked;

            // 4. 리스트 아이템에 클래스 토글 (CSS 스타일 변경)
            listItem.classList.toggle("completed", isCompleted);

            // 5. todos 배열 내의 해당 객체 상태 업데이트
            todos[index].completed = isCompleted;

            saveTodos();

            // 3. 남은 할 일 갯수 재계산 및 화면 업데이트
            const newRemainingCount = todos.filter((t) => !t.completed).length;
            remainingCountSpan.textContent = newRemainingCount;
        });

        // 6. 할 일 삭제하기
        deleteBtn.addEventListener("click", () => {
            todos.splice(index, 1); // 해당 인덱스 요소 1개 삭제
            saveTodos();
            renderTodos(); // 화면 갱신
        });

        listItem.append(checkbox, todoTextLabel, deleteBtn);
        listContainer.appendChild(listItem);
    });

    // Lucide 아이콘 렌더링
    if (typeof lucide !== "undefined" && lucide.createIcons) {
        lucide.createIcons();
    }
}

// 페이지 로드 시 할 일 목록 렌더링
renderTodos();
