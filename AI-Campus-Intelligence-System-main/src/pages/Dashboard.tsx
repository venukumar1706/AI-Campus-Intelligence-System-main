import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, TrendingUp, AlertTriangle } from "lucide-react";
import { generateMockStudents, analyzePerformance, predictPlacement } from "@/lib/algorithms";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const CHART_COLORS = [
  "hsl(230, 80%, 56%)",
  "hsl(172, 66%, 50%)",
  "hsl(38, 92%, 50%)",
  "hsl(280, 65%, 60%)",
  "hsl(0, 72%, 51%)",
];

export default function Dashboard() {
  const students = useMemo(() => generateMockStudents(50), []);

  const stats = useMemo(() => {
    const performances = students.map(s => analyzePerformance({
      cgpa: s.cgpa, attendance: s.attendance, projectScore: s.projectScore,
      codingRating: s.codingRating, internshipCount: s.internshipCount,
    }));
    const placements = students.map(s => predictPlacement({
      cgpa: s.cgpa, skillsScore: s.skillsScore, certifications: s.certifications,
      internshipExp: s.internshipCount * 3, aptitudeScore: s.aptitudeScore,
    }));

    const highPerf = performances.filter(p => p.category === "High").length;
    const medPerf = performances.filter(p => p.category === "Medium").length;
    const lowPerf = performances.filter(p => p.category === "Low").length;
    const avgCGPA = students.reduce((sum, s) => sum + s.cgpa, 0) / students.length;
    const placementRate = placements.filter(p => p.probability >= 60).length / students.length * 100;
    const atRisk = performances.filter(p => p.category === "Low").length;

    const deptMap = new Map<string, { total: number; placed: number }>();
    students.forEach((s, i) => {
      const d = deptMap.get(s.department) || { total: 0, placed: 0 };
      d.total++;
      if (placements[i].probability >= 60) d.placed++;
      deptMap.set(s.department, d);
    });

    const deptData = Array.from(deptMap.entries()).map(([dept, v]) => ({
      department: dept, total: v.total, placed: v.placed, rate: Math.round((v.placed / v.total) * 100),
    }));

    return { highPerf, medPerf, lowPerf, avgCGPA, placementRate, atRisk, deptData };
  }, [students]);

  const performanceData = [
    { name: "High", value: stats.highPerf },
    { name: "Medium", value: stats.medPerf },
    { name: "Low", value: stats.lowPerf },
  ];

  const riskStudents = useMemo(() => {
    return students
      .map(s => {
        const perf = analyzePerformance({
          cgpa: s.cgpa, attendance: s.attendance, projectScore: s.projectScore,
          codingRating: s.codingRating, internshipCount: s.internshipCount,
        });
        return { ...s, performance: perf };
      })
      .filter(s => s.performance.category === "Low")
      .slice(0, 5);
  }, [students]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">AI Campus Intelligence System — Overview</p>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Users} label="Total Students" value={students.length} />
        <MetricCard icon={TrendingUp} label="Placement Rate" value={`${Math.round(stats.placementRate)}%`} />
        <MetricCard icon={GraduationCap} label="Avg CGPA" value={stats.avgCGPA.toFixed(2)} />
        <MetricCard icon={AlertTriangle} label="At-Risk Students" value={stats.atRisk} variant="destructive" />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Department-wise Placement</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={stats.deptData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="department" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                <Bar dataKey="total" fill={CHART_COLORS[0]} name="Total" radius={[4, 4, 0, 0]} />
                <Bar dataKey="placed" fill={CHART_COLORS[1]} name="Placed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Performance Distribution</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={performanceData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {performanceData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* At-Risk Students */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            At-Risk Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {riskStudents.map(s => (
              <div key={s.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium text-sm">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.id} • {s.department}</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span>CGPA: {s.cgpa}</span>
                  <span>Attendance: {s.attendance}%</span>
                  <Badge variant="destructive">Low</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, variant }: {
  icon: React.ElementType; label: string; value: string | number; variant?: "destructive";
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
          variant === "destructive" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
        }`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
