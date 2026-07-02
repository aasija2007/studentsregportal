

const form = document.getElementById("registrationForm");
const tableBody = document.querySelector("#studentTable tbody");
console.log(tableBody);
let registrationNumber = 1001;


function getErrorElement(element) {
    return element.parentElement.querySelector(".error");
}


function showError(element, message) {

    const error = getErrorElement(element);

    if (error) {
        error.textContent = message;
    }

    element.style.borderColor = "#e11d48";
}


function clearError(element) {

    const error = getErrorElement(element);

    if (error) {
        error.textContent = "";
    }

    element.style.borderColor = "#d6d6d6";
}


function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}


function validateMobile(number) {

    return /^[0-9]{10}$/.test(number);

}



function calculateAge(dob) {

    const birthDate = new Date(dob);

    const today = new Date();

    let age =
        today.getFullYear() -
        birthDate.getFullYear();

    const month =
        today.getMonth() -
        birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 &&
            today.getDate() < birthDate.getDate())
    ) {

        age--;

    }

    return age;

}


function clearAllErrors() {

    document
        .querySelectorAll(".error")
        .forEach(error => {

            error.textContent = "";

        });

    document
        .querySelectorAll("input, select, textarea")
        .forEach(field => {

            field.style.borderColor = "#d6d6d6";

        });

}


form.addEventListener("submit", function (e) {

    e.preventDefault();

    clearAllErrors();
console.log("Submitted");
    let valid = true;

    const name =
        document.getElementById("name");

    const email =
        document.getElementById("email");

    const mobile =
        document.getElementById("mobile");

    const dob =
        document.getElementById("dob");

    const department =
        document.getElementById("department");

    const course =
        document.getElementById("course");

    const address =
        document.getElementById("address");


    const gender =
        document.querySelector(
            'input[name="gender"]:checked'
        );


    const skills =
        document.querySelectorAll(
            'input[name="skills"]:checked'
        );

    

    if (name.value.trim() === "") {

        showError(name, "Enter your name");

        valid = false;

    }

    if (email.value.trim() === "") {

        showError(email, "Email is required");

        valid = false;

    }
    else if (!validateEmail(email.value)) {

        showError(email, "Invalid Email");

        valid = false;

    }

    if (mobile.value.trim() === "") {

        showError(
            mobile,
            "Enter mobile number"
        );

        valid = false;

    }
    else if (
        !validateMobile(mobile.value)
    ) {

        showError(
            mobile,
            "Mobile must contain exactly 10 digits"
        );

        valid = false;

    }

    if (dob.value === "") {

        showError(
            dob,
            "Select Date of Birth"
        );

        valid = false;

    }
    else {

        const age =
            calculateAge(dob.value);

        if (age < 18) {

            showError(
                dob,
                "Student must be above 18 years"
            );

            valid = false;

        }

    }

    if (!gender) {

        alert("Please select Gender");

        valid = false;

    }

    if (
        department.value.trim() === ""
    ) {

        showError(
            department,
            "Enter Department"
        );

        valid = false;

    }

    if (course.value === "") {

        showError(
            course,
            "Select a Course"
        );

        valid = false;

    }

    if (skills.length === 0) {

        alert(
            "Select at least one Skill"
        );

        valid = false;

    }

    if (
        address.value.trim() === ""
    ) {

        showError(
            address,
            "Address is required"
        );

        valid = false;

    }

    if (!valid) return;

    

    const selectedSkills = [];

    skills.forEach(skill => {

        selectedSkills.push(skill.value);

    });

    const studentData = {

        id: "REG" + registrationNumber++,

        name: name.value,

        email: email.value,

        mobile: mobile.value,

        gender: gender.value,

        department: department.value,

        course: course.value,

        skills: selectedSkills.join(", "),

        dob: dob.value,

        address: address.value

    };
const tbody =
document
.getElementById("studentTable")
.getElementsByTagName("tbody")[0];

const row = tbody.insertRow();

row.insertCell(0).innerHTML = studentData.id;
row.insertCell(1).innerHTML = studentData.name;
row.insertCell(2).innerHTML = studentData.email;
row.insertCell(3).innerHTML = studentData.mobile;
row.insertCell(4).innerHTML = studentData.gender;
row.insertCell(5).innerHTML = studentData.department;
row.insertCell(6).innerHTML = studentData.course;
row.insertCell(7).innerHTML = studentData.skills;
row.insertCell(8).innerHTML = studentData.dob;
row.insertCell(9).innerHTML = studentData.address;
   
    tableBody.appendChild(row);


    alert(
        "🎉 Student Registered Successfully!"
    );


    form.reset();

    clearAllErrors();

});


const mobileField =
document.getElementById("mobile");

mobileField.addEventListener("input", function () {

    this.value =
    this.value.replace(/[^0-9]/g, "");

});


const emailField =
document.getElementById("email");

emailField.addEventListener("keyup", function () {

    if (this.value === "") {

        clearError(this);

        return;

    }

    if (!validateEmail(this.value)) {

        showError(
            this,
            "Invalid Email Address"
        );

    }
    else {

        clearError(this);

    }

});


mobileField.addEventListener("keyup", function () {

    if (this.value === "") {

        clearError(this);

        return;

    }

    if (!validateMobile(this.value)) {

        showError(
            this,
            "Enter a valid 10-digit Mobile Number"
        );

    }
    else {

        clearError(this);

    }

});


const nameField =
document.getElementById("name");

nameField.addEventListener("keyup", function () {

    if (this.value.trim() === "") {

        showError(
            this,
            "Name cannot be empty"
        );

    }
    else {

        clearError(this);

    }

});


const departmentField =
document.getElementById("department");

departmentField.addEventListener("keyup", function () {

    if (this.value.trim() === "") {

        showError(
            this,
            "Department is required"
        );

    }
    else {

        clearError(this);

    }

});


const addressField =
document.getElementById("address");

addressField.addEventListener("keyup", function () {

    if (this.value.trim() === "") {

        showError(
            this,
            "Address cannot be empty"
        );

    }
    else {

        clearError(this);

    }

});


const courseField =
document.getElementById("course");

courseField.addEventListener("change", function () {

    if (this.value === "") {

        showError(
            this,
            "Please select a course"
        );

    }
    else {

        clearError(this);

    }

});


const dobField =
document.getElementById("dob");

dobField.addEventListener("change", function () {

    if (this.value === "") {

        clearError(this);

        return;

    }

    const age =
    calculateAge(this.value);

    if (age < 18) {

        showError(
            this,
            "Age must be greater than 18 years"
        );

    }
    else {

        clearError(this);

    }

});

