// Select elements
const selectFrom = document.querySelector(".fromBox");
const selectTo = document.querySelector(".toBox");
const amountInput = document.querySelector(".amountBox");
const submitBtn = document.querySelector(".Submit");
const resultBox = document.querySelector(".result");
const swapIcon = document.querySelector("i.fa-arrow-right-arrow-left");
const fromFlag = document.querySelector(".imgF");
const toFlag = document.querySelector(".imgT");

// Populate dropdowns
function populateSelect(select) {
  for (let countryCode in countryCurrency) {
    let option = document.createElement("option");
    option.value = countryCode;
    option.textContent = countryCurrency[countryCode];
    select.appendChild(option);
  }
}

populateSelect(selectFrom);
populateSelect(selectTo);
selectFrom.value = "us";
selectTo.value = "in";

// Set initial flags
fromFlag.classList.add("fi", `fi-${selectFrom.value.toLowerCase()}`);
toFlag.classList.add("fi", `fi-${selectTo.value.toLowerCase()}`);

// Update flag function
function updateFlag(select, flag) {
  const countryCode = select.value.toLowerCase();
  if (flag.classList.contains("imgF")) {
    flag.className = `image imgF fi fi-${countryCode}`;
  } else {
    flag.className = `image imgT fi fi-${countryCode}`;
  }
}

// Event listeners for dropdown changes
selectFrom.addEventListener("change", () => updateFlag(selectFrom, fromFlag));
selectTo.addEventListener("change", () => updateFlag(selectTo, toFlag));

// Fetch conversion rate
async function getConversion(fromCountry, toCountry, amount) {
  try {
    const fromCurrency = countryCurrency[fromCountry].toLowerCase();
    const toCurrency = countryCurrency[toCountry].toLowerCase();
    
    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`;
    const response = await fetch(url);
    
    if (!response.ok) throw new Error('API request failed');
    
    const data = await response.json();
    const rate = data[fromCurrency][toCurrency];
    
    if (!rate) throw new Error('Currency conversion not available');
    
    return rate * amount;
  } catch (error) {
    console.error("Error fetching conversion:", error);
    return null;
  }
}

// Update result box
async function updateResult() {
  const from = selectFrom.value;
  const to = selectTo.value;
  const amount = parseFloat(amountInput.value);

  if (isNaN(amount) || amount <= 0) {
    resultBox.textContent = "Please enter a valid amount!";
    resultBox.style.display = "block";
    return;
  }

  resultBox.textContent = "Converting...";
  resultBox.style.display = "block";

  const converted = await getConversion(from, to, amount);

  if (converted !== null) {
    resultBox.textContent = `${amount} ${countryCurrency[from]} = ${converted.toFixed(2)} ${countryCurrency[to]}`;
  } else {
    resultBox.textContent = "Conversion failed. Try again!";
  }
}

// Button click
submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateResult();
});

// Swap currencies
swapIcon.addEventListener("click", () => {
  const tempValue = selectFrom.value;
  selectFrom.value = selectTo.value;
  selectTo.value = tempValue;

  updateFlag(selectFrom, fromFlag);
  updateFlag(selectTo, toFlag);

  if (amountInput.value && parseFloat(amountInput.value) > 0) {
    updateResult();
  }
});

// Enter key support
amountInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    updateResult();
  }
});
