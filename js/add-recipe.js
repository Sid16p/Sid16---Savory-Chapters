// Add recipe functionality for Savory Chapters

class AddRecipeManager {
    constructor() {
        this.formData = {};
        this.imageFile = null;
        this.isDraftSaved = false;
        
        this.init();
    }

    init() {
        this.loadDraft();
        this.bindEvents();
        this.initializeDynamicFields();
        this.setupImageUpload();
        this.setupFormValidation();
    }

    bindEvents() {
        const form = document.getElementById('addRecipeForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Dynamic field buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addIngredient')) {
                e.preventDefault();
                this.addIngredientField();
            }

            if (e.target.closest('#addInstruction')) {
                e.preventDefault();
                this.addInstructionField();
            }

            if (e.target.closest('.remove-ingredient')) {
                e.preventDefault();
                this.removeIngredientField(e.target.closest('.ingredient-item'));
            }

            if (e.target.closest('.remove-instruction')) {
                e.preventDefault();
                this.removeInstructionField(e.target.closest('.instruction-item'));
            }

            if (e.target.closest('#saveDraft')) {
                e.preventDefault();
                this.saveDraft();
            }

            if (e.target.closest('#previewRecipe')) {
                e.preventDefault();
                this.showPreview();
            }

            if (e.target.closest('#addAnother')) {
                this.resetForm();
                document.getElementById('successModal').style.display = 'none';
            }

            if (e.target.closest('#viewRecipe')) {
                const recipeId = this.lastSubmittedRecipeId;
                if (recipeId) {
                    window.location.href = `recipe-detail.html?id=${recipeId}`;
                }
            }

            if (e.target.closest('#closePreview')) {
                document.getElementById('previewModal').style.display = 'none';
            }
        });

        // Auto-save functionality
        this.setupAutoSave();

        // Form input change handlers
        this.setupFormChangeHandlers();
    }

    initializeDynamicFields() {
        this.updateInstructionNumbers();
        this.updateRemoveButtons();
    }

    setupImageUpload() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('recipeImage');
        const imagePreview = document.getElementById('imagePreview');
        const removeImageBtn = document.getElementById('removeImage');

        if (uploadArea && fileInput) {
            // Click to upload
            uploadArea.addEventListener('click', () => {
                fileInput.click();
            });

            // Drag and drop
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.classList.add('drag-over');
            });

            uploadArea.addEventListener('dragleave', () => {
                uploadArea.classList.remove('drag-over');
            });

            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.classList.remove('drag-over');
                
                const files = e.dataTransfer.files;
                if (files.length > 0 && files[0].type.startsWith('image/')) {
                    fileInput.files = files;
                    this.handleImageUpload(files[0]);
                }
            });

            // File input change
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.handleImageUpload(e.target.files[0]);
                }
            });
        }

        if (removeImageBtn) {
            removeImageBtn.addEventListener('click', () => {
                this.removeImage();
            });
        }
    }

    handleImageUpload(file) {
        // Validate file
        if (!file.type.startsWith('image/')) {
            this.showError('Please select a valid image file');
            return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            this.showError('Image file size must be less than 5MB');
            return;
        }

        this.imageFile = file;

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            const uploadArea = document.getElementById('uploadArea');
            const imagePreview = document.getElementById('imagePreview');
            const previewImg = document.getElementById('previewImg');

            if (uploadArea && imagePreview && previewImg) {
                previewImg.src = e.target.result;
                uploadArea.style.display = 'none';
                imagePreview.style.display = 'block';
            }
        };
        reader.readAsDataURL(file);
    }

    removeImage() {
        const uploadArea = document.getElementById('uploadArea');
        const imagePreview = document.getElementById('imagePreview');
        const fileInput = document.getElementById('recipeImage');

        this.imageFile = null;
        
        if (uploadArea) uploadArea.style.display = 'flex';
        if (imagePreview) imagePreview.style.display = 'none';
        if (fileInput) fileInput.value = '';
    }

    addIngredientField() {
        const container = document.getElementById('ingredientsContainer');
        if (!container) return;

        const ingredientCount = container.querySelectorAll('.ingredient-item').length;
        
        const ingredientItem = document.createElement('div');
        ingredientItem.className = 'ingredient-item';
        ingredientItem.innerHTML = `
            <input type="text" name="ingredients[]" placeholder="e.g., 2 cups flour" required>
            <button type="button" class="remove-ingredient">
                <i class="fas fa-trash"></i>
            </button>
        `;

        container.appendChild(ingredientItem);
        
        // Focus on the new input
        const newInput = ingredientItem.querySelector('input');
        if (newInput) {
            newInput.focus();
        }

        this.updateRemoveButtons();
    }

    removeIngredientField(ingredientItem) {
        const container = document.getElementById('ingredientsContainer');
        if (!container) return;

        const ingredients = container.querySelectorAll('.ingredient-item');
        if (ingredients.length > 1) {
            ingredientItem.remove();
            this.updateRemoveButtons();
        }
    }

    addInstructionField() {
        const container = document.getElementById('instructionsContainer');
        if (!container) return;

        const instructionCount = container.querySelectorAll('.instruction-item').length;
        
        const instructionItem = document.createElement('div');
        instructionItem.className = 'instruction-item';
        instructionItem.innerHTML = `
            <div class="instruction-number">${instructionCount + 1}</div>
            <textarea name="instructions[]" placeholder="Describe this step..." required rows="3"></textarea>
            <button type="button" class="remove-instruction">
                <i class="fas fa-trash"></i>
            </button>
        `;

        container.appendChild(instructionItem);
        
        // Focus on the new textarea
        const newTextarea = instructionItem.querySelector('textarea');
        if (newTextarea) {
            newTextarea.focus();
        }

        this.updateInstructionNumbers();
        this.updateRemoveButtons();
    }

    removeInstructionField(instructionItem) {
        const container = document.getElementById('instructionsContainer');
        if (!container) return;

        const instructions = container.querySelectorAll('.instruction-item');
        if (instructions.length > 1) {
            instructionItem.remove();
            this.updateInstructionNumbers();
            this.updateRemoveButtons();
        }
    }

    updateInstructionNumbers() {
        const instructions = document.querySelectorAll('#instructionsContainer .instruction-item');
        instructions.forEach((item, index) => {
            const numberDiv = item.querySelector('.instruction-number');
            if (numberDiv) {
                numberDiv.textContent = index + 1;
            }
        });
    }

    updateRemoveButtons() {
        // Show/hide remove buttons based on field count
        const ingredients = document.querySelectorAll('#ingredientsContainer .ingredient-item');
        ingredients.forEach((item, index) => {
            const removeBtn = item.querySelector('.remove-ingredient');
            if (removeBtn) {
                removeBtn.style.display = ingredients.length > 1 ? 'flex' : 'none';
            }
        });

        const instructions = document.querySelectorAll('#instructionsContainer .instruction-item');
        instructions.forEach((item, index) => {
            const removeBtn = item.querySelector('.remove-instruction');
            if (removeBtn) {
                removeBtn.style.display = instructions.length > 1 ? 'flex' : 'none';
            }
        });
    }

    setupFormValidation() {
        // Real-time validation
        const form = document.getElementById('addRecipeForm');
        if (!form) return;

        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error
        this.clearFieldError(field);

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.type === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        } else if (field.type === 'number' && value && isNaN(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid number';
        } else if (field.name === 'recipeName' && value.length > 0 && value.length < 3) {
            isValid = false;
            errorMessage = 'Recipe name must be at least 3 characters';
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        let errorDiv = field.parentNode.querySelector('.field-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            field.parentNode.appendChild(errorDiv);
        }
        
        errorDiv.textContent = message;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    setupAutoSave() {
        let autoSaveTimeout;
        
        const form = document.getElementById('addRecipeForm');
        if (!form) return;

        form.addEventListener('input', () => {
            clearTimeout(autoSaveTimeout);
            autoSaveTimeout = setTimeout(() => {
                this.autoSaveDraft();
            }, 2000); // Auto-save after 2 seconds of inactivity
        });
    }

    setupFormChangeHandlers() {
        // Handle dynamic updates
        const servingsInput = document.getElementById('servings');
        const prepTimeInput = document.getElementById('prepTime');
        const cookTimeInput = document.getElementById('cookTime');

        // Update total time display if needed
        if (prepTimeInput && cookTimeInput) {
            const updateTotalTime = () => {
                const prep = parseInt(prepTimeInput.value) || 0;
                const cook = parseInt(cookTimeInput.value) || 0;
                const total = prep + cook;
                
                // You could display total time somewhere if needed
                console.log('Total time:', total, 'minutes');
            };

            prepTimeInput.addEventListener('input', updateTotalTime);
            cookTimeInput.addEventListener('input', updateTotalTime);
        }
    }

    collectFormData() {
        const form = document.getElementById('addRecipeForm');
        if (!form) return null;

        const formData = new FormData(form);
        const data = {
            id: Date.now(), // Simple ID generation
            name: formData.get('recipeName'),
            description: formData.get('description') || '',
            cuisine: formData.get('cuisine'),
            difficulty: formData.get('difficulty'),
            prepTime: parseInt(formData.get('prepTime')),
            cookTime: parseInt(formData.get('cookTime')),
            servings: parseInt(formData.get('servings')),
            ingredients: [],
            instructions: [],
            tags: [],
            nutrition: {},
            image: '', // We'll handle image separately
            rating: 0,
            reviews: 0,
            dateAdded: new Date(),
            author: this.getCurrentUser()
        };

        // Collect ingredients
        const ingredientInputs = form.querySelectorAll('input[name="ingredients[]"]');
        ingredientInputs.forEach(input => {
            if (input.value.trim()) {
                data.ingredients.push(input.value.trim());
            }
        });

        // Collect instructions
        const instructionTextareas = form.querySelectorAll('textarea[name="instructions[]"]');
        instructionTextareas.forEach(textarea => {
            if (textarea.value.trim()) {
                data.instructions.push(textarea.value.trim());
            }
        });

        // Collect tags
        const tagCheckboxes = form.querySelectorAll('input[name="tags[]"]:checked');
        tagCheckboxes.forEach(checkbox => {
            data.tags.push(checkbox.value);
        });

        // Collect nutrition info
        const nutrition = {};
        if (formData.get('calories')) nutrition.calories = parseInt(formData.get('calories'));
        if (formData.get('protein')) nutrition.protein = parseFloat(formData.get('protein'));
        if (formData.get('carbs')) nutrition.carbs = parseFloat(formData.get('carbs'));
        if (formData.get('fat')) nutrition.fat = parseFloat(formData.get('fat'));
        
        if (Object.keys(nutrition).length > 0) {
            data.nutrition = nutrition;
        }

        return data;
    }

    validateFormData(data) {
        const errors = [];

        if (!data.name || data.name.length < 3) {
            errors.push('Recipe name must be at least 3 characters long');
        }

        if (!data.cuisine) {
            errors.push('Please select a cuisine');
        }

        if (!data.difficulty) {
            errors.push('Please select a difficulty level');
        }

        if (!data.prepTime || data.prepTime <= 0) {
            errors.push('Please enter a valid preparation time');
        }

        if (!data.cookTime || data.cookTime <= 0) {
            errors.push('Please enter a valid cooking time');
        }

        if (!data.servings || data.servings <= 0) {
            errors.push('Please enter a valid number of servings');
        }

        if (data.ingredients.length < 2) {
            errors.push('Please add at least 2 ingredients');
        }

        if (data.instructions.length < 2) {
            errors.push('Please add at least 2 instruction steps');
        }

        return errors;
    }

    async handleFormSubmit(e) {
        e.preventDefault();

        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        try {
            // Collect and validate form data
            const data = this.collectFormData();
            if (!data) {
                throw new Error('Failed to collect form data');
            }

            const validationErrors = this.validateFormData(data);
            if (validationErrors.length > 0) {
                throw new Error(validationErrors.join('\n'));
            }

            // Handle image if uploaded
            if (this.imageFile) {
                // In a real app, you'd upload to a server
                // For now, we'll create a data URL
                const reader = new FileReader();
                reader.onload = (e) => {
                    data.image = e.target.result;
                    this.saveRecipe(data);
                };
                reader.readAsDataURL(this.imageFile);
            } else {
                this.saveRecipe(data);
            }

        } catch (error) {
            this.showError(error.message);
            
            // Reset button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    }

    saveRecipe(data) {
        try {
            // Save to localStorage
            const savedRecipe = StorageUtils.saveUserRecipe(data);
            this.lastSubmittedRecipeId = savedRecipe.id;

            // Clear draft
            this.clearDraft();

            // Show success modal
            this.showSuccessModal();

            // Reset form
            setTimeout(() => {
                this.resetForm();
            }, 1000);

        } catch (error) {
            this.showError('Failed to save recipe. Please try again.');
        }
    }

    showSuccessModal() {
        const modal = document.getElementById('successModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    saveDraft() {
        const data = this.collectFormData();
        if (data) {
            localStorage.setItem('recipeDraft', JSON.stringify(data));
            this.isDraftSaved = true;
            this.showMessage('Draft saved successfully');
        }
    }

    autoSaveDraft() {
        if (!this.isDraftSaved) {
            this.saveDraft();
        }
    }

    loadDraft() {
        const draft = localStorage.getItem('recipeDraft');
        if (draft) {
            try {
                const data = JSON.parse(draft);
                
                const shouldLoad = confirm('You have a saved draft. Would you like to load it?');
                if (shouldLoad) {
                    this.populateForm(data);
                    this.showMessage('Draft loaded successfully');
                }
            } catch (error) {
                console.error('Error loading draft:', error);
            }
        }
    }

    clearDraft() {
        localStorage.removeItem('recipeDraft');
        this.isDraftSaved = false;
    }

    populateForm(data) {
        const form = document.getElementById('addRecipeForm');
        if (!form) return;

        // Basic fields
        this.setFieldValue('recipeName', data.name);
        this.setFieldValue('description', data.description);
        this.setFieldValue('cuisine', data.cuisine);
        this.setFieldValue('difficulty', data.difficulty);
        this.setFieldValue('prepTime', data.prepTime);
        this.setFieldValue('cookTime', data.cookTime);
        this.setFieldValue('servings', data.servings);

        // Ingredients
        if (data.ingredients && data.ingredients.length > 0) {
            const container = document.getElementById('ingredientsContainer');
            if (container) {
                container.innerHTML = '';
                
                data.ingredients.forEach((ingredient, index) => {
                    if (index === 0) {
                        // Use first ingredient input
                        this.addIngredientField();
                        const input = container.querySelector('input');
                        if (input) input.value = ingredient;
                    } else {
                        this.addIngredientField();
                        const inputs = container.querySelectorAll('input');
                        const lastInput = inputs[inputs.length - 1];
                        if (lastInput) lastInput.value = ingredient;
                    }
                });
            }
        }

        // Instructions
        if (data.instructions && data.instructions.length > 0) {
            const container = document.getElementById('instructionsContainer');
            if (container) {
                container.innerHTML = '';
                
                data.instructions.forEach((instruction, index) => {
                    if (index === 0) {
                        // Use first instruction textarea
                        this.addInstructionField();
                        const textarea = container.querySelector('textarea');
                        if (textarea) textarea.value = instruction;
                    } else {
                        this.addInstructionField();
                        const textareas = container.querySelectorAll('textarea');
                        const lastTextarea = textareas[textareas.length - 1];
                        if (lastTextarea) lastTextarea.value = instruction;
                    }
                });
            }
        }

        // Tags
        if (data.tags) {
            data.tags.forEach(tag => {
                const checkbox = form.querySelector(`input[value="${tag}"]`);
                if (checkbox) checkbox.checked = true;
            });
        }

        // Nutrition
        if (data.nutrition) {
            this.setFieldValue('calories', data.nutrition.calories);
            this.setFieldValue('protein', data.nutrition.protein);
            this.setFieldValue('carbs', data.nutrition.carbs);
            this.setFieldValue('fat', data.nutrition.fat);
        }
    }

    setFieldValue(fieldName, value) {
        const field = document.getElementById(fieldName) || document.querySelector(`[name="${fieldName}"]`);
        if (field && value !== undefined) {
            field.value = value;
        }
    }

    showPreview() {
        const data = this.collectFormData();
        if (!data) {
            this.showError('Please fill in the required fields');
            return;
        }

        const errors = this.validateFormData(data);
        if (errors.length > 0) {
            this.showError(errors.join('\n'));
            return;
        }

        const modal = document.getElementById('previewModal');
        const previewBody = document.getElementById('previewBody');

        if (!modal || !previewBody) return;

        previewBody.innerHTML = `
            <div class="recipe-preview">
                <div class="preview-header">
                    <h2>${data.name}</h2>
                    <p>${data.description}</p>
                </div>

                <div class="preview-info">
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">Prep Time:</span>
                            <span class="info-value">${data.prepTime} min</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Cook Time:</span>
                            <span class="info-value">${data.cookTime} min</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Servings:</span>
                            <span class="info-value">${data.servings}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Difficulty:</span>
                            <span class="info-value">${data.difficulty}</span>
                        </div>
                    </div>
                </div>

                <div class="preview-ingredients">
                    <h3>Ingredients</h3>
                    <ul>
                        ${data.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>

                <div class="preview-instructions">
                    <h3>Instructions</h3>
                    <ol>
                        ${data.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                    </ol>
                </div>

                ${data.tags.length > 0 ? `
                    <div class="preview-tags">
                        <h3>Tags</h3>
                        <div class="tags">
                            ${data.tags.map(tag => `<span class="tag ${tag}">${tag}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}

                ${Object.keys(data.nutrition).length > 0 ? `
                    <div class="preview-nutrition">
                        <h3>Nutrition (per serving)</h3>
                        <div class="nutrition-grid">
                            ${data.nutrition.calories ? `<div>Calories: ${data.nutrition.calories}</div>` : ''}
                            ${data.nutrition.protein ? `<div>Protein: ${data.nutrition.protein}g</div>` : ''}
                            ${data.nutrition.carbs ? `<div>Carbs: ${data.nutrition.carbs}g</div>` : ''}
                            ${data.nutrition.fat ? `<div>Fat: ${data.nutrition.fat}g</div>` : ''}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        modal.style.display = 'flex';
    }

    resetForm() {
        const form = document.getElementById('addRecipeForm');
        if (form) {
            form.reset();
        }

        // Reset dynamic fields
        const ingredientsContainer = document.getElementById('ingredientsContainer');
        if (ingredientsContainer) {
            ingredientsContainer.innerHTML = `
                <div class="ingredient-item">
                    <input type="text" name="ingredients[]" placeholder="e.g., 2 cups flour" required>
                    <button type="button" class="remove-ingredient" style="display: none;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }

        const instructionsContainer = document.getElementById('instructionsContainer');
        if (instructionsContainer) {
            instructionsContainer.innerHTML = `
                <div class="instruction-item">
                    <div class="instruction-number">1</div>
                    <textarea name="instructions[]" placeholder="Describe the first step..." required rows="3"></textarea>
                    <button type="button" class="remove-instruction" style="display: none;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }

        // Reset image upload
        this.removeImage();

        // Clear any errors
        const errorElements = form.querySelectorAll('.field-error');
        errorElements.forEach(error => error.remove());

        const errorInputs = form.querySelectorAll('.error');
        errorInputs.forEach(input => input.classList.remove('error'));

        this.clearDraft();
    }

    getCurrentUser() {
        const userProfile = StorageUtils.getUserProfile();
        return userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : 'Community Contributor';
    }

    showError(message) {
        alert(message); // In a real app, you'd use a better error display
    }

    showMessage(message) {
        // Reuse the global success message function
        if (window.savorychapters) {
            window.savorychapters.showSuccessMessage(message);
        }
    }

    // Utility methods
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Initialize add recipe manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on add recipe page
    if (document.getElementById('addRecipeForm')) {
        window.addRecipeManager = new AddRecipeManager();
    }
});

// Prevent form data loss on page unload
window.addEventListener('beforeunload', (e) => {
    if (window.addRecipeManager && !window.addRecipeManager.isDraftSaved) {
        const form = document.getElementById('addRecipeForm');
        if (form) {
            // Check if form has data
            const formData = new FormData(form);
            let hasData = false;
            
            for (let [key, value] of formData.entries()) {
                if (value.toString().trim()) {
                    hasData = true;
                    break;
                }
            }
            
            if (hasData) {
                window.addRecipeManager.autoSaveDraft();
                e.preventDefault();
                e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
            }
        }
    }
});
