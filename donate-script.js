// Donation Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize donation form
    initializeDonationForm();
    
    // Initialize amount selection
    initializeAmountSelection();
    
    // Initialize payment method selection
    initializePaymentMethods();
    
    // Initialize form validation
    initializeFormValidation();
    
    // Initialize summary updates
    initializeSummaryUpdates();
});

// Initialize donation form
function initializeDonationForm() {
    const form = document.getElementById('donationForm');
    if (!form) return;

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleDonationSubmission();
    });

    // Handle custom amount input
    const customAmountInput = document.getElementById('customAmountInput');
    const customAmountRadio = document.querySelector('input[value="custom"]');
    
    if (customAmountRadio && customAmountInput) {
        customAmountRadio.addEventListener('change', function() {
            if (this.checked) {
                customAmountInput.style.display = 'block';
                document.getElementById('customAmount').focus();
            } else {
                customAmountInput.style.display = 'none';
            }
        });
    }
}

// Initialize amount selection
function initializeAmountSelection() {
    const amountOptions = document.querySelectorAll('input[name="amount"]');
    
    amountOptions.forEach(option => {
        option.addEventListener('change', function() {
            updateSummary();
        });
    });

    // Handle custom amount input
    const customAmountInput = document.getElementById('customAmount');
    if (customAmountInput) {
        customAmountInput.addEventListener('input', function() {
            const customRadio = document.querySelector('input[value="custom"]');
            if (customRadio && customRadio.checked) {
                updateSummary();
            }
        });
    }
}

// Initialize payment method selection
function initializePaymentMethods() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('cardDetails');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.style.display = 'block';
            } else {
                cardDetails.style.display = 'none';
            }
        });
    });
}

// Initialize form validation
function initializeFormValidation() {
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    // Expiry date formatting
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    // CVV formatting
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
}

// Initialize summary updates
function initializeSummaryUpdates() {
    // Update summary when form changes
    const form = document.getElementById('donationForm');
    if (form) {
        form.addEventListener('change', updateSummary);
        form.addEventListener('input', updateSummary);
    }
}

// Update donation summary
function updateSummary() {
    const amount = getSelectedAmount();
    const donationType = getSelectedDonationType();
    const processingFee = calculateProcessingFee(amount);
    const total = amount + processingFee;

    // Update summary display
    updateSummaryItem('summaryAmount', `$${amount.toFixed(2)}`);
    updateSummaryItem('summaryType', donationType);
    updateSummaryItem('summaryFee', `$${processingFee.toFixed(2)}`);
    updateSummaryItem('summaryTotal', `$${total.toFixed(2)}`);
}

// Get selected amount
function getSelectedAmount() {
    const selectedAmount = document.querySelector('input[name="amount"]:checked');
    if (!selectedAmount) return 0;

    if (selectedAmount.value === 'custom') {
        const customAmount = document.getElementById('customAmount');
        return customAmount ? parseFloat(customAmount.value) || 0 : 0;
    }

    return parseFloat(selectedAmount.value) || 0;
}

// Get selected donation type
function getSelectedDonationType() {
    const selectedType = document.querySelector('input[name="donationType"]:checked');
    if (!selectedType) return 'One-time';

    const types = {
        'one-time': 'One-time',
        'monthly': 'Monthly',
        'yearly': 'Yearly'
    };

    return types[selectedType.value] || 'One-time';
}

// Calculate processing fee
function calculateProcessingFee(amount) {
    // 2.9% + $0.30 processing fee
    return (amount * 0.029) + 0.30;
}

// Update summary item
function updateSummaryItem(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

// Handle donation submission
function handleDonationSubmission() {
    const form = document.getElementById('donationForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Validate form
    if (!validateForm()) {
        return;
    }

    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    // Simulate payment processing
    setTimeout(() => {
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        updateSummary();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Hide custom amount input
        const customAmountInput = document.getElementById('customAmountInput');
        if (customAmountInput) {
            customAmountInput.style.display = 'none';
        }
    }, 3000);
}

// Validate form
function validateForm() {
    const requiredFields = [
        'firstName',
        'lastName',
        'email',
        'amount'
    ];

    let isValid = true;
    const errors = [];

    // Check required fields
    requiredFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field && !field.value.trim()) {
            isValid = false;
            errors.push(`${fieldName} is required`);
            field.style.borderColor = '#e53e3e';
        } else if (field) {
            field.style.borderColor = '#e2e8f0';
        }
    });

    // Check amount
    const amount = getSelectedAmount();
    if (amount <= 0) {
        isValid = false;
        errors.push('Please select a valid donation amount');
    }

    // Check email format
    const email = document.getElementById('email');
    if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            isValid = false;
            errors.push('Please enter a valid email address');
            email.style.borderColor = '#e53e3e';
        }
    }

    // Check card details if card payment is selected
    const cardPayment = document.querySelector('input[name="paymentMethod"][value="card"]');
    if (cardPayment && cardPayment.checked) {
        const cardNumber = document.getElementById('cardNumber');
        const expiryDate = document.getElementById('expiryDate');
        const cvv = document.getElementById('cvv');

        if (!cardNumber.value.trim()) {
            isValid = false;
            errors.push('Card number is required');
            cardNumber.style.borderColor = '#e53e3e';
        }

        if (!expiryDate.value.trim()) {
            isValid = false;
            errors.push('Expiry date is required');
            expiryDate.style.borderColor = '#e53e3e';
        }

        if (!cvv.value.trim()) {
            isValid = false;
            errors.push('CVV is required');
            cvv.style.borderColor = '#e53e3e';
        }
    }

    // Show errors
    if (!isValid) {
        showErrorMessage(errors.join('<br>'));
    }

    return isValid;
}

// Show success message
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>Thank You for Your Donation!</h3>
            <p>Your contribution will help us continue our mission of empowering communities. You will receive a confirmation email shortly.</p>
            <button onclick="closeMessage()" class="btn btn-primary">Close</button>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Add success message styles
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        .success-content {
            background: white;
            padding: 3rem;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            margin: 0 20px;
        }
        .success-content i {
            font-size: 4rem;
            color: #2c5aa0;
            margin-bottom: 1rem;
        }
        .success-content h3 {
            color: #2c5aa0;
            margin-bottom: 1rem;
        }
        .success-content p {
            color: #4a5568;
            margin-bottom: 2rem;
            line-height: 1.6;
        }
    `;
    document.head.appendChild(style);
}

// Show error message
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>Please Fix the Following Issues:</h3>
            <p>${message}</p>
            <button onclick="closeMessage()" class="btn btn-primary">Close</button>
        </div>
    `;
    
    document.body.appendChild(errorDiv);
    
    // Add error message styles
    const style = document.createElement('style');
    style.textContent = `
        .error-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        .error-content {
            background: white;
            padding: 3rem;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            margin: 0 20px;
        }
        .error-content i {
            font-size: 4rem;
            color: #e53e3e;
            margin-bottom: 1rem;
        }
        .error-content h3 {
            color: #e53e3e;
            margin-bottom: 1rem;
        }
        .error-content p {
            color: #4a5568;
            margin-bottom: 2rem;
            line-height: 1.6;
        }
    `;
    document.head.appendChild(style);
}

// Close message
function closeMessage() {
    const messages = document.querySelectorAll('.success-message, .error-message');
    messages.forEach(message => message.remove());
}

// Make closeMessage globally available
window.closeMessage = closeMessage;

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation to form elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe form sections
document.addEventListener('DOMContentLoaded', () => {
    const formSections = document.querySelectorAll('.form-section, .story-card');
    
    formSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Add hover effects to amount cards
document.addEventListener('DOMContentLoaded', () => {
    const amountCards = document.querySelectorAll('.amount-card');
    
    amountCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.parentElement.querySelector('input').checked) {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 5px 15px rgba(44, 90, 160, 0.2)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.parentElement.querySelector('input').checked) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
    });
});

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.donate-submit-btn, .btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});
