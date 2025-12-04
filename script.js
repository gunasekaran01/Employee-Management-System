let employeeList = JSON.parse(localStorage.getItem("employees")) || [];

document.getElementById("addEmployeeBtn").addEventListener("click", addEmployee);

function addEmployee() {
  let name = document.getElementById("name").value;
  let position = document.getElementById("position").value;
  let salary = document.getElementById("salary").value;

  if (name === "" || position === "" || salary === "") {
    alert("Please fill all fields");
    return;
  }

  employeeList.push({ name, position, salary });
  saveData();
  displayEmployees();

  // clear fields
  document.getElementById("name").value = "";
  document.getElementById("position").value = "";
  document.getElementById("salary").value = "";
}

function displayEmployees() {
  const tableBody = document.getElementById("employeeList");
  tableBody.innerHTML = "";

  employeeList.forEach((emp, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.position}</td>
        <td>${emp.salary}</td>
        <td class="action-btns">
          <button class="edit-btn" onclick="editEmployee(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteEmployee(index) {
  employeeList.splice(index, 1);
  saveData();
  displayEmployees();
}

function editEmployee(index) {
  let newName = prompt("Enter new name:", employeeList[index].name);
  let newPosition = prompt("Enter new position:", employeeList[index].position);
  let newSalary = prompt("Enter new salary:", employeeList[index].salary);

  if (newName && newPosition && newSalary) {
    employeeList[index] = { name: newName, position: newPosition, salary: newSalary };
    saveData();
    displayEmployees();
  }
}

function saveData() {
  localStorage.setItem("employees", JSON.stringify(employeeList));
}

document.getElementById("search").addEventListener("keyup", function () {
  let searchValue = this.value.toLowerCase();
  let filtered = employeeList.filter(emp =>
    emp.name.toLowerCase().includes(searchValue) ||
    emp.position.toLowerCase().includes(searchValue)
  );

  displayFiltered(filtered);
});

function displayFiltered(list) {
  const tableBody = document.getElementById("employeeList");
  tableBody.innerHTML = "";

  list.forEach((emp, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.position}</td>
        <td>${emp.salary}</td>
        <td class="action-btns">
          <button class="edit-btn" onclick="editEmployee(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// Initial load
displayEmployees();
