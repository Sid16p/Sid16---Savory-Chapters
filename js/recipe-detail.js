// Recipe detail page functionality for Savory Chapters

class RecipeDetailManager {
    constructor() {
        this.recipeId = this.getRecipeIdFromURL();
        this.recipe = null;
        this.currentStep = 0;
        this.cookingModeActive = false;
        
        this.init();
    }

    init() {
        if (!this.recipeId) {
            this.showError('Recipe not found');
            return;
        }

        this.loadRecipe();
        this.bindEvents();
    }

    getRecipeIdFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        return id ? parseInt(id) : null;
    }

    loadRecipe() {
        // Try to find recipe in sample recipes first
        this.recipe = DataUtils.getRecipeById(this.recipeId);
        
        // If not found, check user recipes
        if (!this.recipe) {
            const userRecipes = StorageUtils.getUserRecipes();
            this.recipe = userRecipes.find(recipe => recipe.id === this.recipeId);
        }

        if (this.recipe) {
            this.renderRecipe();
            this.loadRelatedRecipes();
        } else {
            this.showError('Recipe not found');
        }
    }

    renderRecipe() {
        const container = document.getElementById('recipeDetail');
        if (!container) return;

        const isFavorited = StorageUtils.isFavorite(this.recipe.id);

        container.innerHTML = `
            <!-- Hero Section -->
            <section class="recipe-hero">
                <div class="recipe-hero-image">
                    ${this.recipe.image ? 
                        `<img src="${this.recipe.image}" alt="${this.recipe.name}">` : 
                        `<div class="recipe-image-placeholder">
                            <i class="fas fa-utensils"></i>
                            <p>Delicious ${this.recipe.name}</p>
                         </div>`
                    }
                    <div class="recipe-hero-overlay">
                        <div class="container">
                            <div class="recipe-hero-content">
                                <div class="recipe-breadcrumb">
                                    <a href="index.html">Home</a>
                                    <i class="fas fa-chevron-right"></i>
                                    <a href="recipes.html">Recipes</a>
                                    <i class="fas fa-chevron-right"></i>
                                    <span>${this.recipe.name}</span>
                                </div>
                                <h1>${this.recipe.name}</h1>
                                <p class="recipe-description">${this.recipe.description}</p>
                                <div class="recipe-hero-actions">
                                    <button class="btn-primary favorite-btn ${isFavorited ? 'favorited' : ''}" 
                                            data-recipe-id="${this.recipe.id}">
                                        <i class="fas fa-heart"></i>
                                        ${isFavorited ? 'Remove from Favorites' : 'Save to Favorites'}
                                    </button>
                                    <button class="btn-secondary share-btn" data-recipe-id="${this.recipe.id}">
                                        <i class="fas fa-share-alt"></i>
                                        Share Recipe
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div class="container">
                <div class="recipe-content">
                    <!-- Recipe Info Panel -->
                    <div class="recipe-info-panel">
                        <div class="info-grid">
                            <div class="info-item">
                                <div class="info-icon">
                                    <i class="fas fa-clock"></i>
                                </div>
                                <div class="info-content">
                                    <span class="info-label">Prep Time</span>
                                    <span class="info-value">${this.recipe.prepTime} min</span>
                                </div>
                            </div>
                            
                            <div class="info-item">
                                <div class="info-icon">
                                    <i class="fas fa-fire"></i>
                                </div>
                                <div class="info-content">
                                    <span class="info-label">Cook Time</span>
                                    <span class="info-value">${this.recipe.cookTime} min</span>
                                </div>
                            </div>
                            
                            <div class="info-item">
                                <div class="info-icon">
                                    <i class="fas fa-users"></i>
                                </div>
                                <div class="info-content">
                                    <span class="info-label">Servings</span>
                                    <span class="info-value">${this.recipe.servings}</span>
                                </div>
                            </div>
                            
                            <div class="info-item">
                                <div class="info-icon">
                                    <i class="fas fa-signal"></i>
                                </div>
                                <div class="info-content">
                                    <span class="info-label">Difficulty</span>
                                    <span class="info-value difficulty ${this.recipe.difficulty}">${this.recipe.difficulty}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="recipe-actions">
                            <button class="btn-primary" id="cookingModeBtn">
                                <i class="fas fa-play"></i>
                                Start Cooking Mode
                            </button>
                            <button class="btn-secondary" id="printRecipeBtn">
                                <i class="fas fa-print"></i>
                                Print Recipe
                            </button>
                        </div>

                        ${this.recipe.rating ? `
                            <div class="recipe-rating-display">
                                <div class="rating">
                                    <div class="stars">
                                        ${this.generateStars(this.recipe.rating)}
                                    </div>
                                    <span class="rating-text">${this.recipe.rating} (${this.recipe.reviews || 0} reviews)</span>
                                </div>
                            </div>
                        ` : ''}
                    </div>

                    <!-- Main Recipe Content -->
                    <div class="recipe-main-content">
                        <div class="recipe-content-grid">
                            <!-- Ingredients Section -->
                            <div class="ingredients-section">
                                <div class="section-header">
                                    <h2><i class="fas fa-list"></i> Ingredients</h2>
                                    <div class="servings-adjuster">
                                        <label for="servingsInput">Servings:</label>
                                        <div class="quantity-controls">
                                            <button class="quantity-btn decrease" id="decreaseServings">-</button>
                                            <input type="number" id="servingsInput" value="${this.recipe.servings}" min="1" max="20">
                                            <button class="quantity-btn increase" id="increaseServings">+</button>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="ingredients-list" id="ingredientsList">
                                    ${this.recipe.ingredients.map((ingredient, index) => `
                                        <div class="ingredient-item">
                                            <input type="checkbox" id="ingredient-${index}" class="ingredient-checkbox">
                                            <label for="ingredient-${index}" class="ingredient-text" data-original="${ingredient}">
                                                ${ingredient}
                                            </label>
                                        </div>
                                    `).join('')}
                                </div>

                                <div class="ingredients-actions">
                                    <button class="btn-secondary" id="selectAllIngredients">
                                        <i class="fas fa-check-double"></i>
                                        Select All
                                    </button>
                                    <button class="btn-secondary" id="clearAllIngredients">
                                        <i class="fas fa-times"></i>
                                        Clear All
                                    </button>
                                    <button class="btn-primary" id="generateShoppingList">
                                        <i class="fas fa-shopping-cart"></i>
                                        Shopping List
                                    </button>
                                </div>
                            </div>

                            <!-- Instructions Section -->
                            <div class="instructions-section">
                                <div class="section-header">
                                    <h2><i class="fas fa-clipboard-list"></i> Instructions</h2>
                                </div>
                                
                                <div class="instructions-list" id="instructionsList">
                                    ${this.recipe.instructions.map((instruction, index) => `
                                        <div class="instruction-item" data-step="${index + 1}">
                                            <div class="instruction-number">${index + 1}</div>
                                            <div class="instruction-content">
                                                <p>${instruction}</p>
                                                <div class="instruction-actions">
                                                    <button class="instruction-done-btn" data-step="${index}">
                                                        <i class="fas fa-check"></i>
                                                        Done
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- Nutrition Facts -->
                        ${this.recipe.nutrition ? `
                            <div class="nutrition-section">
                                <h3><i class="fas fa-chart-pie"></i> Nutrition Facts</h3>
                                <div class="nutrition-grid">
                                    <div class="nutrition-item">
                                        <span class="nutrition-label">Calories</span>
                                        <span class="nutrition-value">${this.recipe.nutrition.calories}</span>
                                    </div>
                                    <div class="nutrition-item">
                                        <span class="nutrition-label">Protein</span>
                                        <span class="nutrition-value">${this.recipe.nutrition.protein}g</span>
                                    </div>
                                    <div class="nutrition-item">
                                        <span class="nutrition-label">Carbs</span>
                                        <span class="nutrition-value">${this.recipe.nutrition.carbs}g</span>
                                    </div>
                                    <div class="nutrition-item">
                                        <span class="nutrition-label">Fat</span>
                                        <span class="nutrition-value">${this.recipe.nutrition.fat}g</span>
                                    </div>
                                </div>
                                <p class="nutrition-note">*Nutritional values are approximate and per serving</p>
                            </div>
                        ` : ''}

                        <!-- Tags Section -->
                        ${this.recipe.tags && this.recipe.tags.length > 0 ? `
                            <div class="recipe-tags-section">
                                <h3><i class="fas fa-tags"></i> Tags</h3>
                                <div class="recipe-tags">
                                    ${this.recipe.tags.map(tag => `<span class="tag ${tag}">${tag}</span>`).join('')}
                                </div>
                            </div>
                        ` : ''}

                        <!-- Recipe Info -->
                        <div class="recipe-meta-info">
                            <div class="meta-info-grid">
                                <div class="meta-info-item">
                                    <span class="meta-label">Cuisine:</span>
                                    <span class="meta-value">${this.getCuisineName(this.recipe.cuisine)}</span>
                                </div>
                                <div class="meta-info-item">
                                    <span class="meta-label">Author:</span>
                                    <span class="meta-value">${this.recipe.author || 'Unknown'}</span>
                                </div>
                                <div class="meta-info-item">
                                    <span class="meta-label">Added:</span>
                                    <span class="meta-value">${this.formatDate(this.recipe.dateAdded)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Related Recipes -->
            <section class="related-recipes">
                <div class="container">
                    <h2>You Might Also Like</h2>
                    <div class="recipe-grid" id="relatedRecipesGrid">
                        <!-- Related recipes will be loaded here -->
                    </div>
                </div>
            </section>
        `;

        // Update page title
        document.title = `${this.recipe.name} - Savory Chapters`;
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            // Favorite button
            if (e.target.closest('.favorite-btn')) {
                e.preventDefault();
                this.toggleFavorite();
            }

            // Share button
            if (e.target.closest('.share-btn')) {
                e.preventDefault();
                this.showShareModal();
            }

            // Cooking mode button
            if (e.target.closest('#cookingModeBtn')) {
                e.preventDefault();
                this.startCookingMode();
            }

            // Print recipe button
            if (e.target.closest('#printRecipeBtn')) {
                e.preventDefault();
                this.printRecipe();
            }

            // Servings adjustment
            if (e.target.closest('#increaseServings')) {
                this.adjustServings(1);
            }

            if (e.target.closest('#decreaseServings')) {
                this.adjustServings(-1);
            }

            // Ingredient actions
            if (e.target.closest('#selectAllIngredients')) {
                this.selectAllIngredients();
            }

            if (e.target.closest('#clearAllIngredients')) {
                this.clearAllIngredients();
            }

            if (e.target.closest('#generateShoppingList')) {
                this.generateShoppingList();
            }

            // Instruction done buttons
            if (e.target.closest('.instruction-done-btn')) {
                const stepIndex = parseInt(e.target.closest('.instruction-done-btn').dataset.step);
                this.markStepDone(stepIndex);
            }

            // Cooking mode controls
            if (e.target.closest('#prevStep')) {
                this.previousStep();
            }

            if (e.target.closest('#nextStep')) {
                this.nextStep();
            }

            if (e.target.closest('#closeCookingMode')) {
                this.exitCookingMode();
            }

            // Share modal actions
            if (e.target.closest('.share-btn[data-platform]')) {
                const platform = e.target.closest('.share-btn[data-platform]').dataset.platform;
                this.shareRecipe(platform);
            }

            if (e.target.closest('#closeShare')) {
                document.getElementById('shareModal').style.display = 'none';
            }
        });

        // Servings input change
        const servingsInput = document.getElementById('servingsInput');
        if (servingsInput) {
            servingsInput.addEventListener('change', () => {
                this.updateServings(parseInt(servingsInput.value));
            });
        }
    }

    toggleFavorite() {
        const btn = document.querySelector('.favorite-btn');
        if (!btn) return;

        const recipeId = parseInt(btn.dataset.recipeId);
        const isFavorited = StorageUtils.isFavorite(recipeId);

        if (isFavorited) {
            StorageUtils.removeFromFavorites(recipeId);
            btn.classList.remove('favorited');
            btn.innerHTML = '<i class="fas fa-heart"></i> Save to Favorites';
            this.showMessage('Recipe removed from favorites');
        } else {
            StorageUtils.addToFavorites(recipeId);
            btn.classList.add('favorited');
            btn.innerHTML = '<i class="fas fa-heart"></i> Remove from Favorites';
            this.showMessage('Recipe saved to favorites');
        }
    }

    showShareModal() {
        const modal = document.getElementById('shareModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    shareRecipe(platform) {
        const url = window.location.href;
        const title = this.recipe.name;
        const description = this.recipe.description;

        switch (platform) {
            case 'copy':
                navigator.clipboard.writeText(url).then(() => {
                    this.showMessage('Recipe link copied to clipboard!');
                    document.getElementById('shareModal').style.display = 'none';
                });
                break;

            case 'whatsapp':
                const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out this recipe: ${title} - ${url}`)}`;
                window.open(whatsappUrl, '_blank');
                break;

            case 'facebook':
                const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                window.open(facebookUrl, '_blank');
                break;

            case 'twitter':
                const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} - ${description}`)}&url=${encodeURIComponent(url)}`;
                window.open(twitterUrl, '_blank');
                break;

            case 'pinterest':
                const pinterestUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(title)}`;
                window.open(pinterestUrl, '_blank');
                break;
        }

        document.getElementById('shareModal').style.display = 'none';
    }

    startCookingMode() {
        this.cookingModeActive = true;
        this.currentStep = 0;
        
        const modal = document.getElementById('cookingModeModal');
        if (modal) {
            modal.style.display = 'flex';
            this.updateCookingModeStep();
        }
    }

    updateCookingModeStep() {
        const currentStepDiv = document.getElementById('currentStep');
        const stepIndicator = document.getElementById('stepIndicator');
        const prevBtn = document.getElementById('prevStep');
        const nextBtn = document.getElementById('nextStep');

        if (!currentStepDiv || !stepIndicator) return;

        const totalSteps = this.recipe.instructions.length;
        const step = this.recipe.instructions[this.currentStep];

        currentStepDiv.innerHTML = `
            <div class="cooking-step">
                <div class="step-header">
                    <h3>Step ${this.currentStep + 1}</h3>
                    <div class="step-timer">
                        <button class="timer-btn" id="startTimer">
                            <i class="fas fa-clock"></i>
                            Start Timer
                        </button>
                    </div>
                </div>
                <div class="step-content">
                    <p>${step}</p>
                </div>
                <div class="step-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((this.currentStep + 1) / totalSteps) * 100}%"></div>
                    </div>
                </div>
            </div>
        `;

        stepIndicator.textContent = `${this.currentStep + 1} of ${totalSteps}`;
        
        if (prevBtn) prevBtn.disabled = this.currentStep === 0;
        if (nextBtn) nextBtn.disabled = this.currentStep === totalSteps - 1;
    }

    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.updateCookingModeStep();
        }
    }

    nextStep() {
        if (this.currentStep < this.recipe.instructions.length - 1) {
            this.currentStep++;
            this.updateCookingModeStep();
        }
    }

    exitCookingMode() {
        this.cookingModeActive = false;
        const modal = document.getElementById('cookingModeModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    adjustServings(change) {
        const servingsInput = document.getElementById('servingsInput');
        if (servingsInput) {
            const currentServings = parseInt(servingsInput.value);
            const newServings = Math.max(1, Math.min(20, currentServings + change));
            servingsInput.value = newServings;
            this.updateServings(newServings);
        }
    }

    updateServings(newServings) {
        const originalServings = this.recipe.servings;
        const multiplier = newServings / originalServings;

        // Update ingredient quantities
        const ingredientLabels = document.querySelectorAll('.ingredient-text');
        ingredientLabels.forEach(label => {
            const originalText = label.dataset.original;
            const updatedText = this.scaleIngredient(originalText, multiplier);
            label.textContent = updatedText;
        });
    }

    scaleIngredient(ingredientText, multiplier) {
        // Simple scaling - in a real app, this would be more sophisticated
        const numberRegex = /(\d+(?:\.\d+)?|\d+\/\d+)/g;
        
        return ingredientText.replace(numberRegex, (match) => {
            // Handle fractions
            if (match.includes('/')) {
                const [numerator, denominator] = match.split('/');
                const decimal = parseFloat(numerator) / parseFloat(denominator);
                const scaled = decimal * multiplier;
                
                // Convert back to fraction if result is clean
                if (scaled === 0.25) return '1/4';
                if (scaled === 0.33) return '1/3';
                if (scaled === 0.5) return '1/2';
                if (scaled === 0.67) return '2/3';
                if (scaled === 0.75) return '3/4';
                
                return scaled % 1 === 0 ? scaled.toString() : scaled.toFixed(1);
            }
            
            // Handle regular numbers
            const num = parseFloat(match);
            const scaled = num * multiplier;
            return scaled % 1 === 0 ? scaled.toString() : scaled.toFixed(1);
        });
    }

    selectAllIngredients() {
        const checkboxes = document.querySelectorAll('.ingredient-checkbox');
        checkboxes.forEach(checkbox => checkbox.checked = true);
    }

    clearAllIngredients() {
        const checkboxes = document.querySelectorAll('.ingredient-checkbox');
        checkboxes.forEach(checkbox => checkbox.checked = false);
    }

    generateShoppingList() {
        const checkedIngredients = [];
        const checkboxes = document.querySelectorAll('.ingredient-checkbox:checked');
        
        checkboxes.forEach(checkbox => {
            const label = document.querySelector(`label[for="${checkbox.id}"]`);
            if (label) {
                checkedIngredients.push(label.textContent.trim());
            }
        });

        if (checkedIngredients.length === 0) {
            this.showMessage('Please select ingredients for your shopping list');
            return;
        }

        // Create shopping list content
        const shoppingListContent = `
            <h3>Shopping List for ${this.recipe.name}</h3>
            <ul>
                ${checkedIngredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>
            <p>Generated on ${new Date().toLocaleDateString()}</p>
        `;

        // Open in new window for printing
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Shopping List - ${this.recipe.name}</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        h3 { color: #ff6b35; margin-bottom: 20px; }
                        ul { list-style-type: none; padding: 0; }
                        li { padding: 5px 0; border-bottom: 1px solid #eee; }
                        p { margin-top: 20px; font-size: 0.9em; color: #666; }
                    </style>
                </head>
                <body>
                    ${shoppingListContent}
                    <script>window.print(); window.close();</script>
                </body>
            </html>
        `);
    }

    markStepDone(stepIndex) {
        const instructionItem = document.querySelector(`[data-step="${stepIndex + 1}"]`);
        if (instructionItem) {
            instructionItem.classList.add('completed');
            const doneBtn = instructionItem.querySelector('.instruction-done-btn');
            if (doneBtn) {
                doneBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
                doneBtn.disabled = true;
            }
        }
    }

    printRecipe() {
        const printContent = `
            <html>
                <head>
                    <title>${this.recipe.name} - Recipe</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        h1 { color: #ff6b35; margin-bottom: 10px; }
                        .recipe-info { display: flex; gap: 20px; margin: 20px 0; }
                        .info-item { text-align: center; }
                        .info-label { font-weight: bold; display: block; }
                        .ingredients { margin: 20px 0; }
                        .instructions { margin: 20px 0; }
                        .instruction { margin-bottom: 15px; }
                        .step-number { font-weight: bold; color: #ff6b35; }
                        @media print { .no-print { display: none; } }
                    </style>
                </head>
                <body>
                    <h1>${this.recipe.name}</h1>
                    <p>${this.recipe.description}</p>
                    
                    <div class="recipe-info">
                        <div class="info-item">
                            <span class="info-label">Prep Time</span>
                            <span>${this.recipe.prepTime} min</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Cook Time</span>
                            <span>${this.recipe.cookTime} min</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Servings</span>
                            <span>${this.recipe.servings}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Difficulty</span>
                            <span>${this.recipe.difficulty}</span>
                        </div>
                    </div>

                    <div class="ingredients">
                        <h2>Ingredients</h2>
                        <ul>
                            ${this.recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="instructions">
                        <h2>Instructions</h2>
                        ${this.recipe.instructions.map((instruction, index) => `
                            <div class="instruction">
                                <span class="step-number">${index + 1}.</span> ${instruction}
                            </div>
                        `).join('')}
                    </div>

                    <p><em>Recipe from Savory Chapters - ${window.location.origin}</em></p>
                    
                    <script>window.print();</script>
                </body>
            </html>
        `;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(printContent);
    }

    loadRelatedRecipes() {
        const container = document.getElementById('relatedRecipesGrid');
        if (!container) return;

        // Find related recipes based on cuisine, tags, or difficulty
        let relatedRecipes = DataUtils.filterRecipes({
            cuisine: this.recipe.cuisine
        }).filter(recipe => recipe.id !== this.recipe.id);

        // If not enough by cuisine, add by tags
        if (relatedRecipes.length < 4 && this.recipe.tags) {
            const taggedRecipes = DataUtils.filterRecipes({
                tags: this.recipe.tags
            }).filter(recipe => recipe.id !== this.recipe.id && 
                      !relatedRecipes.some(r => r.id === recipe.id));
            
            relatedRecipes = [...relatedRecipes, ...taggedRecipes];
        }

        // If still not enough, add random high-rated recipes
        if (relatedRecipes.length < 4) {
            const highRated = DataUtils.sortRecipes(SAMPLE_RECIPES, 'rating')
                .filter(recipe => recipe.id !== this.recipe.id && 
                        !relatedRecipes.some(r => r.id === recipe.id));
            
            relatedRecipes = [...relatedRecipes, ...highRated];
        }

        // Show only first 4
        relatedRecipes = relatedRecipes.slice(0, 4);

        container.innerHTML = relatedRecipes.map(recipe => this.createRecipeCard(recipe)).join('');
    }

    createRecipeCard(recipe) {
        const isFavorited = StorageUtils.isFavorite(recipe.id);
        
        return `
            <div class="recipe-card" data-recipe-id="${recipe.id}">
                <div class="recipe-image">
                    ${recipe.image ? 
                        `<img src="${recipe.image}" alt="${recipe.name}" loading="lazy">` : 
                        `<i class="fas fa-utensils recipe-image-placeholder"></i>`
                    }
                    <div class="recipe-actions">
                        <button class="action-btn favorite-btn ${isFavorited ? 'favorited' : ''}" 
                                data-recipe-id="${recipe.id}">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="action-btn share-btn" data-recipe-id="${recipe.id}">
                            <i class="fas fa-share-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="recipe-content">
                    <h3 class="recipe-title">${recipe.name}</h3>
                    <p class="recipe-description">${recipe.description}</p>
                    <div class="recipe-meta">
                        <div class="meta-item">
                            <i class="fas fa-clock"></i>
                            ${DataUtils.formatTime(recipe.prepTime + recipe.cookTime)}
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

    showError(message) {
        const container = document.getElementById('recipeDetail');
        if (container) {
            container.innerHTML = `
                <div class="container">
                    <div class="error-state">
                        <div class="error-icon">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <h2>Oops! ${message}</h2>
                        <p>The recipe you're looking for couldn't be found. It may have been removed or you may have followed a broken link.</p>
                        <div class="error-actions">
                            <a href="recipes.html" class="btn-primary">
                                <i class="fas fa-search"></i>
                                Browse All Recipes
                            </a>
                            <a href="index.html" class="btn-secondary">
                                <i class="fas fa-home"></i>
                                Go Home
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    showMessage(message) {
        // Reuse the global success message function
        if (window.savorychapters) {
            window.savorychapters.showSuccessMessage(message);
        }
    }

    // Utility methods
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

    getCuisineName(cuisineId) {
        const cuisine = RECIPE_CATEGORIES.cuisine.find(c => c.id === cuisineId);
        return cuisine ? cuisine.name : cuisineId;
    }

    formatDate(date) {
        if (!date) return 'Unknown';
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
}

// Initialize recipe detail manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on recipe detail pages
    if (document.getElementById('recipeDetail')) {
        window.recipeDetailManager = new RecipeDetailManager();
    }
});
