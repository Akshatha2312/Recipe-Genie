'use client';

import { useSavedRecipes } from '@/hooks/use-saved-recipes';
import { getRecipesByIds } from '@/lib/recipes';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { Bookmark } from 'lucide-react';

export default function SavedRecipesPage() {
  const { savedRecipeIds, isInitialized } = useSavedRecipes();
  
  if (!isInitialized) {
     return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => <div key={i} className="bg-muted rounded-lg aspect-[4/5] animate-pulse" />)}
            </div>
        </div>
     );
  }

  const savedRecipes = getRecipesByIds(savedRecipeIds);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold">Saved Recipes</h1>
        <p className="text-muted-foreground mt-1">Your collection of culinary inspiration.</p>
      </div>

      {savedRecipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-4 border-2 border-dashed rounded-lg">
          <Bookmark className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-xl font-headline">No Recipes Saved Yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore recipes and click the "Save Recipe" button to add them here.
          </p>
        </div>
      )}
    </div>
  );
}
