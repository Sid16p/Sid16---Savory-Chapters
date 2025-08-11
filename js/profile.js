// Profile page functionality for Savory Chapters

class ProfileManager {
    constructor() {
        this.userProfile = StorageUtils.getUserProfile();
        this.currentTab = 'saved';
        this.activityData = this.loadActivityData();
        
        this.init();
    }

    init() {
        if (!this.userProfile) {
            this.redirectToLogin();
            return;
        }

        this.loadProfileData();
        this.bindEvents();
        this.initializeTabs();
        this.loadActivityStats();
    }

    loadProfileData() {
        // Update profile display
        this.updateProfileDisplay();
        this.loadUserStats();
        this.loadSavedRecipes();
        this.loadSubmittedRecipes();
    }

    updateProfileDisplay() {
        // Profile avatar
        const profileAvatar = document.getElementById('profileAvatar');
        if (profileAvatar) {
            if (this.userProfile.profilePicture) {
                profileAvatar.src = this.userProfile.profilePicture;
            }
        }

        // Profile name
        const profileName = document.getElementById('profileName');
        if (profileName) {
            profileName.textContent = `Welcome, ${this.userProfile.firstName}!`;
        }

        // Profile email
        const profileEmail = document.getElementById('profileEmail');
        if (profileEmail) {
            profileEmail.textContent = this.userProfile.email;
        }

        // Join date
        const joinDate = document.getElementById('joinDate');
        if (joinDate) {
            const date = new Date(this.userProfile.loginTime || Date.now());
            joinDate.textContent = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long'
            });
        }
    }

    loadUserStats() {
        const savedRecipes = StorageUtils.getFavorites();
        const submittedRecipes = StorageUtils.getUserRecipes();

        // Update saved recipes count
        const savedRecipesCount = document.getElementById('savedRecipes');
        if (savedRecipesCount) {
            savedRecipesCount.textContent = savedRecipes.length;
        }

        // Update submitted recipes count
        const submittedRecipesCount = document.getElementById('submittedRecipes');
        if (submittedRecipesCount) {
            submittedRecipesCount.textContent = submittedRecipes.length;
        }

        // Update cooking streak (simulated)
        const cookingStreak = document.getElementById('cookingStreak');
        if (cookingStreak) {
            const streak = this.calculateCookingStreak();
            cookingStreak.textContent = streak;
        }
    }

    loadSavedRecipes() {
        const savedRecipesGrid = document.getElementById('savedRecipesGrid');
        if (!savedRecipesGrid) return;

        const favoriteIds = StorageUtils.getFavorites();
        const allRecipes = [...SAMPLE_RECIPES, ...StorageUtils.getUserRecipes()];
        const savedRecipes = allRecipes.filter(recipe => favoriteIds.includes(recipe.id));

        if (savedRecipes.length === 0) {
            savedRecipesGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-heart"></i>
                    <h3>No saved recipes yet</h3>
                    <p>Start exploring and save your favorite recipes!</p>
                    <a href="recipes.html" class="btn-primary">Browse Recipes</a>
                </div>
            `;
            return;
        }

        // Show latest 6 saved recipes
        const recentSaved = savedRecipes.slice(0, 6);
        savedRecipesGrid.innerHTML = recentSaved.map(recipe => 
            this.createRecipeCard(recipe, 'saved')
        ).join('');
    }

    loadSubmittedRecipes() {
        const submittedRecipesGrid = document.getElementById('submittedRecipesGrid');
        if (!submittedRecipesGrid) return;

        const userRecipes = StorageUtils.getUserRecipes();

        if (userRecipes.length === 0) {
            submittedRecipesGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-utensils"></i>
                    <h3>No recipes shared yet</h3>
                    <p>Share your favorite recipes with the community!</p>
                    <a href="add-recipe.html" class="btn-primary">Add Your Recipe</a>
                </div>
            `;
            return;
        }

        // Show latest 6 submitted recipes
        const recentSubmitted = userRecipes.slice(0, 6);
        submittedRecipesGrid.innerHTML = recentSubmitted.map(recipe => 
            this.createRecipeCard(recipe, 'submitted')
        ).join('');
    }

    bindEvents() {
        // Tab navigation
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-tab')) {
                const tab = e.target.closest('.nav-tab');
                this.switchTab(tab.dataset.tab);
            }

            // Avatar change
            if (e.target.closest('#changeAvatar')) {
                document.getElementById('avatarInput').click();
            }

            // Edit profile
            if (e.target.closest('#editProfile')) {
                this.showEditProfileModal();
            }

            // Logout
            if (e.target.closest('#logoutBtn')) {
                this.handleLogout();
            }

            // Settings forms
            if (e.target.closest('#accountSettingsForm')) {
                if (e.type === 'submit') {
                    e.preventDefault();
                    this.saveAccountSettings();
                }
            }

            if (e.target.closest('#passwordSettingsForm')) {
                if (e.type === 'submit') {
                    e.preventDefault();
                    this.changePassword();
                }
            }

            // Modal actions
            if (e.target.closest('#closeEditProfile')) {
                this.hideEditProfileModal();
            }

            if (e.target.closest('#editProfileForm')) {
                if (e.type === 'submit') {
                    e.preventDefault();
                    this.saveProfileChanges();
                }
            }

            // Delete account
            if (e.target.closest('#deleteAccount')) {
                this.showDeleteAccountModal();
            }

            if (e.target.closest('#closeDeleteAccount')) {
                this.hideDeleteAccountModal();
            }

            if (e.target.closest('#confirmDelete')) {
                this.deleteAccount();
            }

            // Recipe actions
            if (e.target.closest('.delete-recipe-btn')) {
                const recipeId = parseInt(e.target.closest('.delete-recipe-btn').dataset.recipeId);
                this.deleteUserRecipe(recipeId);
            }

            if (e.target.closest('.edit-recipe-btn')) {
                const recipeId = parseInt(e.target.closest('.edit-recipe-btn').dataset.recipeId);
                this.editUserRecipe(recipeId);
            }
        });

        // Form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'accountSettingsForm') {
                e.preventDefault();
                this.saveAccountSettings();
            }

            if (e.target.id === 'passwordSettingsForm') {
                e.preventDefault();
                this.changePassword();
            }

            if (e.target.id === 'editProfileForm') {
                e.preventDefault();
                this.saveProfileChanges();
            }
        });

        // Avatar upload
        const avatarInput = document.getElementById('avatarInput');
        if (avatarInput) {
            avatarInput.addEventListener('change', (e) => {
                this.handleAvatarUpload(e);
            });
        }

        // Settings toggles
        this.initializeSettingsToggles();

        // Delete confirmation input
        const deleteConfirmation = document.getElementById('deleteConfirmation');
        if (deleteConfirmation) {
            deleteConfirmation.addEventListener('input', (e) => {
                const confirmBtn = document.getElementById('confirmDelete');
                if (confirmBtn) {
                    confirmBtn.disabled = e.target.value !== 'DELETE';
                }
            });
        }

        // Preference changes
        document.addEventListener('change', (e) => {
            if (e.target.type === 'checkbox' && e.target.closest('.preference-item')) {
                this.savePreference(e.target);
            }

            if (e.target.name === 'dietary[]') {
                this.saveDietaryPreferences();
            }
        });
    }

    initializeTabs() {
        this.switchTab(this.currentTab);
    }

    switchTab(tabName) {
        this.currentTab = tabName;

        // Update tab buttons
        const tabButtons = document.querySelectorAll('.nav-tab');
        tabButtons.forEach(btn => {
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update tab content
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => {
            if (content.id === `${tabName}Tab`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });

        // Load tab-specific data
        if (tabName === 'activity') {
            this.loadActivityData();
        }
    }

    handleAvatarUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file
        if (!file.type.startsWith('image/')) {
            this.showError('Please select a valid image file');
            return;
        }

        if (file.size > 2 * 1024 * 1024) { // 2MB limit
            this.showError('Image must be less than 2MB');
            return;
        }

        // Process and display image
        const reader = new FileReader();
        reader.onload = (e) => {
            const profileAvatar = document.getElementById('profileAvatar');
            if (profileAvatar) {
                profileAvatar.src = e.target.result;
            }

            // Save to profile
            this.userProfile.profilePicture = e.target.result;
            StorageUtils.saveUserProfile(this.userProfile);
            
            this.showSuccessMessage('Profile picture updated successfully!');
        };
        reader.readAsDataURL(file);
    }

    showEditProfileModal() {
        const modal = document.getElementById('editProfileModal');
        if (!modal) return;

        // Populate form with current data
        const firstNameInput = document.getElementById('editFirstName');
        const lastNameInput = document.getElementById('editLastName');
        const emailInput = document.getElementById('editEmail');
        const bioInput = document.getElementById('editBio');

        if (firstNameInput) firstNameInput.value = this.userProfile.firstName || '';
        if (lastNameInput) lastNameInput.value = this.userProfile.lastName || '';
        if (emailInput) emailInput.value = this.userProfile.email || '';
        if (bioInput) bioInput.value = this.userProfile.bio || '';

        modal.style.display = 'flex';
    }

    hideEditProfileModal() {
        const modal = document.getElementById('editProfileModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    saveProfileChanges() {
        const form = document.getElementById('editProfileForm');
        if (!form) return;

        const formData = new FormData(form);
        
        // Update profile data
        this.userProfile.firstName = formData.get('firstName').trim();
        this.userProfile.lastName = formData.get('lastName').trim();
        this.userProfile.email = formData.get('email').trim();
        this.userProfile.bio = formData.get('bio').trim();

        // Validate data
        if (!this.userProfile.firstName || !this.userProfile.lastName || !this.userProfile.email) {
            this.showError('Please fill in all required fields');
            return;
        }

        if (!this.isValidEmail(this.userProfile.email)) {
            this.showError('Please enter a valid email address');
            return;
        }

        // Save changes
        StorageUtils.saveUserProfile(this.userProfile);
        this.updateProfileDisplay();
        this.hideEditProfileModal();
        
        this.showSuccessMessage('Profile updated successfully!');
    }

    saveAccountSettings() {
        const form = document.getElementById('accountSettingsForm');
        if (!form) return;

        const formData = new FormData(form);
        
        // Update profile
        this.userProfile.firstName = formData.get('firstName')?.trim() || this.userProfile.firstName;
        this.userProfile.lastName = formData.get('lastName')?.trim() || this.userProfile.lastName;
        this.userProfile.email = formData.get('email')?.trim() || this.userProfile.email;
        this.userProfile.bio = formData.get('bio')?.trim() || this.userProfile.bio;

        StorageUtils.saveUserProfile(this.userProfile);
        this.updateProfileDisplay();
        
        this.showSuccessMessage('Account settings saved!');
    }

    changePassword() {
        const form = document.getElementById('passwordSettingsForm');
        if (!form) return;

        const formData = new FormData(form);
        const currentPassword = formData.get('currentPassword');
        const newPassword = formData.get('newPassword');
        const confirmPassword = formData.get('confirmNewPassword');

        // Basic validation
        if (!currentPassword || !newPassword || !confirmPassword) {
            this.showError('Please fill in all password fields');
            return;
        }

        if (newPassword !== confirmPassword) {
            this.showError('New passwords do not match');
            return;
        }

        if (newPassword.length < 6) {
            this.showError('New password must be at least 6 characters long');
            return;
        }

        // In a real app, you would verify the current password
        // For now, we'll just simulate success
        this.showSuccessMessage('Password changed successfully!');
        form.reset();
    }

    initializeSettingsToggles() {
        // Load saved preferences
        const settings = StorageUtils.getUserSettings();
        
        // Dark mode toggle
        const darkModeToggle = document.getElementById('darkModeToggle');
        if (darkModeToggle) {
            darkModeToggle.checked = StorageUtils.getTheme() === 'dark';
            darkModeToggle.addEventListener('change', (e) => {
                const theme = e.target.checked ? 'dark' : 'light';
                StorageUtils.setTheme(theme);
                
                // Update theme toggle in main navigation
                const mainThemeToggle = document.getElementById('themeToggle');
                if (mainThemeToggle) {
                    const icon = mainThemeToggle.querySelector('i');
                    if (icon) {
                        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
                    }
                }
            });
        }

        // Other preferences
        const emailNotifications = document.getElementById('emailNotifications');
        if (emailNotifications) {
            emailNotifications.checked = settings.emailNotifications !== false;
        }

        const recipeRecommendations = document.getElementById('recipeRecommendations');
        if (recipeRecommendations) {
            recipeRecommendations.checked = settings.recipeRecommendations !== false;
        }

        // Dietary preferences
        this.loadDietaryPreferences();
    }

    savePreference(toggle) {
        const settings = StorageUtils.getUserSettings();
        settings[toggle.id] = toggle.checked;
        StorageUtils.saveUserSettings(settings);
        
        this.showSuccessMessage('Preference saved!');
    }

    loadDietaryPreferences() {
        const settings = StorageUtils.getUserSettings();
        const dietaryPrefs = settings.dietaryPreferences || [];
        
        const checkboxes = document.querySelectorAll('input[name="dietary[]"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = dietaryPrefs.includes(checkbox.value);
        });
    }

    saveDietaryPreferences() {
        const checkboxes = document.querySelectorAll('input[name="dietary[]"]:checked');
        const preferences = Array.from(checkboxes).map(cb => cb.value);
        
        const settings = StorageUtils.getUserSettings();
        settings.dietaryPreferences = preferences;
        StorageUtils.saveUserSettings(settings);
    }

    showDeleteAccountModal() {
        const modal = document.getElementById('deleteAccountModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    hideDeleteAccountModal() {
        const modal = document.getElementById('deleteAccountModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    deleteAccount() {
        const confirmation = document.getElementById('deleteConfirmation').value;
        if (confirmation !== 'DELETE') {
            this.showError('Please type DELETE to confirm');
            return;
        }

        // Clear all user data
        StorageUtils.clearUserProfile();
        localStorage.removeItem('favorites');
        localStorage.removeItem('userRecipes');
        localStorage.removeItem('userSettings');
        
        this.showSuccessMessage('Account deleted successfully');
        
        // Redirect to home page after delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }

    deleteUserRecipe(recipeId) {
        if (confirm('Are you sure you want to delete this recipe?')) {
            StorageUtils.deleteUserRecipe(recipeId);
            this.loadSubmittedRecipes();
            this.loadUserStats();
            
            this.showSuccessMessage('Recipe deleted successfully');
        }
    }

    editUserRecipe(recipeId) {
        // In a real app, you would navigate to edit page with recipe data
        window.location.href = `add-recipe.html?edit=${recipeId}`;
    }

    handleLogout() {
        if (confirm('Are you sure you want to log out?')) {
            StorageUtils.clearUserProfile();
            this.showSuccessMessage('Logged out successfully');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    }

    loadActivityData() {
        // Simulate activity data
        const activityList = document.getElementById('activityList');
        if (!activityList) return;

        const activities = this.generateActivityData();
        
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    }

    generateActivityData() {
        // Generate sample activity data
        return [
            {
                icon: 'fas fa-heart',
                text: 'Saved "Creamy Chicken Alfredo" to favorites',
                time: '2 hours ago'
            },
            {
                icon: 'fas fa-utensils',
                text: 'Added a new recipe: "Homemade Pizza"',
                time: '1 day ago'
            },
            {
                icon: 'fas fa-star',
                text: 'Rated "Spicy Chicken Tikka Masala" 5 stars',
                time: '2 days ago'
            },
            {
                icon: 'fas fa-share',
                text: 'Shared "Fresh Garden Salad" recipe',
                time: '3 days ago'
            },
            {
                icon: 'fas fa-calendar-check',
                text: 'Completed weekly meal plan',
                time: '1 week ago'
            }
        ];
    }

    loadActivityStats() {
        // Update activity statistics with real data
        const savedRecipesCount = StorageUtils.getFavorites().length;
        const submittedRecipesCount = StorageUtils.getUserRecipes().length;
        
        // Calculate points (simple scoring system)
        const points = (savedRecipesCount * 5) + (submittedRecipesCount * 25);
        
        // Update displays
        const pointsElement = document.querySelector('.activity-stat .stat-number');
        if (pointsElement && pointsElement.textContent === '125') {
            pointsElement.textContent = points;
        }
    }

    calculateCookingStreak() {
        // Simple streak calculation based on activity
        const settings = StorageUtils.getUserSettings();
        return settings.cookingStreak || Math.floor(Math.random() * 30) + 1;
    }

    createRecipeCard(recipe, type) {
        const isFavorited = StorageUtils.isFavorite(recipe.id);
        const isOwned = type === 'submitted';
        
        return `
            <div class="recipe-card profile-recipe-card" data-recipe-id="${recipe.id}">
                <div class="recipe-image">
                    ${recipe.image ? 
                        `<img src="${recipe.image}" alt="${recipe.name}" loading="lazy">` : 
                        `<i class="fas fa-utensils recipe-image-placeholder"></i>`
                    }
                    <div class="recipe-actions">
                        ${!isOwned ? `
                            <button class="action-btn favorite-btn ${isFavorited ? 'favorited' : ''}" 
                                    data-recipe-id="${recipe.id}">
                                <i class="fas fa-heart"></i>
                            </button>
                        ` : ''}
                        ${isOwned ? `
                            <button class="action-btn edit-recipe-btn" 
                                    data-recipe-id="${recipe.id}" 
                                    title="Edit recipe">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete-recipe-btn" 
                                    data-recipe-id="${recipe.id}" 
                                    title="Delete recipe">
                                <i class="fas fa-trash"></i>
                            </button>
                        ` : ''}
                        <button class="action-btn share-btn" 
                                data-recipe-id="${recipe.id}" 
                                title="Share recipe">
                            <i class="fas fa-share-alt"></i>
                        </button>
                    </div>
                </div>
                
                <div class="recipe-content">
                    <h4 class="recipe-title">${recipe.name}</h4>
                    <p class="recipe-description">${recipe.description}</p>
                    
                    <div class="recipe-meta">
                        <div class="meta-item">
                            <i class="fas fa-clock"></i>
                            ${this.formatTime(recipe.prepTime + recipe.cookTime)}
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-users"></i>
                            ${recipe.servings}
                        </div>
                        <div class="difficulty ${recipe.difficulty}">
                            ${recipe.difficulty}
                        </div>
                    </div>
                    
                    ${recipe.rating ? `
                        <div class="recipe-rating">
                            <div class="rating">
                                <div class="stars">
                                    ${this.generateStars(recipe.rating)}
                                </div>
                                <span class="rating-text">${recipe.rating}</span>
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    redirectToLogin() {
        window.location.href = `login.html?redirect=${encodeURIComponent(window.location.pathname)}`;
    }

    showError(message) {
        alert(message); // In a real app, use a better error display
    }

    showSuccessMessage(message) {
        // Reuse the global success message function
        if (window.savorychapters) {
            window.savorychapters.showSuccessMessage(message);
        } else {
            alert(message);
        }
    }

    // Utility methods
    formatTime(minutes) {
        return DataUtils.formatTime(minutes);
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star star filled"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt star filled"></i>';
        }
        
        const remainingStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < remainingStars; i++) {
            stars += '<i class="fas fa-star star"></i>';
        }
        
        return stars;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Initialize profile manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on profile page
    if (document.querySelector('.profile-section')) {
        window.profileManager = new ProfileManager();
    }
});
