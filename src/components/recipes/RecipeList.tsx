'use client';

import { getRecipeByName, mockRecipes } from '@/lib/recipes';
import { RecipeCard } from './RecipeCard';
import { Skeleton } from '../ui/skeleton';
import { Frown } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type RecipeListProps = {
  recipeNames: string[];
  isLoading: boolean;
  error: string | null;
};

export function RecipeList({ recipeNames, isLoading, error }: RecipeListProps) {
  if (isLoading) {
    return (
      <div>
        <h2 className="font-headline text-3xl mb-4">Finding recipes...</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-[200px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
        <Frown className="mx-auto h-12 w-12 text-destructive" />
        <h3 className="mt-2 text-xl font-headline text-destructive">Oops! Something went wrong.</h3>
        <p className="mt-1 text-sm text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (recipeNames.length === 0) {
    return null;
  }
  
  const recipes = recipeNames
    .map(name => getRecipeByName(name))
    .filter((recipe): recipe is NonNullable<typeof recipe> => recipe !== undefined);

  if (recipes.length === 0 && recipeNames.length > 0) {
    const emptyImage = PlaceHolderImages.find(img => img.id === 'empty');
     return (
        <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg flex flex-col items-center">
            {emptyImage && (
                <Image 
                    src={emptyImage.imageUrl} 
                    alt={emptyImage.description} 
                    data-ai-hint={emptyImage.imageHint}
                    width={200}
                    height={150}
                    className="rounded-lg mb-4 opacity-70"
                />
            )}
            <h3 className="mt-2 text-xl font-headline">No Recipes Found</h3>
            <p className="mt-1 text-sm text-muted-foreground">We couldn't find matching recipes in our cookbook for your ingredients. Please try different ones.</p>
        </div>
     )
  }

  return (
    <div>
      <h2 className="font-headline text-3xl mb-4">Here's what you can make:</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
