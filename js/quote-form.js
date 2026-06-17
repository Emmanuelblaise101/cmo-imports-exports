/* C:\Users\hp\OneDrive\Desktop\CMO Import & Export\js\quote-form.js */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('multi-step-quote-form');
  if (!form) return;

  const steps = Array.from(document.querySelectorAll('.quote-step'));
  const progressSteps = Array.from(document.querySelectorAll('.progress-step'));
  const progressBar = document.getElementById('progress-bar-fill');

  let currentStepIndex = 0;

  // Initialize navigation buttons
  initNavigation();

  // Pre-select trade category if query parameter 'item' is present
  const urlParams = new URLSearchParams(window.location.search);
  const itemParam = urlParams.get('item');
  if (itemParam) {
    const selectEl = document.getElementById('shipment-type');
    if (selectEl) {
      const itemMap = {
        'toyota-camry': 'Import: Vehicles / Cars',
        'lexus-rx350': 'Import: Vehicles / Cars',
        'macbook-pro': 'Import: Laptops & Computers',
        'dell-xps': 'Import: Laptops & Computers',
        'samsung-fridge': 'Import: Smart Refrigerators',
        'lg-washer': 'Import: Home Appliances',
        'panasonic-ac': 'Import: Home Appliances',
        'sony-tv': 'Import: Home Appliances',
        'cocoa': 'Export: Cocoa Beans',
        'cashew': 'Export: Cashew Nuts',
        'sesame': 'Export: Sesame Seeds',
        'ginger': 'Export: Ginger',
        'charcoal': 'Export: Charcoal',
        'textiles': 'Export: Textiles'
      };
      const mappedValue = itemMap[itemParam];
      if (mappedValue) {
        selectEl.value = mappedValue;
      }
    }
  }

  function updateFormState() {
    // Show/hide steps
    steps.forEach((step, idx) => {
      if (idx === currentStepIndex) {
        step.classList.remove('hidden');
      } else {
        step.classList.add('hidden');
      }
    });

    // Update Progress Indicators
    progressSteps.forEach((pStep, idx) => {
      if (idx <= currentStepIndex) {
        pStep.classList.add('bg-amber-500', 'text-slate-900', 'border-amber-500');
        pStep.classList.remove('bg-slate-700', 'text-slate-400', 'border-slate-600');
      } else {
        pStep.classList.remove('bg-amber-500', 'text-slate-900', 'border-amber-500');
        pStep.classList.add('bg-slate-700', 'text-slate-400', 'border-slate-600');
      }
    });

    // Update Progress Line Fill width percentage
    if (progressBar) {
      const fillPercent = (currentStepIndex / (steps.length - 2)) * 100; // exclude the final confirmation step
      progressBar.style.width = `${Math.min(fillPercent, 100)}%`;
    }

    // Scroll to form container top smoothly if scrolled past
    const formContainer = document.getElementById('quote-form-container');
    if (formContainer) {
      formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function initNavigation() {
    // Next Step Buttons
    document.querySelectorAll('.btn-next').forEach(btn => {
      btn.addEventListener('click', () => {
        if (validateStep(currentStepIndex)) {
          currentStepIndex++;
          updateFormState();
          if (currentStepIndex === 3) {
            // Compile and render summary details on step 4 (confirmation step)
            renderSummaryDetails();
          }
        }
      });
    });

    // Previous Step Buttons
    document.querySelectorAll('.btn-prev').forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentStepIndex > 0) {
          currentStepIndex--;
          updateFormState();
        }
      });
    });

    // Handle Form Submit (Final Step Trigger)
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateStep(2)) { // validate step 3 (Contact Info)
        currentStepIndex = 3; // Navigate to Step 4 (Confirmation screen)
        updateFormState();
        renderSummaryDetails();
      }
    });
  }

  function validateStep(stepIdx) {
    let isValid = true;
    const currentStepContainer = steps[stepIdx];

    // Clear previous inline errors
    currentStepContainer.querySelectorAll('.error-message').forEach(el => el.remove());
    currentStepContainer.querySelectorAll('.border-red-500').forEach(el => el.classList.remove('border-red-500'));

    if (stepIdx === 0) {
      // Step 1: Shipment type and route validation
      const type = document.getElementById('shipment-type');
      const originCountry = document.getElementById('origin-country');
      const originCity = document.getElementById('origin-city');
      const destCountry = document.getElementById('dest-country');
      const destCity = document.getElementById('dest-city');

      if (!type.value) { showError(type, 'Please select a shipment type.'); isValid = false; }
      if (!originCountry.value.trim()) { showError(originCountry, 'Origin country is required.'); isValid = false; }
      if (!originCity.value.trim()) { showError(originCity, 'Origin city is required.'); isValid = false; }
      if (!destCountry.value.trim()) { showError(destCountry, 'Destination country is required.'); isValid = false; }
      if (!destCity.value.trim()) { showError(destCity, 'Destination city is required.'); isValid = false; }
    } 
    else if (stepIdx === 1) {
      // Step 2: Cargo details validation
      const weight = document.getElementById('cargo-weight');
      const category = document.getElementById('cargo-category');
      const value = document.getElementById('cargo-value');

      if (!weight.value.trim()) { showError(weight, 'Please enter a valid quantity or weight.'); isValid = false; }
      if (!category.value) { showError(category, 'Please select a product category.'); isValid = false; }
      if (!value.value || parseFloat(value.value) <= 0) { showError(value, 'Please enter a valid estimated value in USD.'); isValid = false; }
    } 
    else if (stepIdx === 2) {
      // Step 3: Contact information validation
      const name = document.getElementById('contact-name');
      const email = document.getElementById('contact-email');
      const phone = document.getElementById('contact-phone');

      if (!name.value.trim()) { showError(name, 'Full name is required.'); isValid = false; }
      if (!email.value.trim() || !validateEmail(email.value)) { showError(email, 'Please enter a valid email address.'); isValid = false; }
      if (!phone.value.trim()) { showError(phone, 'Phone number is required.'); isValid = false; }
    }

    return isValid;
  }

  function showError(inputEl, message) {
    inputEl.classList.add('border-red-500');
    const err = document.createElement('p');
    err.className = 'error-message text-red-500 text-xs mt-1 font-medium';
    err.textContent = message;
    inputEl.parentNode.appendChild(err);
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function renderSummaryDetails() {
    // Generate simple RFQ number
    const rfqNumber = 'CMO-RFQ-' + Math.floor(100000 + Math.random() * 900000);
    
    // Fill text summaries
    const type = document.getElementById('shipment-type').value;
    const origin = `${document.getElementById('origin-city').value}, ${document.getElementById('origin-country').value}`;
    const destination = `${document.getElementById('dest-city').value}, ${document.getElementById('dest-country').value}`;
    const weight = document.getElementById('cargo-weight').value;
    const category = document.getElementById('cargo-category').value;
    const value = document.getElementById('cargo-value').value;
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;

    const refEl = document.getElementById('summary-rfq-ref');
    const typeEl = document.getElementById('summary-type');
    const routeEl = document.getElementById('summary-route');
    const detailsEl = document.getElementById('summary-details');
    const contactEl = document.getElementById('summary-contact');

    if (refEl) refEl.textContent = rfqNumber;
    if (typeEl) typeEl.textContent = type;
    if (routeEl) routeEl.textContent = `${origin} ➔ ${destination}`;
    if (detailsEl) detailsEl.textContent = `${category} | Qty/Weight: ${weight} | Value: $${parseFloat(value).toLocaleString()}`;
    if (contactEl) contactEl.textContent = `${name} (${email})`;
  }
});
