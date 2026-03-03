"use client"

import {
  Flame,
  Plus,
  TrendingDown,
  TrendingUp,
  Calendar,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Line,
  LineChart,
} from "recharts"

const todayMeals = [
  { time: "07:30", name: "Ovsena kasa s ovocim", calories: 420, protein: 15, carbs: 60, fat: 12 },
  { time: "10:00", name: "Proteinovy kokteil", calories: 280, protein: 35, carbs: 15, fat: 8 },
  { time: "12:30", name: "Grileny kuraci steak s ryzou", calories: 650, protein: 45, carbs: 70, fat: 15 },
  { time: "15:30", name: "Grecky jogurt s orechmi", calories: 220, protein: 18, carbs: 12, fat: 14 },
  { time: "18:30", name: "Losos s brokolicou", calories: 480, protein: 38, carbs: 20, fat: 22 },
]

const weeklyData = [
  { day: "Po", calories: 2100, target: 2200 },
  { day: "Ut", calories: 1850, target: 2200 },
  { day: "St", calories: 2300, target: 2200 },
  { day: "St", calories: 1950, target: 2200 },
  { day: "Pi", calories: 2200, target: 2200 },
  { day: "So", calories: 2500, target: 2200 },
  { day: "Ne", calories: 2050, target: 2200 },
]

const monthlyAvg = [
  { week: "T1", avg: 2050 },
  { week: "T2", avg: 2120 },
  { week: "T3", avg: 2180 },
  { week: "T4", avg: 2090 },
]

export function CaloriesContent() {
  const totalToday = todayMeals.reduce((sum, m) => sum + m.calories, 0)
  const totalProtein = todayMeals.reduce((sum, m) => sum + m.protein, 0)
  const totalCarbs = todayMeals.reduce((sum, m) => sum + m.carbs, 0)
  const totalFat = todayMeals.reduce((sum, m) => sum + m.fat, 0)
  const target = 2200
  const percentage = Math.round((totalToday / target) * 100)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-3xl">
            Kalorie
          </h1>
          <p className="text-muted-foreground">
            Sleduj svoj denný prijem a dodrzuj svoje ciele.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Pridat jedlo
        </Button>
      </div>

      {/* Today's overview */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
              <Flame className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Dnesne kalorie</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                {totalToday.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-1/15">
              <TrendingUp className="h-6 w-6 text-chart-1" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Bielkoviny</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                {totalProtein}g
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-5/15">
              <Calendar className="h-6 w-6 text-chart-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sacharidy</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                {totalCarbs}g
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-2/15">
              <TrendingDown className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tuky</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                {totalFat}g
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress bar */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Dnesny ciel</span>
            <span className="text-muted-foreground">
              {totalToday.toLocaleString()} / {target.toLocaleString()} kcal
            </span>
          </div>
          <Progress value={Math.min(percentage, 100)} className="h-3" />
          <p className="text-xs text-muted-foreground">
            {percentage >= 100
              ? "Ciel splneny!"
              : `Este ${(target - totalToday).toLocaleString()} kcal do splnenia ciela`}
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="dnes" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="dnes">Dnesne jedla</TabsTrigger>
          <TabsTrigger value="tyzden">Tyzdenny prehlad</TabsTrigger>
          <TabsTrigger value="mesiac">Mesacny priemer</TabsTrigger>
        </TabsList>

        <TabsContent value="dnes" className="flex flex-col gap-3">
          {todayMeals.map((meal, i) => (
            <Card key={i} className="transition-colors hover:border-primary/30">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-mono text-muted-foreground w-12">
                    {meal.time}
                  </span>
                  <div>
                    <p className="font-medium">{meal.name}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>B: {meal.protein}g</span>
                      <span>S: {meal.carbs}g</span>
                      <span>T: {meal.fat}g</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Flame className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{meal.calories}</span>
                  <span className="text-xs text-muted-foreground">kcal</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="tyzden">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Tyzdenny prijem kalorii
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="calories"
                    fill="oklch(0.45 0.12 155)"
                    radius={[6, 6, 0, 0]}
                    name="Kalorie"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mesiac">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Mesacny priemerny prijem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyAvg}>
                  <XAxis dataKey="week" axisLine={false} tickLine={false} fontSize={12} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="avg"
                    stroke="oklch(0.70 0.18 50)"
                    strokeWidth={2}
                    name="Priemerny prijem"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
