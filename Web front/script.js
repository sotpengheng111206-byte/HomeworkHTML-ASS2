
// 1. LOAD DATA

let students = [
    { id: 1, name: "Heng", age: 20, gender: "Male" },
    { id: 2, name: "Rika", age: 18, gender: "Female" },
    { id: 3, name: "Huy", age: 20, gender: "Male" },
    { id: 4, name: "Nita", age: 19, gender: "Female" },
    { id: 5, name: "Huy", age: 20, gender: "Male" },
    { id: 6, name: "Jing", age: 25, gender: "Female" }
];


// DISPLAY STUDENTS IN ONE TABLE

function displayStudents() {

    let table = "";

    students.forEach((student) => {

        table += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.gender}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editStudent(${student.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    document.getElementById("studentTable").innerHTML = table;
}


// 2. ADD STUDENT

function addStudent() {

    let name = document.getElementById("studentName").value.trim();
    let age = Number(document.getElementById("studentAge").value);
    let gender = document.getElementById("studentGender").value;

    if (name === "" || age <= 0 || gender === "") {
        alert("Please fill all information!");
        return;
    }

    let newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: name,
        age: age,
        gender: gender
    };

    students.push(newStudent);

    displayStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("studentAge").value = "";
    document.getElementById("studentGender").value = "";

    alert("Student Added Successfully!");
}


// 3. EDIT STUDENT

function editStudent(id) {

    let student = students.find(s => s.id === id);

    if (student) {

        document.getElementById("editID").value = student.id;
        document.getElementById("editName").value = student.name;
        document.getElementById("editAge").value = student.age;
        document.getElementById("editGender").value = student.gender;

    }

}


// 4. UPDATE STUDENT

function updateStudent() {

    let id = Number(document.getElementById("editID").value);
    let name = document.getElementById("editName").value.trim();
    let age = Number(document.getElementById("editAge").value);
    let gender = document.getElementById("editGender").value;

    if (!id || name === "" || age <= 0 || gender === "") {
        alert("Please fill all information!");
        return;
    }

    let student = students.find(s => s.id === id);

    if (student) {

        student.name = name;
        student.age = age;
        student.gender = gender;

        displayStudents();

        clearForm();

        alert("Student Updated Successfully!");

    } else {
        alert("Student ID Not Found!");
    }

}


// 5. DELETE STUDENT

function deleteStudent(id) {

    if (confirm("Are you sure you want to delete?")) {

        students = students.filter(s => s.id !== id);

        displayStudents();

        clearForm();

        alert("Student Deleted Successfully!");

    }

}


// CLEAR UPDATE FORM

function clearForm() {

    document.getElementById("editID").value = "";
    document.getElementById("editName").value = "";
    document.getElementById("editAge").value = "";
    document.getElementById("editGender").value = "";

}


// RUN PROGRAM

displayStudents();
