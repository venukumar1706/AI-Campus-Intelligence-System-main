import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Upload, CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import { analyzeResume, type ResumeAnalysis as ResumeAnalysisType } from "@/lib/algorithms";

export default function ResumeAnalysis() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ResumeAnalysisType | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    // For text files, read directly. For PDF, extract basic text.
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target?.result as string;
      setText(content);
    };
    reader.readAsText(file);
  }, []);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setResult(analyzeResume(text));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Resume Intelligence Engine</h1>
        <p className="text-muted-foreground">Upload or paste resume text for AI-powered analysis and scoring</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resume Input</CardTitle>
          <CardDescription>Paste resume text or upload a text file</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed p-4 hover:bg-muted/50 transition-colors">
              <Upload className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {fileName || "Upload text file"}
              </span>
              <input type="file" accept=".txt,.text" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
          <Textarea
            placeholder="Or paste resume text here..."
            value={text}
            onChange={e => setText(e.target.value)}
            className="min-h-[200px] font-mono text-xs"
          />
          <Button onClick={handleAnalyze} disabled={!text.trim()}>Analyze Resume</Button>
        </CardContent>
      </Card>

      {result && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Resume Score</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold">{result.totalScore}</span>
                <span className="text-lg text-muted-foreground mb-1">/100</span>
              </div>
              <Progress value={result.totalScore} className="h-3" />

              <div className="space-y-2 mt-4">
                {result.sections.map(s => (
                  <div key={s.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      {s.found ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : (
                        <XCircle className="h-4 w-4 text-destructive" />
                      )}
                      <span>{s.name}</span>
                    </div>
                    <span className="text-muted-foreground">{s.score}/{s.maxScore}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Detected Skills</CardTitle>
              </CardHeader>
              <CardContent>
                {result.detectedSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.detectedSkills.map(s => (
                      <Badge key={s} variant="secondary">{s}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No technical skills detected.</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-warning" />
                  Improvement Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-warning">•</span> {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
