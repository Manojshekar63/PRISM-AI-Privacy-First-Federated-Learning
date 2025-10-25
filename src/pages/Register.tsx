import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Hospital, CheckCircle2, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const registeredHospitals = [
  { name: "Hospital A", patients: 1000, dataType: "Blood Cell Images", status: "Active" },
  { name: "Hospital B", patients: 1500, dataType: "X-Ray", status: "Active" },
  { name: "Hospital C", patients: 800, dataType: "CT Scan", status: "Active" },
];

export default function Register() {
  const [hospitalName, setHospitalName] = useState("");
  const [patients, setPatients] = useState("");
  const [dataType, setDataType] = useState("");
  const [fileName, setFileName] = useState("");
  const { toast } = useToast();

  const handleFileSelect = () => {
    setFileName("medical_images_dataset.zip");
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Hospital Registered Successfully!",
      description: `${hospitalName} is now part of the federated network.`,
    });
    setHospitalName("");
    setPatients("");
    setDataType("");
    setFileName("");
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Hospital Registration</h1>
        <p className="text-muted-foreground">
          Register your hospital to join the federated learning network
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle>Register New Hospital</CardTitle>
            <CardDescription>
              Add your hospital to the collaborative AI training network
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital Name</Label>
                <Input
                  id="hospitalName"
                  placeholder="e.g., Memorial Medical Center"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="patients">Number of Patients</Label>
                <Input
                  id="patients"
                  type="number"
                  placeholder="e.g., 1000"
                  value={patients}
                  onChange={(e) => setPatients(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dataType">Data Type</Label>
                <Select value={dataType} onValueChange={setDataType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select data type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blood">Blood Cell Images</SelectItem>
                    <SelectItem value="xray">X-Ray</SelectItem>
                    <SelectItem value="ct">CT Scan</SelectItem>
                    <SelectItem value="pathology">Pathology</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Dataset Upload (Simulated)</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleFileSelect}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Select Dataset File
                  </Button>
                </div>
                {fileName && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {fileName}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Register Hospital
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Registered Hospitals */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Currently Registered Hospitals</h2>
          {registeredHospitals.map((hospital, index) => (
            <Card key={index} className="border-l-4 border-l-secondary">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <Hospital className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold text-lg">{hospital.name}</h3>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>📊 {hospital.patients.toLocaleString()} patients</p>
                      <p>🔬 {hospital.dataType}</p>
                      <div className="flex items-center gap-2 text-secondary font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Status: {hospital.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
