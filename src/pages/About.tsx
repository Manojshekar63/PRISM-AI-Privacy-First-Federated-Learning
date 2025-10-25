import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Shield, TrendingUp, CheckCircle2, Zap } from "lucide-react";

const flowSteps = [
  {
    number: 1,
    title: "Hospital Uploads Data Locally",
    description: "Each hospital keeps patient data on their own secure servers. No data leaves the premises.",
    icon: "🏥",
  },
  {
    number: 2,
    title: "Model Trains on Local Data",
    description: "AI model trains directly on the hospital's local dataset, learning patterns and features.",
    icon: "🧠",
  },
  {
    number: 3,
    title: "Privacy Layer Encrypts Updates",
    description: "Differential privacy adds noise to model updates before sharing. Only encrypted parameters leave the hospital.",
    icon: "🔒",
  },
  {
    number: 4,
    title: "Server Aggregates Updates",
    description: "Central server combines encrypted model updates from all hospitals using secure aggregation.",
    icon: "☁️",
  },
  {
    number: 5,
    title: "Improved Model Returned",
    description: "Enhanced global model is sent back to all hospitals, benefiting from collective learning.",
    icon: "✨",
  },
];

const benefits = [
  {
    icon: Shield,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    title: "Privacy First 🔒",
    description: "Patient data never leaves the hospital. Differential privacy guarantees mathematical protection.",
  },
  {
    icon: TrendingUp,
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    title: "Better Accuracy 📈",
    description: "Collaborative learning from multiple hospitals improves model performance by 17%.",
  },
  {
    icon: CheckCircle2,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    title: "HIPAA Compliant ✅",
    description: "Full regulatory compliance. No data sharing means no compliance risks.",
  },
  {
    icon: Zap,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    title: "Fast Deployment ⚡",
    description: "Get started in days with simple integration into existing hospital systems.",
  },
];

export default function About() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          How PRISM-AI Works
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Understanding federated learning: The technology behind privacy-preserving collaborative AI
        </p>
      </div>

      {/* Flowchart */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-center">The Federated Learning Process</h2>
        
        <div className="relative">
          {flowSteps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-start gap-6 mb-8">
                {/* Step Number Circle */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Content Card */}
                <Card className="flex-1">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{step.icon}</div>
                      <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-bold">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Arrow */}
              {index < flowSteps.length - 1 && (
                <div className="flex justify-center mb-8">
                  <ArrowRight className="w-8 h-8 text-primary rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Key Benefits */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Key Benefits</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-lg ${benefit.iconBg} flex items-center justify-center`}>
                    <benefit.icon className={`w-8 h-8 ${benefit.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-bold">{benefit.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technical Details */}
      <Card className="bg-muted">
        <CardContent className="pt-6 space-y-4">
          <h3 className="text-2xl font-bold text-center mb-6">Technical Overview</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-lg">What is Federated Learning?</h4>
              <p className="text-sm text-muted-foreground">
                Federated learning is a machine learning technique that trains an algorithm across multiple 
                decentralized devices or servers holding local data samples, without exchanging the data itself.
              </p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-lg">Differential Privacy</h4>
              <p className="text-sm text-muted-foreground">
                We apply differential privacy (ε {"<"} 1.0) to model updates, adding calibrated noise that 
                mathematically guarantees individual patient data cannot be reconstructed from shared parameters.
              </p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-lg">Secure Aggregation</h4>
              <p className="text-sm text-muted-foreground">
                Model updates are encrypted with AES-256 before transmission. The central server can only 
                aggregate updates, never decrypt individual hospital contributions.
              </p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-lg">HIPAA Compliance</h4>
              <p className="text-sm text-muted-foreground">
                Since patient data never leaves the hospital, there is no data transfer to regulate. 
                Only mathematical model parameters are shared, which do not contain PHI.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
