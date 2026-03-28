import { Shield, Zap, Globe, CreditCard, Bell, Clock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Post a task in under 30 seconds and start receiving offers immediately.",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Funds are held safely in escrow until the task is completed to your satisfaction.",
  },
  {
    icon: Globe,
    title: "Wide Task Categories",
    description: "From home repairs to digital work — find help for virtually any task.",
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    description: "No hidden fees. You set the budget, helpers make offers, you choose the best.",
  },
  {
    icon: Bell,
    title: "Real-Time Notifications",
    description: "Stay updated with instant alerts on offers, messages, and task progress.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Helpers are available around the clock, so your tasks never have to wait.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-gradient-warm">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Everything you need
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Built for speed, trust, and convenience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors duration-300 shadow-card"
            >
              <div className="bg-gradient-hero rounded-xl p-3 w-fit mb-5">
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
