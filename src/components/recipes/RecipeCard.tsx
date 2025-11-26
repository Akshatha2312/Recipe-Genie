import Link from 'next/link';
import Image from 'next/image';
import { Clock, Users } from 'lucide-react';
import type { Recipe } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface RecipeCardProps {
  recipe: Recipe;
  className?: string;
}

export function RecipeCard({ recipe, className }: RecipeCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === recipe.image);

  return (
    <Link href={`/recipes/${recipe.id}`} className="group block">
      <Card className={cn("h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1", className)}>
        <CardHeader className="p-0">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-t-lg">
            {placeholder ? (
              <Image
                src={placeholder.imageUrl}
                alt={recipe.name}
                data-ai-hint={placeholder.imageHint}
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
            ) : (
                <div className="flex items-center justify-center h-full bg-muted">
                    <span className="text-muted-foreground">No Image</span>
                </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <CardTitle className="font-headline text-xl mb-1 leading-tight">{recipe.name}</CardTitle>
          <CardDescription className="font-body text-sm">{recipe.description}</CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0 text-sm text-muted-foreground flex justify-between">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{recipe.cookTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{recipe.servings} servings</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
