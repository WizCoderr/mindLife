import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Brain, BookOpen, Video, Music, TrendingUp, Lock, CheckCircle2, PlayCircle, Clock, Target } from "lucide-react";
import { useState } from "react";

const NeuroHub = () => {
  const [activeProgram, setActiveProgram] = useState("adhd");

  const programs = {
    adhd: {
      title: "ADHD Focus Program",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      progress: 45,
      chapters: [
        {
          id: 1,
          title: "Understanding ADHD",
          duration: "25 min",
          completed: true,
          lessons: [
            { title: "What is ADHD?", type: "video", duration: "8 min", completed: true },
            { title: "Brain Chemistry & ADHD", type: "article", duration: "5 min", completed: true },
            { title: "Daily Life Impact", type: "interactive", duration: "12 min", completed: true }
          ]
        },
        {
          id: 2,
          title: "Focus Enhancement Techniques",
          duration: "35 min",
          completed: true,
          lessons: [
            { title: "Pomodoro Technique for ADHD", type: "video", duration: "10 min", completed: true },
            { title: "Environment Optimization", type: "article", duration: "8 min", completed: true },
            { title: "Focus Practice Session", type: "exercise", duration: "17 min", completed: true }
          ]
        },
        {
          id: 3,
          title: "Time Management Strategies",
          duration: "40 min",
          completed: false,
          lessons: [
            { title: "Time Blocking Basics", type: "video", duration: "12 min", completed: true },
            { title: "Priority Matrix", type: "interactive", duration: "15 min", completed: false },
            { title: "Daily Planning Practice", type: "exercise", duration: "13 min", completed: false }
          ]
        },
        {
          id: 4,
          title: "Emotional Regulation",
          duration: "30 min",
          completed: false,
          lessons: [
            { title: "Understanding Emotional Dysregulation", type: "video", duration: "10 min", completed: false },
            { title: "Mindfulness for ADHD", type: "audio", duration: "12 min", completed: false },
            { title: "Breathing Techniques", type: "exercise", duration: "8 min", completed: false }
          ]
        },
        {
          id: 5,
          title: "Building Sustainable Habits",
          duration: "45 min",
          completed: false,
          lessons: [
            { title: "Habit Stacking", type: "video", duration: "15 min", completed: false },
            { title: "Reward Systems", type: "article", duration: "10 min", completed: false },
            { title: "Weekly Habit Tracker", type: "interactive", duration: "20 min", completed: false }
          ]
        }
      ]
    },
    dyslexia: {
      title: "Dyslexia Support Program",
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
      progress: 30,
      chapters: [
        {
          id: 1,
          title: "Understanding Dyslexia",
          duration: "30 min",
          completed: true,
          lessons: [
            { title: "What is Dyslexia?", type: "video", duration: "10 min", completed: true },
            { title: "Brain Processing & Reading", type: "article", duration: "8 min", completed: true },
            { title: "Strengths of Dyslexic Minds", type: "interactive", duration: "12 min", completed: true }
          ]
        },
        {
          id: 2,
          title: "Reading Strategies",
          duration: "40 min",
          completed: false,
          lessons: [
            { title: "Multisensory Reading", type: "video", duration: "15 min", completed: true },
            { title: "Phonemic Awareness", type: "exercise", duration: "15 min", completed: false },
            { title: "Reading Practice", type: "interactive", duration: "10 min", completed: false }
          ]
        },
        {
          id: 3,
          title: "Writing Support",
          duration: "35 min",
          completed: false,
          lessons: [
            { title: "Structured Writing Methods", type: "video", duration: "12 min", completed: false },
            { title: "Assistive Technology Tools", type: "article", duration: "10 min", completed: false },
            { title: "Creative Writing Exercise", type: "exercise", duration: "13 min", completed: false }
          ]
        },
        {
          id: 4,
          title: "Memory & Organization",
          duration: "30 min",
          completed: false,
          lessons: [
            { title: "Visual Memory Techniques", type: "video", duration: "10 min", completed: false },
            { title: "Mind Mapping", type: "interactive", duration: "12 min", completed: false },
            { title: "Organization Systems", type: "article", duration: "8 min", completed: false }
          ]
        }
      ]
    },
    alzheimer: {
      title: "Alzheimer's Care Program",
      icon: TrendingUp,
      color: "from-green-500 to-teal-500",
      progress: 20,
      chapters: [
        {
          id: 1,
          title: "Understanding Alzheimer's",
          duration: "25 min",
          completed: true,
          lessons: [
            { title: "What is Alzheimer's Disease?", type: "video", duration: "10 min", completed: true },
            { title: "Stages of Progression", type: "article", duration: "8 min", completed: true },
            { title: "Brain Health Basics", type: "interactive", duration: "7 min", completed: true }
          ]
        },
        {
          id: 2,
          title: "Memory Enhancement",
          duration: "40 min",
          completed: false,
          lessons: [
            { title: "Memory Games & Exercises", type: "interactive", duration: "20 min", completed: false },
            { title: "Reminiscence Therapy", type: "video", duration: "12 min", completed: false },
            { title: "Daily Memory Journal", type: "exercise", duration: "8 min", completed: false }
          ]
        },
        {
          id: 3,
          title: "Cognitive Stimulation",
          duration: "35 min",
          completed: false,
          lessons: [
            { title: "Brain Training Activities", type: "interactive", duration: "15 min", completed: false },
            { title: "Music Therapy", type: "audio", duration: "12 min", completed: false },
            { title: "Art & Creativity", type: "exercise", duration: "8 min", completed: false }
          ]
        },
        {
          id: 4,
          title: "Daily Living Support",
          duration: "30 min",
          completed: false,
          lessons: [
            { title: "Routine Building", type: "video", duration: "10 min", completed: false },
            { title: "Safety & Environment", type: "article", duration: "12 min", completed: false },
            { title: "Communication Tips", type: "interactive", duration: "8 min", completed: false }
          ]
        }
      ]
    },
    parkinson: {
      title: "Parkinson's Wellness Program",
      icon: Music,
      color: "from-orange-500 to-red-500",
      progress: 35,
      chapters: [
        {
          id: 1,
          title: "Understanding Parkinson's",
          duration: "30 min",
          completed: true,
          lessons: [
            { title: "What is Parkinson's Disease?", type: "video", duration: "12 min", completed: true },
            { title: "Movement & Motor Symptoms", type: "article", duration: "10 min", completed: true },
            { title: "Non-Motor Symptoms", type: "interactive", duration: "8 min", completed: true }
          ]
        },
        {
          id: 2,
          title: "Movement Therapy",
          duration: "45 min",
          completed: true,
          lessons: [
            { title: "Gentle Exercise Routine", type: "video", duration: "20 min", completed: true },
            { title: "Balance Training", type: "exercise", duration: "15 min", completed: true },
            { title: "Stretching Session", type: "video", duration: "10 min", completed: true }
          ]
        },
        {
          id: 3,
          title: "Mindfulness & Meditation",
          duration: "35 min",
          completed: false,
          lessons: [
            { title: "Body Scan Meditation", type: "audio", duration: "15 min", completed: false },
            { title: "Breathing Exercises", type: "exercise", duration: "10 min", completed: false },
            { title: "Stress Management", type: "video", duration: "10 min", completed: false }
          ]
        },
        {
          id: 4,
          title: "Music & Rhythm Therapy",
          duration: "40 min",
          completed: false,
          lessons: [
            { title: "Rhythmic Movement", type: "video", duration: "15 min", completed: false },
            { title: "Music-Assisted Walking", type: "exercise", duration: "15 min", completed: false },
            { title: "Vocal Exercises", type: "audio", duration: "10 min", completed: false }
          ]
        }
      ]
    }
  };

  const currentProgram = programs[activeProgram as keyof typeof programs];

  const getLessonIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="w-4 h-4" />;
      case "audio": return <Music className="w-4 h-4" />;
      case "article": return <BookOpen className="w-4 h-4" />;
      case "interactive": return <Target className="w-4 h-4" />;
      case "exercise": return <PlayCircle className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block p-4 bg-gradient-to-br from-primary to-primary-glow rounded-3xl mb-6">
              <Brain className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">
              Neuro<span className="bg-gradient-primary bg-clip-text text-transparent">Wellness</span> Hub
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Evidence-based programs designed for neurodiverse individuals
            </p>
          </div>

          {/* Program Selector */}
          <Tabs defaultValue="adhd" className="mb-8" onValueChange={setActiveProgram}>
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-muted/50">
              <TabsTrigger value="adhd" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
                <Brain className="w-4 h-4 mr-2" />
                ADHD
              </TabsTrigger>
              <TabsTrigger value="dyslexia" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
                <BookOpen className="w-4 h-4 mr-2" />
                Dyslexia
              </TabsTrigger>
              <TabsTrigger value="alzheimer" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
                <TrendingUp className="w-4 h-4 mr-2" />
                Alzheimer's
              </TabsTrigger>
              <TabsTrigger value="parkinson" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
                <Music className="w-4 h-4 mr-2" />
                Parkinson's
              </TabsTrigger>
            </TabsList>

            {Object.entries(programs).map(([key, program]) => (
              <TabsContent key={key} value={key} className="space-y-8">
                {/* Progress Overview */}
                <Card className="p-8 bg-gradient-card border-primary/30">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-3xl font-bold mb-2">{program.title}</h2>
                      <p className="text-muted-foreground">
                        {program.chapters.length} chapters • {program.chapters.filter(c => c.completed).length} completed
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                        {program.progress}%
                      </div>
                      <p className="text-sm text-muted-foreground">Complete</p>
                    </div>
                  </div>
                  <Progress value={program.progress} className="h-3" />
                </Card>

                {/* Chapters */}
                <div>
                  <h3 className="text-2xl font-bold mb-6">Course Chapters</h3>
                  <Accordion type="single" collapsible className="space-y-4">
                    {program.chapters.map((chapter) => (
                      <AccordionItem 
                        key={chapter.id} 
                        value={`chapter-${chapter.id}`}
                        className="border-none"
                      >
                        <Card className="bg-gradient-card border-border/50 overflow-hidden">
                          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/30 transition-colors">
                            <div className="flex items-center gap-4 w-full">
                              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center shrink-0`}>
                                {chapter.completed ? (
                                  <CheckCircle2 className="w-6 h-6 text-white" />
                                ) : (
                                  <span className="text-white font-bold">{chapter.id}</span>
                                )}
                              </div>
                              <div className="flex-1 text-left">
                                <h4 className="text-lg font-semibold mb-1">{chapter.title}</h4>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {chapter.duration}
                                  </span>
                                  <Badge variant={chapter.completed ? "default" : "secondary"} className="text-xs">
                                    {chapter.completed ? "Completed" : "In Progress"}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="px-6 pb-6">
                            <div className="space-y-3 pt-4">
                              {chapter.lessons.map((lesson, idx) => (
                                <div 
                                  key={idx}
                                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                                >
                                  <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-background/50 flex items-center justify-center text-primary">
                                      {getLessonIcon(lesson.type)}
                                    </div>
                                    <div>
                                      <h5 className="font-medium group-hover:text-primary transition-colors">
                                        {lesson.title}
                                      </h5>
                                      <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                                        <span>{lesson.duration}</span>
                                        <Badge variant="outline" className="text-xs capitalize">
                                          {lesson.type}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                  {lesson.completed ? (
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                  ) : (
                                    <Button size="sm" className="bg-gradient-primary hover:shadow-glow">
                                      Start
                                    </Button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </Card>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                {/* Daily Info Reel */}
                <Card className="p-8 bg-gradient-card border-primary/30">
                  <div className="flex items-center gap-4 mb-6">
                    <Video className="w-8 h-8 text-primary" />
                    <div>
                      <h3 className="text-2xl font-bold">Today's Info Reel</h3>
                      <p className="text-muted-foreground">Personalized content based on your progress</p>
                    </div>
                  </div>
                  <div className="aspect-video bg-muted/50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <PlayCircle className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse-glow" />
                      <p className="text-muted-foreground mb-4">Your daily educational content</p>
                      <Button className="bg-gradient-primary hover:shadow-glow">
                        Watch Today's Reel
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default NeuroHub;
