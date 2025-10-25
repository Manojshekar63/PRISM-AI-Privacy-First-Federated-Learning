import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserRound, Hospital, Network, PartyPopper, TrendingUp, Users, Lock, Zap } from "lucide-react";

const storySteps = [
  {
    title: "The Problem",
    icon: UserRound,
    iconBg: "bg-destructive/10",
    iconColor: "text-destructive",
    content: "Dr. Sharma at Hospital A has 1,000 patient records. Her AI model for blood cancer detection is only 72% accurate—not reliable enough for clinical use.",
    stats: [
      { label: "Current Accuracy", value: "72%", color: "text-destructive" },
      { label: "Required for Clinical Use", value: "85%+", color: "text-muted-foreground" },
    ],
  },
  {
    title: "The Challenge",
    icon: Hospital,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    content: "Hospital B has 1,500 cases, Hospital C has 800. Together: 3,300 patients! But they can't share data due to HIPAA regulations and privacy concerns.",
    stats: [
      { label: "Total Patients Available", value: "3,300", color: "text-accent" },
      { label: "Data Sharing Allowed", value: "0%", color: "text-destructive" },
    ],
  },
  {
    title: "The Solution",
    icon: Network,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    content: "With PRISM-AI, all three hospitals train together without sharing patient data. Only encrypted model updates are exchanged through federated learning.",
    stats: [
      { label: "Privacy Level", value: "100%", color: "text-secondary" },
      { label: "Hospitals Connected", value: "3", color: "text-primary" },
    ],
  },
  {
    title: "The Result",
    icon: PartyPopper,
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    content: "Success! The collaborative model achieves clinical-grade accuracy while maintaining complete privacy. Patients get better diagnoses, hospitals stay compliant.",
    stats: [
      { label: "Final Accuracy", value: "89%", color: "text-secondary" },
      { label: "Days to Deploy", value: "4", color: "text-secondary" },
    ],
  },
];

export default function Demo() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <Badge className="bg-primary text-primary-foreground">Real-World Impact</Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          Multi-Hospital Blood Cancer Detection
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          See how PRISM-AI transformed diagnostic accuracy across three hospitals while maintaining complete patient privacy
        </p>
      </div>

      {/* Story Flow */}
      <div className="relative">
        {/* Connecting Line */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-border transform -translate-x-1/2" />
        
        <div className="space-y-12">
          {storySteps.map((step, index) => (
            <div
              key={index}
              className={`relative flex items-center gap-8 ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } flex-col`}
            >
              {/* Step Number Circle */}
              <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary rounded-full items-center justify-center text-primary-foreground font-bold text-xl shadow-lg z-10">
                {index + 1}
              </div>

              {/* Card */}
              <Card className="flex-1 lg:w-[calc(50%-2rem)] shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-lg ${step.iconBg} flex items-center justify-center`}>
                      <step.icon className={`w-8 h-8 ${step.iconColor}`} />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-2">
                        Step {index + 1}
                      </Badge>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {step.content}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {step.stats.map((stat, i) => (
                      <div key={i} className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">
                          {stat.label}
                        </p>
                        <p className={`text-2xl font-bold ${stat.color}`}>
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Mobile Step Number */}
              <div className="lg:hidden w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Results */}
      <Card className="bg-gradient-to-br from-primary to-primary-light text-primary-foreground shadow-2xl">
        <CardContent className="pt-8 pb-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Final Impact</h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div className="text-4xl font-bold">89%</div>
                <div className="text-sm opacity-90">Accuracy Achieved ✅</div>
              </div>
              
              <div className="space-y-2">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-4xl font-bold">3,300</div>
                <div className="text-sm opacity-90">Patients Helped 👥</div>
              </div>
              
              <div className="space-y-2">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Lock className="w-6 h-6" />
                </div>
                <div className="text-4xl font-bold">100%</div>
                <div className="text-sm opacity-90">Privacy Maintained 🔒</div>
              </div>
              
              <div className="space-y-2">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="text-4xl font-bold">4</div>
                <div className="text-sm opacity-90">Days to Deploy ⚡</div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/20">
              <p className="text-lg font-semibold">
                "PRISM-AI enabled us to achieve clinical-grade AI while keeping patient data completely private. 
                It's the future of collaborative healthcare AI."
              </p>
              <p className="text-sm opacity-80 mt-2">— Dr. Sharma, Chief of Pathology</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
