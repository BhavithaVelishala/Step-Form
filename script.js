window.onload = function () {
    const steps = document.querySelectorAll(".form-step");
    const indicators = document.querySelectorAll(".step");
    const progress = document.getElementById("progress");

    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    // Personal fields
    const nameInput = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const dob = document.getElementById("dob");
    const address1 = document.getElementById("address1");
    const address2 = document.getElementById("address2");
    const city = document.getElementById("city");
    const state = document.getElementById("state");
    const postal = document.getElementById("postal");
    const country = document.getElementById("country");

    // Education fields
    const qualification = document.getElementById("qualification");
    const college = document.getElementById("college");
    const graduation = document.getElementById("graduation");
    const cgpa = document.getElementById("cgpa");

    // Experience
    const company = document.getElementById("company");
    const experience = document.getElementById("experience");
    const skills = document.getElementById("skills");

    let currentStep = 0;
    showStep(currentStep);

    nextBtn.onclick = nextStep;
    prevBtn.onclick = prevStep;

    function showStep(step) {
        steps.forEach((s, i) => s.classList.toggle("active", i === step));
        indicators.forEach((s, i) => s.classList.toggle("active", i <= step));
        progress.style.width = (step / (steps.length - 1)) * 100 + "%";
        prevBtn.disabled = step === 0;
        nextBtn.textContent = step === steps.length - 1 ? "Submit" : "Next";

        if (step === steps.length - 1) fillVerify();
    }

    function nextStep() {
        if (!validateStep()) return;

        if (currentStep < steps.length - 1) {
            currentStep++;
            showStep(currentStep);
        } else {
            document.getElementById("formContainer").style.display = "none";
            document.getElementById("successMessage").style.display = "flex";
        }
    }

    function prevStep() {
        currentStep--;
        showStep(currentStep);
    }

    function validateStep() {
        document.querySelectorAll(".error").forEach(e => e.textContent = "");
        document.querySelectorAll("input, select").forEach(f => f.style.border = "1px solid #ccc");

        let valid = true;

        const namePattern = /^[A-Za-z\s]+$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^\d{10}$/;
        const dobPattern = /^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{4}$/;
        const cgpaPattern = /^(10(\.0{1,2})?|[0-9](\.\d{1,2})?)$/;

        // Step 0 - Personal
        if (currentStep === 0) {
            if (!nameInput.value.trim() || !namePattern.test(nameInput.value)) {
                document.getElementById("nameError").textContent = "Only letters allowed";
                nameInput.style.border = "2px solid red";
                valid = false;
            }
            if (!emailPattern.test(email.value)) {
                document.getElementById("emailError").textContent = "Invalid email";
                email.style.border = "2px solid red";
                valid = false;
            }
            if (!phonePattern.test(phone.value)) {
                document.getElementById("phoneError").textContent = "Enter 10 digit number";
                phone.style.border = "2px solid red";
                valid = false;
            }
            if (!dobPattern.test(dob.value)) {
                document.getElementById("dobError").textContent = "dd/mm/yyyy";
                dob.style.border = "2px solid red";
                valid = false;
            }
            if (!address1.value.trim()) {
                document.getElementById("address1Error").textContent = "Required";
                address1.style.border = "2px solid red";
                valid=false;
            }
            if (!city.value.trim()) {
                document.getElementById("cityError").textContent = "Required";
                city.style.border = "2px solid red";
                valid=false;
            }
            if (!state.value.trim()) {
                document.getElementById("stateError").textContent = "Required";
                state.style.border = "2px solid red";
                valid=false;
            }
            if (!postal.value.trim()) {
                document.getElementById("postalError").textContent = "Required";
                postal.style.border = "2px solid red";
                valid=false;
            }
            if (!country.value.trim()) {
                document.getElementById("countryError").textContent = "Required";
                country.style.border = "2px solid red";
                valid=false;
            }
        }

        // Step 1 - Education
        if (currentStep === 1) {
            const year = parseInt(graduation.value, 10);
            if (!qualification.value) {
                document.getElementById("qualificationError").textContent = "Required";
                qualification.style.border = "2px solid red";
                valid=false;
            }
            if (!college.value.trim()) {
                document.getElementById("collegeError").textContent = "Required";
                college.style.border = "2px solid red";
                valid=false;
            }
            if (!graduation.value || isNaN(year) || year<1900 || year>2100) {
                document.getElementById("graduationError").textContent="Enter valid year";
                graduation.style.border = "2px solid red";
                valid=false;
            }
            if (!cgpa.value || !cgpaPattern.test(cgpa.value)) {
                document.getElementById("cgpaError").textContent="Invalid CGPA";
                cgpa.style.border = "2px solid red";
                valid=false;
            }
        }

        return valid;
    }

    function fillVerify() {
        document.getElementById("vName").textContent = nameInput.value || "-";
        document.getElementById("vEmail").textContent = email.value || "-";
        document.getElementById("vPhone").textContent = phone.value || "-";
        document.getElementById("vDob").textContent = dob.value || "-";
        document.getElementById("vAddress").textContent =
            `${address1.value}${address2.value ? ", " + address2.value : ""}, ${city.value}, ${state.value}, ${postal.value}, ${country.value}` || "-";

        document.getElementById("vQualification").textContent = qualification.value || "-";
        document.getElementById("vCollege").textContent = college.value || "-";
        document.getElementById("vGraduation").textContent = graduation.value || "-";
        document.getElementById("vCgpa").textContent = cgpa.value || "-";

        document.getElementById("vCompany").textContent = company.value || "-";
        document.getElementById("vExperience").textContent = experience.value || "-";
        document.getElementById("vSkills").textContent = skills.value || "-";
    }
};
