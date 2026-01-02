document.addEventListener("DOMContentLoaded", () => {

  const input = document.querySelector(".task-input");
  const addButton = document.querySelector(".addtask-btn");
  const list = document.querySelector("#task-list");
  const emptyImage = document.querySelector(".empty-image");
  const progress = document.querySelector("#progress");
  const numbers = document.querySelector("#numbers");

  function emptyImages() {
    emptyImage.style.display = list.children.length === 0 ? "block" : "none";
  }

  function updateProgress() {
    const total = list.children.length;
    const completed = list.querySelectorAll("input.checkbox:checked").length;

    numbers.textContent = `${completed}/${total}`;
    const percent = total === 0 ? 0 : (completed / total) * 100;
    progress.style.width = percent + "%";
  }

  function addTask(e) {
    e.preventDefault();

    const taskText = input.value.trim();
    if (!taskText) return;

    const li = document.createElement("li");
    li.innerHTML = `
      <input type="checkbox" class="checkbox">
      <span>${taskText}</span>
      <div class="task-buttons">
        <button class="edit-button"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-button"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    const checkbox = li.querySelector(".checkbox");
    const editBtn = li.querySelector(".edit-button");
    const deleteBtn = li.querySelector(".delete-button");

    checkbox.addEventListener("change", updateProgress);

    editBtn.addEventListener("click", () => {
      if (!checkbox.checked) {
        input.value = li.querySelector("span").textContent;
        li.remove();
        updateProgress();
        emptyImages();
      }
    });

    deleteBtn.addEventListener("click", () => {
      li.remove();
      updateProgress();
      emptyImages();
    });

    list.appendChild(li);
    input.value = "";
    updateProgress();
    emptyImages();
  }

  addButton.addEventListener("click", addTask);

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTask(e);
    }
  });

});
