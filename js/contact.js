// Contact page functionality for Savory Chapters

class ContactManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupFormValidation();
        this.initializeFAQ();
        this.setupCharacterCounter();
    }

    bindEvents() {
        // Contact form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmission(e));
        }

        // FAQ toggle functionality
        document.addEventListener('click', (e) => {
            if (e.target.closest('.faq-question')) {
                this.toggleFAQ(e.target.closest('.faq-question'));
            }
        });

        // Character counter for message field
        const messageField = document.getElementById('message');
        if (messageField) {
            messageField.addEventListener('input', () => this.updateCharacterCount());
        }

        // Real-time form validation
        document.addEventListener('input', (e) => {
            if (e.target.closest('#contactForm')) {
                this.validateField(e.target);
            }
        });

        document.addEventListener('blur', (e) => {
            if (e.target.closest('#contactForm')) {
                this.validateField(e.target);
            }
        }, true);

        // Success message close
        document.addEventListener('click', (e) => {
            if (e.target.closest('.success-message')) {
                e.target.closest('.success-message').style.display = 'none';
            }
        });
    }

    setupFormValidation() {
        // Add validation styles
        const style = document.createElement('style');
        style.textContent = `
            .form-error {
                border-color: var(--error-color) !important;
                box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1) !important;
            }
            
            .form-success {
                border-color: var(--success-color) !important;
                box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1) !important;
            }
            
            .field-error-message {
                color: var(--error-color);
                font-size: 0.8rem;
                margin-top: 0.25rem;
                display: block;
            }
            
            .character-count {
                font-size: 0.8rem;
                color: var(--text-light);
                text-align: right;
                margin-top: 0.25rem;
            }
            
            .character-count.over-limit {
                color: var(--error-color);
            }
        `;
        document.head.appendChild(style);
    }

    initializeFAQ() {
        // Close all FAQ items initially
        const faqAnswers = document.querySelectorAll('.faq-answer');
        faqAnswers.forEach(answer => {
            answer.style.display = 'none';
        });
    }

    setupCharacterCounter() {
        this.updateCharacterCount();
    }

    async handleContactSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        try {
            // Collect form data
            const formData = new FormData(form);
            const contactData = {
                firstName: formData.get('firstName').trim(),
                lastName: formData.get('lastName').trim(),
                email: formData.get('email').trim(),
                subject: formData.get('subject'),
                message: formData.get('message').trim(),
                newsletter: formData.get('newsletter') === 'on',
                timestamp: new Date().toISOString()
            };

            // Validate form data
            const validationErrors = this.validateContactData(contactData);
            if (validationErrors.length > 0) {
                throw new Error(validationErrors.join('\n'));
            }

            // Simulate network delay
            await this.simulateNetworkDelay();

            // Save contact submission
            this.saveContactSubmission(contactData);

            // Subscribe to newsletter if requested
            if (contactData.newsletter) {
                this.subscribeToNewsletter(contactData.email);
            }

            // Show success message
            this.showSuccessMessage();

            // Reset form
            form.reset();
            this.updateCharacterCount();
            this.clearAllFieldValidation();

        } catch (error) {
            this.showError(error.message);
        } finally {
            // Reset button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    }

    validateContactData(data) {
        const errors = [];

        if (!data.firstName || data.firstName.length < 2) {
            errors.push('First name must be at least 2 characters long');
        }

        if (!data.lastName || data.lastName.length < 2) {
            errors.push('Last name must be at least 2 characters long');
        }

        if (!data.email || !this.isValidEmail(data.email)) {
            errors.push('Please enter a valid email address');
        }

        if (!data.subject) {
            errors.push('Please select a subject');
        }

        if (!data.message || data.message.length < 10) {
            errors.push('Message must be at least 10 characters long');
        }

        if (data.message && data.message.length > 1000) {
            errors.push('Message must be less than 1000 characters');
        }

        return errors;
    }

    validateField(field) {
        if (!field.name && !field.id) return;

        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Clear existing validation
        this.clearFieldValidation(field);

        // Skip validation for empty optional fields
        if (!value && !field.hasAttribute('required')) {
            return true;
        }

        // Validate based on field type/name
        switch (field.name || field.id) {
            case 'firstName':
            case 'lastName':
                if (!value || value.length < 2) {
                    isValid = false;
                    errorMessage = 'Must be at least 2 characters long';
                }
                break;

            case 'email':
                if (!value) {
                    if (field.hasAttribute('required')) {
                        isValid = false;
                        errorMessage = 'Email is required';
                    }
                } else if (!this.isValidEmail(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
                break;

            case 'subject':
                if (!value && field.hasAttribute('required')) {
                    isValid = false;
                    errorMessage = 'Please select a subject';
                }
                break;

            case 'message':
                if (!value) {
                    if (field.hasAttribute('required')) {
                        isValid = false;
                        errorMessage = 'Message is required';
                    }
                } else if (value.length < 10) {
                    isValid = false;
                    errorMessage = 'Message must be at least 10 characters';
                } else if (value.length > 1000) {
                    isValid = false;
                    errorMessage = 'Message must be less than 1000 characters';
                }
                break;
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else if (value) {
            this.showFieldSuccess(field);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.remove('form-success');
        field.classList.add('form-error');
        
        // Create or update error message
        let errorElement = field.parentNode.querySelector('.field-error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'field-error-message';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
    }

    showFieldSuccess(field) {
        field.classList.remove('form-error');
        field.classList.add('form-success');
        
        // Remove error message
        const errorElement = field.parentNode.querySelector('.field-error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    clearFieldValidation(field) {
        field.classList.remove('form-error', 'form-success');
        
        const errorElement = field.parentNode.querySelector('.field-error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    clearAllFieldValidation() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const fields = form.querySelectorAll('input, select, textarea');
        fields.forEach(field => this.clearFieldValidation(field));
    }

    updateCharacterCount() {
        const messageField = document.getElementById('message');
        const characterCount = document.getElementById('characterCount');
        
        if (!messageField || !characterCount) return;

        const currentLength = messageField.value.length;
        const maxLength = 1000;
        
        characterCount.textContent = currentLength;
        
        // Add warning styling if approaching limit
        const countContainer = characterCount.parentNode;
        if (currentLength > maxLength) {
            countContainer.classList.add('over-limit');
        } else {
            countContainer.classList.remove('over-limit');
        }
    }

    toggleFAQ(questionElement) {
        const faqId = questionElement.dataset.faq;
        const answerElement = document.getElementById(`faq-${faqId}`);
        const chevron = questionElement.querySelector('i');
        
        if (!answerElement) return;

        const isOpen = answerElement.style.display === 'block';
        
        // Close all other FAQ items
        const allAnswers = document.querySelectorAll('.faq-answer');
        const allChevrons = document.querySelectorAll('.faq-question i');
        
        allAnswers.forEach(answer => answer.style.display = 'none');
        allChevrons.forEach(icon => {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        });

        // Toggle current item
        if (!isOpen) {
            answerElement.style.display = 'block';
            chevron.classList.remove('fa-chevron-down');
            chevron.classList.add('fa-chevron-up');
        }
    }

    saveContactSubmission(contactData) {
        // Save to localStorage for demo purposes
        const submissions = this.getStoredSubmissions();
        submissions.push(contactData);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
        
        console.log('Contact submission saved:', contactData);
    }

    getStoredSubmissions() {
        try {
            return JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        } catch (e) {
            return [];
        }
    }

    subscribeToNewsletter(email) {
        const newsletters = JSON.parse(localStorage.getItem('newsletters') || '[]');
        if (!newsletters.find(n => n.email === email)) {
            newsletters.push({
                email: email,
                subscribed: true,
                date: new Date().toISOString(),
                source: 'contact_form'
            });
            localStorage.setItem('newsletters', JSON.stringify(newsletters));
        }
    }

    showSuccessMessage() {
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.style.display = 'flex';
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        } else {
            // Fallback to global success message
            this.showGlobalSuccessMessage('Thank you for your message! We\'ll get back to you within 24 hours.');
        }
    }

    showError(message) {
        // Create error alert
        const errorDiv = document.createElement('div');
        errorDiv.className = 'contact-error-message';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: var(--error-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-medium);
            box-shadow: var(--shadow-medium);
            z-index: 1001;
            max-width: 400px;
            animation: slideInRight 0.3s ease;
        `;
        
        errorDiv.innerHTML = `
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;">
                <i class="fas fa-exclamation-triangle" style="margin-top: 0.2rem;"></i>
                <div>
                    <strong>Error</strong><br>
                    ${message.replace(/\n/g, '<br>')}
                </div>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background: none; border: none; color: white; cursor: pointer; margin-left: auto;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(errorDiv);
        
        // Auto remove after 10 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 10000);
    }

    showGlobalSuccessMessage(message) {
        // Reuse the global success message function
        if (window.savorychapters) {
            window.savorychapters.showSuccessMessage(message);
        } else {
            alert(message);
        }
    }

    async simulateNetworkDelay() {
        return new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Public methods for external access
    static getContactSubmissions() {
        try {
            return JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        } catch (e) {
            return [];
        }
    }

    static clearContactSubmissions() {
        localStorage.removeItem('contactSubmissions');
    }
}

// Initialize contact manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on contact page
    if (document.getElementById('contactForm')) {
        window.contactManager = new ContactManager();
    }
});

// Add animation styles
const contactStyles = document.createElement('style');
contactStyles.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .faq-answer {
        transition: all 0.3s ease;
        overflow: hidden;
    }
    
    .faq-question {
        cursor: pointer;
        transition: background-color 0.2s ease;
    }
    
    .faq-question:hover {
        background-color: var(--bg-gray);
    }
    
    .faq-question i {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(contactStyles);
