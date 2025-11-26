import { worldDishes } from '@/lib/world-dishes';
import { DishCard } from '@/components/recipes/DishCard';
import { Globe } from 'lucide-react';

export default function WorldDishesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center gap-3">
        <Globe className="h-8 w-8 text-primary" />
        <div>
            <h1 className="font-headline text-4xl font-bold">Dishes Around the World</h1>
            <p className="text-muted-foreground mt-1">A culinary journey showcasing global flavors.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {worldDishes.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}
