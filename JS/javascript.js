const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoTableBody = document.querySelector("#todo-table tbody");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterBtn = document.getElementById("filter-btn");

// Elemen "No Task Found"
const noTaskRow = document.createElement("tr");
noTaskRow.innerHTML = `
  <td colspan="4" class="text-center py-2 text-gray-500">No Task Found</td>
`;
todoTableBody.appendChild(noTaskRow);

// ====== Tambah Todo ======
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const task = todoInput.value.trim();
  const dueDate = dateInput.value;

  // Validasi input kosong
  if (!task || !dueDate) {
    alert("Form tidak boleh kosong!");
    return;
  }

  // Hapus "No Task Found"
  if (todoTableBody.contains(noTaskRow)) {
    todoTableBody.removeChild(noTaskRow);
  }

  // Buat row baru
  const row = document.createElement("tr");

  row.innerHTML = `
    <td class="px-4 py-2 border text-right">${task}</td>
    <td class="px-4 py-2 border text-right">${dueDate}</td>
    <td class="px-4 py-2 border text-center">Aktif</td>
    <td class="px-4 py-2 border text-center">
      <input type="checkbox" class="action-checkbox">
    </td>
  `;

  todoTableBody.appendChild(row);
  form.reset();
});

// ====== Hapus Semua Task ======
deleteAllBtn.addEventListener("click", () => {
  if (
    todoTableBody.contains(noTaskRow) ||
    todoTableBody.children.length === 0
  ) {
    alert("Tidak ada task untuk dihapus!");
    return;
  }

  todoTableBody.innerHTML = "";
  todoTableBody.appendChild(noTaskRow);
});

// ====== Hapus yang dicentang (Filter) ======
filterBtn.addEventListener("click", () => {
  if (todoTableBody.contains(noTaskRow)) {
    alert("Tidak ada task untuk dihapus dengan filter!");
    return;
  }

  const checkboxes = todoTableBody.querySelectorAll(".action-checkbox:checked");

  if (checkboxes.length === 0) {
    alert("Tidak ada task yang dicentang!");
    return;
  }

  checkboxes.forEach((checkbox) => {
    checkbox.closest("tr").remove();
  });

  // Cek jika tabel kosong setelah hapus
  if (todoTableBody.children.length === 0) {
    todoTableBody.appendChild(noTaskRow);
  }
});
