// Sample recipe data for the application
// In a real application, this would come from a backend API

const SAMPLE_RECIPES = [
    {
        id: 1,
        name: "Creamy Chicken Alfredo",
        description: "Rich and creamy pasta dish with tender chicken and fresh herbs",
        image: "",
        cuisine: "italian",
        difficulty: "medium",
        prepTime: 15,
        cookTime: 25,
        servings: 4,
        ingredients: [
            "400g fettuccine pasta",
            "2 chicken breasts, sliced",
            "2 cups heavy cream",
            "1 cup parmesan cheese, grated",
            "4 cloves garlic, minced",
            "2 tbsp butter",
            "Salt and pepper to taste",
            "Fresh parsley for garnish"
        ],
        instructions: [
            "Cook fettuccine according to package directions. Drain and set aside.",
            "Season chicken with salt and pepper. Cook in a large skillet until golden brown.",
            "Add garlic and butter to the skillet. Cook for 1 minute.",
            "Pour in heavy cream and bring to a gentle simmer.",
            "Add parmesan cheese and stir until melted and smooth.",
            "Toss with cooked pasta and garnish with fresh parsley."
        ],
        tags: ["comfort-food"],
        nutrition: {
            calories: 620,
            protein: 35,
            carbs: 58,
            fat: 28
        },
        rating: 4.8,
        reviews: 234,
        dateAdded: new Date('2025-01-10'),
        author: "Chef Sarah"
    },
    {
        id: 2,
        name: "Spicy Chicken Tikka Masala",
        description: "Aromatic Indian curry with tender chicken in a creamy tomato sauce",
        image: "",
        cuisine: "indian",
        difficulty: "medium",
        prepTime: 20,
        cookTime: 30,
        servings: 6,
        ingredients: [
            "1kg chicken thighs, cut into chunks",
            "1 cup plain yogurt",
            "2 tbsp garam masala",
            "1 large onion, diced",
            "4 cloves garlic, minced",
            "2 tbsp ginger, grated",
            "1 can crushed tomatoes",
            "1 cup heavy cream",
            "2 tbsp vegetable oil",
            "Salt and cilantro for garnish"
        ],
        instructions: [
            "Marinate chicken in yogurt and half the garam masala for 30 minutes.",
            "Heat oil in a large pot and cook marinated chicken until browned.",
            "Remove chicken and sauté onions, garlic, and ginger in the same pot.",
            "Add remaining garam masala and cook for 1 minute.",
            "Add crushed tomatoes and simmer for 10 minutes.",
            "Return chicken to pot, add cream, and simmer until chicken is cooked through.",
            "Garnish with fresh cilantro and serve with rice."
        ],
        tags: ["spicy", "comfort-food"],
        nutrition: {
            calories: 485,
            protein: 42,
            carbs: 12,
            fat: 30
        },
        rating: 4.9,
        reviews: 189,
        dateAdded: new Date('2025-01-09'),
        author: "Chef Raj"
    },
    {
        id: 3,
        name: "Fresh Garden Salad",
        description: "Crisp and healthy salad with seasonal vegetables and homemade dressing",
        image: "",
        cuisine: "american",
        difficulty: "easy",
        prepTime: 15,
        cookTime: 0,
        servings: 4,
        ingredients: [
            "6 cups mixed greens",
            "1 cucumber, sliced",
            "2 tomatoes, diced",
            "1 red onion, thinly sliced",
            "1 bell pepper, diced",
            "1/2 cup cherry tomatoes",
            "1/4 cup olive oil",
            "2 tbsp balsamic vinegar",
            "1 tsp Dijon mustard",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Wash and dry all vegetables thoroughly.",
            "Combine mixed greens, cucumber, tomatoes, onion, and bell pepper in a large bowl.",
            "In a small bowl, whisk together olive oil, balsamic vinegar, and Dijon mustard.",
            "Season dressing with salt and pepper to taste.",
            "Drizzle dressing over salad and toss gently to combine.",
            "Serve immediately for best freshness."
        ],
        tags: ["vegan", "healthy", "gluten-free"],
        nutrition: {
            calories: 145,
            protein: 3,
            carbs: 12,
            fat: 11
        },
        rating: 4.5,
        reviews: 76,
        dateAdded: new Date('2025-01-08'),
        author: "Chef Emma"
    },
    {
        id: 4,
        name: "Classic Chocolate Brownies",
        description: "Fudgy, rich chocolate brownies that melt in your mouth",
        image: "",
        cuisine: "american",
        difficulty: "easy",
        prepTime: 15,
        cookTime: 25,
        servings: 16,
        ingredients: [
            "1 cup butter",
            "2 cups granulated sugar",
            "4 large eggs",
            "3/4 cup cocoa powder",
            "1 cup all-purpose flour",
            "1/2 tsp salt",
            "1/2 tsp baking powder",
            "1 cup chocolate chips",
            "1 tsp vanilla extract"
        ],
        instructions: [
            "Preheat oven to 350°F (175°C). Grease a 9x13 inch baking pan.",
            "Melt butter in a large saucepan over low heat.",
            "Remove from heat and stir in sugar, eggs, and vanilla.",
            "In a separate bowl, combine cocoa powder, flour, salt, and baking powder.",
            "Gradually blend the dry ingredients into the wet mixture.",
            "Fold in chocolate chips and spread batter in prepared pan.",
            "Bake for 25-30 minutes. Cool completely before cutting."
        ],
        tags: ["dessert", "vegetarian"],
        nutrition: {
            calories: 285,
            protein: 4,
            carbs: 42,
            fat: 13
        },
        rating: 4.7,
        reviews: 312,
        dateAdded: new Date('2025-01-07'),
        author: "Chef Maria"
    },
    {
        id: 5,
        name: "Asian Beef Stir Fry",
        description: "Quick and flavorful stir fry with tender beef and crisp vegetables",
        image: "",
        cuisine: "chinese",
        difficulty: "easy",
        prepTime: 20,
        cookTime: 10,
        servings: 4,
        ingredients: [
            "500g beef sirloin, thinly sliced",
            "2 tbsp soy sauce",
            "1 tbsp cornstarch",
            "2 tbsp vegetable oil",
            "1 bell pepper, sliced",
            "1 broccoli head, cut into florets",
            "2 carrots, julienned",
            "3 cloves garlic, minced",
            "1 tbsp ginger, grated",
            "2 tbsp oyster sauce",
            "1 tsp sesame oil",
            "Green onions for garnish"
        ],
        instructions: [
            "Marinate beef strips in soy sauce and cornstarch for 15 minutes.",
            "Heat vegetable oil in a wok or large skillet over high heat.",
            "Add beef and stir-fry until browned. Remove and set aside.",
            "Add vegetables to the same pan and stir-fry for 3-4 minutes.",
            "Add garlic and ginger, cook for 30 seconds.",
            "Return beef to pan, add oyster sauce and sesame oil.",
            "Toss everything together and garnish with green onions."
        ],
        tags: ["quick", "healthy"],
        nutrition: {
            calories: 320,
            protein: 28,
            carbs: 15,
            fat: 18
        },
        rating: 4.6,
        reviews: 156,
        dateAdded: new Date('2025-01-06'),
        author: "Chef Lin"
    },
    
    {
        id: 6,
        name: "Quinoa Buddha Bowl",
        description: "Nutritious and colorful bowl packed with quinoa, vegetables, and tahini dressing",
        image: "",
        cuisine: "american",
        difficulty: "easy",
        prepTime: 25,
        cookTime: 15,
        servings: 2,
        ingredients: [
            "1 cup quinoa",
            "2 cups vegetable broth",
            "1 sweet potato, cubed",
            "1 cup chickpeas, drained",
            "2 cups kale, chopped",
            "1 avocado, sliced",
            "1/4 cup pumpkin seeds",
            "3 tbsp tahini",
            "2 tbsp lemon juice",
            "1 tbsp maple syrup",
            "2 tbsp water",
            "Salt to taste"
        ],
        instructions: [
            "Cook quinoa in vegetable broth according to package directions.",
            "Roast sweet potato cubes at 400°F for 20 minutes.",
            "Massage kale with a pinch of salt until softened.",
            "Make dressing by whisking tahini, lemon juice, maple syrup, and water.",
            "Divide quinoa between two bowls.",
            "Top with roasted sweet potato, chickpeas, massaged kale, and avocado.",
            "Drizzle with tahini dressing and sprinkle with pumpkin seeds."
        ],
        tags: ["vegan", "healthy", "gluten-free"],
        nutrition: {
            calories: 485,
            protein: 18,
            carbs: 62,
            fat: 20
        },
        rating: 4.7,
        reviews: 124,
        dateAdded: new Date('2025-01-04'),
        author: "Chef Maya"
    },

    {
        id: 7,
        name: "Margherita Pizza",
        description: "Classic Italian pizza topped with fresh mozzarella, tomatoes, and basil",
        image: "",
        cuisine: "italian",
        difficulty: "medium",
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "2 cups all-purpose flour",
            "1 tsp salt",
            "1 tsp sugar",
            "1 tbsp olive oil",
            "1 packet active dry yeast",
            "3/4 cup warm water",
            "1/2 cup tomato sauce",
            "8 oz fresh mozzarella, sliced",
            "Fresh basil leaves",
            "Extra virgin olive oil for drizzling"
        ],
        instructions: [
            "In a bowl, mix yeast, sugar, and warm water. Let it sit for 5 minutes.",
            "Add flour, salt, and olive oil. Knead into a smooth dough and let rise for 1 hour.",
            "Preheat oven to 475°F (245°C).",
            "Roll out dough into a thin circle and place on a baking sheet.",
            "Spread tomato sauce evenly, top with mozzarella and basil leaves.",
            "Bake for 12-15 minutes until crust is golden.",
            "Drizzle with olive oil before serving."
        ],
        tags: ["vegetarian", "italian", "comfort food"],
        nutrition: {
            calories: 310,
            protein: 12,
            carbs: 38,
            fat: 12
        },
        rating: 4.8,
        reviews: 212,
        dateAdded: new Date('2025-01-10'),
        author: "Chef Antonio"
    },
    {
        id: 8,
        name: "Butter Chicken",
        description: "Creamy, spiced tomato-based curry with tender chicken pieces",
        image: "",
        cuisine: "indian",
        difficulty: "medium",
        prepTime: 20,
        cookTime: 30,
        servings: 4,
        ingredients: [
            "500g boneless chicken, cubed",
            "1 cup yogurt",
            "2 tbsp lemon juice",
            "2 tsp garam masala",
            "1 tsp turmeric powder",
            "1 tbsp ginger-garlic paste",
            "3 tbsp butter",
            "1 cup tomato puree",
            "1/2 cup heavy cream",
            "1 tsp chili powder",
            "Salt to taste",
            "Fresh coriander for garnish"
        ],
        instructions: [
            "Marinate chicken in yogurt, lemon juice, turmeric, and garam masala for at least 30 minutes.",
            "In a pan, melt butter and cook chicken until browned. Set aside.",
            "In the same pan, add tomato puree, chili powder, and salt. Simmer for 10 minutes.",
            "Stir in cream and return chicken to the pan. Cook for 10 more minutes.",
            "Garnish with fresh coriander and serve with naan or rice."
        ],
        tags: ["indian", "spicy", "curry"],
        nutrition: {
            calories: 420,
            protein: 28,
            carbs: 10,
            fat: 30
        },
        rating: 4.9,
        reviews: 348,
        dateAdded: new Date('2025-01-15'),
        author: "Chef Aarav"
    },
    {
        id: 9,
        name: "Kung Pao Chicken",
        description: "Spicy, tangy Chinese stir-fry with chicken, peanuts, and vegetables",
        image: "",
        cuisine: "chinese",
        difficulty: "medium",
        prepTime: 15,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "500g chicken breast, diced",
            "2 tbsp soy sauce",
            "1 tbsp rice vinegar",
            "1 tbsp hoisin sauce",
            "2 tbsp chili paste",
            "1/2 cup roasted peanuts",
            "1 red bell pepper, chopped",
            "1 green bell pepper, chopped",
            "3 cloves garlic, minced",
            "1 tbsp ginger, minced",
            "2 green onions, chopped",
            "2 tbsp vegetable oil"
        ],
        instructions: [
            "Marinate chicken in soy sauce and rice vinegar for 10 minutes.",
            "Heat oil in a wok and stir-fry chicken until browned. Remove and set aside.",
            "Add garlic, ginger, and chili paste. Stir-fry for 30 seconds.",
            "Add bell peppers and cook for 2 minutes.",
            "Return chicken to the wok, add hoisin sauce, and toss well.",
            "Sprinkle peanuts and green onions before serving."
        ],
        tags: ["chinese", "spicy", "stir-fry"],
        nutrition: {
            calories: 360,
            protein: 28,
            carbs: 15,
            fat: 22
        },
        rating: 4.7,
        reviews: 190,
        dateAdded: new Date('2025-01-20'),
        author: "Chef Li Wei"
    },
    {
        id: 10,
        name: "Pad Thai",
        description: "Traditional Thai stir-fried rice noodles with shrimp, peanuts, and tamarind sauce",
        image: "",
        cuisine: "thai",
        difficulty: "medium",
        prepTime: 15,
        cookTime: 15,
        servings: 3,
        ingredients: [
            "200g rice noodles",
            "200g shrimp, peeled",
            "2 tbsp tamarind paste",
            "2 tbsp fish sauce",
            "1 tbsp sugar",
            "2 eggs, lightly beaten",
            "1/2 cup bean sprouts",
            "1/4 cup roasted peanuts, crushed",
            "2 tbsp vegetable oil",
            "2 green onions, chopped",
            "Lime wedges for serving"
        ],
        instructions: [
            "Soak rice noodles in warm water for 30 minutes.",
            "Mix tamarind paste, fish sauce, and sugar in a bowl.",
            "Heat oil in a wok, add shrimp and cook until pink. Remove and set aside.",
            "Scramble eggs in the wok, then add noodles and sauce mixture.",
            "Toss in shrimp, bean sprouts, and green onions.",
            "Serve hot, topped with peanuts and lime wedges."
        ],
        tags: ["thai", "noodles", "seafood"],
        nutrition: {
            calories: 410,
            protein: 22,
            carbs: 55,
            fat: 12
        },
        rating: 4.8,
        reviews: 276,
        dateAdded: new Date('2025-01-22'),
        author: "Chef Anong"
    },
    {
        id: 11,
        name: "Tacos al Pastor",
        description: "Mexican-style tacos with marinated pork, pineapple, and fresh toppings",
        image: "",
        cuisine: "mexican",
        difficulty: "medium",
        prepTime: 25,
        cookTime: 20,
        servings: 4,
        ingredients: [
            "500g pork shoulder, thinly sliced",
            "2 tbsp achiote paste",
            "1/4 cup pineapple juice",
            "2 tbsp vinegar",
            "1 tbsp chili powder",
            "1 tsp cumin",
            "1 cup diced pineapple",
            "8 small corn tortillas",
            "1/2 cup chopped onion",
            "1/4 cup chopped cilantro",
            "Lime wedges for serving"
        ],
        instructions: [
            "Marinate pork in achiote paste, pineapple juice, vinegar, chili powder, and cumin for at least 1 hour.",
            "Cook pork in a hot skillet until caramelized.",
            "Warm tortillas and fill with pork, pineapple, onion, and cilantro.",
            "Serve with lime wedges."
        ],
        tags: ["mexican", "street food", "spicy"],
        nutrition: {
            calories: 350,
            protein: 25,
            carbs: 28,
            fat: 14
        },
        rating: 4.9,
        reviews: 302,
        dateAdded: new Date('2025-01-25'),
        author: "Chef Diego"
    },
    {
        id: 12,
        name: "New York Cheesecake",
        description: "Rich and creamy baked cheesecake with a graham cracker crust",
        image: "",
        cuisine: "american",
        difficulty: "hard",
        prepTime: 25,
        cookTime: 60,
        servings: 8,
        ingredients: [
            "2 cups graham cracker crumbs",
            "1/2 cup melted butter",
            "4 packages (8 oz each) cream cheese",
            "1 1/4 cups sugar",
            "1 tsp vanilla extract",
            "4 large eggs",
            "2/3 cup sour cream",
            "2/3 cup heavy cream"
        ],
        instructions: [
            "Preheat oven to 325°F (165°C).",
            "Mix graham cracker crumbs with melted butter and press into a springform pan.",
            "Beat cream cheese and sugar until smooth. Add vanilla and eggs one at a time.",
            "Mix in sour cream and heavy cream until well combined.",
            "Pour filling into crust and bake for 55-60 minutes.",
            "Cool completely before refrigerating for at least 4 hours."
        ],
        tags: ["dessert", "american", "baked"],
        nutrition: {
            calories: 450,
            protein: 7,
            carbs: 34,
            fat: 32
        },
        rating: 4.9,
        reviews: 415,
        dateAdded: new Date('2025-01-28'),
        author: "Chef Emma"
    },
    {
        id: 13,
        name: "Coq au Vin",
        description: "French classic of chicken braised in red wine with mushrooms and onions",
        image: "",
        cuisine: "french",
        difficulty: "hard",
        prepTime: 25,
        cookTime: 90,
        servings: 4,
        ingredients: [
            "1 whole chicken, cut into pieces",
            "2 cups red wine",
            "1 cup chicken broth",
            "200g mushrooms, sliced",
            "1 cup pearl onions",
            "2 cloves garlic, minced",
            "4 strips bacon, chopped",
            "2 tbsp flour",
            "2 tbsp butter",
            "1 tbsp olive oil",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Marinate chicken in red wine for at least 4 hours.",
            "Cook bacon in a large pot until crisp, then remove and set aside.",
            "Brown chicken pieces in the bacon fat and olive oil. Remove and set aside.",
            "Sauté onions, garlic, and mushrooms until softened.",
            "Sprinkle flour, stir, then add chicken broth and the wine marinade.",
            "Return chicken and bacon to the pot, cover, and simmer for 1 hour.",
            "Serve hot with crusty bread."
        ],
        tags: ["french", "braised", "comfort food"],
        nutrition: {
            calories: 520,
            protein: 40,
            carbs: 10,
            fat: 30
        },
        rating: 4.8,
        reviews: 158,
        dateAdded: new Date('2025-02-01'),
        author: "Chef Pierre"
    },

{
    id: 14,
    name: "Chicken Biryani",
    description: "Fragrant Indian rice dish with spiced chicken and saffron",
    image: "https://images.unsplash.com/photo-1601050690595-c9a22a1f6c4b",
    cuisine: "indian",
    difficulty: "hard",
    prepTime: 40,
    cookTime: 50,
    servings: 6,
    ingredients: [
        "2 cups basmati rice",
        "1 lb chicken, cut into pieces",
        "2 onions, sliced",
        "2 tomatoes, chopped",
        "1/2 cup yogurt",
        "2 tbsp biryani masala",
        "Saffron strands soaked in warm milk",
        "Fresh coriander leaves",
        "Ghee or oil"
    ],
    instructions: [
        "Cook rice until 70% done and set aside.",
        "Fry onions in ghee until golden, set aside half for garnish.",
        "Add chicken, tomatoes, yogurt, and biryani masala, cooking until chicken is done.",
        "Layer rice and chicken mixture in a pot, drizzle with saffron milk.",
        "Cover and cook on low heat for 20 minutes.",
        "Garnish with fried onions and coriander."
    ],
    tags: ["rice", "indian", "spicy"],
    nutrition: {
        calories: 520,
        protein: 28,
        carbs: 65,
        fat: 16
    },
    rating: 4.9,
    reviews: 532,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Ananya"
},
{
    id: 15,
    name: "Sushi Rolls",
    description: "Delicate Japanese sushi rolls with rice, nori, and fresh fillings",
    image: "https://images.unsplash.com/photo-1589307004390-97e69c0b0e4b",
    cuisine: "japanese",
    difficulty: "hard",
    prepTime: 50,
    cookTime: 0,
    servings: 4,
    ingredients: [
        "2 cups sushi rice",
        "3 tbsp rice vinegar",
        "4 nori sheets",
        "1 cucumber, julienned",
        "1 avocado, sliced",
        "200g fresh salmon or tuna",
        "Soy sauce, wasabi, pickled ginger"
    ],
    instructions: [
        "Cook sushi rice and season with rice vinegar.",
        "Place a nori sheet on a bamboo mat.",
        "Spread rice over nori, add fillings.",
        "Roll tightly and slice into pieces.",
        "Serve with soy sauce, wasabi, and pickled ginger."
    ],
    tags: ["sushi", "japanese", "seafood"],
    nutrition: {
        calories: 250,
        protein: 12,
        carbs: 32,
        fat: 8
    },
    rating: 4.7,
    reviews: 198,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Haruto"
},
{
    id: 16,
    name: "French Onion Soup",
    description: "Caramelized onions in a rich beef broth topped with melted cheese",
    image: "https://images.unsplash.com/photo-1606313564200-181f4a1d76d9",
    cuisine: "french",
    difficulty: "medium",
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: [
        "4 large onions, thinly sliced",
        "4 cups beef broth",
        "2 tbsp butter",
        "1 tbsp olive oil",
        "1/2 cup white wine",
        "Baguette slices",
        "1 cup shredded Gruyère cheese"
    ],
    instructions: [
        "Sauté onions in butter and olive oil until caramelized.",
        "Deglaze with white wine, then add beef broth.",
        "Simmer for 30 minutes.",
        "Top baguette slices with cheese and broil until melted.",
        "Serve soup with cheesy bread on top."
    ],
    tags: ["soup", "french", "comfort food"],
    nutrition: {
        calories: 320,
        protein: 14,
        carbs: 28,
        fat: 15
    },
    rating: 4.6,
    reviews: 156,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Lucie"
},
{
    id: 17,
    name: "Chocolate Chip Cookies",
    description: "Classic soft and chewy cookies loaded with chocolate chips",
    image: "https://images.unsplash.com/photo-1617196034828-7f4c1430a20b",
    cuisine: "american",
    difficulty: "easy",
    prepTime: 15,
    cookTime: 12,
    servings: 24,
    ingredients: [
        "2 1/4 cups all-purpose flour",
        "1 tsp baking soda",
        "1 cup butter, softened",
        "3/4 cup sugar",
        "3/4 cup brown sugar",
        "2 eggs",
        "2 cups chocolate chips"
    ],
    instructions: [
        "Preheat oven to 350°F (175°C).",
        "Cream together butter and sugars.",
        "Beat in eggs, then mix in dry ingredients.",
        "Fold in chocolate chips.",
        "Drop spoonfuls onto baking sheet and bake for 10-12 minutes."
    ],
    tags: ["cookies", "dessert", "baked"],
    nutrition: {
        calories: 150,
        protein: 2,
        carbs: 20,
        fat: 8
    },
    rating: 4.9,
    reviews: 1025,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Mia"
},
    {
        id: 18,
        name: "Pasta Carbonara",
        description: "Creamy Italian pasta with pancetta, egg, and Parmesan cheese",
        image: "https://images.unsplash.com/photo-1603133872878-684f799d8ce5",
        cuisine: "italian",
        difficulty: "easy",
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "400g spaghetti",
            "150g pancetta, diced",
            "3 large eggs",
            "1 cup grated Parmesan cheese",
            "2 cloves garlic, minced",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Cook spaghetti until al dente. Reserve 1/2 cup pasta water.",
            "Cook pancetta with garlic until crispy.",
            "Whisk eggs and Parmesan together in a bowl.",
            "Toss hot pasta with pancetta, remove from heat, and stir in egg mixture quickly.",
            "Add pasta water as needed to create a creamy sauce.",
            "Season with salt and pepper, then serve."
        ],
        tags: ["italian", "pasta", "comfort food"],
        nutrition: { calories: 450, protein: 18, carbs: 50, fat: 18 },
        rating: 4.9,
        reviews: 267,
        dateAdded: new Date('2025-02-02'),
        author: "Chef Marco"
    },
    {
        id: 19,
        name: "Palak Paneer",
        description: "Indian curry made with spinach puree and cubes of paneer cheese",
        image: "https://images.unsplash.com/photo-1605478443852-5b1d6f9b7e2a",
        cuisine: "indian",
        difficulty: "medium",
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        ingredients: [
            "250g paneer, cubed",
            "500g spinach, blanched",
            "2 tbsp oil",
            "1 onion, chopped",
            "2 tomatoes, chopped",
            "1 tsp cumin seeds",
            "1 tbsp ginger-garlic paste",
            "1 tsp garam masala",
            "Salt to taste"
        ],
        instructions: [
            "Blend spinach into a smooth puree.",
            "Heat oil, add cumin seeds, onion, and ginger-garlic paste. Sauté until golden.",
            "Add tomatoes and cook until soft.",
            "Stir in spinach puree, garam masala, and salt.",
            "Add paneer cubes, cook for 5 minutes, and serve with naan or rice."
        ],
        tags: ["indian", "vegetarian", "curry"],
        nutrition: { calories: 320, protein: 16, carbs: 14, fat: 22 },
        rating: 4.8,
        reviews: 198,
        dateAdded: new Date('2025-02-02'),
        author: "Chef Aarav"
    },



    {
    id: 20,
    name: "Greek Salad",
    description: "Refreshing salad with cucumbers, tomatoes, olives, and feta cheese",
    image: "https://images.unsplash.com/photo-1565895405227-6f1a92c07e2e",
    cuisine: "greek",
    difficulty: "easy",
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    ingredients: [
        "2 cucumbers, sliced",
        "4 tomatoes, chopped",
        "1 red onion, sliced",
        "1/2 cup Kalamata olives",
        "1/2 cup feta cheese, cubed",
        "2 tbsp olive oil",
        "1 tbsp red wine vinegar",
        "Salt and pepper to taste"
    ],
    instructions: [
        "Combine cucumbers, tomatoes, onion, and olives in a bowl.",
        "Drizzle with olive oil and vinegar.",
        "Toss gently and top with feta cheese.",
        "Serve immediately."
    ],
    tags: ["salad", "greek", "vegetarian"],
    nutrition: {
        calories: 180,
        protein: 5,
        carbs: 12,
        fat: 14
    },
    rating: 4.7,
    reviews: 221,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Eleni"
},
{
    id: 21,
    name: "Beef Tacos",
    description: "Mexican-style tacos with seasoned beef and fresh toppings",
    image: "https://images.unsplash.com/photo-1601924582971-df8687f6f644",
    cuisine: "mexican",
    difficulty: "easy",
    prepTime: 15,
    cookTime: 15,
    servings: 6,
    ingredients: [
        "1 lb ground beef",
        "1 packet taco seasoning",
        "12 taco shells",
        "1 cup shredded lettuce",
        "1 cup diced tomatoes",
        "1 cup shredded cheddar cheese",
        "Salsa and sour cream"
    ],
    instructions: [
        "Cook ground beef in a skillet until browned.",
        "Stir in taco seasoning and a little water, simmer 5 minutes.",
        "Fill taco shells with beef and toppings.",
        "Serve with salsa and sour cream."
    ],
    tags: ["tacos", "mexican", "beef"],
    nutrition: {
        calories: 320,
        protein: 18,
        carbs: 26,
        fat: 16
    },
    rating: 4.8,
    reviews: 415,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Juan"
},
{
    id: 22,
    name: "Pancakes",
    description: "Fluffy breakfast pancakes served with syrup",
    image: "https://images.unsplash.com/photo-1587731506375-4bcd7c9a6d0d",
    cuisine: "american",
    difficulty: "easy",
    prepTime: 10,
    cookTime: 10,
    servings: 4,
    ingredients: [
        "1 1/2 cups all-purpose flour",
        "3 1/2 tsp baking powder",
        "1 tbsp sugar",
        "1 1/4 cups milk",
        "1 egg",
        "3 tbsp melted butter",
        "Pinch of salt"
    ],
    instructions: [
        "Whisk together dry ingredients.",
        "Add milk, egg, and melted butter, mixing until smooth.",
        "Pour batter onto hot griddle and cook until golden on both sides.",
        "Serve with syrup."
    ],
    tags: ["breakfast", "american", "vegetarian"],
    nutrition: {
        calories: 210,
        protein: 6,
        carbs: 28,
        fat: 8
    },
    rating: 4.8,
    reviews: 652,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Olivia"
},
{
    id: 23,
    name: "Falafel Wrap",
    description: "Middle Eastern wrap with crispy falafel and tahini sauce",
    image: "https://images.unsplash.com/photo-1604908177521-432f7c807a56",
    cuisine: "middle eastern",
    difficulty: "medium",
    prepTime: 30,
    cookTime: 10,
    servings: 4,
    ingredients: [
        "1 can chickpeas, drained",
        "1 onion, chopped",
        "2 garlic cloves",
        "2 tbsp parsley",
        "1 tsp cumin",
        "1/2 cup flour",
        "Pita bread",
        "Tahini sauce, lettuce, tomatoes"
    ],
    instructions: [
        "Blend chickpeas, onion, garlic, parsley, cumin, and flour into a thick paste.",
        "Shape into balls and fry until golden.",
        "Serve in pita bread with lettuce, tomatoes, and tahini sauce."
    ],
    tags: ["wrap", "vegetarian", "middle eastern"],
    nutrition: {
        calories: 350,
        protein: 12,
        carbs: 50,
        fat: 10
    },
    rating: 4.6,
    reviews: 198,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Samira"
},
{
    id: 24,
    name: "Ratatouille",
    description: "French vegetable stew with eggplant, zucchini, and peppers",
    image: "https://images.unsplash.com/photo-1627662059448-0a61d6f4858a",
    cuisine: "french",
    difficulty: "medium",
    prepTime: 20,
    cookTime: 40,
    servings: 4,
    ingredients: [
        "1 eggplant, diced",
        "1 zucchini, sliced",
        "1 red bell pepper, chopped",
        "1 onion, chopped",
        "2 cups tomato sauce",
        "2 tbsp olive oil",
        "Herbs de Provence"
    ],
    instructions: [
        "Sauté vegetables in olive oil until softened.",
        "Add tomato sauce and herbs.",
        "Simmer for 30 minutes until flavors meld.",
        "Serve hot."
    ],
    tags: ["vegetarian", "french", "stew"],
    nutrition: {
        calories: 150,
        protein: 4,
        carbs: 18,
        fat: 8
    },
    rating: 4.6,
    reviews: 165,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Amélie"
},
{
    id: 25,
    name: "Fish and Chips",
    description: "British classic of battered fish with crispy fries",
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb32",
    cuisine: "british",
    difficulty: "medium",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
        "4 white fish fillets",
        "1 cup flour",
        "1 cup beer",
        "Potatoes for fries",
        "Salt and pepper",
        "Oil for frying"
    ],
    instructions: [
        "Prepare fries and set aside.",
        "Mix flour, beer, salt, and pepper into a batter.",
        "Dip fish in batter and fry until golden.",
        "Serve with fries and tartar sauce."
    ],
    tags: ["seafood", "british", "fried"],
    nutrition: {
        calories: 520,
        protein: 28,
        carbs: 50,
        fat: 22
    },
    rating: 4.7,
    reviews: 304,
    dateAdded: new Date('2025-01-28'),
    author: "Chef George"
},
{
    id: 26,
    name: "Avocado Toast",
    description: "Toasted bread topped with smashed avocado and seasonings",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
    cuisine: "american",
    difficulty: "easy",
    prepTime: 5,
    cookTime: 5,
    servings: 2,
    ingredients: [
        "2 slices whole-grain bread",
        "1 ripe avocado",
        "Lemon juice",
        "Salt and pepper",
        "Chili flakes (optional)"
    ],
    instructions: [
        "Toast bread slices.",
        "Mash avocado with lemon juice, salt, and pepper.",
        "Spread on toast and top with chili flakes if desired."
    ],
    tags: ["breakfast", "vegetarian", "healthy"],
    nutrition: {
        calories: 220,
        protein: 6,
        carbs: 20,
        fat: 14
    },
    rating: 4.8,
    reviews: 187,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Lily"
},
{
    id: 27,
    name: "Lasagna",
    description: "Layered Italian pasta with meat sauce and cheese",
    image: "https://images.unsplash.com/photo-1603133872878-684f38af5a6c",
    cuisine: "italian",
    difficulty: "hard",
    prepTime: 30,
    cookTime: 60,
    servings: 6,
    ingredients: [
        "12 lasagna noodles",
        "500g ground beef",
        "2 cups tomato sauce",
        "2 cups ricotta cheese",
        "2 cups mozzarella cheese",
        "1/2 cup parmesan cheese",
        "Herbs and spices"
    ],
    instructions: [
        "Cook noodles according to package.",
        "Prepare meat sauce by browning beef and adding tomato sauce.",
        "Layer noodles, ricotta, meat sauce, and cheeses.",
        "Bake at 375°F (190°C) for 45 minutes."
    ],
    tags: ["pasta", "italian", "baked"],
    nutrition: {
        calories: 600,
        protein: 35,
        carbs: 50,
        fat: 28
    },
    rating: 4.9,
    reviews: 492,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Antonio"
},
{
    id: 28,
    name: "Caesar Salad",
    description: "Crisp romaine lettuce with creamy Caesar dressing",
    image: "https://in.pinterest.com/pin/129478558031225832/",
    cuisine: "italian",
    difficulty: "easy",
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    ingredients: [
        "1 head romaine lettuce",
        "1/2 cup Caesar dressing",
        "1/4 cup parmesan cheese",
        "Croutons"
    ],
    instructions: [
        "Chop lettuce and place in a large bowl.",
        "Add dressing, parmesan, and croutons.",
        "Toss and serve immediately."
    ],
    tags: ["salad", "italian", "vegetarian"],
    nutrition: {
        calories: 220,
        protein: 7,
        carbs: 12,
        fat: 16
    },
    rating: 4.7,
    reviews: 278,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Giulia"
},
{
    id: 29,
    name: "Shrimp Scampi",
    description: "Garlic butter shrimp served over pasta",
    image: "https://images.unsplash.com/photo-1625944230948-fd1f260d29c7",
    cuisine: "italian",
    difficulty: "medium",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: [
        "8 oz spaghetti",
        "1 lb shrimp, peeled",
        "4 tbsp butter",
        "4 garlic cloves, minced",
        "1/4 cup white wine",
        "Parsley and lemon juice"
    ],
    instructions: [
        "Cook spaghetti according to package.",
        "Sauté garlic in butter, add shrimp and cook until pink.",
        "Add wine and lemon juice, toss with pasta.",
        "Garnish with parsley."
    ],
    tags: ["pasta", "seafood", "italian"],
    nutrition: {
        calories: 420,
        protein: 28,
        carbs: 48,
        fat: 14
    },
    rating: 4.8,
    reviews: 236,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Lucia"
},
{
    id: 30,
    name: "Vegetable Stir Fry",
    description: "Colorful vegetables stir-fried with soy sauce and garlic",
    image: "https://images.unsplash.com/photo-1604908553737-3f88f4696605",
    cuisine: "chinese",
    difficulty: "easy",
    prepTime: 10,
    cookTime: 10,
    servings: 4,
    ingredients: [
        "1 cup broccoli florets",
        "1 cup bell peppers, sliced",
        "1 cup carrots, sliced",
        "2 tbsp soy sauce",
        "1 tbsp garlic, minced",
        "1 tbsp sesame oil"
    ],
    instructions: [
        "Heat sesame oil in a wok.",
        "Add garlic and vegetables, stir-fry for 5 minutes.",
        "Add soy sauce and cook 2 more minutes.",
        "Serve hot."
    ],
    tags: ["vegetarian", "chinese", "healthy"],
    nutrition: {
        calories: 120,
        protein: 4,
        carbs: 14,
        fat: 6
    },
    rating: 4.7,
    reviews: 189,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Ming"
},
{
    id: 31,
    name: "Mango Smoothie",
    description: "Creamy tropical smoothie with fresh mango and yogurt",
    image: "https://images.unsplash.com/photo-1612197527827-b659bcb7c90b",
    cuisine: "international",
    difficulty: "easy",
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    ingredients: [
        "2 ripe mangoes, peeled",
        "1 cup yogurt",
        "1/2 cup milk",
        "1 tbsp honey",
        "Ice cubes"
    ],
    instructions: [
        "Blend mangoes, yogurt, milk, honey, and ice until smooth.",
        "Pour into glasses and serve immediately."
    ],
    tags: ["drink", "healthy", "vegetarian"],
    nutrition: {
        calories: 180,
        protein: 5,
        carbs: 35,
        fat: 3
    },
    rating: 4.8,
    reviews: 142,
    dateAdded: new Date('2025-01-28'),
    author: "Chef Zara"
},

    {
        id: 32,
        name: "Sweet and Sour Pork",
        description: "Chinese stir-fried pork with tangy sweet and sour sauce",
        image: "https://images.unsplash.com/photo-1627308595183-4d9ffabbd3d4",
        cuisine: "chinese",
        difficulty: "medium",
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "400g pork tenderloin, cubed",
            "1 red bell pepper, diced",
            "1 green bell pepper, diced",
            "1 onion, diced",
            "1/4 cup pineapple chunks",
            "1/4 cup ketchup",
            "2 tbsp soy sauce",
            "2 tbsp vinegar",
            "3 tbsp sugar",
            "2 tbsp cornstarch"
        ],
        instructions: [
            "Coat pork in cornstarch and fry until golden.",
            "Stir-fry peppers and onion for 2 minutes.",
            "Add ketchup, soy sauce, vinegar, and sugar. Stir well.",
            "Add pineapple and fried pork. Toss until coated in sauce.",
            "Serve hot with rice."
        ],
        tags: ["chinese", "stir-fry", "sweet and sour"],
        nutrition: { calories: 380, protein: 22, carbs: 40, fat: 14 },
        rating: 4.7,
        reviews: 221,
        dateAdded: new Date('2025-02-02'),
        author: "Chef Zhang"
    },
    {
        id: 33,
        name: "Green Curry",
        description: "Thai curry made with green chili paste, coconut milk, and vegetables",
        image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9e",
        cuisine: "thai",
        difficulty: "medium",
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        ingredients: [
            "2 tbsp green curry paste",
            "400ml coconut milk",
            "200g chicken breast, sliced",
            "1 cup eggplant, diced",
            "1 cup bamboo shoots",
            "2 kaffir lime leaves",
            "1 tbsp fish sauce",
            "Fresh basil for garnish"
        ],
        instructions: [
            "Heat curry paste in a pan until fragrant.",
            "Add coconut milk and bring to a simmer.",
            "Stir in chicken, eggplant, and bamboo shoots. Cook until tender.",
            "Season with fish sauce and garnish with basil.",
            "Serve with jasmine rice."
        ],
        tags: ["thai", "spicy", "curry"],
        nutrition: { calories: 360, protein: 22, carbs: 12, fat: 26 },
        rating: 4.8,
        reviews: 185,
        dateAdded: new Date('2025-02-02'),
        author: "Chef Suda"
    },
    {
        id: 35,
        name: "Guacamole",
        description: "Mexican avocado dip with lime, onions, and cilantro",
        image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
        cuisine: "mexican",
        difficulty: "easy",
        prepTime: 10,
        cookTime: 0,
        servings: 4,
        ingredients: [
            "3 ripe avocados",
            "1 lime, juiced",
            "1/2 cup diced onion",
            "1 tomato, diced",
            "1/4 cup chopped cilantro",
            "Salt to taste"
        ],
        instructions: [
            "Mash avocados in a bowl.",
            "Mix in lime juice, onion, tomato, and cilantro.",
            "Season with salt and serve immediately."
        ],
        tags: ["mexican", "dip", "vegan"],
        nutrition: { calories: 150, protein: 2, carbs: 8, fat: 13 },
        rating: 4.9,
        reviews: 300,
        dateAdded: new Date('2025-02-02'),
        author: "Chef Diego"
    },
    {
        id: 36,
        name: "BBQ Ribs",
        description: "American-style pork ribs slow-cooked with smoky barbecue sauce",
        image: "https://images.unsplash.com/photo-1612197528748-5a4cf7c3b8a5",
        cuisine: "american",
        difficulty: "hard",
        prepTime: 20,
        cookTime: 180,
        servings: 4,
        ingredients: [
            "1 rack pork ribs",
            "1 cup barbecue sauce",
            "2 tbsp brown sugar",
            "1 tbsp paprika",
            "1 tsp garlic powder",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Preheat oven to 275°F (135°C).",
            "Rub ribs with brown sugar, paprika, garlic powder, salt, and pepper.",
            "Wrap in foil and bake for 2.5 hours.",
            "Brush with barbecue sauce and grill for 10 minutes.",
            "Serve hot."
        ],
        tags: ["american", "bbq", "slow-cooked"],
        nutrition: { calories: 550, protein: 38, carbs: 20, fat: 34 },
        rating: 4.9,
        reviews: 276,
        dateAdded: new Date('2025-02-02'),
        author: "Chef James"
    },

    {
        id: 37,
        name: "Fish Tacos with Mango Salsa",
        description: "Fresh and zesty fish tacos topped with homemade mango salsa",
        image: "",
        cuisine: "mexican",
        difficulty: "medium",
        prepTime: 30,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "1lb white fish fillets",
            "8 corn tortillas",
            "1 ripe mango, diced",
            "1/2 red onion, finely diced",
            "1 jalapeño, seeded and minced",
            "1/4 cup cilantro, chopped",
            "2 limes, juiced",
            "2 tbsp olive oil",
            "1 tsp cumin",
            "1 tsp chili powder",
            "Salt and pepper to taste",
            "Cabbage slaw for serving"
        ],
        instructions: [
            "Season fish with cumin, chili powder, salt, and pepper.",
            "Make mango salsa by combining mango, red onion, jalapeño, cilantro, and lime juice.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Cook fish for 3-4 minutes per side until flaky.",
            "Warm tortillas in a dry skillet or microwave.",
            "Break fish into chunks and divide among tortillas.",
            "Top with mango salsa and cabbage slaw. Serve with lime wedges."
        ],
        tags: ["healthy", "gluten-free"],
        nutrition: {
            calories: 285,
            protein: 26,
            carbs: 35,
            fat: 8
        },
        rating: 4.6,
        reviews: 187,
        dateAdded: new Date('2025-01-03'),
        author: "Chef Carlos"
    }
];

// Recipe categories and filters
const RECIPE_CATEGORIES = {
    cuisine: [
        { id: 'italian', name: 'Italian', icon: '🍝' },
        { id: 'indian', name: 'Indian', icon: '🌶️' },
        { id: 'chinese', name: 'Chinese', icon: '🥢' },
        { id: 'mexican', name: 'Mexican', icon: '🌮' },
        { id: 'american', name: 'American', icon: '🍔' },
        { id: 'thai', name: 'Thai', icon: '🍜' },
        { id: 'french', name: 'French', icon: '🥐' }
    ],
    difficulty: [
        { id: 'easy', name: 'Easy' },
        { id: 'medium', name: 'Medium' },
        { id: 'hard', name: 'Hard' }
    ],
    tags: [
        { id: 'vegan', name: 'Vegan' },
        { id: 'vegetarian', name: 'Vegetarian' },
        { id: 'gluten-free', name: 'Gluten Free' },
        { id: 'dairy-free', name: 'Dairy Free' },
        { id: 'healthy', name: 'Healthy' },
        { id: 'quick', name: 'Quick' },
        { id: 'comfort-food', name: 'Comfort Food' },
        { id: 'spicy', name: 'Spicy' },
        { id: 'dessert', name: 'Dessert' }
    ]
};

// Sample quiz questions for recipe suggestions
const QUIZ_QUESTIONS = [
    {
        id: 1,
        question: "What's your current mood?",
        options: [
            { text: "I want comfort food", tags: ["comfort-food"], cuisine: null },
            { text: "Something fresh and light", tags: ["healthy"], cuisine: null },
            { text: "Spicy and bold flavors", tags: ["spicy"], cuisine: ["indian", "mexican"] },
            { text: "Something sweet", tags: ["dessert"], cuisine: null }
        ]
    },
    {
        id: 2,
        question: "How much time do you have?",
        options: [
            { text: "Quick - under 15 minutes", cookTime: 15 },
            { text: "Moderate - 15-30 minutes", cookTime: 30 },
            { text: "I have time - 30+ minutes", cookTime: 999 }
        ]
    },
    {
        id: 3,
        question: "What's your cooking skill level?",
        options: [
            { text: "Beginner - keep it simple", difficulty: "easy" },
            { text: "Intermediate - I can handle some complexity", difficulty: "medium" },
            { text: "Advanced - bring on the challenge", difficulty: "hard" }
        ]
    },
    {
        id: 4,
        question: "Any dietary preferences?",
        options: [
            { text: "No restrictions", tags: [] },
            { text: "Vegetarian", tags: ["vegetarian"] },
            { text: "Vegan", tags: ["vegan"] },
            { text: "Gluten-free", tags: ["gluten-free"] }
        ]
    }
];

// Utility functions for data manipulation
const DataUtils = {
    // Get all recipes
    getAllRecipes() {
        return [...SAMPLE_RECIPES];
    },

    // Get recipe by ID
    getRecipeById(id) {
        return SAMPLE_RECIPES.find(recipe => recipe.id === parseInt(id));
    },

    // Filter recipes by various criteria
    filterRecipes(filters) {
        let recipes = [...SAMPLE_RECIPES];

        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            recipes = recipes.filter(recipe => 
                recipe.name.toLowerCase().includes(searchTerm) ||
                recipe.description.toLowerCase().includes(searchTerm) ||
                recipe.ingredients.some(ingredient => 
                    ingredient.toLowerCase().includes(searchTerm)
                ) ||
                recipe.tags.some(tag => 
                    tag.toLowerCase().includes(searchTerm)
                )
            );
        }

        if (filters.cuisine) {
            recipes = recipes.filter(recipe => recipe.cuisine === filters.cuisine);
        }

        if (filters.difficulty) {
            recipes = recipes.filter(recipe => recipe.difficulty === filters.difficulty);
        }

        if (filters.maxTime) {
            recipes = recipes.filter(recipe => 
                (recipe.prepTime + recipe.cookTime) <= filters.maxTime
            );
        }

        if (filters.tags && filters.tags.length > 0) {
            recipes = recipes.filter(recipe => 
                filters.tags.some(tag => recipe.tags.includes(tag))
            );
        }

        return recipes;
    },

    // Sort recipes by criteria
    sortRecipes(recipes, sortBy) {
        const sorted = [...recipes];
        
        switch (sortBy) {
            case 'newest':
                return sorted.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            case 'popular':
                return sorted.sort((a, b) => b.reviews - a.reviews);
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'time':
                return sorted.sort((a, b) => (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime));
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return sorted;
        }
    },

    // Get featured recipes (high rating and recent)
    getFeaturedRecipes(limit = 6) {
        return this.sortRecipes(SAMPLE_RECIPES, 'rating').slice(0, limit);
    },

    // Get trending recipes (most reviewed recently)
    getTrendingRecipes(limit = 8) {
        return this.sortRecipes(SAMPLE_RECIPES, 'popular').slice(0, limit);
    },

    // Get random recipe for "Surprise Me" feature
    getRandomRecipe() {
        const randomIndex = Math.floor(Math.random() * SAMPLE_RECIPES.length);
        return SAMPLE_RECIPES[randomIndex];
    },

    // Get recipe suggestions based on quiz answers
    getQuizSuggestions(answers) {
        let filters = {};
        let preferredTags = [];
        let preferredCuisines = [];

        // Process quiz answers to build filters
        answers.forEach(answer => {
            if (answer.tags) {
                preferredTags.push(...answer.tags);
            }
            if (answer.cuisine) {
                preferredCuisines.push(...answer.cuisine);
            }
            if (answer.cookTime) {
                filters.maxTime = answer.cookTime;
            }
            if (answer.difficulty) {
                filters.difficulty = answer.difficulty;
            }
        });

        // Filter recipes based on quiz answers
        let suggestions = this.filterRecipes(filters);

        // Further filter by tags and cuisines if specified
        if (preferredTags.length > 0) {
            suggestions = suggestions.filter(recipe =>
                recipe.tags.some(tag => preferredTags.includes(tag))
            );
        }

        if (preferredCuisines.length > 0) {
            suggestions = suggestions.filter(recipe =>
                preferredCuisines.includes(recipe.cuisine)
            );
        }

        // If no matches, return high-rated recipes
        if (suggestions.length === 0) {
            suggestions = this.getFeaturedRecipes(3);
        }

        // Return top 3 suggestions
        return this.sortRecipes(suggestions, 'rating').slice(0, 3);
    },

    // Get search suggestions as user types
    getSearchSuggestions(query) {
        if (!query || query.length < 2) return [];

        const searchTerm = query.toLowerCase();
        const suggestions = new Set();

        // Add recipe names that match
        SAMPLE_RECIPES.forEach(recipe => {
            if (recipe.name.toLowerCase().includes(searchTerm)) {
                suggestions.add(recipe.name);
            }
        });

        // Add ingredients that match
        SAMPLE_RECIPES.forEach(recipe => {
            recipe.ingredients.forEach(ingredient => {
                const ingredientName = ingredient.split(',')[0].toLowerCase();
                if (ingredientName.includes(searchTerm)) {
                    suggestions.add(ingredient.split(',')[0]);
                }
            });
        });

        // Add cuisines that match
        RECIPE_CATEGORIES.cuisine.forEach(cuisine => {
            if (cuisine.name.toLowerCase().includes(searchTerm)) {
                suggestions.add(cuisine.name);
            }
        });

        return Array.from(suggestions).slice(0, 8);
    },

    // Format time for display
    formatTime(minutes) {
        if (minutes < 60) {
            return `${minutes} min`;
        } else {
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
        }
    },

    // Generate recipe ID for new recipes
    generateId() {
        const existingIds = SAMPLE_RECIPES.map(recipe => recipe.id);
        return Math.max(...existingIds) + 1;
    },

    // Add new recipe to the collection
    addRecipe(recipeData) {
        const newRecipe = {
            id: this.generateId(),
            ...recipeData,
            rating: 0,
            reviews: 0,
            dateAdded: new Date(),
            author: "Community"
        };
        
        SAMPLE_RECIPES.push(newRecipe);
        return newRecipe;
    }
};

// Local Storage utilities for persisting data
const StorageUtils = {
    // Favorites management
    getFavorites() {
        try {
            return JSON.parse(localStorage.getItem('favorites') || '[]');
        } catch (e) {
            return [];
        }
    },

    addToFavorites(recipeId) {
        const favorites = this.getFavorites();
        if (!favorites.includes(recipeId)) {
            favorites.push(recipeId);
            localStorage.setItem('favorites', JSON.stringify(favorites));
        }
        return favorites;
    },

    removeFromFavorites(recipeId) {
        const favorites = this.getFavorites();
        const updated = favorites.filter(id => id !== recipeId);
        localStorage.setItem('favorites', JSON.stringify(updated));
        return updated;
    },

    isFavorite(recipeId) {
        return this.getFavorites().includes(recipeId);
    },

    // User recipes management
    getUserRecipes() {
        try {
            return JSON.parse(localStorage.getItem('userRecipes') || '[]');
        } catch (e) {
            return [];
        }
    },

    saveUserRecipe(recipe) {
        const userRecipes = this.getUserRecipes();
        userRecipes.push(recipe);
        localStorage.setItem('userRecipes', JSON.stringify(userRecipes));
        return recipe;
    },

    deleteUserRecipe(recipeId) {
        const userRecipes = this.getUserRecipes();
        const updated = userRecipes.filter(recipe => recipe.id !== recipeId);
        localStorage.setItem('userRecipes', JSON.stringify(updated));
        return updated;
    },

    // User settings
    getUserSettings() {
        try {
            return JSON.parse(localStorage.getItem('userSettings') || '{}');
        } catch (e) {
            return {};
        }
    },

    saveUserSettings(settings) {
        const currentSettings = this.getUserSettings();
        const updatedSettings = { ...currentSettings, ...settings };
        localStorage.setItem('userSettings', JSON.stringify(updatedSettings));
        return updatedSettings;
    },

    // Theme management
    getTheme() {
        return localStorage.getItem('theme') || 'light';
    },

    setTheme(theme) {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    },

    // User profile
    getUserProfile() {
        try {
            return JSON.parse(localStorage.getItem('userProfile') || 'null');
        } catch (e) {
            return null;
        }
    },

    saveUserProfile(profile) {
        localStorage.setItem('userProfile', JSON.stringify(profile));
        return profile;
    },

    clearUserProfile() {
        localStorage.removeItem('userProfile');
    },

    // Search history
    getSearchHistory() {
        try {
            return JSON.parse(localStorage.getItem('searchHistory') || '[]');
        } catch (e) {
            return [];
        }
    },

    addToSearchHistory(query) {
        if (!query.trim()) return;
        
        let history = this.getSearchHistory();
        history = history.filter(item => item !== query); // Remove duplicates
        history.unshift(query); // Add to beginning
        history = history.slice(0, 10); // Keep only last 10 searches
        
        localStorage.setItem('searchHistory', JSON.stringify(history));
        return history;
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SAMPLE_RECIPES, RECIPE_CATEGORIES, QUIZ_QUESTIONS, DataUtils, StorageUtils };
}
