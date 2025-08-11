// Main JavaScript file for Savory Chapters website
// Handles global functionality like navigation, theme toggle, search, and common interactions

class SavoryChapters {
    constructor() {
        this.init();
        this.bindEvents();
        this.loadUserState();
        this.initializeHomePage();
    }

    init() {
        // Initialize theme
        this.initializeTheme();
        
        // Initialize navigation
        this.initializeNavigation();
        
        // Initialize search functionality
        this.initializeSearch();
        
        // Initialize quiz modal
        this.initializeQuizModal();
        
        // Initialize newsletter
        this.initializeNewsletter();
        
        // Update recipe count
        this.updateRecipeCount();
    }

    bindEvents() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const navMenu = document.getElementById('navMenu');
        if (mobileMenuToggle && navMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileMenuToggle.classList.toggle('active');
            });
        }

        // Mobile search toggle
        const searchToggle = document.getElementById('searchToggle');
        const mobileSearch = document.getElementById('mobileSearch');
        if (searchToggle && mobileSearch) {
            searchToggle.addEventListener('click', () => {
                mobileSearch.classList.toggle('active');
                if (mobileSearch.classList.contains('active')) {
                    document.getElementById('mobileSearchInput')?.focus();
                }
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar') && navMenu?.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle?.classList.remove('active');
            }
        });

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 991) {
                navMenu?.classList.remove('active');
                mobileMenuToggle?.classList.remove('active');
                mobileSearch?.classList.remove('active');
            }
        });
    }

    initializeTheme() {
        const savedTheme = StorageUtils.getTheme();
        this.setTheme(savedTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }

    setTheme(theme) {
        StorageUtils.setTheme(theme);
        document.documentElement.setAttribute('data-theme', theme);
    }

    initializeNavigation() {
        // Update navigation based on login status
        this.updateNavigationState();
    }

    updateNavigationState() {
        const userProfile = StorageUtils.getUserProfile();
        const loginBtn = document.getElementById('loginBtn');
        const profileBtn = document.getElementById('profileBtn');

        if (userProfile) {
            // User is logged in
            if (loginBtn) loginBtn.style.display = 'none';
            if (profileBtn) {
                profileBtn.style.display = 'flex';
                profileBtn.title = `Welcome, ${userProfile.firstName}`;
            }
        } else {
            // User is not logged in
            if (loginBtn) loginBtn.style.display = 'flex';
            if (profileBtn) profileBtn.style.display = 'none';
        }
    }

    initializeSearch() {
        // Hero search functionality
        const heroSearchInput = document.getElementById('heroSearchInput');
        const heroSearchBtn = document.getElementById('heroSearchBtn');
        const searchSuggestions = document.getElementById('searchSuggestions');

        if (heroSearchInput && searchSuggestions) {
            let searchTimeout;

            heroSearchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                const query = e.target.value.trim();

                if (query.length < 2) {
                    searchSuggestions.style.display = 'none';
                    return;
                }

                searchTimeout = setTimeout(() => {
                    const suggestions = DataUtils.getSearchSuggestions(query);
                    this.displaySearchSuggestions(suggestions, searchSuggestions);
                }, 300);
            });

            // Handle search submission
            const performSearch = () => {
                const query = heroSearchInput.value.trim();
                if (query) {
                    StorageUtils.addToSearchHistory(query);
                    window.location.href = `recipes.html?search=${encodeURIComponent(query)}`;
                }
            };

            if (heroSearchBtn) {
                heroSearchBtn.addEventListener('click', performSearch);
            }

            heroSearchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });

            // Hide suggestions when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.hero-search')) {
                    searchSuggestions.style.display = 'none';
                }
            });
        }

        // Mobile search functionality
        const mobileSearchInput = document.getElementById('mobileSearchInput');
        if (mobileSearchInput) {
            mobileSearchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = e.target.value.trim();
                    if (query) {
                        StorageUtils.addToSearchHistory(query);
                        window.location.href = `recipes.html?search=${encodeURIComponent(query)}`;
                    }
                }
            });
        }
    }

    displaySearchSuggestions(suggestions, container) {
        if (suggestions.length === 0) {
            container.style.display = 'none';
            return;
        }

        container.innerHTML = suggestions.map(suggestion => `
            <div class="suggestion-item" data-suggestion="${suggestion}">
                <i class="fas fa-search"></i>
                ${suggestion}
            </div>
        `).join('');

        // Add click handlers
        container.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                const suggestion = item.dataset.suggestion;
                StorageUtils.addToSearchHistory(suggestion);
                window.location.href = `recipes.html?search=${encodeURIComponent(suggestion)}`;
            });
        });

        container.style.display = 'block';
    }

    initializeHomePage() {
        // Only initialize home page features if we're on the home page
        if (!document.querySelector('.hero')) return;

        this.loadFeaturedRecipes();
        this.loadRecipeOfDay();
        this.loadTrendingRecipes();
        this.initializeInteractiveFeatures();
        this.initializeQuickFilters();
    }

    loadFeaturedRecipes() {
        const carousel = document.getElementById('featuredCarousel');
        if (!carousel) return;

        const featuredRecipes = DataUtils.getFeaturedRecipes(6);
        carousel.innerHTML = featuredRecipes.map(recipe => this.createRecipeCard(recipe, 'featured')).join('');

        // Initialize carousel functionality
        this.initializeCarousel();
    }

    loadRecipeOfDay() {
        const container = document.getElementById('recipeOfDay');
        if (!container) return;

        // Get a random high-rated recipe for recipe of the day
        const highRatedRecipes = DataUtils.filterRecipes({}).filter(recipe => recipe.rating >= 4.5);
        const recipeOfDay = highRatedRecipes[Math.floor(Math.random() * highRatedRecipes.length)];

        if (recipeOfDay) {
            container.innerHTML = `
                <div class="featured-recipe-image">
                    ${recipeOfDay.image ? 
                        `<img src="${recipeOfDay.image}" alt="${recipeOfDay.name}">` : 
                        `<i class="fas fa-utensils recipe-image-placeholder"></i>`
                    }
                </div>
                <div class="featured-recipe-content">
                    <h3>${recipeOfDay.name}</h3>
                    <p>${recipeOfDay.description}</p>
                    <div class="recipe-meta">
                        <div class="meta-item">
                            <i class="fas fa-clock"></i>
                            ${DataUtils.formatTime(recipeOfDay.prepTime + recipeOfDay.cookTime)}
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-users"></i>
                            ${recipeOfDay.servings} servings
                        </div>
                        <div class="rating">
                            <div class="stars">
                                ${this.generateStars(recipeOfDay.rating)}
                            </div>
                            <span class="rating-text">${recipeOfDay.rating}</span>
                        </div>
                    </div>
                    <a href="recipe-detail.html?id=${recipeOfDay.id}" class="btn-primary">
                        <i class="fas fa-arrow-right"></i> Try Now
                    </a>
                </div>
            `;
        }
    }

    loadTrendingRecipes() {
        const grid = document.getElementById('trendingGrid');
        if (!grid) return;

        const trendingRecipes = DataUtils.getTrendingRecipes(8);
        grid.innerHTML = trendingRecipes.map(recipe => this.createRecipeCard(recipe)).join('');
    }

    initializeCarousel() {
        const carousel = document.getElementById('featuredCarousel');
        const prevBtn = document.getElementById('featuredPrev');
        const nextBtn = document.getElementById('featuredNext');

        if (!carousel || !prevBtn || !nextBtn) return;

        let currentIndex = 0;
        const cards = carousel.querySelectorAll('.recipe-card');
        const cardWidth = cards.length > 0 ? cards[0].offsetWidth + 24 : 0; // 24px for gap
        const visibleCards = Math.floor(carousel.parentElement.offsetWidth / cardWidth);
        const maxIndex = Math.max(0, cards.length - visibleCards);

        const updateCarousel = () => {
            carousel.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= maxIndex;
        };

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        nextBtn.addEventListener('click', () => {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        // Initialize carousel state
        updateCarousel();

        // Handle window resize
        window.addEventListener('resize', () => {
            const newVisibleCards = Math.floor(carousel.parentElement.offsetWidth / cardWidth);
            const newMaxIndex = Math.max(0, cards.length - newVisibleCards);
            if (currentIndex > newMaxIndex) {
                currentIndex = newMaxIndex;
            }
            updateCarousel();
        });
    }

    initializeInteractiveFeatures() {
        // Surprise Me button
        const surpriseBtn = document.getElementById('surpriseBtn');
        if (surpriseBtn) {
            surpriseBtn.addEventListener('click', () => {
                const randomRecipe = DataUtils.getRandomRecipe();
                window.location.href = `recipe-detail.html?id=${randomRecipe.id}`;
            });
        }

        // Quiz button
        const quizBtn = document.getElementById('quizBtn');
        if (quizBtn) {
            quizBtn.addEventListener('click', () => {
                this.showQuizModal();
            });
        }
    }

    initializeQuickFilters() {
        const filterCards = document.querySelectorAll('.filter-card');
        filterCards.forEach(card => {
            card.addEventListener('click', () => {
                const filter = card.dataset.filter;
                let url = 'recipes.html?';
                
                switch (filter) {
                    case 'italian':
                    case 'indian':
                    case 'chinese':
                    case 'mexican':
                        url += `cuisine=${filter}`;
                        break;
                    case 'vegan':
                        url += `tags=vegan`;
                        break;
                    case 'desserts':
                        url += `tags=dessert`;
                        break;
                    case 'quick':
                        url += `maxTime=15`;
                        break;
                    case 'healthy':
                        url += `tags=healthy`;
                        break;
                }
                
                window.location.href = url;
            });
        });
    }

    initializeQuizModal() {
        // Quiz modal elements will be handled by showQuizModal method
    }

    showQuizModal() {
        const modal = document.getElementById('quizModal');
        if (!modal) return;

        this.currentQuizAnswers = [];
        this.currentQuestionIndex = 0;
        this.showQuizQuestion();
        modal.style.display = 'flex';

        // Close button
        const closeBtn = document.getElementById('closeQuiz');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
    }

    showQuizQuestion() {
        const modal = document.getElementById('quizModal');
        const quizBody = document.getElementById('quizBody');
        if (!modal || !quizBody) return;

        const question = QUIZ_QUESTIONS[this.currentQuestionIndex];
        if (!question) {
            this.showQuizResults();
            return;
        }

        quizBody.innerHTML = `
            <div class="quiz-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(this.currentQuestionIndex / QUIZ_QUESTIONS.length) * 100}%"></div>
                </div>
                <span class="progress-text">Question ${this.currentQuestionIndex + 1} of ${QUIZ_QUESTIONS.length}</span>
            </div>
            <div class="quiz-question">
                <h4>${question.question}</h4>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" data-option="${index}">
                            ${option.text}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        // Add option click handlers
        quizBody.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', () => {
                const optionIndex = parseInt(option.dataset.option);
                this.selectQuizAnswer(question.options[optionIndex]);
            });
        });
    }

    selectQuizAnswer(answer) {
        this.currentQuizAnswers.push(answer);
        this.currentQuestionIndex++;
        
        setTimeout(() => {
            this.showQuizQuestion();
        }, 300);
    }

    showQuizResults() {
        const quizBody = document.getElementById('quizBody');
        if (!quizBody) return;

        const suggestions = DataUtils.getQuizSuggestions(this.currentQuizAnswers);

        quizBody.innerHTML = `
            <div class="quiz-results">
                <div class="result-header">
                    <i class="fas fa-magic"></i>
                    <h4>Perfect! Here are your personalized suggestions:</h4>
                </div>
                <div class="suggested-recipes">
                    ${suggestions.map(recipe => `
                        <div class="suggested-recipe" data-recipe-id="${recipe.id}">
                            <div class="suggestion-image">
                                ${recipe.image ? 
                                    `<img src="${recipe.image}" alt="${recipe.name}">` : 
                                    `<i class="fas fa-utensils"></i>`
                                }
                            </div>
                            <div class="suggestion-content">
                                <h5>${recipe.name}</h5>
                                <p>${recipe.description}</p>
                                <div class="suggestion-meta">
                                    <span><i class="fas fa-clock"></i> ${DataUtils.formatTime(recipe.prepTime + recipe.cookTime)}</span>
                                    <span><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                                    <div class="rating">
                                        ${this.generateStars(recipe.rating)}
                                        <span>${recipe.rating}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-actions">
                    <button class="btn-secondary" id="retakeQuiz">Take Quiz Again</button>
                    <button class="btn-primary" id="viewAllSuggestions">View All Recipes</button>
                </div>
            </div>
        `;

        // Add click handlers
        quizBody.querySelectorAll('.suggested-recipe').forEach(recipe => {
            recipe.addEventListener('click', () => {
                const recipeId = recipe.dataset.recipeId;
                window.location.href = `recipe-detail.html?id=${recipeId}`;
            });
        });

        const retakeBtn = document.getElementById('retakeQuiz');
        if (retakeBtn) {
            retakeBtn.addEventListener('click', () => {
                this.currentQuizAnswers = [];
                this.currentQuestionIndex = 0;
                this.showQuizQuestion();
            });
        }

        const viewAllBtn = document.getElementById('viewAllSuggestions');
        if (viewAllBtn) {
            viewAllBtn.addEventListener('click', () => {
                document.getElementById('quizModal').style.display = 'none';
                window.location.href = 'recipes.html';
            });
        }
    }

    initializeNewsletter() {
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                if (emailInput && emailInput.value.trim()) {
                    const email = emailInput.value.trim();
                    
                    // Save to localStorage
                    const newsletters = JSON.parse(localStorage.getItem('newsletters') || '[]');
                    if (!newsletters.find(n => n.email === email)) {
                        newsletters.push({
                            email: email,
                            subscribed: true,
                            date: new Date().toISOString()
                        });
                        localStorage.setItem('newsletters', JSON.stringify(newsletters));
                        
                        this.showSuccessMessage('Thank you for subscribing! You\'ll receive our weekly newsletter soon.');
                        emailInput.value = '';
                    } else {
                        this.showSuccessMessage('You\'re already subscribed to our newsletter!');
                    }
                }
            });
        }
    }

    createRecipeCard(recipe, variant = 'default') {
        const isFavorited = StorageUtils.isFavorite(recipe.id);
        
        return `
            <div class="recipe-card ${variant === 'featured' ? 'featured' : ''}" data-recipe-id="${recipe.id}">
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
                    <div class="recipe-rating">
                        <div class="rating">
                            <div class="stars">
                                ${this.generateStars(recipe.rating)}
                            </div>
                            <span class="rating-text">${recipe.rating} (${recipe.reviews})</span>
                        </div>
                    </div>
                    ${recipe.tags.length > 0 ? `
                        <div class="tags">
                            ${recipe.tags.slice(0, 3).map(tag => `<span class="tag ${tag}">${tag}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const totalStars = 5;
        
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star star filled"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt star filled"></i>';
        }
        
        const remainingStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < remainingStars; i++) {
            stars += '<i class="fas fa-star star"></i>';
        }
        
        return stars;
    }

    updateRecipeCount() {
        const totalRecipesElement = document.getElementById('totalRecipes');
        if (totalRecipesElement) {
            const userRecipes = StorageUtils.getUserRecipes();
            const totalCount = SAMPLE_RECIPES.length + userRecipes.length;
            this.animateCounter(totalRecipesElement, totalCount);
        }
    }

    animateCounter(element, targetValue) {
        let currentValue = 0;
        const increment = targetValue / 50;
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(timer);
            }
            element.textContent = Math.floor(currentValue);
        }, 30);
    }

    showSuccessMessage(message) {
        // Create or update success message
        let successMessage = document.getElementById('successMessage');
        if (!successMessage) {
            successMessage = document.createElement('div');
            successMessage.id = 'successMessage';
            successMessage.className = 'success-message';
            document.body.appendChild(successMessage);
        }

        successMessage.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <p>${message}</p>
            </div>
        `;

        successMessage.style.display = 'block';

        // Auto hide after 3 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    }

    loadUserState() {
        // Update navigation based on user login state
        this.updateNavigationState();
    }
}

// Global event handlers for recipe cards (used across multiple pages)
document.addEventListener('click', (e) => {
    // Handle recipe card clicks
    if (e.target.closest('.recipe-card') && !e.target.closest('.recipe-actions')) {
        const recipeCard = e.target.closest('.recipe-card');
        const recipeId = recipeCard.dataset.recipeId;
        if (recipeId) {
            window.location.href = `recipe-detail.html?id=${recipeId}`;
        }
    }

    // Handle favorite button clicks
    if (e.target.closest('.favorite-btn')) {
        e.preventDefault();
        e.stopPropagation();
        
        const btn = e.target.closest('.favorite-btn');
        const recipeId = parseInt(btn.dataset.recipeId);
        
        if (StorageUtils.isFavorite(recipeId)) {
            StorageUtils.removeFromFavorites(recipeId);
            btn.classList.remove('favorited');
            btn.title = 'Add to favorites';
        } else {
            StorageUtils.addToFavorites(recipeId);
            btn.classList.add('favorited');
            btn.title = 'Remove from favorites';
        }
    }

    // Handle share button clicks
    if (e.target.closest('.share-btn')) {
        e.preventDefault();
        e.stopPropagation();
        
        const btn = e.target.closest('.share-btn');
        const recipeId = btn.dataset.recipeId;
        const recipe = DataUtils.getRecipeById(recipeId);
        
        if (recipe) {
            if (navigator.share) {
                navigator.share({
                    title: recipe.name,
                    text: recipe.description,
                    url: `${window.location.origin}/recipe-detail.html?id=${recipeId}`
                });
            } else {
                // Fallback: copy to clipboard
                const url = `${window.location.origin}/recipe-detail.html?id=${recipeId}`;
                navigator.clipboard.writeText(url).then(() => {
                    window.savorychapters.showSuccessMessage('Recipe link copied to clipboard!');
                });
            }
        }
    }
});

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.savorychapters = new SavoryChapters();
});

// Handle page visibility change to update user state
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && window.savorychapters) {
        window.savorychapters.updateNavigationState();
    }
});
