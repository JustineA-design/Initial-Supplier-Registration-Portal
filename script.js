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

let fruitsList = [];
let vegetablesList = [];

// FIX: this function was declared TWICE in the file (once here, once again
// near the bottom). Function declarations hoist, so the second definition
// was silently overwriting this one and the weaker version (with less
// logging) was the one actually running. Kept this version, removed the
// duplicate at the bottom.
async function loadItems() {

    try {

        const fruitResponse =
            await fetch("fruits.json");

        fruitsList =
            await fruitResponse.json();

        const vegetableResponse =
            await fetch("vegetables.json");

        vegetablesList =
            await vegetableResponse.json();

        console.log(
            "Fruits Loaded:",
            fruitsList.length
        );

        console.log(
            "Vegetables Loaded:",
            vegetablesList.length
        );

    }
    catch (error) {

        console.error(
            "Unable to load item lists",
            error
        );

    }

}

loadItems();

// ============================
// SELECTED ITEMS
// ============================
const selectedFruits = [];
const selectedVegetables = [];


const fruitSearch =
    document.getElementById("fruitSearch");

const fruitSuggestions =
    document.getElementById("fruitSuggestions");

const selectedFruitsContainer =
    document.getElementById("selectedFruits");

fruitSearch.addEventListener("input", () => {

    const search =
        fruitSearch.value
        .toUpperCase();

    fruitSuggestions.innerHTML = "";

    if (search.length < 2) return;

    fruitsList
        .filter(item =>
            item.toUpperCase().includes(search)
        )
        .slice(0, 15)
        .forEach(item => {

            const div =
                document.createElement("div");

            div.className =
                "suggestion-item";

            div.textContent =
                item;

            div.addEventListener("click", () => {

               if (
                    !selectedFruits.includes(item)
            ) {

                    selectedFruits.push(item);

                    selectedFruits.sort();

                    renderFruitTags();

}

                fruitSearch.value = "";
                fruitSuggestions.innerHTML = "";

            });

            fruitSuggestions.appendChild(div);

        });

});
function renderFruitTags() {

    selectedFruitsContainer.innerHTML = "";

    selectedFruits.forEach(item => {

        const tag =
            document.createElement("span");

        tag.className = "tag";

        tag.innerHTML = `

            ${item}

            <button
            type="button">
            ×
            </button>

        `;

        tag
        .querySelector("button")
        .addEventListener("click", () => {

            const index =
                selectedFruits.indexOf(item);

            selectedFruits.splice(index, 1);

            renderFruitTags();

        });

        selectedFruitsContainer
            .appendChild(tag);

    });

}
const vegetableSearch =
    document.getElementById(
        "vegetableSearch"
    );

const vegetableSuggestions =
    document.getElementById(
        "vegetableSuggestions"
    );

const selectedVegetablesContainer =
    document.getElementById(
        "selectedVegetables"
    );

vegetableSearch.addEventListener("input", () => {

    const search =
        vegetableSearch.value
        .toUpperCase();

    vegetableSuggestions.innerHTML = "";

    if (search.length < 2) return;

    vegetablesList
        .filter(item =>
            item.toUpperCase().includes(search)
        )
        .slice(0, 15)
        .forEach(item => {

            const div =
                document.createElement("div");

            div.className =
                "suggestion-item";

            div.textContent =
                item;

            div.addEventListener("click", () => {

               if (
                    !selectedVegetables.includes(item)
                    ) {

                    selectedVegetables.push(item);

                    selectedVegetables.sort();

                    renderVegetableTags();

}

                vegetableSearch.value = "";
                vegetableSuggestions.innerHTML = "";

            });

            vegetableSuggestions.appendChild(div);

        });

});
function renderVegetableTags() {

    selectedVegetablesContainer.innerHTML = "";

    selectedVegetables.forEach(item => {

        const tag =
            document.createElement("span");

        tag.className = "tag";

        tag.innerHTML = `

            ${item}

            <button
            type="button">
            ×
            </button>

        `;

        tag
        .querySelector("button")
        .addEventListener("click", () => {

            const index =
                selectedVegetables.indexOf(item);

            selectedVegetables.splice(index, 1);

            renderVegetableTags();

        });

        selectedVegetablesContainer
            .appendChild(tag);

    });

}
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
// REQUIRED-DOCUMENT INDICATORS
// FIX: this was previously declared as a function *nested inside* a
// broken if-block inside the uploadBtn handler, after an unreachable
// `return;` — so it never ran. Moved to top level as a standalone
// function so it can be called wherever supplierType becomes known.
// ============================

function updateRequiredIndicators() {

    document
        .querySelectorAll(".requirement-note")
        .forEach(item =>
            item.classList.add("hidden")
        );

    const supplierType =
        document.getElementById("supplierType")
        .value
        .toLowerCase();

    if (supplierType === "farmer") {

        document
            .getElementById("govIdRequired")
            ?.classList.remove("hidden");

    }
    else if (supplierType === "trader") {

        document
            .getElementById("birTraderRequired")
            ?.classList.remove("hidden");

        document
            .getElementById("salesTraderRequired")
            ?.classList.remove("hidden");

    }
    else if (supplierType === "farmer-trader") {

        document
            .getElementById("farmerTraderGovIdRequired")
            ?.classList.remove("hidden");

        document
            .getElementById("birFarmerTraderRequired")
            ?.classList.remove("hidden");

        document
            .getElementById("salesFarmerTraderRequired")
            ?.classList.remove("hidden");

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

    // FIX: show/hide the correct required-document notes now that
    // supplierType is known.
    updateRequiredIndicators();

    setStep(3);

    questionnairePage.classList.add("hidden");
    supplierInfoPage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FIX: when supplierType is "Supplier", the field is user-editable —
// keep the required-document notes in sync as the user types.
document
    .getElementById("supplierType")
    .addEventListener("input", updateRequiredIndicators);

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

    const registeredAddress =
        document.getElementById("registeredAddress");

    const bankName =
        document.getElementById("bankName");

    const accountName =
        document.getElementById("accountName");


    if (!businessName.value.trim()) {

        alert("Business Name is required.");
        businessName.focus();
        return;

    }

    if (!registeredAddress.value.trim()) {

        alert("Registered Address is required.");
        registeredAddress.focus();
        return;

    }

    if (!tinNumber.value.trim()) {

        alert("TIN Number is required.");
        tinNumber.focus();
        return;

    }

    if (!bankName.value.trim()) {

        alert("Bank Name is required.");
        bankName.focus();
        return;

    }

    if (!accountName.value.trim()) {

        alert("Account Name is required.");
        accountName.focus();
        return;

    }

    if (!accountNumber.value.trim()) {

        alert("Account Number is required.");
        accountNumber.focus();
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

    // FIX: these were previously unreachable — nested after a `return;`
    // inside the block above. Pulled out as proper sibling checks.
    if (
        fruits.checked &&
        selectedFruits.length === 0
    ) {

        alert("Please select at least one fruit.");
        return;

    }

    if (
        vegetables.checked &&
        selectedVegetables.length === 0
    ) {

        alert("Please select at least one vegetable.");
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
// ITEM TYPE (Fruits / Vegetables) TOGGLE
// ============================

const fruits =
    document.getElementById("fruits");

const vegetables =
    document.getElementById("vegetables");

const fruitSection =
    document.getElementById("fruitSection");

const vegetableSection =
    document.getElementById("vegetableSection");

function toggleItemSection() {

    if (fruits.checked) {

        fruitSection.classList.remove("hidden");

    } else {

        fruitSection.classList.add("hidden");

        selectedFruits.length = 0;

        if (typeof renderFruitTags === "function") {
            renderFruitTags();
        }
        fruitSearch.value = "";
        fruitSuggestions.innerHTML = "";

    }

    if (vegetables.checked) {

        vegetableSection.classList.remove("hidden");

    } else {

        vegetableSection.classList.add("hidden");

        selectedVegetables.length = 0;

        if (typeof renderVegetableTags === "function") {
            renderVegetableTags();
        }

        // FIX: this was clearing fruitSearch / fruitSuggestions instead
        // of the vegetable equivalents (copy-paste from the block above).
        vegetableSearch.value = "";
        vegetableSuggestions.innerHTML = "";

    }

}

fruits.addEventListener("change", toggleItemSection);
vegetables.addEventListener("change", toggleItemSection);

// ============================
// SUBMIT
// ============================

submitBtn.addEventListener("click", () => {

    if (!validateRequiredUploads()) {
        return;
    }

    confirmModal.classList.remove("hidden");

});


// ============================
// AUTO CLASSIFICATION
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
// REQUIRED UPLOAD VALIDATION
// ============================

function validateRequiredUploads() {

    const supplierType =
        document.getElementById("supplierType")
        .value
        .toLowerCase();

    const govId =
        document.getElementById("govId");

    const bir2303 =
        document.getElementById("bir2303");

    const salesInvoice =
        document.getElementById("salesInvoice");

    const accountNumber =
        document.getElementById("accountNumber");

    if (supplierType === "farmer") {

        if (!govId.files.length) {

            alert("Government ID is required for Farmers.");
            return false;

        }

        if (!accountNumber.value.trim()) {

            alert("Bank Account is required for Farmers.");
            return false;

        }

        return true;

    }

    if (supplierType === "trader") {

        if (!bir2303.files.length) {

            alert("BIR 2303 is required for Traders.");
            return false;

        }

        if (!salesInvoice.files.length) {

            alert("Sales Invoice is required for Traders.");
            return false;

        }

        return true;

    }

    if (supplierType === "farmer-trader") {

        if (!govId.files.length) {

            alert("Government ID is required.");
            return false;

        }

        if (!bir2303.files.length) {

            alert("BIR 2303 is required.");
            return false;

        }

        if (!salesInvoice.files.length) {

            alert("Sales Invoice is required.");
            return false;

        }

        if (!accountNumber.value.trim()) {

            alert("Bank Account is required.");
            return false;

        }

        return true;

    }

    // supplierType is not farmer / trader / farmer-trader
    if (!accountNumber.value.trim()) {

        alert("Bank Account is required.");
        accountNumber.focus();
        return false;

    }

    return true;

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

    formData.append(
        "fruitsSupplied",
        selectedFruits.join(", ")
    );

    formData.append(
        "vegetablesSupplied",
        selectedVegetables.join(", ")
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