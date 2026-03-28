import { ClipboardList, Users, MessageCircle, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Post Your Task",
    description: "Describe what you need done, set your budget, and post it in seconds.",
    step: "01",
  },
  {
    icon: Users,
    title: "Receive Offers",
    description: "Skilled helpers browse your task and send competitive offers.",
    step: "02",
  },
  {
    icon: MessageCircle,
    title: "Chat & Collaborate",
    description: "Communicate in real time to align on details and expectations.",
    step: "03",
  },
  {
    icon: CheckCircle2,
    title: "Get It Done",
    description: "Task completed, payment released. It's that simple.",
    step: "04",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Four simple steps
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From posting to completion, SnapTask keeps everything fast and frictionless.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-shadow duration-300 border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="absolute -top-4 -left-2 font-display text-6xl font-bold text-primary/10">
                {step.step}
              </span>
              <div className="relative z-10">
                <div className="bg-accent rounded-xl p-3 w-fit mb-5">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
