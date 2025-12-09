// Recipe Database
const recipes = [
    {
        id: 1,
        title: "Creamy Pasta Carbonara",
        category: "main-course",
        time: "30 min",
        difficulty: "Medium",
        image: "pasta-carbonara.jpg",
        description: "Classic Italian pasta dish with creamy sauce, pancetta, and parmesan cheese.",
        link: "recipes/pasta-carbonara.html",
        featured: true,
        tags: ["italian", "pasta", "dinner"]
    },
    {
        id: 2,
        title: "Chocolate Lava Cake",
        category: "dessert",
        time: "25 min",
        difficulty: "Easy",
        image: "chocolate-cake.jpg",
        description: "Decadent chocolate cake with a molten center, perfect for chocolate lovers.",
        link: "recipes/chocolate-cake.html",
        featured: true,
        tags: ["dessert", "chocolate", "baking"]
    },
    {
        id: 3,
        title: "Fresh Guacamole",
        category: "appetizer",
        time: "15 min",
        difficulty: "Easy",
        image: "guacamole.jpg",
        description: "Quick and easy homemade guacamole with fresh avocado and lime.",
        link: "recipes/guacamole.html",
        featured: true,
        tags: ["mexican", "appetizer", "vegetarian"]
    },
    {
        id: 4,
        title: "Vegetable Stir Fry",
        category: "vegetarian",
        time: "20 min",
        difficulty: "Easy",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
        description: "Colorful vegetable stir fry with Asian-inspired sauce.",
        link: "recipes/vegetable-stir-fry.html",
        featured: false,
        tags: ["vegetarian", "asian", "quick"]
    },
    {
        id: 5,
        title: "Greek Salad",
        category: "vegetarian",
        time: "15 min",
        difficulty: "Easy",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
        description: "Fresh Mediterranean salad with feta cheese and olives.",
        link: "recipes/greek-salad.html",
        featured: false,
        tags: ["salad", "mediterranean", "vegetarian"]
    },
    {
        id: 6,
        title: "Classic Lasagna",
        category: "main-course",
        time: "1.5 hours",
        difficulty: "Medium",
        image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659",
        description: "Layers of pasta, meat sauce, and three cheeses baked to perfection.",
        link: "#",
        featured: false,
        tags: ["italian", "pasta", "dinner"]
    },
    {
        id: 7,
        title: "New York Cheesecake",
        category: "dessert",
        time: "4 hours",
        difficulty: "Medium",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
        description: "Creamy, rich cheesecake with a graham cracker crust and berry topping.",
        link: "#",
        featured: false,
        tags: ["dessert", "cake", "baking"]
    },
    {
        id: 8,
        title: "Herb Roasted Chicken",
        category: "main-course",
        time: "1.5 hours",
        difficulty: "Medium",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8",
        description: "Juicy whole chicken roasted with herbs and vegetables.",
        link: "#",
        featured: false,
        tags: ["american", "dinner", "roast"]
    }
];

// DOM Elements
const navLinks = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const recipesGrid = document.getElementById('recipesGrid');
const searchInput = document.getElementById('searchInput');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Load featured recipes on homepage
    if (recipesGrid) {
        loadFeaturedRecipes();
    }
    
    // Initialize forms
    initializeForms();
    
    // Update active nav link
    updateActiveNavLink();
    
    // Initialize favorites
    initializeFavorites();
});

// Mobile menu functions
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
}

function closeMobileMenu() {
    navLinks.classList.remove('active');
    if (mobileMenuBtn) {
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
}

// Load featured recipes on homepage
function loadFeaturedRecipes() {
    const featuredRecipes = recipes.filter(recipe => recipe.featured);
    
    featuredRecipes.forEach(recipe => {
        const recipeCard = document.createElement('article');
        recipeCard.className = 'recipe-card';
        recipeCard.innerHTML = `
            <img src="images/${recipe.image}" alt="${recipe.title}" class="recipe-image" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c'">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${recipe.time}</span>
                    <span><i class="fas fa-fire"></i> ${recipe.difficulty}</span>
                    <span><i class="fas fa-utensils"></i> ${recipe.category}</span>
                </div>
                <p class="recipe-description">${recipe.description}</p>
                <a href="${recipe.link}" class="btn">View Recipe</a>
            </div>
        `;
        recipesGrid.appendChild(recipeCard);
    });
}

// Search functionality
function searchRecipes() {
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }
    
    const filteredRecipes = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        recipe.category.toLowerCase().includes(searchTerm) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    if (filteredRecipes.length === 0) {
        alert(`No recipes found matching "${searchTerm}". Try a different search term.`);
    } else {
        alert(`Found ${filteredRecipes.length} recipes matching "${searchTerm}".\n\n${filteredRecipes.map(r => `• ${r.title}`).join('\n')}`);
    }
    
    // Clear search
    searchInput.value = '';
}

// Form handling
function initializeForms() {
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Save to localStorage
            let subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers')) || [];
            if (!subscribers.includes(email)) {
                subscribers.push(email);
                localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
            }
            
            // Show success message
            showNotification(`Thank you for subscribing with ${email}! You'll receive our weekly recipes.`, 'success');
            this.reset();
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('#name').value;
            const email = this.querySelector('#email').value;
            const subject = this.querySelector('#subject').value;
            const message = this.querySelector('#message').value;
            
            // Save contact message (in a real app, this would go to a server)
            const contactData = {
                name,
                email,
                subject,
                message,
                date: new Date().toISOString()
            };
            
            let contacts = JSON.parse(localStorage.getItem('contactMessages')) || [];
            contacts.push(contactData);
            localStorage.setItem('contactMessages', JSON.stringify(contacts));
            
            // Show success message
            showNotification('Thank you for your message! We will get back to you soon.', 'success');
            this.reset();
        });
    }
}

// Favorites functionality
function initializeFavorites() {
    // Initialize favorites in localStorage if not exists
    if (!localStorage.getItem('recipeFavorites')) {
        localStorage.setItem('recipeFavorites', JSON.stringify([]));
    }
}

function toggleFavorite(recipeId) {
    let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
    const index = favorites.indexOf(recipeId);
    const recipe = recipes.find(r => r.id === recipeId);
    
    if (index === -1) {
        favorites.push(recipeId);
        showNotification(`Added "${recipe.title}" to favorites!`, 'success');
    } else {
        favorites.splice(index, 1);
        showNotification(`Removed "${recipe.title}" from favorites!`, 'info');
    }
    
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    
    // Update button text if on recipe page
    const favoriteBtn = document.querySelector('.btn-secondary');
    if (favoriteBtn) {
        const isFavorite = favorites.includes(recipeId);
        favoriteBtn.innerHTML = isFavorite 
            ? '<i class="fas fa-heart" style="color: #ff6b6b;"></i> Remove from Favorites'
            : '<i class="fas fa-heart"></i> Save to Favorites';
    }
    
    return favorites.includes(recipeId);
}

// Print recipe function
function printRecipe() {
    window.print();
}

// Cooking timer
let timerInterval;
function startTimer(minutes) {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    const seconds = minutes * 60;
    let remaining = seconds;
    
    // Create timer modal if it doesn't exist
    if (!document.getElementById('timerModal')) {
        createTimerModal();
    }
    
    const timerModal = document.getElementById('timerModal');
    const timerDisplay = document.getElementById('timerDisplay');
    const progressBar = document.getElementById('timerProgress');
    
    timerModal.style.display = 'block';
    
    timerInterval = setInterval(() => {
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        
        timerDisplay.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        
        // Update progress bar
        const progress = ((seconds - remaining) / seconds) * 100;
        progressBar.style.width = `${progress}%`;
        
        if (remaining <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = "Time's up!";
            progressBar.style.width = '100%';
            
            // Play sound notification
            const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ');
            audio.play().catch(e => console.log('Audio play failed:', e));
            
            // Show notification
            showNotification('Timer finished! ⏰', 'success');
            
            // Auto-close after 5 seconds
            setTimeout(() => {
                timerModal.style.display = 'none';
            }, 5000);
        }
        
        remaining--;
    }, 1000);
}

function createTimerModal() {
    const modalHTML = `
        <div id="timerModal" style="display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 2rem; border-radius: var(--border-radius); box-shadow: 0 0 20px rgba(0,0,0,0.3); z-index: 2000; text-align: center; min-width: 300px;">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Cooking Timer</h3>
            <div id="timerDisplay" style="font-size: 3rem; font-weight: bold; color: var(--dark-color); margin: 1rem 0;">0:00</div>
            <div style="height: 10px; background: #eee; border-radius: 5px; overflow: hidden; margin: 1rem 0;">
                <div id="timerProgress" style="height: 100%; background: var(--primary-color); width: 0%; transition: width 1s linear;"></div>
            </div>
            <button onclick="stopTimer()" class="btn" style="margin-top: 1rem;">
                <i class="fas fa-stop"></i> Stop Timer
            </button>
        </div>
        <div id="timerOverlay" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1999;"></div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Update overlay display when modal is shown/hidden
    const timerModal = document.getElementById('timerModal');
    const timerOverlay = document.getElementById('timerOverlay');
    
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'style') {
                timerOverlay.style.display = timerModal.style.display;
            }
        });
    });
    
    observer.observe(timerModal, { attributes: true });
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    const timerModal = document.getElementById('timerModal');
    if (timerModal) {
        timerModal.style.display = 'none';
    }
    showNotification('Timer stopped', 'info');
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; cursor: pointer; margin-left: 1rem;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: var(--border-radius);
                color: white;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                max-width: 500px;
                z-index: 3000;
                animation: slideIn 0.3s ease;
                box-shadow: var(--shadow);
            }
            .notification-success { background: #4CAF50; }
            .notification-info { background: #2196F3; }
            .notification-warning { background: #FF9800; }
            .notification-error { background: #F44336; }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Update active navigation link
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage.includes('categories') && linkHref.includes(currentPage)) ||
            (currentPage.includes('recipes') && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Grocery list generator (for future enhancement)
function generateGroceryList(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    // In a real app, this would fetch ingredients from a database
    const ingredients = [
        "Avocados",
        "Lime",
        "Red onion",
        "Cilantro",
        "Tomatoes",
        "Jalapeño"
    ];
    
    let groceryList = JSON.parse(localStorage.getItem('groceryList')) || [];
    ingredients.forEach(item => {
        if (!groceryList.includes(item)) {
            groceryList.push(item);
        }
    });
    
    localStorage.setItem('groceryList', JSON.stringify(groceryList));
    showNotification('Ingredients added to grocery list!', 'success');
}

// Measurement converter (for future enhancement)
function convertMeasurement(value, fromUnit, toUnit) {
    const conversions = {
        'cup-tbsp': 16,
        'cup-tsp': 48,
        'cup-ml': 236.588,
        'tbsp-tsp': 3,
        'tbsp-ml': 14.7868,
        'oz-ml': 29.5735,
        'lb-g': 453.592,
        'F-C': function(f) { return (f - 32) * 5/9; }
    };
    
    const key = `${fromUnit}-${toUnit}`;
    if (conversions[key]) {
        if (typeof conversions[key] === 'function') {
            return conversions[key](value).toFixed(2);
        }
        return (value * conversions[key]).toFixed(2);
    }
    
    return value; // Return original if conversion not found
}

// Dark/Light mode toggle (for future enhancement)
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    
    // Save preference
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    showNotification(`${isDarkMode ? 'Dark' : 'Light'} mode activated`, 'info');
}

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}