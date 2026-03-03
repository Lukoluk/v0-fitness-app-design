"use client"

import { useState } from "react"
import {
  Dumbbell,
  Plus,
  Search,
  ChevronRight,
  Timer,
  Flame,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts"

const muscleGroups = [
  "Vsetko",
  "Hrudnik",
  "Chrbat",
  "Nohy",
  "Ramena",
  "Ruky",
  "Brucho",
]

const exercises = [
  { name: "Bench Press", muscle: "Hrudnik", type: "Sila", lastWeight: "80 kg", lastReps: "8x3" },
  { name: "Deadlift", muscle: "Chrbat", type: "Sila", lastWeight: "120 kg", lastReps: "5x3" },
  { name: "Squat", muscle: "Nohy", type: "Sila", lastWeight: "100 kg", lastReps: "6x4" },
  { name: "Overhead Press", muscle: "Ramena", type: "Sila", lastWeight: "50 kg", lastReps: "8x3" },
  { name: "Bicep Curl", muscle: "Ruky", type: "Izolacia", lastWeight: "15 kg", lastReps: "12x3" },
  { name: "Tricep Dips", muscle: "Ruky", type: "Sila", lastWeight: "Bodyweight", lastReps: "10x3" },
  { name: "Lat Pulldown", muscle: "Chrbat", type: "Sila", lastWeight: "60 kg", lastReps: "10x3" },
  { name: "Leg Press", muscle: "Nohy", type: "Sila", lastWeight: "150 kg", lastReps: "10x4" },
  { name: "Plank", muscle: "Brucho", type: "Izometria", lastWeight: "-", lastReps: "60s x3" },
]

const splits = [
  {
    name: "Push / Pull / Legs",
    level: "Pokrocily",
    days: "6x do tyzdna",
    exercises: 18,
  },
  {
    name: "Upper / Lower",
    level: "Stredne pokrocily",
    days: "4x do tyzdna",
    exercises: 16,
  },
  {
    name: "Full Body",
    level: "Zaciatocnik",
    days: "3x do tyzdna",
    exercises: 12,
  },
]

const progressData = [
  { week: "T1", benchPress: 70, squat: 80, deadlift: 100 },
  { week: "T2", benchPress: 72, squat: 85, deadlift: 105 },
  { week: "T3", benchPress: 75, squat: 87, deadlift: 110 },
  { week: "T4", benchPress: 75, squat: 90, deadlift: 112 },
  { week: "T5", benchPress: 77, squat: 92, deadlift: 115 },
  { week: "T6", benchPress: 78, squat: 95, deadlift: 118 },
  { week: "T7", benchPress: 80, squat: 98, deadlift: 120 },
  { week: "T8", benchPress: 82, squat: 100, deadlift: 125 },
]

export function WorkoutsContent() {
  const [selectedGroup, setSelectedGroup] = useState("Vsetko")
  const [search, setSearch] = useState("")

  const filteredExercises = exercises.filter((e) => {
    const matchesGroup =
      selectedGroup === "Vsetko" || e.muscle === selectedGroup
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase())
    return matchesGroup && matchesSearch
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-3xl">
            Treningy
          </h1>
          <p className="text-muted-foreground">
            Spravuj svoje cviky, plany a sleduj progres.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Novy trening
        </Button>
      </div>

      <Tabs defaultValue="cviky" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="cviky">Cviky</TabsTrigger>
          <TabsTrigger value="plany">Treningove plany</TabsTrigger>
          <TabsTrigger value="progres">Progres</TabsTrigger>
        </TabsList>

        {/* Exercises Tab */}
        <TabsContent value="cviky" className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Hladat cviky..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {muscleGroups.map((g) => (
              <Button
                key={g}
                size="sm"
                variant={selectedGroup === g ? "default" : "outline"}
                onClick={() => setSelectedGroup(g)}
              >
                {g}
              </Button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredExercises.map((e) => (
              <Card
                key={e.name}
                className="cursor-pointer transition-colors hover:border-primary/30"
              >
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Dumbbell className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{e.name}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {e.muscle}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {e.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{e.lastWeight}</p>
                    <p className="text-xs text-muted-foreground">{e.lastReps}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Training Plans Tab */}
        <TabsContent value="plany" className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {splits.map((s) => (
              <Card
                key={s.name}
                className="cursor-pointer transition-colors hover:border-primary/30"
              >
                <CardContent className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Dumbbell className="h-6 w-6 text-primary" />
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)]">
                      {s.name}
                    </h3>
                    <Badge variant="outline" className="mt-1">
                      {s.level}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Timer className="h-4 w-4" />
                      {s.days}
                    </div>
                    <div className="flex items-center gap-1">
                      <Flame className="h-4 w-4" />
                      {s.exercises} cvikov
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button variant="outline" className="gap-2 self-start">
            <Plus className="h-4 w-4" />
            Vytvorit vlastny plan
          </Button>
        </TabsContent>

        {/* Progress Tab */}
        <TabsContent value="progres" className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-5 w-5 text-primary" />
                Progres hlavnych cvikov (kg)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressData}>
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
                    dataKey="benchPress"
                    stroke="oklch(0.45 0.12 155)"
                    strokeWidth={2}
                    dot={false}
                    name="Bench Press"
                  />
                  <Line
                    type="monotone"
                    dataKey="squat"
                    stroke="oklch(0.70 0.18 50)"
                    strokeWidth={2}
                    dot={false}
                    name="Squat"
                  />
                  <Line
                    type="monotone"
                    dataKey="deadlift"
                    stroke="oklch(0.55 0.20 27)"
                    strokeWidth={2}
                    dot={false}
                    name="Deadlift"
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
