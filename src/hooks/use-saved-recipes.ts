"use client";

import { useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';
import type { Recipe } from '@/lib/types';

const STORAGE_KEY = 'recipe-genie-saved-recipes';

export function useSavedRecipes() {
  const [savedRecipeIds, setSavedRecipeIds] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const savedItems = localStorage.getItem(STORAGE_KEY);
      if (savedItems) {
        setSavedRecipeIds(JSON.parse(savedItems));
      }
    } catch (error) {
      console.error("Failed to parse saved recipes from localStorage", error);
      setSavedRecipeIds([]);
    }
    setIsInitialized(true);
  }, []);

  const updateLocalStorage = (ids: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (error) {
      console.error("Failed to save recipes to localStorage", error);
      toast({
        title: "Error saving recipe",
        description: "Could not save your recipe. Please try again.",
        variant: "destructive",
      });
    }
  };

  const saveRecipe = useCallback((recipe: Recipe) => {
    setSavedRecipeIds(prevIds => {
      if (prevIds.includes(recipe.id)) {
        return prevIds;
      }
      const newIds = [...prevIds, recipe.id];
      updateLocalStorage(newIds);
      toast({
        title: "Recipe Saved!",
        description: `"${recipe.name}" has been added to your saved recipes.`,
      });
      return newIds;
    });
  }, []);

  const unsaveRecipe = useCallback((recipeId: string) => {
    setSavedRecipeIds(prevIds => {
      const newIds = prevIds.filter(id => id !== recipeId);
      updateLocalStorage(newIds);
      toast({
        title: "Recipe Removed",
        description: "The recipe has been removed from your saved list.",
      });
      return newIds;
    });
  }, []);

  const isSaved = useCallback((recipeId: string) => {
    return savedRecipeIds.includes(recipeId);
  }, [savedRecipeIds]);

  return { savedRecipeIds, saveRecipe, unsaveRecipe, isSaved, isInitialized };
}
