function calculateSalary() {
    const name = document.getElementById("name").value;
    const basic = parseFloat(document.getElementById("basic").value) || 0;
    const hra = parseFloat(document.getElementById("hra").value) || 0;
    const da = parseFloat(document.getElementById("da").value) || 0;
    const tax = parseFloat(document.getElementById("tax").value) || 0;

    if (name === "") {
        alert("Please enter employee name");
        return;
    }

    const grossSalary = basic + hra + da;
    const netSalary = grossSalary - tax;

    document.getElementById("gross").textContent =
        "Gross Salary: ₹ " + grossSalary.toFixed(2);

    document.getElementById("net").textContent =
        "Net Salary: ₹ " + netSalary.toFixed(2);
}
