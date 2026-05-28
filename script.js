// 1. LINKING HTML ELEMENTS TO CODE
const billInput = document.getElementById('bill');
const customTipInput = document.getElementById('custom-tip');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');

//output section
const totalTipOutput = document.getElementById('total-tip');
const grandTotalOutput = document.getElementById('grand-total');
const perPersonOutput = document.getElementById('per-person');

//important messages when error will come
const billError = document.getElementById('bill-error');
const tipError = document.getElementById('tip-error');
const peopleError = document.getElementById('people-error');

const resetBtn = document.getElementById('reset-btn');

// Global tracking variable
let activeTipPercent = 0;

// 2. THE MAIN CALCULATION FUNCTION
function calculate() {
    // Read and convert string text into floating numbers 
    const billValue = parseFloat(billInput.value);
    const peopleValue = parseFloat(peopleInput.value);
    
    // Choose which tip percent to use
    let tipPercent = activeTipPercent;
    if (customTipInput.value !== '') {
        tipPercent = parseFloat(customTipInput.value);
    }

    // --- INLINE VALIDATION CHECKING ---
    let isValid = true;

    // Validate Bill
    if (billInput.value !== '' && (isNaN(billValue) || billValue <= 0)) {
        billError.innerText = "Bill must be a positive number.";
        isValid = false;
    } else {
        billError.innerText = "";
    }

    // Validate Tip Percent
    if (isNaN(tipPercent) || tipPercent < 0 || tipPercent > 100) {
        tipError.innerText = "Tip must be between 0% and 100%.";
        isValid = false;
    } else {
        tipError.innerText = "";
    }

    // Validate Number of People
    if (peopleInput.value !== '' && (isNaN(peopleValue) || peopleValue < 1 || !Number.isInteger(peopleValue))) {
        peopleError.innerText = "Number of people must be a positive integer ≥ 1.";
        isValid = false;
    } else {
        peopleError.innerText = "";
    }

    // --- MASTER BOUNDARY COUPLING ---
    // If anything is wrong, or required inputs are empty/zero, stop and show 0.00
    if (!isValid || isNaN(billValue) || isNaN(peopleValue) || peopleValue < 1) {
        totalTipOutput.innerText = "0.00";
        grandTotalOutput.innerText = "0.00";
        perPersonOutput.innerText = "0.00";
        return; // Stops execution immediately, exactly like C++
    }

    // --- MATHEMATICAL MATH FORMULAS ---
    const totalTip = billValue * (tipPercent / 100);
    const grandTotal = billValue + totalTip;
    
    // Defended Rounding Policy: Ceil prevents groups from shortchanging the restaurant
    const perPersonShare = Math.ceil((grandTotal / peopleValue) * 100) / 100;

    // --- DISPLAYING RESULTS TO THE WEBPAGE ---
    totalTipOutput.innerText = totalTip.toFixed(2);
    grandTotalOutput.innerText = grandTotal.toFixed(2);
    perPersonOutput.innerText = perPersonShare.toFixed(2);
}

// 3. EVENT LISTENERS FOR LIVE-UPDATING AS YOU TYPE
billInput.addEventListener('input', calculate);
peopleInput.addEventListener('input', calculate);

// Custom Input Field Event
customTipInput.addEventListener('input', function() {
    // Clear active preset button highlights when typing custom tips
    for (let i = 0; i < tipButtons.length; i++) {
        tipButtons[i].classList.remove('active');
    }
    activeTipPercent = 0;
    calculate();
});

// Preset Buttons Click Events
for (let i = 0; i < tipButtons.length; i++) {
    tipButtons[i].addEventListener('click', function(e) {
        customTipInput.value = ''; // Wipe custom box out
        
        // Remove active class from all buttons to clean style
        for (let j = 0; j < tipButtons.length; j++) {
            tipButtons[j].classList.remove('active');
        }
        
        // Add active class to the clicked button
        e.target.classList.add('active');
        
        // Read percentage value from HTML data attribute
        activeTipPercent = parseFloat(e.target.getAttribute('data-tip'));
        calculate();
    });
}

// 4. RESET SYSTEM
resetBtn.addEventListener('click', function() {
    billInput.value = '';
    customTipInput.value = '';
    peopleInput.value = '';
    activeTipPercent = 0;
    
    for (let i = 0; i < tipButtons.length; i++) {
        tipButtons[i].classList.remove('active');
    }
    
    billError.innerText = '';
    tipError.innerText = '';
    peopleError.innerText = '';
    
    totalTipOutput.innerText = '0.00';
    grandTotalOutput.innerText = '0.00';
    perPersonOutput.innerText = '0.00';
});