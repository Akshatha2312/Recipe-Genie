export type Recipe = {
  id: string;
  name: string;
  image: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: string;
  nutritionalInfo: string;
};

export type Dish = {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
};
