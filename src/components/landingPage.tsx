import { Button } from "./ui/button";
import { Navbar } from "./navbar";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, Globe, Brain, Zap } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export function LandingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 md:py-16">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Headlinely
            </h1>
          </div>
          
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-4 md:mb-6 max-w-2xl mx-auto">
            AI-powered global news digest
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            Stay informed with personalized news summaries powered by artificial intelligence. 
            Get the most important stories from around the world, curated just for you, 
            with intelligent insights and interactive discussions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-12 md:mb-16 px-4">
            {!user ? (
            <>
            <Button size="lg" onClick={() => navigate({ to: "/signup" })} className="px-6 md:px-8 py-3 text-base md:text-lg h-12 md:h-auto">
              Get Started
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ to: "/login" })} className="px-6 md:px-8 py-3 text-base md:text-lg h-12 md:h-auto">
              Sign In
            </Button>
            </>
          ) : (
            <Button size="lg" onClick={() => navigate({ to: "/" })} className="px-6 md:px-8 py-3 text-base md:text-lg h-12 md:h-auto">
              Get Started
            </Button>
          )}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid gap-6 md:gap-8 md:grid-cols-3 max-w-5xl mx-auto px-4">
          <div className="text-center p-4 md:p-6 rounded-2xl bg-card border">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3 md:mb-4">
              <Brain className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">AI-Powered Insights</h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Advanced AI analyzes and summarizes news from thousands of sources, 
              delivering the most relevant information in digestible formats.
            </p>
          </div>
          
          <div className="text-center p-4 md:p-6 rounded-2xl bg-card border">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3 md:mb-4">
              <Globe className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Global Coverage</h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Stay informed about world events with comprehensive coverage from 
              trusted news sources across different regions and perspectives.
            </p>
          </div>
          
          <div className="text-center p-4 md:p-6 rounded-2xl bg-card border">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3 md:mb-4">
              <Zap className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Real-time Updates</h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Breaking news and important updates delivered instantly, with 
              smart notifications for stories that matter most to you.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 md:mt-16 p-6 md:p-8 rounded-2xl bg-muted/30 mx-4">
          <h2 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">Ready to stay informed?</h2>
          <p className="text-muted-foreground text-sm md:text-base mb-4 md:mb-6 max-w-2xl mx-auto leading-relaxed">
            Join thousands of users who trust Headlinely for their daily news digest. 
            Start your personalized news experience today.
          </p>
          {!user ? (
            <>
            <Button size="lg" onClick={() => navigate({ to: "/signup" })} className="px-6 md:px-8 py-3 h-12 md:h-auto">
              Start Reading News
            </Button>
            </>
          ) : (
            <Button size="lg" onClick={() => navigate({ to: "/news/my-Headlines" })} className="px-6 md:px-8 py-3 h-12 md:h-auto">
              Start Reading News
            </Button>
          )}
          {/* <Button size="lg" onClick={() => navigate({ to: "/" })} className="px-6 md:px-8 py-3 h-12 md:h-auto">
            Start Reading News
          </Button> */}
        </div>
      </main>
    </div>
  );
}