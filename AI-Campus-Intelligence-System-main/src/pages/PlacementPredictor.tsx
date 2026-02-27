import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { predictPlacement, type PlacementInput, type PlacementResult } from "@/lib/algorithms";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function PlacementPredictor() {
  const [form, setForm] = useState<PlacementInput>({
    cgpa: 7.5, skillsScore: 70, certifications: 2, internshipExp: 3, aptitudeScore: 65,
  });
  const [result, setResult] = useState<PlacementResult | null>(null);

  const handlePredict = () => setResult(predictPlacement(form));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Placement Probability Predictor</h1>
        <p className="text-muted-foreground">Predict placement chances using a weighted scoring algorithm</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Enter Student Data</CardTitle>
          <CardDescription>Provide academic and skill-based metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "CGPA (0-10)", key: "cgpa", max: 10, step: 0.1 },
              { label: "Skills Score (0-100)", key: "skillsScore", max: 100, step: 1 },
              { label: "Certifications (count)", key: "certifications", max: 20, step: 1 },
              { label: "Internship Exp (months)", key: "internshipExp", max: 36, step: 1 },
              { label: "Aptitude Score (0-100)", key: "aptitudeScore", max: 100, step: 1 },
            ].map(f => (
              <div key={f.key} className="space-y-1.5">
                <Label className="text-xs">{f.label}</Label>
                <Input
                  type="number"
                  min={0}
                  max={f.max}
                  step={f.step}
                  value={form[f.key as keyof PlacementInput]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: parseFloat(e.target.value) || 0 }))}
                />
              </div>
            ))}
          </div>
          <Button onClick={handlePredict} className="mt-4">Predict Placement</Button>
        </CardContent>
      </Card>

      {result && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Placement Probability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold">{result.probability}%</span>
              </div>
              <Progress value={result.probability} className="h-3" />
              <p className="text-sm text-muted-foreground">{result.recommendation}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Factor Contributions</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={result.factors} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 30]} fontSize={12} />
                  <YAxis dataKey="name" type="category" width={110} fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                  <Bar dataKey="contribution" fill="hsl(172, 66%, 50%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
