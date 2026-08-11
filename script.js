function validateForm() {
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let father = document.getElementById("father").value.trim();
    let mother = document.getElementById("mother").value.trim();
    let dob = document.getElementById("dob").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let qualification = document.getElementById("qualification").value.trim();
    let college = document.getElementById("college").value.trim();
    let photo = document.getElementById("photo").value;
    let signature = document.getElementById("signature").value;
    let email = document.getElementById("email").value.trim();

    if (fname === "") {
        alert("Please enter your first name");
        return false;
    }

    if (lname === "") {
        alert("Please enter your last name");
        return false;
    }

    if (father === "") {
        alert("Please enter your father's name");
        return false;
    }

    if (mother === "") {
        alert("Please enter your mother's name");
        return false;
    }

    if (dob === "") {
        alert("Please select your date of birth");
        return false;
    }

    if (gender === null) {
        alert("Please select your gender");
        return false;
    }

    if (qualification === "") {
        alert("Please enter your qualification");
        return false;
    }

    if (college === "") {
        alert("Please enter your college name");
        return false;
    }

    if (photo === "") {
        alert("Please upload your passport-size photo");
        return false;
    }

    if (signature === "") {
        alert("Please upload your signature");
        return false;
    }

    if (email === "") {
        alert("Please enter your email address");
        return false;
    }

    alert("Registration successful!");
    return true;
}