let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = null;

const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const tableBody = document.querySelector("#employeeTable tbody");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sortSelect");

function renderTable(data = employees) {
  tableBody.innerHTML = "";
  data.forEach((emp, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${emp.name}</td>
      <td>${emp.position}</td>
      <td>${emp.department}</td>
      <td>${emp.salary}</td>
      <td>
        <button onclick="editEmployee(${index})">✏️ Edit</button>
        <button onclick="deleteEmployee(${index})">🗑️ Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const position = document.getElementById("position").value.trim();
  const department = document.getElementById("department").value.trim();
  const salary = document.getElementById("salary").value.trim();

  if (!name || !position || !department || !salary) {
    alert("Please fill all fields!");
    return;
  }

  const employee = { name, position, department, salary };
  employees.push(employee);
  localStorage.setItem("employees", JSON.stringify(employees));
  clearForm();
  renderTable();
}

function deleteEmployee(index) {
  if (confirm("Are you sure you want to delete this employee?")) {
    employees.splice(index, 1);
    localStorage.setItem("employees", JSON.stringify(employees));
    renderTable();
  }
}

function editEmployee(index) {
  const emp = employees[index];
  document.getElementById("name").value = emp.name;
  document.getElementById("position").value = emp.position;
  document.getElementById("department").value = emp.department;
  document.getElementById("salary").value = emp.salary;

  addBtn.style.display = "none";
  updateBtn.style.display = "inline-block";
  editIndex = index;
}

function updateEmployee() {
  employees[editIndex] = {
    name: document.getElementById("name").value,
    position: document.getElementById("position").value,
    department: document.getElementById("department").value,
    salary: document.getElementById("salary").value,
  };
  localStorage.setItem("employees", JSON.stringify(employees));
  clearForm();
  renderTable();
  addBtn.style.display = "inline-block";
  updateBtn.style.display = "none";
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("position").value = "";
  document.getElementById("department").value = "";
  document.getElementById("salary").value = "";
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(keyword) ||
    emp.department.toLowerCase().includes(keyword)
  );
  renderTable(filtered);
});

sortSelect.addEventListener("change", () => {
  let sorted = [...employees];
  if (sortSelect.value === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortSelect.value === "department") {
    sorted.sort((a, b) => a.department.localeCompare(b.department));
  } else {
    sorted = employees;
  }
  renderTable(sorted);
});

addBtn.addEventListener("click", addEmployee);
updateBtn.addEventListener("click", updateEmployee);

renderTable();
