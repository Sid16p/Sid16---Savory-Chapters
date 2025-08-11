// Recipe listing and filtering functionality for Savory Chapters

class RecipeManager {
    constructor() {
        this.currentFilters = this.parseURLFilters();
        this.currentSort = 'newest';
        this.currentView = 'grid';
        this.currentPage = 1;
        this.recipesPerPage = 12;
        this.allRecipes = [];
        this.filteredRecipes = [];
        
        this.init();
    }

    init() {
        this.loadRecipes();
        this.initializeFilters();
        this.initializeSort();
        this.initializeViewToggle();
        this.bindEvents();
        this.applyFiltersAndRender();
    }

    loadRecipes() {
        // Combine sample recipes with user-submitted recipes
        const userRecipes = StorageUtils.getUserRecipes();
        this.allRecipes = [...SAMPLE_RECIPES, ...userRecipes];
    }

    parseURLFilters() {
        const urlParams = new URLSearchParams(window.location.search);
        const filters = {};
        
        if (urlParams.get('search')) filters.search = urlParams.get('search');
        if (urlParams.get('cuisine')) filters.cuisine = urlParams.get('cuisine');
        if (urlParams.get('difficulty')) filters.difficulty = urlParams.get('difficulty');
        if (urlParams.get('maxTime')) filters.maxTime = parseInt(urlParams.get('maxTime'));
        if (urlParams.get('tags')) filters.tags = [urlParams.get('tags')];
        
        return filters;
    }

    initializeFilters() {
        // Set initial filter values from URL
        if (this.currentFilters.search) {
            const searchInputs = document.querySelectorAll('input[type="text"]');
            searchInputs.forEach(input => {
                if (input.placeholder.toLowerCase().includes('search')) {
                    input.value = this.currentFilters.search;
                }
            });
        }

        // Set select values
        this.setSelectValue('cuisineFilter', this.currentFilters.cuisine);
        this.setSelectValue('difficultyFilter', this.currentFilters.difficulty);
        
        if (this.currentFilters.maxTime) {
            const timeFilter = document.getElementById('timeFilter');
            if (timeFilter) {
                let timeValue = '';
                if (this.currentFilters.maxTime <= 15) timeValue = '0-15';
                else if (this.currentFilters.maxTime <= 30) timeValue = '15-30';
                else if (this.currentFilters.maxTime <= 60) timeValue = '30-60';
                else timeValue = '60+';
                
                timeFilter.value = timeValue;
            }
        }

        // Update active filters display
        this.updateActiveFiltersDisplay();
    }

    setSelectValue(selectId, value) {
        const select = document.getElementById(selectId);
        if (select && value) {
            select.value = value;
        }
    }

    initializeSort() {
        const sortFilter = document.getElementById('sortFilter');
        if (sortFilter) {
            sortFilter.value = this.currentSort;
        }
    }

    initializeViewToggle() {
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            if (btn.dataset.view === this.currentView) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Apply initial view class
        const recipeGrid = document.getElementById('recipeGrid');
        if (recipeGrid) {
            recipeGrid.className = `recipe-grid ${this.currentView}-view`;
        }
    }

    bindEvents() {
        // Filter change events
        const cuisineFilter = document.getElementById('cuisineFilter');
        const difficultyFilter = document.getElementById('difficultyFilter');
        const timeFilter = document.getElementById('timeFilter');
        const sortFilter = document.getElementById('sortFilter');
        const clearFiltersBtn = document.getElementById('clearFilters');
        const clearFiltersEmptyBtn = document.getElementById('clearFiltersEmpty');

        if (cuisineFilter) {
            cuisineFilter.addEventListener('change', () => this.handleFilterChange());
        }

        if (difficultyFilter) {
            difficultyFilter.addEventListener('change', () => this.handleFilterChange());
        }

        if (timeFilter) {
            timeFilter.addEventListener('change', () => this.handleFilterChange());
        }

        if (sortFilter) {
            sortFilter.addEventListener('change', () => this.handleSortChange());
        }

        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => this.clearAllFilters());
        }

        if (clearFiltersEmptyBtn) {
            clearFiltersEmptyBtn.addEventListener('click', () => this.clearAllFilters());
        }

        // View toggle events
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => this.handleViewChange(btn.dataset.view));
        });

        // Mobile filter toggle
        const mobileFilterToggle = document.getElementById('mobileFilterToggle');
        if (mobileFilterToggle) {
            mobileFilterToggle.addEventListener('click', () => {
                const filterControls = document.querySelector('.filter-controls');
                if (filterControls) {
                    filterControls.classList.toggle('mobile-visible');
                }
            });
        }

        // Search functionality
        this.initializeSearch();

        // Window resize handler for responsive behavior
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    initializeSearch() {
        // Add search input if it doesn't exist in filters
        const searchInput = this.createSearchInput();
        if (searchInput) {
            let searchTimeout;
            
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.currentFilters.search = e.target.value.trim();
                    this.applyFiltersAndRender();
                }, 300);
            });
        }
    }

    createSearchInput() {
        // Check if search input already exists
        let searchInput = document.querySelector('.recipe-search-input');
        if (searchInput) return searchInput;

        // Create search input and add it to filter controls
        const filterControls = document.querySelector('.filter-controls');
        if (filterControls) {
            const searchGroup = document.createElement('div');
            searchGroup.className = 'filter-group search-group';
            searchGroup.innerHTML = `
                <label for="recipeSearch">Search:</label>
                <input type="text" id="recipeSearch" class="recipe-search-input" 
                       placeholder="Search recipes, ingredients..." 
                       value="${this.currentFilters.search || ''}">
            `;
            
            // Insert at the beginning
            filterControls.insertBefore(searchGroup, filterControls.firstChild);
            
            return searchGroup.querySelector('input');
        }
        
        return null;
    }

    handleFilterChange() {
        // Update current filters based on form values
        this.updateFiltersFromForm();
        this.currentPage = 1; // Reset to first page
        this.applyFiltersAndRender();
        this.updateURL();
    }

    updateFiltersFromForm() {
        const cuisineFilter = document.getElementById('cuisineFilter');
        const difficultyFilter = document.getElementById('difficultyFilter');
        const timeFilter = document.getElementById('timeFilter');
        const searchInput = document.querySelector('.recipe-search-input');

        this.currentFilters = {};

        if (searchInput && searchInput.value.trim()) {
            this.currentFilters.search = searchInput.value.trim();
        }

        if (cuisineFilter && cuisineFilter.value) {
            this.currentFilters.cuisine = cuisineFilter.value;
        }

        if (difficultyFilter && difficultyFilter.value) {
            this.currentFilters.difficulty = difficultyFilter.value;
        }

        if (timeFilter && timeFilter.value) {
            const timeValue = timeFilter.value;
            if (timeValue === '0-15') this.currentFilters.maxTime = 15;
            else if (timeValue === '15-30') this.currentFilters.maxTime = 30;
            else if (timeValue === '30-60') this.currentFilters.maxTime = 60;
            else if (timeValue === '60+') this.currentFilters.maxTime = 999;
        }
    }

    handleSortChange() {
        const sortFilter = document.getElementById('sortFilter');
        if (sortFilter) {
            this.currentSort = sortFilter.value;
            this.applyFiltersAndRender();
        }
    }

    handleViewChange(view) {
        this.currentView = view;
        
        // Update button states
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            if (btn.dataset.view === view) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update grid class
        const recipeGrid = document.getElementById('recipeGrid');
        if (recipeGrid) {
            recipeGrid.className = `recipe-grid ${view}-view`;
        }

        // Save preference
        StorageUtils.saveUserSettings({ preferredView: view });
    }

    clearAllFilters() {
        this.currentFilters = {};
        this.currentPage = 1;

        // Reset form controls
        const filterSelects = document.querySelectorAll('.filter-controls select');
        filterSelects.forEach(select => select.value = '');
        
        const searchInput = document.querySelector('.recipe-search-input');
        if (searchInput) searchInput.value = '';

        this.applyFiltersAndRender();
        this.updateURL();
    }

    applyFiltersAndRender() {
        this.showLoading();
        
        // Apply filters
        this.filteredRecipes = DataUtils.filterRecipes(this.currentFilters);
        
        // Apply sorting
        this.filteredRecipes = DataUtils.sortRecipes(this.filteredRecipes, this.currentSort);
        
        // Update UI
        setTimeout(() => {
            this.renderRecipes();
            this.updateActiveFiltersDisplay();
            this.updateResultsCount();
            this.renderPagination();
            this.hideLoading();
        }, 300); // Small delay for better UX
    }

    showLoading() {
        const loadingState = document.getElementById('loadingState');
        const recipeGrid = document.getElementById('recipeGrid');
        const emptyState = document.getElementById('emptyState');
        
        if (loadingState) loadingState.style.display = 'block';
        if (recipeGrid) recipeGrid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'none';
    }

    hideLoading() {
        const loadingState = document.getElementById('loadingState');
        if (loadingState) loadingState.style.display = 'none';
    }

    renderRecipes() {
        const recipeGrid = document.getElementById('recipeGrid');
        const emptyState = document.getElementById('emptyState');
        
        if (!recipeGrid) return;

        if (this.filteredRecipes.length === 0) {
            recipeGrid.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
            return;
        }

        if (emptyState) emptyState.style.display = 'none';
        recipeGrid.style.display = 'grid';

        // Calculate pagination
        const startIndex = (this.currentPage - 1) * this.recipesPerPage;
        const endIndex = startIndex + this.recipesPerPage;
        const recipesToShow = this.filteredRecipes.slice(startIndex, endIndex);

        // Render recipe cards
        recipeGrid.innerHTML = recipesToShow.map(recipe => this.createRecipeCard(recipe)).join('');

        // Add animation classes
        const cards = recipeGrid.querySelectorAll('.recipe-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in');
            }, index * 50);
        });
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
                                data-recipe-id="${recipe.id}" 
                                title="${isFavorited ? 'Remove from favorites' : 'Add to favorites'}">
                            <i class="fas fa-heart"></i>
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
                    <div class="recipe-rating">
                        <div class="rating">
                            <div class="stars">
                                ${this.generateStars(recipe.rating)}
                            </div>
                            <span class="rating-text">${recipe.rating} (${recipe.reviews} reviews)</span>
                        </div>
                    </div>
                    ${recipe.tags && recipe.tags.length > 0 ? `
                        <div class="tags">
                            ${recipe.tags.slice(0, 3).map(tag => `<span class="tag ${tag}">${tag}</span>`).join('')}
                        </div>
                    ` : ''}
                    <div class="recipe-footer">
                        <span class="recipe-cuisine">${this.getCuisineName(recipe.cuisine)}</span>
                        <span class="recipe-date">Added ${this.formatDate(recipe.dateAdded)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    updateActiveFiltersDisplay() {
        const activeFilters = document.getElementById('activeFilters');
        if (!activeFilters) return;

        const filterTags = [];
        
        if (this.currentFilters.search) {
            filterTags.push(`Search: "${this.currentFilters.search}"`);
        }
        
        if (this.currentFilters.cuisine) {
            const cuisineName = this.getCuisineName(this.currentFilters.cuisine);
            filterTags.push(`Cuisine: ${cuisineName}`);
        }
        
        if (this.currentFilters.difficulty) {
            filterTags.push(`Difficulty: ${this.currentFilters.difficulty}`);
        }
        
        if (this.currentFilters.maxTime) {
            let timeText = '';
            if (this.currentFilters.maxTime <= 15) timeText = 'Under 15 minutes';
            else if (this.currentFilters.maxTime <= 30) timeText = '15-30 minutes';
            else if (this.currentFilters.maxTime <= 60) timeText = '30-60 minutes';
            else timeText = 'Over 1 hour';
            
            filterTags.push(`Time: ${timeText}`);
        }

        if (filterTags.length > 0) {
            activeFilters.innerHTML = `
                <div class="active-filter-tags">
                    ${filterTags.map(tag => `
                        <span class="active-filter-tag">
                            ${tag}
                            <button class="remove-filter" data-filter="${tag.split(':')[0].toLowerCase()}">
                                <i class="fas fa-times"></i>
                            </button>
                        </span>
                    `).join('')}
                </div>
            `;

            // Add remove filter handlers
            activeFilters.querySelectorAll('.remove-filter').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.removeFilter(btn.dataset.filter);
                });
            });
        } else {
            activeFilters.innerHTML = '';
        }
    }

    removeFilter(filterType) {
        switch (filterType) {
            case 'search':
                delete this.currentFilters.search;
                const searchInput = document.querySelector('.recipe-search-input');
                if (searchInput) searchInput.value = '';
                break;
            case 'cuisine':
                delete this.currentFilters.cuisine;
                this.setSelectValue('cuisineFilter', '');
                break;
            case 'difficulty':
                delete this.currentFilters.difficulty;
                this.setSelectValue('difficultyFilter', '');
                break;
            case 'time':
                delete this.currentFilters.maxTime;
                this.setSelectValue('timeFilter', '');
                break;
        }

        this.currentPage = 1;
        this.applyFiltersAndRender();
        this.updateURL();
    }

    updateResultsCount() {
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            const total = this.filteredRecipes.length;
            const start = (this.currentPage - 1) * this.recipesPerPage + 1;
            const end = Math.min(start + this.recipesPerPage - 1, total);
            
            if (total === 0) {
                resultsCount.textContent = 'No recipes found';
            } else if (total <= this.recipesPerPage) {
                resultsCount.textContent = `Showing all ${total} recipes`;
            } else {
                resultsCount.textContent = `Showing ${start}-${end} of ${total} recipes`;
            }
        }
    }

    renderPagination() {
        const pagination = document.getElementById('pagination');
        if (!pagination) return;

        const totalPages = Math.ceil(this.filteredRecipes.length / this.recipesPerPage);
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }

        let paginationHTML = '';
        
        // Previous button
        paginationHTML += `
            <button class="page-btn ${this.currentPage === 1 ? 'disabled' : ''}" 
                    data-page="${this.currentPage - 1}" 
                    ${this.currentPage === 1 ? 'disabled' : ''}>
                <i class="fas fa-chevron-left"></i>
            </button>
        `;

        // Page numbers
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, this.currentPage + 2);

        if (startPage > 1) {
            paginationHTML += `<button class="page-btn" data-page="1">1</button>`;
            if (startPage > 2) {
                paginationHTML += `<span class="pagination-dots">...</span>`;
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <button class="page-btn ${i === this.currentPage ? 'active' : ''}" 
                        data-page="${i}">
                    ${i}
                </button>
            `;
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                paginationHTML += `<span class="pagination-dots">...</span>`;
            }
            paginationHTML += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
        }

        // Next button
        paginationHTML += `
            <button class="page-btn ${this.currentPage === totalPages ? 'disabled' : ''}" 
                    data-page="${this.currentPage + 1}" 
                    ${this.currentPage === totalPages ? 'disabled' : ''}>
                <i class="fas fa-chevron-right"></i>
            </button>
        `;

        pagination.innerHTML = paginationHTML;

        // Add click handlers
        pagination.querySelectorAll('.page-btn:not(.disabled)').forEach(btn => {
            btn.addEventListener('click', () => {
                const page = parseInt(btn.dataset.page);
                if (page && page !== this.currentPage) {
                    this.currentPage = page;
                    this.applyFiltersAndRender();
                    
                    // Scroll to top of recipe grid
                    const recipeGrid = document.getElementById('recipeGrid');
                    if (recipeGrid) {
                        recipeGrid.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }

    updateURL() {
        const params = new URLSearchParams();
        
        if (this.currentFilters.search) params.set('search', this.currentFilters.search);
        if (this.currentFilters.cuisine) params.set('cuisine', this.currentFilters.cuisine);
        if (this.currentFilters.difficulty) params.set('difficulty', this.currentFilters.difficulty);
        if (this.currentFilters.maxTime) params.set('maxTime', this.currentFilters.maxTime.toString());
        if (this.currentSort !== 'newest') params.set('sort', this.currentSort);
        if (this.currentPage > 1) params.set('page', this.currentPage.toString());

        const newURL = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
        window.history.replaceState({}, '', newURL);
    }

    handleResize() {
        // Adjust recipes per page based on screen size
        const oldPerPage = this.recipesPerPage;
        
        if (window.innerWidth < 576) {
            this.recipesPerPage = 6;
        } else if (window.innerWidth < 992) {
            this.recipesPerPage = 9;
        } else {
            this.recipesPerPage = 12;
        }

        // Re-render if per page changed
        if (oldPerPage !== this.recipesPerPage) {
            this.currentPage = 1;
            this.renderRecipes();
            this.renderPagination();
            this.updateResultsCount();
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
        if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
        return `${Math.floor(diffDays / 365)} years ago`;
    }
}

// Initialize recipe manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on recipe listing pages
    if (document.getElementById('recipeGrid')) {
        window.recipeManager = new RecipeManager();
    }
});
