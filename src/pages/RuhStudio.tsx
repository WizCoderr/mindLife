import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, Award, Clock } from "lucide-react";

const RuhStudio = () => {
  const psychologists = [
    {
      name: "Dr. Sarah Chen",
      specialty: "ADHD & Neurodevelopmental Disorders",
      experience: "12 years",
      rating: 4.9,
      available: true
    },
    {
      name: "Dr. Michael Roberts",
      specialty: "Alzheimer's & Cognitive Therapy",
      experience: "15 years",
      rating: 4.8,
      available: true
    },
    {
      name: "Dr. Priya Sharma",
      specialty: "Mindfulness & Meditation Therapy",
      experience: "10 years",
      rating: 5.0,
      available: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-gradient-to-br from-secondary to-primary rounded-3xl mb-6">
              <Users className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">
              Ruh<span className="bg-gradient-primary bg-clip-text text-transparent">Studio</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with certified psychologists and wellness experts for personalized mental health support
            </p>
          </div>

          {/* CTA Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-all hover:shadow-elegant">
              <Award className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">For Psychologists</h3>
              <p className="text-muted-foreground mb-6">
                Register as a wellness expert and help individuals on their mental health journey
              </p>
              <Button className="bg-gradient-primary hover:shadow-glow w-full">
                Register as Expert
              </Button>
            </Card>

            <Card className="p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-all hover:shadow-elegant">
              <Calendar className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-2xl font-bold mb-3">For Clients</h3>
              <p className="text-muted-foreground mb-6">
                Book sessions with certified professionals tailored to your specific needs
              </p>
              <Button className="bg-gradient-primary hover:shadow-glow w-full">
                Book a Session
              </Button>
            </Card>
          </div>

          {/* Featured Psychologists */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-8">Featured Wellness Experts</h2>
            <div className="space-y-6">
              {psychologists.map((psychologist, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-border/50 hover:border-primary/50 transition-all hover:shadow-elegant">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{psychologist.name}</h3>
                      <p className="text-primary mb-2">{psychologist.specialty}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {psychologist.experience}
                        </span>
                        <span>⭐ {psychologist.rating}/5.0</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`px-3 py-1 rounded-full text-sm mb-4 ${
                        psychologist.available 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {psychologist.available ? 'Available' : 'Booked'}
                      </div>
                      <Button 
                        className="bg-gradient-primary hover:shadow-glow"
                        disabled={!psychologist.available}
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <Card className="p-8 bg-gradient-card border-primary/30">
            <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: 1, title: "Choose Expert", desc: "Browse and select from certified psychologists" },
                { step: 2, title: "Book Session", desc: "Schedule at your convenient time" },
                { step: 3, title: "Start Journey", desc: "Begin your personalized wellness program" }
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RuhStudio;
