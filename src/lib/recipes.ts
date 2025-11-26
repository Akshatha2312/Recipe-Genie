import type { Recipe } from '@/lib/types';

export const mockRecipes: Recipe[] = [
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    image: 'carbonara',
    description: 'A classic Roman pasta dish that is simple yet incredibly flavorful.',
    ingredients: [
      '200g spaghetti',
      '100g pancetta or guanciale',
      '2 large eggs',
      '50g pecorino cheese, grated',
      '50g parmesan cheese, grated',
      '2 cloves garlic, crushed',
      'Freshly ground black pepper',
      'Salt',
    ],
    instructions: [
      'Bring a large pot of salted water to a boil and cook the spaghetti until al dente.',
      'While the pasta cooks, heat a large skillet over medium heat. Add the pancetta and cook until crisp. Add the garlic for the last minute of cooking.',
      'In a medium bowl, whisk together the eggs and grated cheeses. Season with a generous amount of black pepper.',
      'Drain the pasta, reserving about 1 cup of the pasta water. Add the hot pasta to the skillet with the pancetta and toss to combine.',
      'Remove the skillet from the heat and pour in the egg and cheese mixture, stirring quickly to create a creamy sauce. If the sauce is too thick, add a little of the reserved pasta water.',
      'Serve immediately, with an extra sprinkle of cheese and black pepper.',
    ],
    prepTime: '10 min',
    cookTime: '15 min',
    servings: '2',
    nutritionalInfo: 'Calories: ~700 kcal, Protein: 30g, Fat: 40g, Carbohydrates: 55g. A rich and indulgent dish, high in protein and fats.',
  },
  {
    id: 'classic-tuna-melt',
    name: 'Classic Tuna Melt',
    image: 'tuna-melt',
    description: 'The ultimate comfort food sandwich, gooey and satisfying.',
    ingredients: [
      '1 can (5 oz) tuna, drained',
      '1/4 cup mayonnaise',
      '1 tbsp chopped celery',
      '1 tbsp chopped red onion',
      '1 tsp lemon juice',
      'Salt and pepper to taste',
      '4 slices of bread (sourdough or rye are great)',
      '4 slices of cheddar or swiss cheese',
      '2 tbsp butter',
    ],
    instructions: [
      'In a small bowl, mix together the tuna, mayonnaise, celery, red onion, and lemon juice. Season with salt and pepper.',
      'Lay out the 4 slices of bread. Place a slice of cheese on each slice. Top two of the slices with the tuna salad mixture.',
      'Place the remaining two slices of bread on top, cheese-side down, to form two sandwiches.',
      'Melt the butter in a skillet over medium heat. Carefully place the sandwiches in the skillet.',
      'Cook for 3-5 minutes per side, until the bread is golden brown and toasted, and the cheese is completely melted.',
      'Slice in half and serve immediately.',
    ],
    prepTime: '10 min',
    cookTime: '10 min',
    servings: '2',
    nutritionalInfo: 'Calories: ~550 kcal, Protein: 25g, Fat: 35g, Carbohydrates: 30g. A good source of protein and omega-3 fatty acids.',
  },
  {
    id: 'cheese-omelette',
    name: 'Cheese Omelette',
    image: 'omelette',
    description: 'A quick, easy, and protein-packed breakfast or light meal.',
    ingredients: [
        '3 large eggs',
        '1 tbsp milk or water',
        'Salt and freshly ground black pepper',
        '1/2 cup shredded cheddar or Gruyère cheese',
        '1 tbsp unsalted butter',
        'Optional: chives or parsley for garnish'
    ],
    instructions: [
        'In a bowl, whisk the eggs, milk, salt, and pepper until the mixture is pale and frothy.',
        'Melt the butter in a non-stick skillet over medium-high heat, swirling to coat the bottom of the pan.',
        'Pour the egg mixture into the hot pan. Let it cook for about 30 seconds, then use a spatula to gently push the cooked edges toward the center, tilting the pan to let uncooked egg flow underneath.',
        'Continue this process until the omelette is mostly set but still slightly soft in the center, about 2-3 minutes.',
        'Sprinkle the cheese over one half of the omelette.',
        'Carefully fold the other half over the cheese. Cook for another 30 seconds, or until the cheese is melted.',
        'Slide the omelette onto a plate and garnish with fresh herbs if desired.'
    ],
    prepTime: '5 min',
    cookTime: '5 min',
    servings: '1',
    nutritionalInfo: 'Calories: ~400 kcal, Protein: 25g, Fat: 30g, Carbohydrates: 2g. An excellent source of protein and fat, perfect for a low-carb diet.'
  },
  {
    id: 'avocado-toast',
    name: 'Avocado Toast',
    image: 'avocado-toast',
    description: 'A simple and popular breakfast item.',
    ingredients: [
      '1 ripe avocado',
      '2 slices of bread, toasted',
      '1/2 lemon, juiced',
      'Salt and pepper to taste',
      'Red pepper flakes (optional)',
    ],
    instructions: [
      'Mash the avocado in a bowl.',
      'Mix in lemon juice, salt, and pepper.',
      'Spread the avocado mixture on the toasted bread.',
      'Sprinkle with red pepper flakes if desired.',
    ],
    prepTime: '5 min',
    cookTime: '2 min',
    servings: '2',
    nutritionalInfo: 'Calories: ~300 kcal, Protein: 8g, Fat: 20g, Carbohydrates: 25g.',
  }
];

export const getRecipeBySlug = (slug: string): Recipe | undefined => {
  return mockRecipes.find(recipe => recipe.id === slug);
};

export const getRecipesByIds = (ids: string[]): Recipe[] => {
  return mockRecipes.filter(recipe => ids.includes(recipe.id));
}

export const getRecipeByName = (name: string): Recipe | undefined => {
    // This is a simplified search for mock data. In a real app, this would be a more robust search or a DB query.
    return mockRecipes.find(recipe => recipe.name.toLowerCase() === name.toLowerCase());
}
