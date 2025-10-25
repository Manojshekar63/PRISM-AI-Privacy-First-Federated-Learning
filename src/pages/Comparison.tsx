import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Hospital, Network, Database, TrendingUp, Shield, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

const approaches = [
  {
    title: "Local Training Only",
    icon: Hospital,
    accuracy: "72%",
    privacy: "100%",
    privacyIcon: CheckCircle2,
    privacyColor: "text-secondary",
    dataUsed: "Single hospital only",
    badge: "PRIVATE BUT LIMITED",
    badgeVariant: "secondary" as const,
    pros: [
      "Complete data privacy",
      "No data sharing required",
      "Simple to implement",
      "Full control over data",
    ],
    cons: [
      "Limited training data",
      "Lower accuracy",
      "Cannot benefit from other hospitals",
      "May not generalize well",
    ],
  },
  {
    title: "Federated Learning",
    icon: Network,
    accuracy: "89%",
    privacy: "95%",
    privacyIcon: CheckCircle2,
    privacyColor: "text-secondary",
    dataUsed: "All hospitals (collaborative)",
    badge: "BEST OF BOTH WORLDS ⭐",
    badgeVariant: "default" as const,
    highlight: true,
    pros: [
      "High accuracy from diverse data",
      "Strong privacy guarantees (ε < 1.0)",
      "HIPAA compliant",
      "Collaborative learning",
    ],
    cons: [
      "Requires coordination",
      "Slightly more complex setup",
      "Communication overhead",
      "Need privacy budget management",
    ],
  },
  {
    title: "Centralized Training",
    icon: Database,
    accuracy: "88%",
    privacy: "0%",
    privacyIcon: XCircle,
    privacyColor: "text-destructive",
    dataUsed: "All data pooled centrally",
    badge: "ACCURATE BUT RISKY",
    badgeVariant: "destructive" as const,
    pros: [
      "High accuracy",
      "Simple architecture",
      "Easy to manage",
      "Fast training",
    ],
    cons: [
      "Major privacy risks",
      "HIPAA compliance issues",
      "Single point of failure",
      "Data breach vulnerability",
    ],
  },
];

export default function Comparison() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Performance Comparison</h1>
        <p className="text-muted-foreground">
          How federated learning stacks up against traditional approaches
        </p>
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {approaches.map((approach, index) => (
          <Card
            key={index}
            className={`relative ${
              approach.highlight ? "border-2 border-primary shadow-lg" : ""
            }`}
          >
            {approach.highlight && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">
                  RECOMMENDED
                </Badge>
              </div>
            )}
            
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <approach.icon className="w-12 h-12 text-primary" />
                <Badge variant={approach.badgeVariant}>{approach.badge}</Badge>
              </div>
              <CardTitle className="text-2xl">{approach.title}</CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Key Metrics */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span className="font-medium">Accuracy</span>
                  </div>
                  <span className="text-2xl font-bold text-primary">
                    {approach.accuracy}
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-secondary" />
                    <span className="font-medium">Privacy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl font-bold ${approach.privacyColor}`}>
                      {approach.privacy}
                    </span>
                    <approach.privacyIcon className={`w-6 h-6 ${approach.privacyColor}`} />
                  </div>
                </div>
                
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Data Used</p>
                  <p className="font-medium">{approach.dataUsed}</p>
                </div>
              </div>

              {/* Pros */}
              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2 text-secondary">
                  <CheckCircle2 className="w-4 h-4" />
                  Advantages
                </h4>
                <ul className="space-y-1">
                  {approach.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2 text-destructive">
                  <AlertTriangle className="w-4 h-4" />
                  Limitations
                </h4>
                <ul className="space-y-1">
                  {approach.cons.map((con, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Callout Box */}
      <Card className="bg-primary text-primary-foreground border-primary">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <Shield className="w-6 h-6" />
              <h3 className="text-2xl font-bold">The Winner is Clear</h3>
            </div>
            <p className="text-lg opacity-90">
              Federated Learning achieves <span className="font-bold text-2xl">89% accuracy</span> while maintaining{" "}
              <span className="font-bold text-2xl">95% privacy guarantee!</span>
            </p>
            <p className="text-sm opacity-80">
              Get the best of both worlds: Collaborative learning without compromising patient privacy
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
