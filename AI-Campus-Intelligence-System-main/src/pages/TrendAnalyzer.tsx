import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getHiringTrends } from "@/lib/algorithms";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar,
} from "recharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const COLORS = ["hsl(230, 80%, 56%)", "hsl(172, 66%, 50%)", "hsl(38, 92%, 50%)", "hsl(280, 65%, 60%)"];

export default function TrendAnalyzer() {
  const trends = useMemo(() => getHiringTrends(), []);

  const demandData = MONTHS.map((month, i) => {
    const point: Record<string, string | number> = { month };
    trends.forEach(t => { point[t.domain] = t.demand[i]; });
    return point;
  });

  const salaryData = trends.map(t => ({
    domain: t.domain,
    salary: t.avgSalary / 100000, // in lakhs
    growth: t.growthRate,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Company & Domain Trend Analyzer</h1>
        <p className="text-muted-foreground">Hiring demand, salary ranges, and growth trends across domains</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trends.map((t, i) => (
          <Card key={t.domain}>
            <CardContent className="p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t.domain}</span>
                <Badge variant="secondary" className="text-xs">+{t.growthRate}%</Badge>
              </div>
              <p className="text-2xl font-bold">₹{(t.avgSalary / 100000).toFixed(1)}L</p>
              <p className="text-xs text-muted-foreground">Avg. Annual Salary</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Demand Over Time */}
      <Card>
        <CardHeader><CardTitle className="text-base">Hiring Demand — Monthly Trend</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={demandData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
              <Legend />
              {trends.map((t, i) => (
                <Line key={t.domain} type="monotone" dataKey={t.domain} stroke={COLORS[i]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Salary & Growth Comparison */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Average Salary (Lakhs/Year)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="domain" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                <Bar dataKey="salary" fill="hsl(230, 80%, 56%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Top Hiring Companies</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trends.map((t, i) => (
                <div key={t.domain} className="space-y-1.5">
                  <p className="text-sm font-medium">{t.domain}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {t.topCompanies.map(c => (
                      <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
