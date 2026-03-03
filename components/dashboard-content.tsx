"use client"

import {
  Flame,
  Dumbbell,
  TrendingUp,
  Plus,
  ArrowUpRight,
  Timer,
  Target,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const weeklyCalories = [
  { day: "Po", calories: 2100 },
  { day: "Ut", calories: 1850 },
  { day: "St", calories: 2300 },
  { day: "St", calories: 1950 },
  { day: "Pi", calories: 2200 },
  { day: "So", calories: 2500 },
  { day: "Ne", calories: 1800 },
]

const recentWorkouts = [
  { name: "Push Day - Hrudnik & Triceps", date: "Dnes", duration: "52 min" },
  { name: "Pull Day - Chrbat & Biceps", date: "Vcera", duration: "48 min" },
  { name: "Leg Day - Nohy & Zadok", date: "Pred 2 dnami", duration: "55 min" },
]

export function DashboardContent() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-3xl">
          Ahoj, Marek
        </h1>
        <p className="text-muted-foreground">
          Tu je tvoj dnesny prehlad. Pokracuj v skvelej praci!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
              <Flame className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Dnesne kalorie</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                1,850
              </p>
              <p className="text-xs text-muted-foreground">
                z 2,200 ciel
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15">
              <Dumbbell className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Treningy tento tyzden</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                5
              </p>
              <p className="text-xs text-muted-foreground">
                +2 oproti minulemu
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-3/15">
              <TrendingUp className="h-6 w-6 text-chart-3" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Aktualna vaha</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                78.5 kg
              </p>
              <p className="text-xs text-muted-foreground">
                -1.2 kg za mesiac
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-5/15">
              <Target className="h-6 w-6 text-chart-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Seria treningov</p>
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                12 dni
              </p>
              <p className="text-xs text-muted-foreground">
                Osobny rekord!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calorie progress */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Dnesny prijem kalorii</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">1,850 / 2,200 kcal</span>
            <span className="font-medium text-primary">84%</span>
          </div>
          <Progress value={84} className="h-3" />
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="text-center">
              <p className="text-lg font-bold text-chart-1">120g</p>
              <p className="text-xs text-muted-foreground">Bielkoviny</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-accent">65g</p>
              <p className="text-xs text-muted-foreground">Tuky</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-chart-5">210g</p>
              <p className="text-xs text-muted-foreground">Sacharidy</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">
              Tyzdenny prijem kalorii
            </CardTitle>
            <Link href="/kalorie" className="text-xs text-primary hover:underline">
              Zobrazit vsetko
            </Link>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyCalories}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis hide />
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
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent workouts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">
              Posledne treningy
            </CardTitle>
            <Link href="/treningy" className="text-xs text-primary hover:underline">
              Zobrazit vsetko
            </Link>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {recentWorkouts.map((w, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Dumbbell className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{w.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{w.date}</span>
                        <span>{"·"}</span>
                        <Timer className="h-3 w-3" />
                        <span>{w.duration}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/treningy">
          <Button variant="outline" className="h-auto w-full flex-col gap-2 py-5">
            <Plus className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">Novy trening</span>
          </Button>
        </Link>
        <Link href="/kalorie">
          <Button variant="outline" className="h-auto w-full flex-col gap-2 py-5">
            <Flame className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium">Zapisat jedlo</span>
          </Button>
        </Link>
        <Link href="/recepty">
          <Button variant="outline" className="h-auto w-full flex-col gap-2 py-5">
            <Target className="h-5 w-5 text-chart-3" />
            <span className="text-sm font-medium">Prehliadnut recepty</span>
          </Button>
        </Link>
        <Link href="/komunita">
          <Button variant="outline" className="h-auto w-full flex-col gap-2 py-5">
            <TrendingUp className="h-5 w-5 text-chart-5" />
            <span className="text-sm font-medium">Komunita</span>
          </Button>
        </Link>
      </div>
    </div>
  )
}
