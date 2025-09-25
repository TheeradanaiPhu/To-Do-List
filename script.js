let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTask");
const exportBtn = document.getElementById("exportPDF");
const filterCategory = document.getElementById("filterCategory");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";
  let filtered = filter === "all" ? tasks : tasks.filter(t => t.category === filter);

  filtered.forEach((task, index) => {
    let li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
      <div>
        <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleComplete(${index})">
        <strong style="text-decoration:${task.completed ? 'line-through' : 'none'};">
          ${task.title}
        </strong> 
        [${task.category}] - ${task.dueDate}
      </div>
      <button onclick="deleteTask(${index})">ลบ</button>
    `;
    taskList.appendChild(li);
  });
}

function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const category = document.getElementById("taskCategory").value;
  const due = document.getElementById("taskDue").value;

  if (title && due) {
    tasks.push({ title, category, dueDate: due, completed: false });
    saveTasks();
    renderTasks(filterCategory.value);
    // เคลียร์ช่องกรอก
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDue").value = "";
  } else {
    alert("กรุณากรอกชื่องานและวันครบกำหนด");
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks(filterCategory.value);
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks(filterCategory.value);
}

async function exportPDFfile() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("To-Do List", 10, 10);

  tasks.forEach((task, i) => {
    doc.text(
      `${i+1}. ${task.title} [${task.category}] - ${task.dueDate} ${task.completed ? "(เสร็จแล้ว)" : ""}`, 
      10, 
      20 + (i * 10)
    );
  });

  doc.save("todo-list.pdf");
}

addTaskBtn.addEventListener("click", addTask);
exportBtn.addEventListener("click", exportPDFfile);
filterCategory.addEventListener("change", e => renderTasks(e.target.value));

renderTasks();
