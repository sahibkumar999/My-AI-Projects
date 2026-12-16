
function calculateEMI() {
  const P = Number(document.getElementById("amount").value);
  const annualRate = Number(document.getElementById("rate").value);
  const years = Number(document.getElementById("years").value);

  if (
    P <= 0 ||
    annualRate < 0 ||
    years <= 0 ||
    !Number.isFinite(P + annualRate + years)
  ) {
    document.getElementById("result").innerHTML =
      "Please enter valid loan details.";
    return;
  }

  const r = annualRate / 1200;
  const n = years * 12;

  const emi = r === 0
    ? P / n
    : P * r * Math.pow(1 + r, n) /
      (Math.pow(1 + r, n) - 1);

  const total = emi * n;
  const interest = total - P;

  document.getElementById("result").innerHTML =
    "<b>Monthly EMI:</b> ₹" + emi.toFixed(2) +
    "<br><b>Total Interest:</b> ₹" + interest.toFixed(2) +
    "<br><b>Total Repayment:</b> ₹" + total.toFixed(2);
}

