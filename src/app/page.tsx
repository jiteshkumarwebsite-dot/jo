import { AppHeader } from '@/components/layout/header';
import { TrendingSuggestions } from '@/components/ai/trending-suggestions';
import { VideoFeed } from '@/components/video-feed';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section id="trending-ai" className="mb-12">
          <h2 className="text-3xl font-bold font-headline mb-2 text-primary">Content Catalyst AI</h2>
          <p className="text-muted-foreground mb-6 text-lg">
            Enter your interests to discover trending topics and video ideas that will captivate your audience.
          </p>
          <TrendingSuggestions />
        </section>
        
        <Separator className="my-8" />

        <section id="video-feed">
           <h2 className="text-3xl font-bold font-headline mb-6">Trending Videos</h2>
          <VideoFeed />
        </section>
      </main>
    </div>
  );
}
