import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { analyzeSkillGap, domainSkills, type SkillGapResult } from "@/lib/algorithms";
import { CheckCircle2, XCircle, BookOpen } from "lucide-react";

const domains = Object.keys(domainSkills);

export default function SkillGap() {
  const [domain, setDomain] = useState(domains[0]);
  const [skillsInput, setSkillsInput] = useState("Python, React, Git");
  const [result, setResult] = useState<SkillGapResult | null>(null);

  const handleAnalyze = () => {
    const skills = skillsInput.split(",").map(s => s.trim()).filter(Boolean);
    setResult(analyzeSkillGap(skills, domain));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Skill Gap Analyzer</h1>
        <p className="text-muted-foreground">Compare student skills against market requirements by domain</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Input</CardTitle>
          <CardDescription>Select target domain and enter current skills</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs">Target Domain</Label>
              <Select value={domain} onValueChange={setDomain}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {domains.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Student Skills (comma-separated)</Label>
              <Input value={skillsInput} onChange={e => setSkillsInput(e.target.value)} placeholder="Python, React, Docker" />
            </div>
          </div>
          <Button onClick={handleAnalyze}>Analyze Skill Gap</Button>
        </CardContent>
      </Card>

      {result && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Match: {result.matchPercentage}%</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={result.matchPercentage} className="h-3" />
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Matched Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.matchedSkills.map(s => (
                      <Badge key={s} variant="secondary" className="gap-1">
                        <CheckCircle2 className="h-3 w-3 text-success" /> {s}
                      </Badge>
                    ))}
                    {result.matchedSkills.length === 0 && <p className="text-xs text-muted-foreground">None matched</p>}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Missing Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingSkills.map(s => (
                      <Badge key={s} variant="outline" className="gap-1 border-destructive/30 text-destructive">
                        <XCircle className="h-3 w-3" /> {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Learning Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.roadmap.map((item, i) => (
                  <div key={i} className="rounded-lg border p-3 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{item.skill}</span>
                      <Badge variant={item.priority === "High" ? "destructive" : item.priority === "Medium" ? "secondary" : "outline"} className="text-xs">
                        {item.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.resource}</p>
                  </div>
                ))}
                {result.roadmap.length === 0 && <p className="text-sm text-muted-foreground">All skills matched! 🎉</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
