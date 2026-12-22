let form = document.getElementById("myform");
let students = [];

let filteredStudents = [];

let currentPage = 1;

let rowsPerPage = 5;

let sortAscending = true;


form.addEventListener("submit", function (event) {




    event.preventDefault();


    document.getElementById("fnameError").innerHTML = "";
    document.getElementById("mnameError").innerHTML = "";
    document.getElementById("lnameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("pwdError").innerHTML = "";
    document.getElementById("contactError").innerHTML = "";
    document.getElementById("addressError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    document.getElementById("ageError").innerHTML = "";
    document.getElementById("stateError").innerHTML = "";
    document.getElementById("cityError").innerHTML = "";

    let isValid = true;





    let fname = document.getElementById("fname").value;
    let mname = document.getElementById("mname").value;
    let lname = document.getElementById("lname").value;




    if (!/^[A-Za-z]+$/.test(fname.trim())) {
        document.getElementById("fnameError").innerHTML =
            "* Only letters are allowed";
        isValid = false;
    }


    if (mname !== "" && !/^[A-Za-z]+$/.test(mname)) {
        document.getElementById("mnameError").innerHTML =
            "* Only letters are allowed";
        isValid = false;
    }

    if (!/^[A-Za-z]+$/.test(lname.trim())) {
        document.getElementById("lnameError").innerHTML =
            "* Only letters are allowed";
        isValid = false;
    }

    let passwordValue = document.getElementById("pwd").value;

    if (passwordValue !== "") {

        if (passwordValue.length < 6) {

            document.getElementById("pwdError").innerHTML =
                "* Minimum 6 characters required";
            isValid = false;

        }
        else if (!/[A-Z]/.test(passwordValue)) {

            document.getElementById("pwdError").innerHTML =
                "* One uppercase letter required";
            isValid = false;

        }
        else if (!/[a-z]/.test(passwordValue)) {

            document.getElementById("pwdError").innerHTML =
                "* One lowercase letter required";
            isValid = false;

        }
        else if (!/[0-9]/.test(passwordValue)) {

            document.getElementById("pwdError").innerHTML =
                "* One number required";
            isValid = false;

        }
        else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(passwordValue)) {

            document.getElementById("pwdError").innerHTML =
                "* One special character required";
            isValid = false;

        }
    }

    let gender = document.querySelector('input[name="gender"]:checked');
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;
    let address = document.getElementById("address").value;
    let dob = document.getElementById("dob").value;

    if (dob === "") {

        document.getElementById("dobError").innerHTML =
            "* Date of Birth is required";

        isValid = false;

    } else {

        document.getElementById("dobError").innerHTML = "";

    }

    if (fname.includes(" ")) {
        document.getElementById("fnameError").innerHTML =
            "* Space is not allowed";
        isValid = false;
    }
    if (mname !== "" && mname.includes(" ")) {
        document.getElementById("mnameError").innerHTML =
            "* Space is not allowed between characters";
        isValid = false;
    }

    if (lname.includes(" ")) {
        document.getElementById("lnameError").innerHTML =
            "* Space is not allowed";
        isValid = false;
    }

    if (email.includes(" ")) {
        document.getElementById("emailError").innerHTML =
            "* Space is not allowed";
        isValid = false;
    }

    if (passwordValue.includes(" ")) {
        document.getElementById("pwdError").innerHTML =
            "* Space is not allowed";
        isValid = false;
    }

    if (contact.includes(" ")) {
        document.getElementById("contactError").innerHTML =
            "* Space is not allowed";
        isValid = false;
    }


    if (fname.trim() === "") {
        document.getElementById("fnameError").innerHTML =
            "* First Name is required";
        isValid = false;
    }

    if (lname.trim() === "") {
        document.getElementById("lnameError").innerHTML =
            "* Last Name is required";
        isValid = false;
    }
    if (email.trim() === "") {
        document.getElementById("emailError").innerHTML =
            "* Email is required";
        isValid = false;
    }
    if (email !== "" && !/^[^\s@]+@[^\s@]{2,}\.[^\s@]{2,}$/.test(email)) {

        document.getElementById("emailError").innerHTML =
            "* Please enter valid Email";

        isValid = false;
    }
    let age = document.getElementById("age").value;

    if (age.trim() === "") {
        document.getElementById("ageError").innerHTML =
            "* Age is required";
        isValid = false;
    }
    else if (age < 1 || age > 150) {
        document.getElementById("ageError").innerHTML =
            "* Age must be between 1 and 150";
        isValid = false;
    }

    else if (!/^\d+$/.test(age)) {

        document.getElementById("ageError").innerHTML =
            "* Only whole numbers are allowed";
        isValid = false;

    }



    if (passwordValue.trim() === "") {
        document.getElementById("pwdError").innerHTML =
            "* Password is required";
        isValid = false;
    }


    if (!gender) {
        document.getElementById("genderError").innerHTML =
            "* Gender is required";
        isValid = false;
    }

    if (contact.trim() === "") {
        document.getElementById("contactError").innerHTML =
            "* Contact is required";
        isValid = false;
    }


    if (address.trim() === "") {
        document.getElementById("addressError").innerHTML =
            "* Address is required";
        isValid = false;
    }
    else if (!/^[A-Za-z0-9\s,.';"]+$/.test(address)) {
        document.getElementById("addressError").innerHTML =
            "* Invalid characters in address";
        isValid = false;
    }

    else if (address.length < 20) {

        document.getElementById("addressError").innerHTML =
            "* Address must be at least 20 characters";

        isValid = false;
    }

    contact = document.getElementById("contact").value;


    if (contact !== "" && !/^\d{10}$/.test(contact)) {
        document.getElementById("contactError").innerHTML =
            "* Contact must be 10 digits";
        isValid = false;
    }
    let country = document.getElementById("country").value;
    let state = document.getElementById("state").value;
    let city = document.getElementById("city").value;
    if (country !== "") {

        if (state === "" || state === "select state") {
            document.getElementById("stateError").innerHTML =
                "* State is required";
            isValid = false;
        }

        if (city === "" || city === "Select city") {
            document.getElementById("cityError").innerHTML =
                "* City is required";
            isValid = false;
        }
    }

    if (!isValid) {
        return;
    }


    let degree = document.getElementById("degree").value;
    let engineering = document.getElementById("engineering").value;

    if (degree === "-- Select Group --") {
        degree = "-";
    }

    if (engineering === "-- Select Group --") {
        engineering = "-";
    }

    address = document.getElementById("address").value;

    if (!isValid) {
        return;
    }


    let photo = document.getElementById("photo");


    let hobbies = [];

    if (document.getElementById("chess").checked) {
        hobbies.push("Playing Chess");
    }

    if (document.getElementById("reading").checked) {
        hobbies.push("Reading Books");
    }
    let tableBody = document.getElementById("tableBody");

    let photoSrc = document.getElementById("preview").src;
    let student = {
        fname: fname,
        mname: mname,
        lname: lname,
        email: email,
        password: passwordValue,
        gender: gender.value,
        dob: dob,
        age: age,
        contact: contact,
        country: country,
        state: state,
        city: city,
        degree: degree,
        engineering: engineering,
        hobbies: hobbies,
        address: address,
        photo: photoSrc
    };

    students.push(student);

    filteredStudents = [...students];

    saveData();

    displayData();


    form.reset();
    document.getElementById("preview").src = "";
});

let country = document.getElementById("country");
let state = document.getElementById("state");
let city = document.getElementById("city");

country.addEventListener("change", function () {

    if (country.value === "india") {

        state.innerHTML = `
<option>select state</option>
<option>Gujarat</option>
<option>Maharashtra</option>
`;
    }

    else if (country.value === "usa") {
        state.innerHTML = `
    <option>select state</option>
<option>California</option>
<option>Texas</option>
`;
    }
});

state.addEventListener("change", function () {

    if (state.value === "Gujarat") {

        city.innerHTML = `
    <option>Select city</option>
    <option>Rajkot</option>
    <option>Bhavnager</option> `;
    }
    else if (state.value === "Maharashtra") {

        city.innerHTML = `
    <option>Select city</option>
    <option>Mumbai</option>
    <option>Pune</option>`;
    }

    else if (state.value === "California") {

        city.innerHTML = `
    <option>Select city</option>
    <option>Los Angeles</option>
    <option>San Diego</option>`;
    }

    else if (state.value === "Texas") {

        city.innerHTML = `
    <option>Select city</option>
    <option>Dallas</option>
    <option>Houston</option>`;
    }
});

let showBtn = document.getElementById("showBtn");
let password = document.getElementById("pwd");
showBtn.addEventListener("click", function () {


    if (password.type === "password") {
        password.type = "text";
        showBtn.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';
    }
    else {
        password.type = "password";
        showBtn.innerHTML =
            '<i class="fa-solid fa-eye"></i>';
    }

});


let resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function () {

    document.getElementById("preview").src = "";



    document.querySelectorAll(".error").forEach(function (error) {

        error.innerHTML = "";

    });

});

document.getElementById("photo").addEventListener("change", function () {

    let file = this.files[0];

    if (!file) return;

    let reader = new FileReader();

    reader.onload = function (e) {
        document.getElementById("preview").src = e.target.result;
    };

    reader.readAsDataURL(file);
});


document.getElementById("contact").addEventListener("input", function () {

    this.value = this.value.replace(/[^0-9]/g, "");

});

document.getElementById("age").addEventListener("input", function () {

    this.value = this.value.replace(/[^0-9]/g, "");

    if (Number(this.value) > 150) {
        this.value = 150;
    }

});
function displayData() {

    let tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = "";

    if (filteredStudents.length === 0) {

        filteredStudents = [...students];

    }

    let start = (currentPage - 1) * rowsPerPage;

    let end = start + rowsPerPage;

    let pageStudents = filteredStudents.slice(start, end);

    pageStudents.forEach(function (student, index) {

        let realIndex = students.indexOf(student);

        tableBody.innerHTML += `

<tr data-index="${realIndex}" data-password="${student.password}">

<td>${student.fname}</td>

<td>${student.mname}</td>

<td>${student.lname}</td>

<td>${student.email}</td>

<td>${student.gender}</td>

<td>${student.dob}</td>

<td>${student.age}</td>

<td>${student.contact}</td>

<td>${student.country}</td>

<td>${student.state}</td>

<td>${student.city}</td>

<td>${student.degree}</td>

<td>${student.engineering}</td>

<td>${student.hobbies.join(", ")}</td>

<td>${student.address}</td>

<td>

<img src="${student.photo}" width="50">

</td>

<td class="action-btns">

<button class="edit-btn" onclick="editRow(this)">

<i class="fa-solid fa-pen-to-square"></i>

</button>

<button class="delete-btn" onclick="deleteRow(this)">

<i class="fa-solid fa-trash"></i>

</button>

</td>

</tr>

`;

    });

    createPagination();

}
function createPagination() {

    let pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    let totalPages = Math.ceil(filteredStudents.length / rowsPerPage);

    if (totalPages <= 1) {
        return;
    }


    let prevBtn = document.createElement("button");

    prevBtn.innerHTML = "«";

    prevBtn.disabled = currentPage === 1;

    prevBtn.onclick = function () {

        currentPage--;

        displayData();

    };

    pagination.appendChild(prevBtn);


    for (let i = 1; i <= totalPages; i++) {

        let btn = document.createElement("button");

        btn.innerHTML = i;

        if (i === currentPage) {

            btn.classList.add("active");

        }

        btn.onclick = function () {

            currentPage = i;

            displayData();

        };

        pagination.appendChild(btn);

    }


    let nextBtn = document.createElement("button");

    nextBtn.innerHTML = "»";

    nextBtn.disabled = currentPage === totalPages;

    nextBtn.onclick = function () {

        currentPage++;

        displayData();

    };

    pagination.appendChild(nextBtn);

}
function deleteRow(btn) {

    if (confirm("Are you sure?")) {

        let index = btn.closest("tr").dataset.index;

        students.splice(index, 1);

        filteredStudents = [...students];

        saveData();

        displayData();
    }

}
function editRow(btn) {

    let row = btn.closest("tr");

    document.getElementById("pwd").value = row.dataset.password;



    document.getElementById("fname").value = row.cells[0].innerText;
    document.getElementById("mname").value = row.cells[1].innerText;
    document.getElementById("lname").value = row.cells[2].innerText;
    document.getElementById("email").value = row.cells[3].innerText;

    let gender = row.cells[4].innerText;

    if (gender === "male") {
        document.getElementById("male").checked = true;
    } else {
        document.getElementById("female").checked = true;
    }

    document.getElementById("dob").value = row.cells[5].innerText;
    document.getElementById("age").value = row.cells[6].innerText;
    document.getElementById("contact").value = row.cells[7].innerText;

    document.getElementById("country").value = row.cells[8].innerText;

    country.dispatchEvent(new Event("change"));

    document.getElementById("state").value = row.cells[9].innerText;

    state.dispatchEvent(new Event("change"));

    document.getElementById("city").value = row.cells[10].innerText;
    document.getElementById("degree").value = row.cells[11].innerText;
    document.getElementById("engineering").value = row.cells[12].innerText;

    document.getElementById("address").value = row.cells[14].innerText;
    let hobbies = row.cells[13].innerText;

    document.getElementById("chess").checked =
        hobbies.includes("Playing Chess");

    document.getElementById("reading").checked =
        hobbies.includes("Reading Books");


    let img = row.cells[15].querySelector("img");
    if (img) {
        document.getElementById("preview").src = img.src;
    }

    let index = row.dataset.index;

    students.splice(index, 1);

    displayData();

    saveData();
}

function saveData() {

    localStorage.setItem(
        "studentData",
        JSON.stringify(students)
    );

}
window.onload = function () {

    let savedData = localStorage.getItem("studentData");

    console.log(saveData);

    if (savedData) {

        students = JSON.parse(savedData);

        filteredStudents = [...students];

        displayData();

    }

};


document.getElementById("searchInput").addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    filteredStudents = students.filter(function (student) {

        return (
            student.fname.toLowerCase().includes(value) ||
            student.lname.toLowerCase().includes(value) ||
            student.email.toLowerCase().includes(value)
        );

    });

    currentPage = 1;

    displayData();

});
document.getElementById("rowsPerPage").addEventListener("change", function () {

    rowsPerPage = Number(this.value);

    currentPage = 1;

    displayData();

});

let sortOrder = {};

function sortTable(column) {

    sortOrder[column] = !sortOrder[column];

    let ascending = sortOrder[column];

    students.sort(function (a, b) {

        let valueA = a[column];
        let valueB = b[column];

        if (Array.isArray(valueA)) valueA = valueA.join(", ");
        if (Array.isArray(valueB)) valueB = valueB.join(", ");


        if (column === "age" || column === "contact") {

            return ascending
                ? Number(valueA) - Number(valueB)
                : Number(valueB) - Number(valueA);
        }


        return ascending
            ? String(valueA).localeCompare(String(valueB))
            : String(valueB).localeCompare(String(valueA));

    });

    filteredStudents = [...students];

    currentPage = 1;

    displayData();
}