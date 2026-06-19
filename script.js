function calculateAge() {
    const dob = document.getElementById("dob").value;

    if (!dob) {
        alert("Please select your date of birth.");
        return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    if(birthDate > today){
        alert("Incorrect DOB! Try Again Please.");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        `<h3>Your Age Is: </h3>
        ${years} Years, ${months} Months, ${days} Days`;
}