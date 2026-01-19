class MortgageCalculator {
  constructor() {
    this.form = document.getElementById("mortgageForm");
    this.resultBox = document.getElementById("results");
    this.clearBtn = document.getElementById("clearBtn");

    this.amountInput = document.getElementById("amount");
    this.yearsInput = document.getElementById("years");
    this.rateInput = document.getElementById("rate");

    this.registerEvents();
  }

  registerEvents() {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.processForm();
    });

    this.clearBtn.addEventListener("click", () => {
      this.resetCalculator();
    });
  }

  processForm() {
    this.clearErrors();

    if (!this.isFormValid()) {
      return;
    }

    const monthlyPayment = this.calculateMonthlyPayment();
    const totalPayment = monthlyPayment * this.getTotalMonths();

    this.showResult(monthlyPayment, totalPayment);
  }

  isFormValid() {
    let valid = true;

    if (this.amountInput.value === "") {
      this.showError(this.amountInput, "This field is required");
      valid = false;
    }

    if (this.yearsInput.value === "") {
      this.showError(this.yearsInput, "This field is required");
      valid = false;
    }

    if (this.rateInput.value === "") {
      this.showError(this.rateInput, "This field is required");
      valid = false;
    }

    if (!this.getMortgageType()) {
      document.querySelector(".field:last-child .error").textContent =
        "This field is required";
      valid = false;
    }

    return valid;
  }

  calculateMonthlyPayment() {
    const principal = Number(this.amountInput.value);
    const annualRate = Number(this.rateInput.value);
    const months = this.getTotalMonths();
    const monthlyRate = annualRate / 100 / 12;
    const type = this.getMortgageType();

    if (type === "repayment") {
      return (
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      );
    }

    // Interest-only
    return principal * monthlyRate;
  }

  getTotalMonths() {
    return Number(this.yearsInput.value) * 12;
  }

  getMortgageType() {
    const selected = document.querySelector(
      "input[name='type']:checked"
    );
    return selected ? selected.value : null;
  }

  showResult(monthly, total) {
    this.resultBox.innerHTML = `
      <h2>Your results</h2>
      <p>Your monthly repayments</p>

      <h1>£${monthly.toFixed(2)}</h1>
      <p>Total you'll repay over the term</p>
      <strong>£${total.toFixed(2)}</strong>
    `;
  }

  showError(inputElement, message) {
    inputElement
      .closest(".field")
      .querySelector(".error").textContent = message;
  }

  clearErrors() {
    document.querySelectorAll(".error").forEach((err) => {
      err.textContent = "";
    });
  }

  resetCalculator() {
    this.form.reset();
    this.clearErrors();

    this.resultBox.innerHTML = `
      <div class="placeholder">
        <h2>Results shown here</h2>
        <p>
          Complete the form and click
          “calculate repayments” to see your result.
        </p>
      </div>
    `;
  }
}

new MortgageCalculator();
