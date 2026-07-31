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
// NUMBER FORMAT 
// ============================

document.querySelectorAll(
    "#telephone, #tinNumber, #contactNumber, #accountNumber"
).forEach(field => {

    field.addEventListener("input", () => {

        field.value = field.value.replace(/\D/g, "");

    });

});
// ============================
// SAME AS REGISTERED ADDRESS
// ============================

const registeredAddress =
    document.getElementById("registeredAddress");

const warehouseAddress =
    document.getElementById("warehouseAddress");

const sameAddress =
    document.getElementById("sameAddress");

sameAddress.addEventListener("change", function () {

    if (this.checked) {

        warehouseAddress.value =
            registeredAddress.value;

        warehouseAddress.readOnly = true;

    } else {

        warehouseAddress.readOnly = false;

        warehouseAddress.value = "";

    }

});

registeredAddress.addEventListener("input", () => {

    if (sameAddress.checked) {

        warehouseAddress.value =
            registeredAddress.value;

    }

});
// ============================
// FILE PREVIEW
// ============================

[
    "dtiSec",
    "bir2303",
    "companyProfile",
    "salesInvoice",
    "govId",
    "taxExemption",
    "ecoZone",
    "certificationCopy",
    "otherDocuments"
].forEach(id => {

    const input =
        document.getElementById(id);

    if (!input) return;

    input.addEventListener("change", function () {

        const preview =
            document.getElementById(id + "Preview");

        if (!preview) return;

        preview.innerHTML = "";

        for (const file of this.files) {

            const item =
                document.createElement("div");

            item.textContent =
                "✓ " + file.name;

            preview.appendChild(item);

        }

    });

});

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

// Confirm Submission

confirmSubmitBtn.addEventListener("click", () => {

    confirmModal.classList.add("hidden");

    const formData = new FormData();

    // FORM FIELDS

    formData.append("businessName",
        document.getElementById("businessName").value);

    formData.append("tradeName",
        document.getElementById("tradeName").value);

    formData.append("supplierType",
        document.getElementById("supplierType").value);

    const itemTypes = [];

        if (document.getElementById("fruits").checked) {
        itemTypes.push("Fruits");
        }

        if (document.getElementById("vegetables").checked) {
        itemTypes.push("Vegetables");
        }

        formData.append(
        "itemType",
        itemTypes.join(", ")
        );

    formData.append("registeredAddress",
        document.getElementById("registeredAddress").value);

    formData.append("warehouseAddress",
        document.getElementById("warehouseAddress").value);

    formData.append("telephone",
        document.getElementById("telephone").value);

    formData.append("tinNumber",
        document.getElementById("tinNumber").value);

    formData.append("owner",
        document.getElementById("owner").value);

    formData.append("contactName",
        document.getElementById("contactName").value);

    formData.append("contactPosition",
        document.getElementById("contactPosition").value);

    formData.append("contactNumber",
        document.getElementById("contactNumber").value);

    formData.append("contactEmail",
        document.getElementById("contactEmail").value);

    formData.append("paymentTerms",
        document.getElementById("paymentTerms").value);

    formData.append("creditLimit",
        document.getElementById("creditLimit").value);

    formData.append("bankName",
        document.getElementById("bankName").value);

    formData.append("accountNumber",
        document.getElementById("accountNumber").value);

    formData.append("accountName",
        document.getElementById("accountName").value);

    const certifications = [];

if (document.getElementById("cgmp").checked) {
    certifications.push("cGMP");
}

if (document.getElementById("haccp").checked) {
    certifications.push("HACCP");
}

if (document.getElementById("iso").checked) {
    certifications.push("ISO");
}

if (document.getElementById("fssc").checked) {
    certifications.push("FSSC");
}

if (document.getElementById("gap").checked) {
    certifications.push("GAP");
}

if (document.getElementById("othersCert").checked) {
    certifications.push("Others");
}

formData.append(
    "certifications",
    certifications.join(", ")
);

    // FILES

    if (document.getElementById("dtiSec").files.length > 0) {
        formData.append("dtiSec",
            document.getElementById("dtiSec").files[0]);
    }

    if (document.getElementById("bir2303").files.length > 0) {
        formData.append("bir2303",
            document.getElementById("bir2303").files[0]);
    }

    if (document.getElementById("companyProfile").files.length > 0) {
        formData.append("companyProfile",
            document.getElementById("companyProfile").files[0]);
    }

    if (document.getElementById("salesInvoice").files.length > 0) {
        formData.append("salesInvoice",
            document.getElementById("salesInvoice").files[0]);
    }

    if (document.getElementById("govId").files.length > 0) {
        formData.append("govId",
            document.getElementById("govId").files[0]);
    }

    if (document.getElementById("taxExemption").files.length > 0) {
        formData.append("taxExemption",
            document.getElementById("taxExemption").files[0]);
    }

    if (document.getElementById("ecoZone").files.length > 0) {
        formData.append("ecoZone",
            document.getElementById("ecoZone").files[0]);
    }

    if (document.getElementById("certificationCopy").files.length > 0) {
        formData.append("certificationCopy",
            document.getElementById("certificationCopy").files[0]);
    }
    if (document.getElementById("otherDocuments").files.length > 0) {

    const otherFiles =
        document.getElementById("otherDocuments").files;

    for (let i = 0; i < otherFiles.length; i++) {

        formData.append(
            "otherDocuments",
            otherFiles[i]
        );

    }

}
    console.log(
    "Trade Name:",
    document.getElementById("tradeName").value
);

console.log(
    "Item Type:",
    document.getElementById("itemType").value
);
    fetch("https://default0b363484ddc34839bfd283d88e4707.77.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/24/workflows/1aa1ad5f47d848919557f62179dd2e58/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=D_rKWZSpc6lN9HQQbc-VwFZCAj5VrkK146Vz0GrjdtA", {
        method: "POST",
        body: formData
    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Submission failed");
        }

        successModal.classList.remove("hidden");

    })
    .catch(error => {

        console.error(error);

        alert(
            "Unable to submit registration. Please try again."
        );

    });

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

