import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Calendar, Bell, Sparkles, ChevronRight, Droplets, Sun } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  children: React.ReactNode;
}

const Slide = ({ isActive, children }: SlideProps) => (
  <div
    className={`absolute inset-0 transition-all duration-700 ease-out ${
      isActive
        ? "opacity-100 translate-x-0"
        : "opacity-0 translate-x-full pointer-events-none"
    }`}
  >
    {children}
  </div>
);

const FloatingLeaf = ({ delay, className }: { delay: string; className?: string }) => (
  <div
    className={`absolute animate-float opacity-20 ${className}`}
    style={{ animationDelay: delay }}
  >
    <Leaf className="w-8 h-8 text-garden-leaf" />
  </div>
);

const Onboarding = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/auth");
    }
  };

  const handleSkip = () => {
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-garden-soil/5 via-background to-garden-leaf/5 overflow-hidden relative">
      {/* Floating decorative elements */}
      <FloatingLeaf delay="0s" className="top-20 left-10" />
      <FloatingLeaf delay="0.5s" className="top-40 right-16" />
      <FloatingLeaf delay="1s" className="bottom-32 left-20" />
      <FloatingLeaf delay="1.5s" className="top-60 right-8" />
      <FloatingLeaf delay="2s" className="bottom-48 right-24" />

      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-garden-leaf/20 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-garden-flower/15 via-transparent to-transparent blur-3xl" />

      <div className="relative min-h-screen flex flex-col">
        {/* Skip button */}
        <div className="absolute top-6 right-6 z-20">
          <Button
            variant="ghost"
            onClick={handleSkip}
            className="text-muted-foreground hover:text-foreground"
          >
            Skip
          </Button>
        </div>

        {/* Slides container */}
        <div className="flex-1 relative">
          {/* Slide 1: App Motive */}
          <Slide isActive={currentSlide === 0}>
            <div className="h-full flex flex-col items-center justify-center px-6 text-center">
              {/* Animated icon cluster */}
              <div className="relative mb-8">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-garden-leaf to-garden-stem flex items-center justify-center shadow-glow animate-pulse-soft">
                  <Leaf className="w-16 h-16 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-garden-sun flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: "0.3s" }}>
                  <Sun className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-1 -left-3 w-10 h-10 rounded-full bg-garden-sky flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: "0.6s" }}>
                  <Droplets className="w-5 h-5 text-white" />
                </div>
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 animate-fade-up">
                Nurture Your
                <span className="block text-garden-leaf">Green Friends</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-md mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                Your personal garden companion that helps you care for every plant with 
                <span className="text-garden-leaf font-medium"> smart reminders</span> and 
                <span className="text-garden-flower font-medium"> activity tracking</span>.
              </p>

              {/* Feature highlights */}
              <div className="flex flex-wrap justify-center gap-3 animate-fade-up" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border/50">
                  <Sparkles className="w-4 h-4 text-garden-sun" />
                  <span className="text-sm font-medium">Smart Care Tips</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border/50">
                  <Calendar className="w-4 h-4 text-garden-leaf" />
                  <span className="text-sm font-medium">Schedule Tasks</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border/50">
                  <Bell className="w-4 h-4 text-garden-flower" />
                  <span className="text-sm font-medium">Never Miss Care</span>
                </div>
              </div>
            </div>
          </Slide>

          {/* Slide 2: App Navigation */}
          <Slide isActive={currentSlide === 1}>
            <div className="h-full flex flex-col items-center justify-center px-6 text-center">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2 animate-fade-up">
                How It Works
              </h2>
              <p className="text-muted-foreground mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
                Three simple steps to a thriving garden
              </p>

              {/* Steps */}
              <div className="w-full max-w-sm space-y-6">
                {[
                  {
                    step: "1",
                    icon: Leaf,
                    title: "Add Your Plants",
                    description: "Register your green companions with their care needs",
                    color: "from-garden-leaf to-garden-stem",
                    delay: "0.2s",
                  },
                  {
                    step: "2",
                    icon: Calendar,
                    title: "Schedule Activities",
                    description: "Set watering, fertilizing, and pruning reminders",
                    color: "from-garden-sky to-garden-leaf",
                    delay: "0.4s",
                  },
                  {
                    step: "3",
                    icon: Bell,
                    title: "Get Notified",
                    description: "Receive timely alerts so you never forget",
                    color: "from-garden-flower to-garden-sun",
                    delay: "0.6s",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-4 p-4 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 shadow-soft animate-fade-up hover:shadow-lifted transition-shadow"
                    style={{ animationDelay: item.delay }}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </Slide>
        </div>

        {/* Navigation footer */}
        <div className="p-6 flex flex-col items-center gap-4 relative z-10">
          {/* Dots indicator */}
          <div className="flex gap-2">
            {[0, 1].map((index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-8 bg-garden-leaf"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 w-full max-w-xs">
            <Button
              size="lg"
              variant="outline"
              onClick={handleSkip}
              className="flex-1 border-garden-leaf/30 text-garden-leaf hover:bg-garden-leaf/10"
            >
              Skip to Login
            </Button>
            <Button
              size="lg"
              onClick={handleNext}
              className="flex-1 bg-gradient-to-r from-garden-leaf to-garden-stem hover:from-garden-stem hover:to-garden-leaf text-white shadow-glow transition-all duration-300 group"
            >
              {currentSlide === 1 ? "Get Started" : "Continue"}
              <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
