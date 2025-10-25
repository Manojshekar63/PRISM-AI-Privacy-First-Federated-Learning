import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Play, Pause, Lock, Unlock, CheckCircle2, AlertCircle, Server, Hospital } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const generateChartData = (round: number) => {
  const data = [];
  for (let i = 0; i <= round; i++) {
    data.push({
      round: i,
      local: Math.min(68 + i * 0.3, 74),
      federated: Math.min(65 + i * 1.2, 89),
      centralized: Math.min(66 + i * 1.1, 88),
    });
  }
  return data;
};

export default function Training() {
  const [isTraining, setIsTraining] = useState(false);
  const [currentRound, setCurrentRound] = useState(0);
  const [epsilon, setEpsilon] = useState([0.65]);
  const [chartData, setChartData] = useState(generateChartData(0));
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTraining && currentRound < 20) {
      interval = setInterval(() => {
        setCurrentRound((prev) => {
          const next = prev + 1;
          setChartData(generateChartData(next));
          if (next >= 20) {
            setIsTraining(false);
            toast({
              title: "Training Complete! 🎉",
              description: "Federated model achieved 89% accuracy with strong privacy guarantees.",
            });
          }
          return next;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isTraining, currentRound, toast]);

  const handleStartTraining = () => {
    if (currentRound >= 20) {
      setCurrentRound(0);
      setChartData(generateChartData(0));
    }
    setIsTraining(true);
  };

  const getPrivacyLevel = (eps: number) => {
    if (eps <= 1.0) return { label: "Strong Privacy ✅", color: "text-secondary" };
    if (eps <= 5.0) return { label: "Moderate Privacy ⚠️", color: "text-accent" };
    return { label: "Weak Privacy ❌", color: "text-destructive" };
  };

  const privacyLevel = getPrivacyLevel(epsilon[0]);
  const predictedAccuracy = Math.min(89 - (epsilon[0] - 0.65) * 8, 89).toFixed(0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Live Training Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Real-time federated learning in action
          </p>
        </div>
        <Button
          size="lg"
          onClick={handleStartTraining}
          disabled={isTraining}
          className="bg-primary hover:bg-primary/90"
        >
          {isTraining ? (
            <>
              <Pause className="mr-2 w-5 h-5" />
              Training...
            </>
          ) : (
            <>
              <Play className="mr-2 w-5 h-5" />
              {currentRound >= 20 ? "Restart Training" : "Start Training"}
            </>
          )}
        </Button>
      </div>

      {/* Training Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Real-Time Training Progress</CardTitle>
          <CardDescription>
            Round {currentRound}/20 - {((currentRound / 20) * 100).toFixed(0)}% Complete
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={(currentRound / 20) * 100} className="h-3" />
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="round" label={{ value: 'Training Rounds', position: 'insideBottom', offset: -5 }} />
              <YAxis label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }} domain={[60, 100]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="local"
                stroke="hsl(0, 70%, 50%)"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Local Model"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="federated"
                stroke="hsl(134, 61%, 41%)"
                strokeWidth={3}
                name="Federated Model"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="centralized"
                stroke="hsl(39, 100%, 50%)"
                strokeWidth={2}
                strokeDasharray="3 3"
                name="Centralized (Theoretical)"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Privacy Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy Metrics</CardTitle>
            <CardDescription>Differential privacy budget (ε-epsilon)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">ε = {epsilon[0].toFixed(2)}/1.0</span>
                <span className={`font-semibold ${privacyLevel.color}`}>
                  {privacyLevel.label}
                </span>
              </div>
              <Progress 
                value={(epsilon[0] / 5.0) * 100} 
                className="h-3"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Privacy vs Accuracy Trade-off</Label>
              <Slider
                value={epsilon}
                onValueChange={setEpsilon}
                min={0.1}
                max={5.0}
                step={0.05}
                className="py-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Stronger Privacy</span>
                <span>Weaker Privacy</span>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg space-y-2">
              <p className="text-sm font-medium">Live Preview:</p>
              <p className="text-sm text-muted-foreground">
                If ε = {epsilon[0].toFixed(1)} → Predicted Accuracy ~{predictedAccuracy}%
              </p>
              <p className="text-xs text-muted-foreground">
                Noise level (σ): {(1 / epsilon[0]).toFixed(2)}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Hospital Status */}
        <Card>
          <CardHeader>
            <CardTitle>Hospital Status</CardTitle>
            <CardDescription>Connected participants in the network</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Hospital A", patients: 1000, accuracy: 74, status: "active", lastUpdate: "2 mins ago" },
                { name: "Hospital B", patients: 1500, accuracy: 76, status: "active", lastUpdate: "1 min ago" },
                { name: "Hospital C", patients: 800, accuracy: 71, status: "active", lastUpdate: "3 mins ago" },
              ].map((hospital, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                    <div>
                      <p className="font-semibold">{hospital.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {hospital.patients} patients
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-secondary">{hospital.accuracy}%</p>
                    <p className="text-xs text-muted-foreground">{hospital.lastUpdate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Privacy Proof */}
      <Card>
        <CardHeader>
          <CardTitle>Visual Privacy Proof</CardTitle>
          <CardDescription>What stays private vs. what gets shared</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Private Side */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-destructive/10 rounded-lg border-2 border-destructive">
                <Hospital className="w-8 h-8 text-destructive" />
                <div>
                  <h3 className="font-bold text-lg">PRIVATE - Stays at Hospital</h3>
                  <p className="text-sm text-muted-foreground">Never leaves your server</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {[
                  "Patient X-Ray Images",
                  "Patient Medical Records",
                  "Personal Identifiers",
                  "Raw Training Data",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-card border rounded-lg">
                    <Lock className="w-5 h-5 text-destructive" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-destructive text-destructive-foreground p-3 rounded-lg text-center font-semibold">
                NEVER LEAVES SERVER ❌
              </div>
            </div>

            {/* Shared Side */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-secondary/10 rounded-lg border-2 border-secondary">
                <Server className="w-8 h-8 text-secondary" />
                <div>
                  <h3 className="font-bold text-lg">SHARED - Encrypted Updates Only</h3>
                  <p className="text-sm text-muted-foreground">Privacy-safe information</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {[
                  "Model Parameters (11M values)",
                  "Differential Privacy Applied",
                  "Encrypted with AES-256",
                  "Aggregated Gradients",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-card border rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-secondary text-secondary-foreground p-3 rounded-lg text-center font-semibold">
                PRIVACY SAFE ✅
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>;
}
