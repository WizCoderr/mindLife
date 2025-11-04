import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Brain, Flower2, Users, Home } from "lucide-react";
import mascot from "@/assets/mindlofi.png";

export const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/neurohub", label: "NeuroHub", icon: Brain },
    { path: "/zenmantha", label: "ZenMantha", icon: Flower2 },
    { path: "/ruhstudio", label: "RuhStudio", icon: Users },
  ];
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={mascot} 
              alt="MindLoFi Mascot" 
              className="w-10 h-10 transition-transform group-hover:scale-110 group-hover:rotate-6"
            />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MindLoFi
            </span>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link key={path} to={path}>
                <Button
                  variant={isActive(path) ? "default" : "ghost"}
                  className={`gap-2 ${
                    isActive(path) 
                      ? "bg-gradient-primary text-white shadow-glow" 
                      : "hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Button>
              </Link>
            ))}
          </div>
          
          {/* Auth Buttons */}
          <div className="flex items-center gap-2">
            <Link to="/auth">
              <Button variant="outline" className="border-primary/30 hover:border-primary">
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button className="bg-gradient-primary hover:shadow-glow transition-all">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
