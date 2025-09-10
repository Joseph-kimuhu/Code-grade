/ --- KRA, NHIF & NSSF calculation functions ---

// PAYE (KRA Tax Rates as of 2024 Kenya)
function calculatePAYE(taxableIncome) {
  let tax = 0;

  if (taxableIncome <= 24000) {
    tax = taxableIncome * 0.1; // 10%
  } else if (taxableIncome <= 32333) {
    tax = (24000 * 0.1) + (taxableIncome - 24000) * 0.25;
  } else {
    tax = (24000 * 0.1) + (8333 * 0.25) + (taxableIncome - 32333) * 0.3;
  }

  return tax;
}

// NHIF Deduction (simplified brackets)
function calculateNHIF(grossSalary) {
  if (grossSalary <= 5999) return 150;
  else if (grossSalary <= 7999) return 300;
  else if (grossSalary <= 11999) return 400;
  else if (grossSalary <= 14999) return 500;
  else if (grossSalary <= 19999) return 600;
  else if (grossSalary <= 24999) return 750;
  else if (grossSalary <= 29999) return 850;
  else if (grossSalary <= 34999) return 900;
  else if (grossSalary <= 39999) return 950;
  else if (grossSalary <= 44999) return 1000;
  else if (grossSalary <= 49999) return 1100;
  else if (grossSalary <= 59999) return 1200;
  else if (grossSalary <= 69999) return 1300;
  else if (grossSalary <= 79999) return 1400;
  else if (grossSalary <= 89999) return 1500;
  else if (grossSalary <= 99999) return 1600;
  else return 1700;
}

// NSSF Deduction (Tier I & II simplified, max 1080)
function calculateNSSF(basicSalary) {
  return Math.min(basicSalary * 0.06, 1080);
}

// --- Main Salary Calculator ---
function calculateNetSalary(basicSalary, benefits) {
  const grossSalary = basicSalary + benefits;

  const nssf = calculateNSSF(basicSalary);
  const taxableIncome = grossSalary - nssf;
  const payee = calculatePAYE(taxableIncome);
  const nhif = calculateNHIF(grossSalary);

  const netSalary = grossSalary - (payee + nhif + nssf);

  return {
    grossSalary,
    nssf,
    payee,
    nhif,
    netSalary
  };
}

// --- Form Handling ---
document.getElementById("salary_form").addEventListener("submit", function(event) {
  event.preventDefault();

  const basicSalary = parseInt(document.getElementById("basic_salary").value);
  const benefits = parseInt(document.getElementById("benefits").value);

  const salary = calculateNetSalary(basicSalary, benefits);

  document.getElementById("results").innerText = Gross Salary: ${salary.grossSalary}
    nNSSF: ${salary.nssf}
    nPAYE (Tax): ${salary.payee}
    nNHIF: ${salary.nhif}
    nNet Salary: ${salary.netSalary};
});