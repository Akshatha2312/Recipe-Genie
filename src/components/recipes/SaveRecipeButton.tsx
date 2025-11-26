'use client';

import { Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSavedRecipes } from '@/hooks/use-saved-recipes';
import type { Recipe } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Skeleton } from '../ui/skeleton';

interface SaveRecipeButtonProps {
  recipe: Recipe;
}

export function SaveRecipeButton({ recipe }: SaveRecipeButtonProps) {
  const { isSaved, saveRecipe, unsaveRecipe, isInitialized } = useSavedRecipes();
  const saved = isSaved(recipe.id);

  if (!isInitialized) {
    return <Skeleton className="h-10 w-36 rounded-md" />;
  }

  const handleToggleSave = () => {
    if (saved) {
      unsaveRecipe(recipe.id);
    } else {
      saveRecipe(recipe);
    }
  };

  return (
    <Button variant="outline" onClick={handleToggleSave}>
      <Bookmark
        className={cn('mr-2 h-4 w-4', saved && 'fill-primary text-primary')}
      />
      {saved ? 'Saved' : 'Save Recipe'}
    </Button>
  );
}
