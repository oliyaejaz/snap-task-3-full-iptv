import { Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-hero rounded-lg p-1.5">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">
              Snap<span className="text-primary">Task</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 SnapTask. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
