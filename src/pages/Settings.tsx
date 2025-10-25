import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Settings2, Database, Brain, Shield } from "lucide-react";

export default function SettingsPage() {
  const [rounds, setRounds] = useState([20]);
  const [learningRate, setLearningRate] = useState([0.01]);
  const [privacyBudget, setPrivacyBudget] = useState([1.0]);
  const [batchSize, setBatchSize] = useState("32");
  const [model, setModel] = useState("resnet18");
  const [dataset, setDataset] = useState("bloodmnist");
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings Saved Successfully!",
      description: "Your training configuration has been updated.",
    });
  };

  const handleReset = () => {
    setRounds([20]);
    setLearningRate([0.01]);
    setPrivacyBudget([1.0]);
    setBatchSize("32");
    setModel("resnet18");
    setDataset("bloodmnist");
    toast({
      title: "Settings Reset",
      description: "All settings restored to default values.",
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Training Configuration</h1>
        <p className="text-muted-foreground">
          Customize your federated learning parameters
        </p>
      </div>

      {/* Training Parameters */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-primary" />
            <CardTitle>Training Parameters</CardTitle>
          </div>
          <CardDescription>
            Adjust hyperparameters for optimal model performance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Number of Rounds</Label>
              <span className="text-2xl font-bold text-primary">{rounds[0]}</span>
            </div>
            <Slider
              value={rounds}
              onValueChange={setRounds}
              min={5}
              max={50}
              step={5}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>5 rounds (faster)</span>
              <span>50 rounds (more accurate)</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Learning Rate</Label>
              <span className="text-2xl font-bold text-primary">{learningRate[0].toFixed(3)}</span>
            </div>
            <Slider
              value={learningRate}
              onValueChange={setLearningRate}
              min={0.001}
              max={0.1}
              step={0.001}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0.001 (conservative)</span>
              <span>0.1 (aggressive)</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Batch Size</Label>
              <span className="text-2xl font-bold text-primary">{batchSize}</span>
            </div>
            <Select value={batchSize} onValueChange={setBatchSize}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="16">16</SelectItem>
                <SelectItem value="32">32 (Recommended)</SelectItem>
                <SelectItem value="64">64</SelectItem>
                <SelectItem value="128">128</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-secondary" />
            <CardTitle>Privacy Settings</CardTitle>
          </div>
          <CardDescription>
            Configure differential privacy guarantees
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Privacy Budget (ε-epsilon)</Label>
              <span className="text-2xl font-bold text-secondary">{privacyBudget[0].toFixed(1)}</span>
            </div>
            <Slider
              value={privacyBudget}
              onValueChange={setPrivacyBudget}
              min={0.1}
              max={5.0}
              step={0.1}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0.1 (stronger privacy)</span>
              <span>5.0 (weaker privacy)</span>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-2">Privacy Level:</p>
              <p className="text-sm text-muted-foreground">
                {privacyBudget[0] <= 1.0 && "🟢 Strong Privacy - Recommended for sensitive data"}
                {privacyBudget[0] > 1.0 && privacyBudget[0] <= 5.0 && "🟡 Moderate Privacy - Acceptable for most use cases"}
                {privacyBudget[0] > 5.0 && "🔴 Weak Privacy - Not recommended"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            <CardTitle>Model Selection</CardTitle>
          </div>
          <CardDescription>
            Choose the neural network architecture
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Model Architecture</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="resnet18">ResNet-18 (Recommended)</SelectItem>
                <SelectItem value="resnet50">ResNet-50</SelectItem>
                <SelectItem value="vgg16">VGG-16</SelectItem>
                <SelectItem value="custom">Custom CNN</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Dataset Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-accent" />
            <CardTitle>Dataset Selection</CardTitle>
          </div>
          <CardDescription>
            Select the medical imaging dataset
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={dataset} onValueChange={setDataset} className="space-y-3">
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="bloodmnist" id="bloodmnist" />
              <Label htmlFor="bloodmnist" className="flex-1 cursor-pointer">
                <div className="font-medium">BloodMNIST</div>
                <div className="text-sm text-muted-foreground">Blood cell microscopy images</div>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="pathmnist" id="pathmnist" />
              <Label htmlFor="pathmnist" className="flex-1 cursor-pointer">
                <div className="font-medium">PathMNIST</div>
                <div className="text-sm text-muted-foreground">Pathology slide images</div>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="chestxray" id="chestxray" />
              <Label htmlFor="chestxray" className="flex-1 cursor-pointer">
                <div className="font-medium">ChestX-Ray</div>
                <div className="text-sm text-muted-foreground">Chest X-ray images</div>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="custom" id="custom" />
              <Label htmlFor="custom" className="flex-1 cursor-pointer">
                <div className="font-medium">Custom Upload</div>
                <div className="text-sm text-muted-foreground">Upload your own dataset</div>
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={handleSave} className="flex-1 bg-primary hover:bg-primary/90">
          Save Configuration
        </Button>
        <Button onClick={handleReset} variant="outline" className="flex-1">
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
}
