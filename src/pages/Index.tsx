import { useState } from "react";
import { AdviceBoard } from "@/components/AdviceBoard";
import { AdviceForm } from "@/components/AdviceForm";

const Index = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAdviceSubmitted = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="text-center mb-12 animate-appear">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 drop-shadow-sm">
          A Little Note From You🎐
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A cozy corner of the internet where wisdom is shared, one note at a time.
        </p>
      </header>

      <main className="container mx-auto max-w-7xl">
        <AdviceForm onSuccess={handleAdviceSubmitted} />
        <AdviceBoard key={refreshKey} />
      </main>

      <footer className="text-center mt-16 pb-8 text-muted-foreground text-sm">
        <p>Made with ❤️ for sharing your words</p>
      </footer>
    </div>
  );
};

export default Index;
