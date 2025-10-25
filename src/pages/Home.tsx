import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, TrendingUp, Network, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            <span>HIPAA Compliant • Zero Data Sharing</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
            Collaborative Medical AI
            <br />
            <span className="text-primary">Without Compromising Privacy</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Train Better Models Together. Keep Data Private.
          </p>
          
          <p className="text-base text-muted-foreground max-w-3xl mx-auto">
            PRISM-AI enables hospitals to collaboratively train AI diagnostic models without sharing patient data. 
            Only encrypted model updates are exchanged, preserving privacy while improving accuracy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link to="/training">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Training Session
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/demo">
              <Button size="lg" variant="outline">
                View Live Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-secondary">
            <CardContent className="pt-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-secondary" />
                </div>
                <div className="text-5xl font-bold text-secondary">89%</div>
                <div className="text-sm font-medium text-muted-foreground">
                  Federated Model Accuracy
                </div>
                <p className="text-xs text-muted-foreground">
                  Outperforms local-only training by 17%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary">
            <CardContent className="pt-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <div className="text-5xl font-bold text-primary">100%</div>
                <div className="text-sm font-medium text-muted-foreground">
                  Privacy Guarantee
                </div>
                <p className="text-xs text-muted-foreground">
                  No patient data ever leaves your hospital
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-accent">
            <CardContent className="pt-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Network className="w-8 h-8 text-accent" />
                </div>
                <div className="text-5xl font-bold text-accent">3</div>
                <div className="text-sm font-medium text-muted-foreground">
                  Hospitals Connected
                </div>
                <p className="text-xs text-muted-foreground">
                  Collaborative network actively training
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key Features */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose PRISM-AI?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Privacy First</h3>
              <p className="text-muted-foreground">
                Differential privacy guarantees and encryption ensure patient data never leaves your servers.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold">Better Accuracy</h3>
              <p className="text-muted-foreground">
                Collaborate with multiple hospitals to train on larger, more diverse datasets without data sharing.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Network className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">HIPAA Compliant</h3>
              <p className="text-muted-foreground">
                Fully compliant with healthcare regulations. No data sharing means no compliance risks.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Fast Deployment</h3>
              <p className="text-muted-foreground">
                Get started in days, not months. Simple integration with existing hospital infrastructure.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
