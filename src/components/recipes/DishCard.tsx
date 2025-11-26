import Link from 'next/link';
import Image from 'next/image';
import type { Dish } from '@/lib/types';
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
import { Badge } from '../ui/badge';

interface DishCardProps {
  dish: Dish;
  className?: string;
}

export function DishCard({ dish, className }: DishCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === dish.image);

  return (
    <Card className={cn("h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1", className)}>
      <CardHeader className="p-0">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-t-lg">
          {placeholder ? (
            <Image
              src={placeholder.imageUrl}
              alt={dish.name}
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
        <CardTitle className="font-headline text-xl mb-1 leading-tight">{dish.name}</CardTitle>
        <CardDescription className="font-body text-sm">{dish.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
         <Badge variant="outline">{dish.country}</Badge>
      </CardFooter>
    </Card>
  );
}
