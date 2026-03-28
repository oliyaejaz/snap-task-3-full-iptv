import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="cta" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="relative bg-snap-charcoal rounded-3xl overflow-hidden px-8 py-16 md:px-16 md:py-20 text-center">
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/20 rounded-full px-4 py-1.5">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Join thousands of happy users
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-tight">
              Ready to get things done?
            </h2>

            <p className="text-lg text-primary-foreground/70 max-w-lg mx-auto">
              Sign up for free today and experience the fastest way to get tasks
              completed by skilled helpers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-gradient-hero hover:opacity-90 transition-opacity text-lg px-8 h-14 rounded-xl"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 h-14 rounded-xl border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
