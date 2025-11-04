import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Flower2, Users, Sparkles, Heart, Music } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.png";
import mascot from "@/assets/mindlofi-mascot.png";

const Index = () => {
  const features = [
    {
      icon: Brain,
      title: "NeuroWellness Hub",
      description: "Specialized programs for ADHD, Dyslexia, Alzheimer's, and Parkinson's with AI-guided therapy",
      color: "from-primary to-primary-glow",
      link: "/neurohub"
    },
    {
      icon: Flower2,
      title: "ZenMantha",
      description: "Explore Buddhist Mandalas, Zen aesthetics, and deep Yog Nidra relaxation practices",
      color: "from-accent to-secondary",
      link: "/zenmantha"
    },
    {
      icon: Users,
      title: "RuhStudio",
      description: "Connect with certified psychologists and wellness experts for personalized guidance",
      color: "from-secondary to-primary",
      link: "/ruhstudio"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-glow" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Floating Mascot */}
            <img 
              src={mascot} 
              alt="MindLoFi Mascot" 
              className="w-32 h-32 mx-auto mb-8 animate-float"
            />
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Your Journey to
              </span>
              <br />
              <span className="text-foreground">Mental Wellness</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in">
              A neuro-inclusive platform blending psychology, meditation, and cultural mindfulness 
              to support ADHD, Dyslexia, Alzheimer's, and Parkinson's.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link to="/auth">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:shadow-glow transition-all text-lg px-8 py-6"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
              </Link>
              <Link to="/neurohub">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-primary/30 hover:border-primary text-lg px-8 py-6"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Explore Programs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Holistic Wellness <span className="bg-gradient-primary bg-clip-text text-transparent">Ecosystem</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Three powerful modules working together to support your mental wellness journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map(({ icon: Icon, title, description, color, link }, index) => (
              <Link to={link} key={index}>
                <Card className="p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-all hover:shadow-elegant group cursor-pointer h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Stats */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10K+", label: "Active Users" },
              { value: "500+", label: "Wellness Sessions" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "24/7", label: "Support Available" }
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12 bg-gradient-card border-primary/30 shadow-elegant text-center">
            <Music className="w-16 h-16 mx-auto mb-6 text-primary animate-pulse-glow" />
            <h2 className="text-4xl font-bold mb-4">
              Begin Your Mindful Journey Today
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join thousands finding peace, clarity, and wellness through our neuro-inclusive platform
            </p>
            <Link to="/auth">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all text-lg px-12 py-6"
              >
                Get Started Free
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
