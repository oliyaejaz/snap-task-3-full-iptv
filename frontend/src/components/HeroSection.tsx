import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroIllustration from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-warm">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-accent rounded-full px-4 py-1.5">
              <Star className="h-4 w-4 text-primary fill-primary" />
              <span className="text-sm font-medium text-accent-foreground">
                Trusted by 10,000+ users
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-foreground">
              Get tasks done{" "}
              <span className="text-gradient-primary">in a snap</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Post any task, receive offers from skilled helpers, and communicate
              in real time. SnapTask makes everyday tasks simpler, faster, and
              more convenient.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-hero hover:opacity-90 transition-opacity text-lg px-8 h-14 rounded-xl"
              >
                Post a Task
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 h-14 rounded-xl border-border hover:bg-accent"
              >
                Become a Helper
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full bg-gradient-hero border-2 border-background flex items-center justify-center text-primary-foreground text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  4.9/5 from 2,000+ reviews
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <img
              src={heroIllustration}
              alt="SnapTask platform showing task collaboration"
              className="w-full max-w-md animate-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
