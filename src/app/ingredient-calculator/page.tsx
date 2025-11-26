'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, Scale, ChefHat, Frown } from 'lucide-react';
import {
  getIngredientsForDish,
  type GetIngredientsForDishOutput,
} from '@/ai/flows/get-ingredients-for-dish';

const formSchema = z.object({
  dishName: z.string().min(2, {
    message: 'Dish name must be at least 2 characters.',
  }),
  portions: z.coerce.number().int().min(1, {
    message: 'Please enter at least 1 portion.',
  }),
});

export default function IngredientCalculatorPage() {
  const [result, setResult] = useState<GetIngredientsForDishOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dishName: '',
      portions: 1,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await getIngredientsForDish(values);
      setResult(response);
    } catch (e) {
      console.error(e);
      setError('An error occurred while calculating ingredients. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center gap-3">
        <Scale className="h-8 w-8 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Ingredient Calculator</h1>
          <p className="text-muted-foreground mt-1">Get the exact ingredient list for any dish.</p>
        </div>
      </div>
      <div className="max-w-xl mx-auto space-y-8">
        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="dishName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dish Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Spaghetti Carbonara" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="portions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Portions</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                  {isLoading ? (
                    <>
                      <LoaderCircle className="animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <ChefHat />
                      Get Ingredients
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {isLoading && (
          <Card>
             <CardHeader>
                <CardTitle className="font-headline">Your Ingredients</CardTitle>
             </CardHeader>
            <CardContent className="space-y-4">
                 {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex justify-between items-center animate-pulse">
                        <div className="h-4 bg-muted rounded w-1/3"></div>
                        <div className="h-4 bg-muted rounded w-1/4"></div>
                    </div>
                ))}
            </CardContent>
          </Card>
        )}

        {error && (
            <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
                <Frown className="mx-auto h-12 w-12 text-destructive" />
                <h3 className="mt-2 text-xl font-headline text-destructive">Oops! Something went wrong.</h3>
                <p className="mt-1 text-sm text-muted-foreground">{error}</p>
            </div>
        )}

        {result && result.ingredients.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Ingredients for {form.getValues('portions')} serving{form.getValues('portions') > 1 ? 's' : ''} of {form.getValues('dishName')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 font-body">
                {result.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex justify-between items-center border-b pb-3">
                    <span className="font-medium">{ingredient.name}</span>
                    <span className="text-muted-foreground">{ingredient.quantity}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
