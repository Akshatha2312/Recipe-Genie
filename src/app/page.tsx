import Image from 'next/image';
import { RecipeGenerator } from '@/components/recipes/RecipeGenerator';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <div className="flex flex-col">
      <div className="relative w-full h-64 md:h-80 overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center -mt-8">
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-foreground drop-shadow-lg">
              Recipe Genie
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground mt-2 max-w-md mx-auto drop-shadow-sm">
              Turn your pantry ingredients into delicious meals. What do you have today?
            </p>
          </div>
        </div>
      </div>
      <main className="container mx-auto px-4 py-8 -mt-16 z-10">
        <RecipeGenerator />
      </main>
    </div>
  );
}
