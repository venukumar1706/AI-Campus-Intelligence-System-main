import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { analyzePerformance, generateMockStudents, type StudentPerformanceInput, type PerformanceResult } from "@/lib/algorithms";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function StudentPerformance() {
  const [form, setForm] = useState<StudentPerformanceInput>({
    cgpa: 7.5, attendance: 80, projectScore: 70, codingRating: 6, internshipCount: 1,
  });
  const [result, setResult] = useState<PerformanceResult | null>(null);

  const students = useMemo(() => generateMockStudents(30), []);
  const batchResults = useMemo(() => students.map(s => ({
    ...s,
    result: analyzePerformance({
      cgpa: s.cgpa, attendance: s.attendance, projectScore: s.projectScore,
      codingRating: s.codingRating, internshipCount: s.internshipCount,
    }),
  })), [students]);

  const handleAnalyze = () => setResult(analyzePerformance(form));

  const categoryColor = (cat: string) =>
    cat === "High" ? "bg-success/10 text-success border-success/30" :
    cat === "Medium" ? "bg-warning/10 text-warning border-warning/30" :
    "bg-destructive/10 text-destructive border-destructive/30";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Student Performance Analyzer</h1>
        <p className="text-muted-foreground">Classify student performance using a weighted scoring model</p>
      </div>

      <Tabs defaultValue="individual">
        <TabsList>
          <TabsTrigger value="individual">Individual Analysis</TabsTrigger>
          <TabsTrigger value="batch">Batch View</TabsTrigger>
        </TabsList>

        <TabsContent value="individual" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Enter Student Metrics</CardTitle>
              <CardDescription>Provide academic and extracurricular scores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: "CGPA (0-10)", key: "cgpa", max: 10, step: 0.1 },
                  { label: "Attendance (%)", key: "attendance", max: 100, step: 1 },
                  { label: "Project Score (0-100)", key: "projectScore", max: 100, step: 1 },
                  { label: "Coding Rating (0-10)", key: "codingRating", max: 10, step: 0.1 },
                  { label: "Internship Count", key: "internshipCount", max: 10, step: 1 },
                ].map(f => (
                  <div key={f.key} className="space-y-1.5">
                    <Label className="text-xs">{f.label}</Label>
                    <Input
                      type="number"
                      min={0}
                      max={f.max}
                      step={f.step}
                      value={form[f.key as keyof StudentPerformanceInput]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: parseFloat(e.target.value) || 0 }))}
                    />
                  </div>
                ))}
              </div>
              <Button onClick={handleAnalyze} className="mt-4">Analyze Performance</Button>
            </CardContent>
          </Card>

          {result && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-3">
                  Result:
                  <Badge className={categoryColor(result.category)}>{result.category} Performer</Badge>
                  <span className="text-muted-foreground font-normal text-sm">Score: {result.score}/100</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={result.breakdown} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" domain={[0, 30]} fontSize={12} />
                    <YAxis dataKey="factor" type="category" width={100} fontSize={12} />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                    <Bar dataKey="contribution" fill="hsl(230, 80%, 56%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="batch">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Batch Analysis — {students.length} Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[500px] overflow-auto">
                {batchResults.map(s => (
                  <div key={s.id} className="flex items-center justify-between rounded-lg border p-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs text-muted-foreground">{s.id}</span>
                      <span className="font-medium truncate">{s.name}</span>
                      <span className="text-xs text-muted-foreground">{s.department}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{s.result.score}/100</span>
                      <Badge className={`${categoryColor(s.result.category)} text-xs`}>{s.result.category}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
