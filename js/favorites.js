// Favorites page functionality for Savory Chapters

class FavoritesManager {
    constructor() {
        this.favoriteRecipes = [];
        this.allRecipes = [];
        this.currentSort = 'recent';
        this.currentFilter = '';
        this.currentView = 'grid';
        this.selectedRecipes = new Set();
        this.weekMenu = this.loadWeekMenu();
        
        this.init();
    }

    init() {
        this.loadRecipes();
        this.loadFavorites();
        this.initializeControls();
        this.bindEvents();
        this.renderFavorites();
        this.updateFavoritesCount();
        this.initializeWeekMenu();
    }

    loadRecipes() {
        // Combine sample recipes with user recipes
        const userRecipes = StorageUtils.getUserRecipes();
        this.allRecipes = [...SAMPLE_RECIPES, ...userRecipes];
    }

    loadFavorites() {
        const favoriteIds = StorageUtils.getFavorites();
        this.favoriteRecipes = this.allRecipes.filter(recipe => 
            favoriteIds.includes(recipe.id)
        );
    }

    initializeControls() {
        // Set initial sort value
        const sortSelect = document.getElementById('favoritesSort');
        if (sortSelect) {
            sortSelect.value = this.currentSort;
        }

        // Set initial view
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            if (btn.dataset.view === this.currentView) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Apply initial view class
        const favoritesGrid = document.getElementById('favoritesGrid');
        if (favoritesGrid) {
            favoritesGrid.className = `favorites-grid ${this.currentView}-view`;
        }
    }

    bindEvents() {
        // Sort change
        const sortSelect = document.getElementById('favoritesSort');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                this.currentSort = sortSelect.value;
                this.renderFavorites();
            });
        }

        // Filter change
        const filterSelect = document.getElementById('favoritesFilter');
        if (filterSelect) {
            filterSelect.addEventListener('change', () => {
                this.currentFilter = filterSelect.value;
                this.renderFavorites();
            });
        }

        // View toggle
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentView = btn.dataset.view;
                this.updateViewToggle();
                this.renderFavorites();
            });
        });

        // Bulk actions
        document.addEventListener('click', (e) => {
            if (e.target.closest('#removeSelected')) {
                this.removeSelectedRecipes();
            }

            if (e.target.closest('#clearSelection')) {
                this.clearSelection();
            }

            if (e.target.closest('#planWeekMenu')) {
                this.showMealPlanModal();
            }

            if (e.target.closest('#closeMealPlan')) {
                this.hideMealPlanModal();
            }

            if (e.target.closest('#saveMealPlan')) {
                this.saveMealPlan();
            }

            if (e.target.closest('#clearMealPlan')) {
                this.clearMealPlan();
            }

            // Recipe selection checkboxes
            if (e.target.classList.contains('recipe-checkbox')) {
                this.handleRecipeSelection(e.target);
            }

            // Recipe card clicks (excluding checkboxes and action buttons)
            if (e.target.closest('.recipe-card') && 
                !e.target.closest('.recipe-actions') && 
                !e.target.closest('.recipe-checkbox')) {
                const recipeCard = e.target.closest('.recipe-card');
                const recipeId = recipeCard.dataset.recipeId;
                if (recipeId) {
                    window.location.href = `recipe-detail.html?id=${recipeId}`;
                }
            }

            // Favorite button clicks
            if (e.target.closest('.favorite-btn')) {
                e.preventDefault();
                e.stopPropagation();
                
                const btn = e.target.closest('.favorite-btn');
                const recipeId = parseInt(btn.dataset.recipeId);
                this.removeFavorite(recipeId);
            }

            // Add to meal plan
            if (e.target.closest('.add-to-meal-plan')) {
                e.preventDefault();
                e.stopPropagation();
                
                const recipeId = parseInt(e.target.closest('.add-to-meal-plan').dataset.recipeId);
                this.showMealPlanSelector(recipeId);
            }
        });

        // Global favorite removal listener (for when favorites are removed from other pages)
        document.addEventListener('favoriteRemoved', (e) => {
            this.loadFavorites();
            this.renderFavorites();
            this.updateFavoritesCount();
        });
    }

    updateViewToggle() {
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            if (btn.dataset.view === this.currentView) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        const favoritesGrid = document.getElementById('favoritesGrid');
        if (favoritesGrid) {
            favoritesGrid.className = `favorites-grid ${this.currentView}-view`;
        }
    }

    renderFavorites() {
        const favoritesGrid = document.getElementById('favoritesGrid');
        const emptyState = document.getElementById('emptyState');

        if (!favoritesGrid || !emptyState) return;

        if (this.favoriteRecipes.length === 0) {
            favoritesGrid.style.display = 'none';
            emptyState.style.display = 'block';
            this.hideBulkActions();
            return;
        }

        emptyState.style.display = 'none';
        favoritesGrid.style.display = 'grid';

        // Apply filtering
        let filteredRecipes = [...this.favoriteRecipes];
        if (this.currentFilter) {
            filteredRecipes = filteredRecipes.filter(recipe => 
                recipe.cuisine === this.currentFilter
            );
        }

        // Apply sorting
        filteredRecipes = this.sortRecipes(filteredRecipes);

        // Render recipe cards
        favoritesGrid.innerHTML = filteredRecipes.map(recipe => 
            this.createFavoriteCard(recipe)
        ).join('');

        // Update selection state
        this.updateSelectionUI();
    }

    sortRecipes(recipes) {
        const sorted = [...recipes];
        
        switch (this.currentSort) {
            case 'recent':
                // Sort by when they were added to favorites (most recent first)
                return sorted.reverse(); // Simple reverse for demo
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            case 'time':
                return sorted.sort((a, b) => 
                    (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime)
                );
            case 'difficulty':
                const difficultyOrder = { 'easy': 1, 'medium': 2, 'hard': 3 };
                return sorted.sort((a, b) => 
                    difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
                );
            default:
                return sorted;
        }
    }

    createFavoriteCard(recipe) {
        const isSelected = this.selectedRecipes.has(recipe.id);
        
        return `
            <div class="recipe-card favorite-card ${isSelected ? 'selected' : ''}" data-recipe-id="${recipe.id}">
                <div class="recipe-selection">
                    <input type="checkbox" class="recipe-checkbox" 
                           data-recipe-id="${recipe.id}" 
                           ${isSelected ? 'checked' : ''}>
                </div>
                
                <div class="recipe-image">
                    ${recipe.image ? 
                        `<img src="${recipe.image}" alt="${recipe.name}" loading="lazy">` : 
                        `<i class="fas fa-utensils recipe-image-placeholder"></i>`
                    }
                    <div class="recipe-actions">
                        <button class="action-btn favorite-btn favorited" 
                                data-recipe-id="${recipe.id}" 
                                title="Remove from favorites">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="action-btn add-to-meal-plan" 
                                data-recipe-id="${recipe.id}" 
                                title="Add to meal plan">
                            <i class="fas fa-calendar-plus"></i>
                        </button>
                        <button class="action-btn share-btn" 
                                data-recipe-id="${recipe.id}" 
                                title="Share recipe">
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
                            ${this.formatTime(recipe.prepTime + recipe.cookTime)}
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-users"></i>
                            ${recipe.servings} servings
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
                    
                    ${recipe.tags && recipe.tags.length > 0 ? `
                        <div class="tags">
                            ${recipe.tags.slice(0, 3).map(tag => 
                                `<span class="tag ${tag}">${tag}</span>`
                            ).join('')}
                        </div>
                    ` : ''}
                    
                    <div class="recipe-footer">
                        <span class="recipe-cuisine">${this.getCuisineName(recipe.cuisine)}</span>
                        <span class="favorite-date">Saved ${this.formatDate(recipe.dateAdded)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    updateFavoritesCount() {
        const favoriteNumber = document.getElementById('favoriteNumber');
        if (favoriteNumber) {
            favoriteNumber.textContent = this.favoriteRecipes.length;
        }
    }

    removeFavorite(recipeId) {
        StorageUtils.removeFromFavorites(recipeId);
        this.loadFavorites();
        this.renderFavorites();
        this.updateFavoritesCount();
        
        // Remove from selection if it was selected
        this.selectedRecipes.delete(recipeId);
        this.updateSelectionUI();
        
        this.showMessage('Recipe removed from favorites');
    }

    handleRecipeSelection(checkbox) {
        const recipeId = parseInt(checkbox.dataset.recipeId);
        const recipeCard = checkbox.closest('.recipe-card');
        
        if (checkbox.checked) {
            this.selectedRecipes.add(recipeId);
            recipeCard.classList.add('selected');
        } else {
            this.selectedRecipes.delete(recipeId);
            recipeCard.classList.remove('selected');
        }
        
        this.updateSelectionUI();
    }

    updateSelectionUI() {
        const bulkActions = document.getElementById('bulkActions');
        const hasSelection = this.selectedRecipes.size > 0;
        
        if (bulkActions) {
            bulkActions.style.display = hasSelection ? 'flex' : 'none';
        }
        
        // Update remove button text
        const removeBtn = document.getElementById('removeSelected');
        if (removeBtn) {
            removeBtn.innerHTML = `
                <i class="fas fa-trash"></i> 
                Remove Selected (${this.selectedRecipes.size})
            `;
        }
    }

    hideBulkActions() {
        const bulkActions = document.getElementById('bulkActions');
        if (bulkActions) {
            bulkActions.style.display = 'none';
        }
    }

    removeSelectedRecipes() {
        if (this.selectedRecipes.size === 0) return;
        
        const confirmMessage = `Are you sure you want to remove ${this.selectedRecipes.size} recipe(s) from your favorites?`;
        if (confirm(confirmMessage)) {
            this.selectedRecipes.forEach(recipeId => {
                StorageUtils.removeFromFavorites(recipeId);
            });
            
            this.selectedRecipes.clear();
            this.loadFavorites();
            this.renderFavorites();
            this.updateFavoritesCount();
            
            this.showMessage('Selected recipes removed from favorites');
        }
    }

    clearSelection() {
        this.selectedRecipes.clear();
        
        // Uncheck all checkboxes
        const checkboxes = document.querySelectorAll('.recipe-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        
        // Remove selected class from cards
        const cards = document.querySelectorAll('.recipe-card');
        cards.forEach(card => {
            card.classList.remove('selected');
        });
        
        this.updateSelectionUI();
    }

    initializeWeekMenu() {
        const weekMenuSection = document.getElementById('weekMenu');
        if (!weekMenuSection) return;

        if (Object.keys(this.weekMenu).length > 0) {
            weekMenuSection.style.display = 'block';
            this.renderWeekMenu();
        }
    }

    loadWeekMenu() {
        try {
            return JSON.parse(localStorage.getItem('weekMenu') || '{}');
        } catch (e) {
            return {};
        }
    }

    saveWeekMenuToStorage() {
        localStorage.setItem('weekMenu', JSON.stringify(this.weekMenu));
    }

    showMealPlanModal() {
        const modal = document.getElementById('mealPlanModal');
        if (modal) {
            this.renderMealPlanCalendar();
            modal.style.display = 'flex';
        }
    }

    hideMealPlanModal() {
        const modal = document.getElementById('mealPlanModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    renderMealPlanCalendar() {
        const calendar = document.querySelector('.meal-planning-calendar');
        if (!calendar) return;

        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const meals = ['breakfast', 'lunch', 'dinner'];

        calendar.innerHTML = days.map(day => `
            <div class="day-slot" data-day="${day}">
                <h4>${day.charAt(0).toUpperCase() + day.slice(1)}</h4>
                ${meals.map(meal => `
                    <div class="meal-slot" data-meal="${meal}">
                        <span class="meal-label">${meal.charAt(0).toUpperCase() + meal.slice(1)}</span>
                        <div class="meal-recipe" data-day="${day}" data-meal="${meal}">
                            ${this.weekMenu[`${day}-${meal}`] ? 
                                this.renderMealPlanRecipe(this.weekMenu[`${day}-${meal}`]) : 
                                '<i class="fas fa-plus"></i> Add Recipe'
                            }
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');

        // Add click handlers for meal slots
        calendar.querySelectorAll('.meal-recipe').forEach(slot => {
            slot.addEventListener('click', () => {
                const day = slot.dataset.day;
                const meal = slot.dataset.meal;
                this.showRecipeSelector(day, meal);
            });
        });
    }

    renderMealPlanRecipe(recipe) {
        return `
            <div class="planned-recipe">
                <img src="${recipe.image || ''}" alt="${recipe.name}" onerror="this.style.display='none'">
                <span class="recipe-name">${recipe.name}</span>
                <button class="remove-from-plan" onclick="event.stopPropagation()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    }

    showRecipeSelector(day, meal) {
        // Create a simple selector modal
        const recipes = this.favoriteRecipes;
        if (recipes.length === 0) {
            this.showMessage('Add some recipes to favorites first!');
            return;
        }

        const selector = document.createElement('div');
        selector.className = 'recipe-selector-modal';
        selector.innerHTML = `
            <div class="selector-content">
                <h3>Select Recipe for ${day.charAt(0).toUpperCase() + day.slice(1)} ${meal.charAt(0).toUpperCase() + meal.slice(1)}</h3>
                <div class="recipe-selector-grid">
                    ${recipes.map(recipe => `
                        <div class="selector-recipe-card" data-recipe-id="${recipe.id}">
                            <img src="${recipe.image || ''}" alt="${recipe.name}" onerror="this.style.display='none'">
                            <h4>${recipe.name}</h4>
                            <p>${this.formatTime(recipe.prepTime + recipe.cookTime)}</p>
                        </div>
                    `).join('')}
                </div>
                <button class="btn-secondary close-selector">Cancel</button>
            </div>
        `;

        document.body.appendChild(selector);

        // Add event handlers
        selector.querySelector('.close-selector').addEventListener('click', () => {
            selector.remove();
        });

        selector.querySelectorAll('.selector-recipe-card').forEach(card => {
            card.addEventListener('click', () => {
                const recipeId = parseInt(card.dataset.recipeId);
                const recipe = this.allRecipes.find(r => r.id === recipeId);
                if (recipe) {
                    this.addToMealPlan(day, meal, recipe);
                }
                selector.remove();
            });
        });

        // Close on outside click
        selector.addEventListener('click', (e) => {
            if (e.target === selector) {
                selector.remove();
            }
        });
    }

    addToMealPlan(day, meal, recipe) {
        this.weekMenu[`${day}-${meal}`] = recipe;
        this.renderMealPlanCalendar();
        this.showMessage(`${recipe.name} added to ${day} ${meal}`);
    }

    saveMealPlan() {
        this.saveWeekMenuToStorage();
        this.renderWeekMenu();
        
        const weekMenuSection = document.getElementById('weekMenu');
        if (weekMenuSection) {
            weekMenuSection.style.display = 'block';
        }
        
        this.hideMealPlanModal();
        this.showMessage('Meal plan saved successfully!');
    }

    clearMealPlan() {
        if (confirm('Are you sure you want to clear your entire meal plan?')) {
            this.weekMenu = {};
            this.renderMealPlanCalendar();
        }
    }

    renderWeekMenu() {
        const weekMenuGrid = document.getElementById('weekMenuGrid');
        if (!weekMenuGrid) return;

        const plannedMeals = Object.entries(this.weekMenu);
        
        if (plannedMeals.length === 0) {
            weekMenuGrid.innerHTML = '<p>No meals planned yet.</p>';
            return;
        }

        weekMenuGrid.innerHTML = plannedMeals.map(([key, recipe]) => {
            const [day, meal] = key.split('-');
            return `
                <div class="week-menu-item">
                    <div class="menu-item-header">
                        <span class="day">${day.charAt(0).toUpperCase() + day.slice(1)}</span>
                        <span class="meal">${meal.charAt(0).toUpperCase() + meal.slice(1)}</span>
                    </div>
                    <div class="menu-item-recipe">
                        <img src="${recipe.image || ''}" alt="${recipe.name}" onerror="this.style.display='none'">
                        <h4>${recipe.name}</h4>
                        <p>${this.formatTime(recipe.prepTime + recipe.cookTime)}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    showMealPlanSelector(recipeId) {
        const recipe = this.allRecipes.find(r => r.id === recipeId);
        if (!recipe) return;

        // Simple prompt for demo - in a real app, this would be a proper modal
        const day = prompt('Which day? (monday, tuesday, etc.)');
        const meal = prompt('Which meal? (breakfast, lunch, dinner)');
        
        if (day && meal) {
            this.addToMealPlan(day.toLowerCase(), meal.toLowerCase(), recipe);
        }
    }

    showMessage(message) {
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

    getCuisineName(cuisineId) {
        const cuisine = RECIPE_CATEGORIES.cuisine.find(c => c.id === cuisineId);
        return cuisine ? cuisine.name : cuisineId;
    }

    formatDate(date) {
        if (!date) return 'Recently';
        const d = new Date(date);
        const now = new Date();
        const diffTime = Math.abs(now - d);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return 'A while ago';
    }
}

// Initialize favorites manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on favorites page
    if (document.getElementById('favoritesGrid')) {
        window.favoritesManager = new FavoritesManager();
    }
});
