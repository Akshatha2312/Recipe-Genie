import { getRecipeBySlug } from '@/lib/recipes';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Clock, Users, UtensilsCrossed, Leaf, BrainCircuit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { summarizeRecipeNutritionalInfo } from '@/ai/flows/summarize-recipe-nutritional-info';
import { SaveRecipeButton } from '@/components/recipes/SaveRecipeButton';

type RecipePageProps = {
  params: {
    slug: string;
  };
};

async function NutritionalSummary({ recipe }: { recipe: NonNullable<ReturnType<typeof getRecipeBySlug>> }) {
  try {
    const summary = await summarizeRecipeNutritionalInfo({
      recipeName: recipe.name,
      ingredients: recipe.ingredients.join(', '),
      instructions: recipe.instructions.join(' '),
      nutritionalInformation: recipe.nutritionalInfo,
    });
    return <p className="font-body text-sm text-muted-foreground">{summary.summary}</p>;
  } catch (error) {
    console.error("Failed to get nutritional summary:", error);
    return <p className="font-body text-sm text-destructive">Could not load AI summary.</p>;
  }
}

export default async function RecipePage({ params }: RecipePageProps) {
  const recipe = getRecipeBySlug(params.slug);

  if (!recipe) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find(p => p.id === recipe.image);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="space-y-8">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">{recipe.name}</h1>
          <p className="font-body text-lg text-muted-foreground">{recipe.description}</p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-lg">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={recipe.name}
              data-ai-hint={placeholder.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
        </div>

        <Card>
          <CardContent className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center gap-1">
              <Clock className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Prep Time</span>
              <span className="text-xs text-muted-foreground">{recipe.prepTime}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <UtensilsCrossed className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Cook Time</span>
              <span className="text-xs text-muted-foreground">{recipe.cookTime}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Users className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Servings</span>
              <span className="text-xs text-muted-foreground">{recipe.servings}</span>
            </div>
            <div className="flex flex-col items-center gap-1 col-span-2 md:col-span-1 mt-4 md:mt-0">
               <SaveRecipeButton recipe={recipe} />
            </div>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-accent" />
                  Ingredients
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 font-body text-sm">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2 mt-1 block h-1.5 w-1.5 rounded-full bg-primary" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-accent" />
                        AI Nutrition Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <NutritionalSummary recipe={recipe} />
                </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                    <ol className="space-y-6 font-body">
                      {recipe.instructions.map((step, index) => (
                        <li key={index} className="flex items-start gap-4">
                          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold font-headline">
                            {index + 1}
                          </div>
                          <p className="pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
