// Authentication functionality for Savory Chapters

class AuthManager {
    constructor() {
        this.currentPage = this.detectPage();
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupFormValidation();
        this.checkRedirect();
        
        if (this.currentPage === 'login') {
            this.initializeLoginPage();
        } else if (this.currentPage === 'signup') {
            this.initializeSignupPage();
        }
    }

    detectPage() {
        if (document.getElementById('loginForm')) return 'login';
        if (document.getElementById('signupForm')) return 'signup';
        return null;
    }

    bindEvents() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Signup form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
        }

        // Forgot password
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        if (forgotPasswordForm) {
            forgotPasswordForm.addEventListener('submit', (e) => this.handleForgotPassword(e));
        }

        // Password toggle buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.toggle-password')) {
                this.togglePasswordVisibility(e.target.closest('.toggle-password'));
            }

            if (e.target.closest('#forgotPasswordLink')) {
                e.preventDefault();
                this.showForgotPasswordModal();
            }

            if (e.target.closest('#closeForgotPassword')) {
                this.hideForgotPasswordModal();
            }

            // Social login buttons
            if (e.target.closest('#googleLogin') || e.target.closest('#googleSignup')) {
                this.handleSocialLogin('google');
            }

            if (e.target.closest('#facebookLogin') || e.target.closest('#facebookSignup')) {
                this.handleSocialLogin('facebook');
            }

            // Success modal actions
            if (e.target.closest('#exploreRecipes')) {
                window.location.href = 'recipes.html';
            }

            if (e.target.closest('#completeProfile')) {
                window.location.href = 'profile.html';
            }
        });

        // Real-time form validation
        document.addEventListener('input', (e) => {
            if (e.target.type === 'email') {
                this.validateEmail(e.target);
            }

            if (e.target.name === 'password' || e.target.id === 'password') {
                this.validatePassword(e.target);
            }

            if (e.target.name === 'confirmPassword' || e.target.id === 'confirmPassword') {
                this.validatePasswordConfirmation(e.target);
            }
        });

        // Profile picture upload
        const profilePictureInput = document.getElementById('profilePicture');
        if (profilePictureInput) {
            profilePictureInput.addEventListener('change', (e) => {
                this.handleProfilePictureUpload(e);
            });
        }

        const removePreviewBtn = document.getElementById('removePreview');
        if (removePreviewBtn) {
            removePreviewBtn.addEventListener('click', () => {
                this.removeProfilePicturePreview();
            });
        }
    }

    initializeLoginPage() {
        // Check if user is already logged in
        const userProfile = StorageUtils.getUserProfile();
        if (userProfile) {
            this.redirectToDashboard();
            return;
        }

        // Focus on email input
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.focus();
        }
    }

    initializeSignupPage() {
        // Check if user is already logged in
        const userProfile = StorageUtils.getUserProfile();
        if (userProfile) {
            this.redirectToDashboard();
            return;
        }

        // Focus on first name input
        const firstNameInput = document.getElementById('firstName');
        if (firstNameInput) {
            firstNameInput.focus();
        }
    }

    setupFormValidation() {
        // Add custom validation styles
        const style = document.createElement('style');
        style.textContent = `
            .input-error {
                border-color: var(--error-color) !important;
                box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1) !important;
            }
            
            .input-success {
                border-color: var(--success-color) !important;
                box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1) !important;
            }
            
            .field-error {
                color: var(--error-color);
                font-size: 0.8rem;
                margin-top: 0.25rem;
            }
            
            .password-strength {
                margin-top: 0.5rem;
            }
            
            .strength-bar {
                height: 4px;
                background-color: var(--border-light);
                border-radius: 2px;
                overflow: hidden;
                margin-bottom: 0.25rem;
            }
            
            .strength-fill {
                height: 100%;
                transition: width 0.3s ease, background-color 0.3s ease;
                width: 0%;
                background-color: var(--error-color);
            }
            
            .strength-fill.weak { background-color: var(--error-color); }
            .strength-fill.fair { background-color: var(--warning-color); }
            .strength-fill.good { background-color: var(--info-color); }
            .strength-fill.strong { background-color: var(--success-color); }
            
            .strength-text {
                font-size: 0.8rem;
                color: var(--text-medium);
            }
        `;
        document.head.appendChild(style);
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
        submitBtn.disabled = true;

        try {
            const formData = new FormData(form);
            const email = formData.get('email').trim();
            const password = formData.get('password');
            const rememberMe = formData.get('rememberMe') === 'on';

            // Validate input
            if (!email || !password) {
                throw new Error('Please fill in all required fields');
            }

            if (!this.isValidEmail(email)) {
                throw new Error('Please enter a valid email address');
            }

            // Simulate authentication (in a real app, this would be an API call)
            await this.simulateNetworkDelay();

            // Check if user exists in localStorage (simple demo)
            const existingUsers = this.getStoredUsers();
            const user = existingUsers.find(u => u.email === email && u.password === password);

            if (!user) {
                throw new Error('Invalid email or password');
            }

            // Create user session
            const userProfile = {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                profilePicture: user.profilePicture || '',
                bio: user.bio || '',
                loginTime: new Date().toISOString(),
                rememberMe: rememberMe
            };

            StorageUtils.saveUserProfile(userProfile);

            this.showSuccessMessage('Login successful! Welcome back.');
            
            // Redirect after short delay
            setTimeout(() => {
                this.redirectAfterLogin();
            }, 1000);

        } catch (error) {
            this.showError(error.message);
            
            // Reset button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    }

    async handleSignup(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
        submitBtn.disabled = true;

        try {
            const formData = new FormData(form);
            const userData = {
                id: Date.now(), // Simple ID generation
                firstName: formData.get('firstName').trim(),
                lastName: formData.get('lastName').trim(),
                email: formData.get('email').trim(),
                password: formData.get('password'),
                confirmPassword: formData.get('confirmPassword'),
                profilePicture: '',
                newsletter: formData.get('newsletter') === 'on',
                agreeTerms: formData.get('agreeTerms') === 'on'
            };

            // Validate input
            const validationErrors = this.validateSignupData(userData);
            if (validationErrors.length > 0) {
                throw new Error(validationErrors.join('\n'));
            }

            // Check if email already exists
            const existingUsers = this.getStoredUsers();
            if (existingUsers.find(user => user.email === userData.email)) {
                throw new Error('An account with this email already exists');
            }

            // Handle profile picture if uploaded
            const profilePictureFile = formData.get('profilePicture');
            if (profilePictureFile && profilePictureFile.size > 0) {
                userData.profilePicture = await this.processProfilePicture(profilePictureFile);
            }

            // Simulate network delay
            await this.simulateNetworkDelay();

            // Store user data
            existingUsers.push(userData);
            localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));

            // Create user session
            const userProfile = {
                id: userData.id,
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                profilePicture: userData.profilePicture,
                bio: '',
                loginTime: new Date().toISOString(),
                rememberMe: false
            };

            StorageUtils.saveUserProfile(userProfile);

            // Subscribe to newsletter if requested
            if (userData.newsletter) {
                this.subscribeToNewsletter(userData.email);
            }

            // Show success modal
            this.showSignupSuccessModal();

        } catch (error) {
            this.showError(error.message);
            
            // Reset button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    }

    handleForgotPassword(e) {
        e.preventDefault();
        
        const form = e.target;
        const email = form.querySelector('#resetEmail').value.trim();
        
        if (!email || !this.isValidEmail(email)) {
            this.showError('Please enter a valid email address');
            return;
        }

        // Simulate password reset
        this.showSuccessMessage('Password reset link sent to your email!');
        this.hideForgotPasswordModal();
        
        // In a real app, you would send an actual reset email
        console.log('Password reset requested for:', email);
    }

    handleSocialLogin(platform) {
        // Simulate social login
        this.showSuccessMessage(`${platform} login is not implemented in this demo`);
        
        // In a real app, you would integrate with the social platform's SDK
        console.log(`Social login with ${platform} requested`);
    }

    validateSignupData(userData) {
        const errors = [];

        if (!userData.firstName || userData.firstName.length < 2) {
            errors.push('First name must be at least 2 characters long');
        }

        if (!userData.lastName || userData.lastName.length < 2) {
            errors.push('Last name must be at least 2 characters long');
        }

        if (!userData.email || !this.isValidEmail(userData.email)) {
            errors.push('Please enter a valid email address');
        }

        if (!userData.password || userData.password.length < 6) {
            errors.push('Password must be at least 6 characters long');
        }

        if (userData.password !== userData.confirmPassword) {
            errors.push('Passwords do not match');
        }

        if (!userData.agreeTerms) {
            errors.push('You must agree to the Terms of Service and Privacy Policy');
        }

        return errors;
    }

    validateEmail(emailInput) {
        const email = emailInput.value.trim();
        const feedback = emailInput.parentNode.parentNode.querySelector('.input-feedback') || 
                        this.createFeedbackElement(emailInput);

        if (!email) {
            this.clearFieldValidation(emailInput, feedback);
            return;
        }

        if (this.isValidEmail(email)) {
            this.showFieldSuccess(emailInput, feedback, 'Valid email address');
        } else {
            this.showFieldError(emailInput, feedback, 'Please enter a valid email address');
        }
    }

    validatePassword(passwordInput) {
        const password = passwordInput.value;
        const strengthIndicator = document.getElementById('passwordStrength');
        
        if (!strengthIndicator) return;

        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');

        if (!password) {
            strengthIndicator.style.display = 'none';
            return;
        }

        strengthIndicator.style.display = 'block';

        const strength = this.calculatePasswordStrength(password);
        
        // Update strength bar
        strengthFill.style.width = `${strength.percentage}%`;
        strengthFill.className = `strength-fill ${strength.level}`;
        strengthText.textContent = `Password strength: ${strength.text}`;
    }

    validatePasswordConfirmation(confirmInput) {
        const password = document.getElementById('password')?.value;
        const confirmPassword = confirmInput.value;
        const feedback = confirmInput.parentNode.parentNode.querySelector('.input-feedback') || 
                        this.createFeedbackElement(confirmInput);

        if (!confirmPassword) {
            this.clearFieldValidation(confirmInput, feedback);
            return;
        }

        if (password === confirmPassword) {
            this.showFieldSuccess(confirmInput, feedback, 'Passwords match');
        } else {
            this.showFieldError(confirmInput, feedback, 'Passwords do not match');
        }
    }

    calculatePasswordStrength(password) {
        let score = 0;
        let feedback = [];

        // Length check
        if (password.length >= 8) score += 2;
        else if (password.length >= 6) score += 1;
        else feedback.push('at least 6 characters');

        // Character variety
        if (/[a-z]/.test(password)) score += 1;
        else feedback.push('lowercase letter');

        if (/[A-Z]/.test(password)) score += 1;
        else feedback.push('uppercase letter');

        if (/[0-9]/.test(password)) score += 1;
        else feedback.push('number');

        if (/[^A-Za-z0-9]/.test(password)) score += 1;
        else feedback.push('special character');

        // Determine strength level
        let level, text, percentage;
        
        if (score < 3) {
            level = 'weak';
            text = 'Weak';
            percentage = 25;
        } else if (score < 5) {
            level = 'fair';
            text = 'Fair';
            percentage = 50;
        } else if (score < 6) {
            level = 'good';
            text = 'Good';
            percentage = 75;
        } else {
            level = 'strong';
            text = 'Strong';
            percentage = 100;
        }

        return { level, text, percentage, feedback };
    }

    handleProfilePictureUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file
        if (!file.type.startsWith('image/')) {
            this.showError('Please select a valid image file');
            e.target.value = '';
            return;
        }

        if (file.size > 2 * 1024 * 1024) { // 2MB limit
            this.showError('Profile picture must be less than 2MB');
            e.target.value = '';
            return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('profilePreview');
            const previewImage = document.getElementById('previewImage');
            
            if (preview && previewImage) {
                previewImage.src = e.target.result;
                preview.style.display = 'block';
            }
        };
        reader.readAsDataURL(file);
    }

    removeProfilePicturePreview() {
        const preview = document.getElementById('profilePreview');
        const fileInput = document.getElementById('profilePicture');
        
        if (preview) preview.style.display = 'none';
        if (fileInput) fileInput.value = '';
    }

    async processProfilePicture(file) {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(file);
        });
    }

    togglePasswordVisibility(toggleBtn) {
        const input = toggleBtn.parentNode.querySelector('input');
        const icon = toggleBtn.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            icon.className = 'fas fa-eye';
        }
    }

    showForgotPasswordModal() {
        const modal = document.getElementById('forgotPasswordModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    hideForgotPasswordModal() {
        const modal = document.getElementById('forgotPasswordModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    showSignupSuccessModal() {
        const modal = document.getElementById('signupSuccessModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    subscribeToNewsletter(email) {
        const newsletters = JSON.parse(localStorage.getItem('newsletters') || '[]');
        if (!newsletters.find(n => n.email === email)) {
            newsletters.push({
                email: email,
                subscribed: true,
                date: new Date().toISOString()
            });
            localStorage.setItem('newsletters', JSON.stringify(newsletters));
        }
    }

    createFeedbackElement(input) {
        const feedback = document.createElement('div');
        feedback.className = 'input-feedback';
        input.parentNode.parentNode.appendChild(feedback);
        return feedback;
    }

    showFieldError(input, feedback, message) {
        input.classList.remove('input-success');
        input.classList.add('input-error');
        feedback.textContent = message;
        feedback.style.color = 'var(--error-color)';
    }

    showFieldSuccess(input, feedback, message) {
        input.classList.remove('input-error');
        input.classList.add('input-success');
        feedback.textContent = message;
        feedback.style.color = 'var(--success-color)';
    }

    clearFieldValidation(input, feedback) {
        input.classList.remove('input-error', 'input-success');
        feedback.textContent = '';
    }

    getStoredUsers() {
        try {
            return JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        } catch (e) {
            return [];
        }
    }

    checkRedirect() {
        // Check for redirect URL in query params
        const urlParams = new URLSearchParams(window.location.search);
        this.redirectUrl = urlParams.get('redirect') || 'index.html';
    }

    redirectAfterLogin() {
        window.location.href = this.redirectUrl;
    }

    redirectToDashboard() {
        window.location.href = 'index.html';
    }

    async simulateNetworkDelay() {
        return new Promise(resolve => setTimeout(resolve, 1000));
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showError(message) {
        // Create or update error message
        let errorMessage = document.querySelector('.auth-error-message');
        if (!errorMessage) {
            errorMessage = document.createElement('div');
            errorMessage.className = 'auth-error-message';
            errorMessage.style.cssText = `
                background-color: var(--error-color);
                color: white;
                padding: 1rem;
                border-radius: var(--radius-medium);
                margin-bottom: 1rem;
                animation: slideDown 0.3s ease;
            `;
            
            const form = document.querySelector('.auth-form');
            if (form) {
                form.insertBefore(errorMessage, form.firstChild);
            }
        }

        errorMessage.textContent = message;
        errorMessage.style.display = 'block';

        // Auto hide after 5 seconds
        setTimeout(() => {
            if (errorMessage) {
                errorMessage.style.display = 'none';
            }
        }, 5000);
    }

    showSuccessMessage(message) {
        // Reuse the global success message function
        if (window.savorychapters) {
            window.savorychapters.showSuccessMessage(message);
        } else {
            alert(message);
        }
    }
}

// Initialize auth manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on auth pages
    if (document.querySelector('.auth-page')) {
        window.authManager = new AuthManager();
    }
});

// Add styles for animations
const authStyles = document.createElement('style');
authStyles.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(authStyles);
