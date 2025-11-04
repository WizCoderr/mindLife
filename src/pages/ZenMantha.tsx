import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flower2, Palette, Wind, Play } from "lucide-react";

const ZenMantha = () => {
  const practices = [
    {
      title: "Buddhist Mandala",
      description: "Sacred geometric patterns for meditation and focus",
      icon: Flower2,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Zen Colors",
      description: "Japanese-inspired color therapy for emotional balance",
      icon: Palette,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Yog Nidra",
      description: "Deep relaxation through guided yogic sleep meditation",
      icon: Wind,
      color: "from-green-500 to-teal-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-gradient-to-br from-accent to-secondary rounded-3xl mb-6">
              <Flower2 className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">
              Zen<span className="bg-gradient-primary bg-clip-text text-transparent">Mantha</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore the fusion of Buddhist Mandala art, Japanese Zen aesthetics, and ancient Indian Yog Nidra practices
            </p>
          </div>

          {/* Practices Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {practices.map((practice, index) => {
              const Icon = practice.icon;
              return (
                <Card key={index} className="p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-all hover:shadow-elegant group text-center">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${practice.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {practice.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {practice.description}
                  </p>
                  <Button className="bg-gradient-primary hover:shadow-glow w-full">
                    Explore
                  </Button>
                </Card>
              );
            })}
          </div>

          {/* Yog Nidra Video Section */}
          <Card className="p-8 bg-gradient-card border-primary/30 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Wind className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Yog Nidra Deep Relaxation</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Experience the profound relaxation of Yog Nidra through this guided session
            </p>
            <div className="aspect-video bg-muted/50 rounded-xl overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/_j0vLXonSKQ"
                title="Yog Nidra Session"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </Card>

          {/* Interactive Mandala Canvas */}
          <Card className="p-8 bg-gradient-card border-border/50">
            <div className="flex items-center gap-4 mb-6">
              <Flower2 className="w-8 h-8 text-accent" />
              <h2 className="text-3xl font-bold">Interactive Mandala Canvas</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Create your own sacred mandala patterns for meditation and focus
            </p>
            <div className="aspect-square bg-muted/50 rounded-xl flex items-center justify-center max-w-md mx-auto">
              <div className="text-center">
                <Palette className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Mandala drawing tool coming soon</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ZenMantha;
