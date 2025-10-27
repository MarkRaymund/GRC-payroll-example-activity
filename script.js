document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('payrollForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const idnum = document.getElementById('idnum').value.trim();
      const lastname = document.getElementById('lastname').value.trim();
      const firstname = document.getElementById('firstname').value.trim();
      const middlename = document.getElementById('middlename').value.trim();
      const position = document.getElementById('position').value.trim();
      const rate = parseFloat(document.getElementById('rate').value);
      const days = parseInt(document.getElementById('days').value);
      const errorMsg = document.getElementById('errorMsg');

      //Validation
      const idPattern = /^\d{4}-\d{3}$/;

      if (!idnum || !lastname || !firstname || !middlename || !position || isNaN(rate) || isNaN(days)) {
        errorMsg.textContent = "⚠️ All fields must be filled correctly before proceeding.";
        return;
      }

      errorMsg.textContent = "";

      const payrollData = { idnum, lastname, firstname, middlename, position, rate, days };
      localStorage.setItem('payrollData', JSON.stringify(payrollData));
      window.location.href = 'payslip.html';
    });
  }

  // Display Page Logic
  const data = JSON.parse(localStorage.getItem('payrollData'));
  if (data && document.getElementById('gross')) {
    const { idnum, lastname, firstname, middlename, position, rate, days } = data;

    // Computation
    const grossPay = rate * days;
    const sss = grossPay * 0.05;
    const pagibig = grossPay * 0.03;
    const philhealth = grossPay * 0.02;
    const tax = grossPay * 0.05;
    const totalDeduction = sss + pagibig + philhealth + tax;
    const netPay = grossPay - totalDeduction;

    // Display values
    document.getElementById('idnum').textContent = idnum;
    document.getElementById('fullname').textContent = `${lastname}, ${firstname} ${middlename.charAt(0)}.`;
    document.getElementById('position').textContent = position;
    document.getElementById('rate').textContent = `₱${rate.toFixed(2)}`;
    document.getElementById('days').textContent = days;
    document.getElementById('gross').textContent = `₱${grossPay.toFixed(2)}`;
    document.getElementById('sss').textContent = `₱${sss.toFixed(2)}`;
    document.getElementById('pagibig').textContent = `₱${pagibig.toFixed(2)}`;
    document.getElementById('philhealth').textContent = `₱${philhealth.toFixed(2)}`;
    document.getElementById('tax').textContent = `₱${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₱${totalDeduction.toFixed(2)}`;
    document.getElementById('net').textContent = `₱${netPay.toFixed(2)}`;
  }
});

// Back to Index button
const backBtn = document.getElementById('backBtn');
if (backBtn) {
  backBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}

