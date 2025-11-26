'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { generateRecipesFromIngredients } from '@/ai/flows/generate-recipes-from-ingredients';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, LoaderCircle } from 'lucide-react';
import { RecipeList } from './RecipeList';

const formSchema = z.object({
  ingredients: z
    .string()
    .min(10, {
      message: 'Please enter at least 10 characters of ingredients.',
    })
    .max(500, {
      message: 'Please keep your ingredients list under 500 characters.',
    }),
});

export function RecipeGenerator() {
  const [generatedRecipes, setGeneratedRecipes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setGeneratedRecipes([]);

    try {
      const result = await generateRecipesFromIngredients({
        ingredients: values.ingredients,
      });
      setGeneratedRecipes(result.recipes);
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating recipes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-lg border-2 border-primary/20">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="ingredients"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-headline">Your Ingredients</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., chicken breast, rice, broccoli, soy sauce"
                        className="min-h-[100px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Enter the ingredients you have, separated by commas.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles />
                    Generate Recipes
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <RecipeList
        recipeNames={generatedRecipes}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
