const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");

// Progress Step Function
function setStep(currentStep) {

    const steps = [step1, step2, step3, step4];

    steps.forEach((step, index) => {

        step.classList.remove("active");
        step.classList.remove("completed");

        if (index + 1 < currentStep) {
            step.classList.add("completed");
        }
        else if (index + 1 === currentStep) {
            step.classList.add("active");
        }

    });

}
// Initial State
setStep(1);
// ============================
// PAGE REFERENCES
// ============================

const welcomePage = document.getElementById("welcomePage");
const questionnairePage = document.getElementById("questionnairePage");
const supplierInfoPage = document.getElementById("supplierInfoPage");
const uploadPage = document.getElementById("uploadPage");

// ============================
// BUTTON REFERENCES
// ============================

const proceedBtn = document.getElementById("proceedBtn");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const uploadBtn = document.getElementById("uploadBtn");
const uploadBackBtn = document.getElementById("uploadBackBtn");
const submitBtn = document.getElementById("submitBtn");

// ============================
// QUESTION SECTIONS
// ============================

const farmSection = document.getElementById("farmSection");
const nonFarmSection = document.getElementById("nonFarmSection");
const businessSection = document.getElementById("businessSection");

// ============================
// WELCOME PAGE
// ============================

proceedBtn.addEventListener("click", () => {

    setStep(2);
    welcomePage.classList.add("hidden");
    questionnairePage.classList.remove("hidden");

});

// ============================
// QUESTION 1
// MAY SARILING FARM?
// ============================

document.querySelectorAll('input[name="farm"]').forEach(radio => {

    radio.addEventListener("change", function () {

        farmSection.classList.add("hidden");
        nonFarmSection.classList.add("hidden");
        businessSection.classList.add("hidden");

        clearBusinessAnswers();

        if (this.value === "yes") {

            farmSection.classList.remove("hidden");

        } else {

            nonFarmSection.classList.remove("hidden");

        }

    });

});

// ============================
// FARM OWNER
// NAG AANGKAT SA FARMERS
// ============================

document.querySelectorAll('input[name="otherFarmers"]').forEach(radio => {

    radio.addEventListener("change", function () {

        if (this.value === "yes") {

            businessSection.classList.remove("hidden");

        } else {

            businessSection.classList.add("hidden");
            clearBusinessAnswers();

        }

    });

});

// ============================
// NO FARM
// NAG AANGKAT SA FARMERS
// ============================

document.querySelectorAll('input[name="nonFarmTrader"]').forEach(radio => {

    radio.addEventListener("change", function () {

        if (this.value === "yes") {

            businessSection.classList.remove("hidden");

        } else {

            businessSection.classList.add("hidden");
            clearBusinessAnswers();

        }

    });

});

// ============================
// CLEAR BUSINESS FIELDS
// ============================

function clearBusinessAnswers() {

    const yearsBusiness =
        document.getElementById("yearsBusiness");

    const monthlyVolume =
        document.getElementById("monthlyVolume");

    if (yearsBusiness) {
        yearsBusiness.value = "";
    }

    if (monthlyVolume) {
        monthlyVolume.value = "";
    }

}

// ============================
// ASSESSMENT -> SUPPLIER INFO
// ============================

nextBtn.addEventListener("click", () => {

    const farmAnswer =
        document.querySelector('input[name="farm"]:checked');

    if (!farmAnswer) {

        alert("Please answer: May sarili ka bang farm?");
        return;

    }

    // Auto-fill Supplier Type
  const supplierTypeField =
    document.getElementById("supplierType");

const supplierType =
    determineSupplierType();

if (supplierType === "Supplier") {

    supplierTypeField.value = "";

    supplierTypeField.readOnly = false;

    supplierTypeField.placeholder =
        "Please specify your supplier role";

} else {

    supplierTypeField.value = supplierType;

    supplierTypeField.readOnly = true;

}

    setStep(3);

    questionnairePage.classList.add("hidden");
    supplierInfoPage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ============================
// SUPPLIER INFO -> ASSESSMENT
// ============================

backBtn.addEventListener("click", () => {

    setStep(2);
    supplierInfoPage.classList.add("hidden");
    questionnairePage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ============================
// SUPPLIER INFO -> UPLOAD PAGE
// ============================

uploadBtn.addEventListener("click", () => {

    const businessName =
        document.getElementById("businessName");

    const telephone =
        document.getElementById("telephone");

    const tinNumber =
        document.getElementById("tinNumber");

    const contactNumber =
        document.getElementById("contactNumber");

    const accountNumber =
        document.getElementById("accountNumber");

    if (!businessName.value.trim()) {

        alert("Business Name is required.");
        businessName.focus();
        return;

    }

    if (
        telephone.value &&
        !/^\d+$/.test(telephone.value)
    ) {

        alert("Telephone Number must contain numbers only.");
        telephone.focus();
        return;

    }

    if (
        tinNumber.value &&
        !/^\d+$/.test(tinNumber.value)
    ) {

        alert("TIN must contain numbers only.");
        tinNumber.focus();
        return;

    }

    if (
        contactNumber.value &&
        !/^\d+$/.test(contactNumber.value)
    ) {

        alert("Contact Number must contain numbers only.");
        contactNumber.focus();
        return;

    }

    if (
        accountNumber.value &&
        !/^\d+$/.test(accountNumber.value)
    ) {

        alert("Account Number must contain numbers only.");
        accountNumber.focus();
        return;

    }

    setStep(4);

    supplierInfoPage.classList.add("hidden");
    uploadPage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ============================
// UPLOAD PAGE -> SUPPLIER INFO
// ============================

uploadBackBtn.addEventListener("click", () => {

    setStep(3);
    uploadPage.classList.add("hidden");
    supplierInfoPage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ============================
// SUBMIT
// ============================

submitBtn.addEventListener("click", () => {

    confirmModal.classList.remove("hidden");

});


// ============================
// FUTURE: AUTO CLASSIFICATION
// ============================

function determineSupplierType() {

    const farm =
        document.querySelector('input[name="farm"]:checked');

    const otherFarmers =
        document.querySelector('input[name="otherFarmers"]:checked');

    const nonFarmTrader =
        document.querySelector('input[name="nonFarmTrader"]:checked');

    if (farm?.value === "yes" &&
        otherFarmers?.value === "no") {

        return "Farmer";

    }

    if (farm?.value === "yes" &&
        otherFarmers?.value === "yes") {

        return "Farmer-Trader";

    }

    if (farm?.value === "no" &&
        nonFarmTrader?.value === "yes") {

        return "Trader";

    }

    if (farm?.value === "no" &&
        nonFarmTrader?.value === "no") {

        return "Supplier";

    }

    return "Unclassified";

}
// ============================
// MODAL: 
// ============================
const confirmModal =
    document.getElementById("confirmModal");

const successModal =
    document.getElementById("successModal");

const cancelSubmitBtn =
    document.getElementById("cancelSubmitBtn");

const confirmSubmitBtn =
    document.getElementById("confirmSubmitBtn");

const newResponseBtn =
    document.getElementById("newResponseBtn");

const closeSuccessBtn =
    document.getElementById("closeSuccessBtn");

// ============================
// MODAL EVENTS
// ============================

// Cancel Submission
cancelSubmitBtn.addEventListener("click", () => {

    confirmModal.classList.add("hidden");

});

// Confirm Submission
confirmSubmitBtn.addEventListener("click", () => {

    confirmModal.classList.add("hidden");

    successModal.classList.remove("hidden");

});

// Submit Another Response
newResponseBtn.addEventListener("click", () => {

    location.reload();

});

// Close Success Modal
closeSuccessBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div class="container">
            <div class="card" style="max-width:700px;margin:50px auto;text-align:center;">
                <h1>Thank You</h1>
                <p>Your supplier registration has been submitted successfully.</p>
                <p>You may now close this window.</p>
            </div>
        </div>
    `;

});