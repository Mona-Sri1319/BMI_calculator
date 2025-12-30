let selectedGender = "";
let userName = "";

function goToForm() {
    userName = document.getElementById("userName").value.trim();

    if (userName === "") {
        alert("Please enter your name!");
        return;
    }
    document.getElementById("welcomeScreen").classList.add("hidden");
    document.getElementById("formScreen").classList.remove("hidden");
    document.getElementById("greeting").innerText = `Hi ${userName}!`;
}

function selectGender(gender) {
    selectedGender = gender;

    // Get the gender buttons
    const maleBtn = document.getElementById("maleBtn");
    const femaleBtn = document.getElementById("femaleBtn");

    // Reset both buttons
    maleBtn.classList.remove("active");
    femaleBtn.classList.remove("active");

    // Add active class to selected
    if (gender === "Male") {
        maleBtn.classList.add("active");
    } else if (gender === "Female") {
        femaleBtn.classList.add("active");
    }
}


function calculateBMI() {
    let age = document.getElementById("age").value;
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);

    if (!age || isNaN(weight) || isNaN(height) || !selectedGender) {
        alert("Please fill all the fields correctly and select gender!");
        return;
    }

    let bmi = weight / (height * height);
    let bmiFixed = bmi.toFixed(1);
    let category = getBMICategory(bmi, selectedGender);
    let quote = getBMIQuote(category);

    document.getElementById("formScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("bmiValue").innerText = bmiFixed;
    document.getElementById("bmiCategory").innerText = `You are categorized as: ${category}`;
    document.getElementById("genderDisplay").innerText = `Gender: ${selectedGender}`;
    document.getElementById("bmiQuote").innerText = quote;
}


function getBMICategory(bmi, gender) {
    // Different interpretation based on gender
    if (gender === "Male") {
        if (bmi < 18.5) return "Underweight";
        else if (bmi < 24.9) return "Normal";
        else if (bmi < 29.9) return "Overweight";
        else return "Obese";
    } else if (gender === "Female") {
        if (bmi < 18.5) return "Underweight";
        else if (bmi < 24.0) return "Normal";
        else if (bmi < 29.0) return "Overweight";
        else return "Obese";
    } else {
        return "Unknown Category";
    }
}

function getBMIQuote(category) {
    switch (category) {
        case "Underweight":
            return "Your body deserves care, not comparison. Eat well, live well, grow strong.";
        case "Normal":
            return "Healthy inside, happy outside — you're walking the weight line like a pro!";
        case "Overweight":
            return "You are not overweight — You are just a little extra awesome!";
        case "Obese":
            return "You are not heavy, You are just easier to love!";
        default:
            return "Health is a journey, and every step counts. Be kind to yourself.";
    }
}


function restart() {
    location.reload();
}
