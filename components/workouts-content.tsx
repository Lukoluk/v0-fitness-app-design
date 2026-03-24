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
  Scale,
  CheckCircle2,
  ArrowLeft,
  Calendar,
  Target,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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

const weightCategories = [
  { id: "60-70", label: "60 - 70 kg", min: 60, max: 70 },
  { id: "70-85", label: "70 - 85 kg", min: 70, max: 85 },
  { id: "85+", label: "85+ kg", min: 85, max: 999 },
]

type SplitDay = {
  day: string
  focus: string
  muscleGroups: string[]
  exercises: { name: string; sets: string; reps: string }[]
}

type BeginnerSplit = {
  id: string
  name: string
  description: string
  weightCategory: string
  level: string
  daysPerWeek: number
  totalExercises: number
  benefits: string[]
  schedule: SplitDay[]
}

const beginnerSplits: BeginnerSplit[] = [
  {
    id: "full-body-light",
    name: "Full Body",
    description: "Idealny pre zaciatocnikov s nizsou vahou. Zameriava sa na zakladne pohybove vzorce a budovanie sily.",
    weightCategory: "60-70",
    level: "Zaciatocnik",
    daysPerWeek: 3,
    totalExercises: 12,
    benefits: [
      "Rovnomerne zatazenie celeho tela",
      "Dostatok casu na regeneraciu",
      "Jednoduche cviky s vlastnou vahou",
      "Budovanie zakladnej sily",
    ],
    schedule: [
      {
        day: "Pondelok",
        focus: "Full Body A",
        muscleGroups: ["Hrudnik", "Chrbat", "Nohy", "Brucho"],
        exercises: [
          { name: "Kliky", sets: "3", reps: "8-12" },
          { name: "Drepy s vlastnou vahou", sets: "3", reps: "12-15" },
          { name: "Pretiahnutia (Lat Pulldown)", sets: "3", reps: "10-12" },
          { name: "Plank", sets: "3", reps: "30s" },
        ],
      },
      {
        day: "Streda",
        focus: "Full Body B",
        muscleGroups: ["Ramena", "Nohy", "Chrbat", "Ruky"],
        exercises: [
          { name: "Tlaky s cinkami", sets: "3", reps: "10-12" },
          { name: "Vypady", sets: "3", reps: "10/noha" },
          { name: "Veslovanie s cinkou", sets: "3", reps: "10-12" },
          { name: "Bicepsove zdvihy", sets: "2", reps: "12-15" },
        ],
      },
      {
        day: "Piatok",
        focus: "Full Body C",
        muscleGroups: ["Hrudnik", "Nohy", "Brucho", "Ruky"],
        exercises: [
          { name: "Bench Press (lahka vaha)", sets: "3", reps: "10-12" },
          { name: "Leg Press", sets: "3", reps: "12-15" },
          { name: "Tricepsove kliky", sets: "3", reps: "8-12" },
          { name: "Zdvihy nohy v lahu", sets: "3", reps: "15" },
        ],
      },
    ],
  },
  {
    id: "upper-lower",
    name: "Upper / Lower",
    description: "Vhodny pre strednu vahovu kategoriu. Rozdeluje trening na hornu a dolnu cast tela s vyssou intenzitou.",
    weightCategory: "70-85",
    level: "Zaciatocnik - Stredne pokrocily",
    daysPerWeek: 4,
    totalExercises: 16,
    benefits: [
      "Vyssia frekvencia trenovania svalov",
      "Lepsie rozdelenie objemu",
      "Vhodne pre rychlejsiu progesiu",
      "Flexibilnejsi rozvrh",
    ],
    schedule: [
      {
        day: "Pondelok",
        focus: "Horna cast A",
        muscleGroups: ["Hrudnik", "Ramena", "Triceps"],
        exercises: [
          { name: "Bench Press", sets: "4", reps: "8-10" },
          { name: "Tlaky s cinkami", sets: "3", reps: "10-12" },
          { name: "Rozpazky s cinkami", sets: "3", reps: "12-15" },
          { name: "Tricepsove extenzie", sets: "3", reps: "12-15" },
        ],
      },
      {
        day: "Utorok",
        focus: "Dolna cast A",
        muscleGroups: ["Nohy", "Zadok", "Lytka"],
        exercises: [
          { name: "Drepy s cinkou", sets: "4", reps: "8-10" },
          { name: "Rumunsky mrtvy tah", sets: "3", reps: "10-12" },
          { name: "Leg Press", sets: "3", reps: "12-15" },
          { name: "Zdvihy na lytka", sets: "3", reps: "15-20" },
        ],
      },
      {
        day: "Stvrtok",
        focus: "Horna cast B",
        muscleGroups: ["Chrbat", "Biceps", "Zadne ramena"],
        exercises: [
          { name: "Pretiahnutia", sets: "4", reps: "8-10" },
          { name: "Veslovanie s cinkou", sets: "3", reps: "10-12" },
          { name: "Face Pulls", sets: "3", reps: "15" },
          { name: "Bicepsove zdvihy", sets: "3", reps: "12-15" },
        ],
      },
      {
        day: "Piatok",
        focus: "Dolna cast B",
        muscleGroups: ["Nohy", "Brucho", "Zadok"],
        exercises: [
          { name: "Vypady s cinkami", sets: "3", reps: "10/noha" },
          { name: "Leg Curl", sets: "3", reps: "12-15" },
          { name: "Hip Thrust", sets: "3", reps: "12-15" },
          { name: "Plank", sets: "3", reps: "45s" },
        ],
      },
    ],
  },
  {
    id: "ppl-core",
    name: "Push / Pull / Legs + Core",
    description: "Pre vysiu vahovu kategoriu s vyssou silou. Klasicke PPL rozdelenie s dorazom na jadro tela.",
    weightCategory: "85+",
    level: "Zaciatocnik - Pokrocily",
    daysPerWeek: 4,
    totalExercises: 20,
    benefits: [
      "Efektivne rozdelenie svalovych skupin",
      "Moznost progresie vo vahe",
      "Vysoka intenzita treningov",
      "Doraz na core stabilitu",
    ],
    schedule: [
      {
        day: "Pondelok",
        focus: "Push (Tlacenie)",
        muscleGroups: ["Hrudnik", "Ramena", "Triceps"],
        exercises: [
          { name: "Bench Press", sets: "4", reps: "6-8" },
          { name: "Sikmý bench s cinkami", sets: "3", reps: "8-10" },
          { name: "Tlaky nad hlavu", sets: "3", reps: "8-10" },
          { name: "Tricepsove extenzie", sets: "3", reps: "10-12" },
          { name: "Bocne zdvihy", sets: "3", reps: "12-15" },
        ],
      },
      {
        day: "Streda",
        focus: "Pull (Tahy)",
        muscleGroups: ["Chrbat", "Biceps", "Zadne ramena"],
        exercises: [
          { name: "Mrtvy tah", sets: "4", reps: "5-6" },
          { name: "Zhyby (alebo asistovane)", sets: "3", reps: "6-10" },
          { name: "Veslovanie s cinkou", sets: "3", reps: "8-10" },
          { name: "Face Pulls", sets: "3", reps: "15" },
          { name: "Hammer Curls", sets: "3", reps: "10-12" },
        ],
      },
      {
        day: "Piatok",
        focus: "Legs (Nohy)",
        muscleGroups: ["Kvadriceps", "Hamstringy", "Lytka", "Zadok"],
        exercises: [
          { name: "Drepy s velkou cinkou", sets: "4", reps: "6-8" },
          { name: "Leg Press", sets: "3", reps: "10-12" },
          { name: "Rumunsky mrtvy tah", sets: "3", reps: "10-12" },
          { name: "Leg Curl", sets: "3", reps: "12-15" },
          { name: "Zdvihy na lytka", sets: "4", reps: "15-20" },
        ],
      },
      {
        day: "Sobota",
        focus: "Core + Doplnky",
        muscleGroups: ["Brucho", "Spodny chrbat", "Sikme svaly"],
        exercises: [
          { name: "Plank", sets: "3", reps: "60s" },
          { name: "Russian Twists", sets: "3", reps: "20" },
          { name: "Dead Bug", sets: "3", reps: "10/strana" },
          { name: "Bird Dog", sets: "3", reps: "10/strana" },
          { name: "Hanging Leg Raises", sets: "3", reps: "10-15" },
        ],
      },
    ],
  },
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
  const [selectedWeightCategory, setSelectedWeightCategory] = useState<string>("")
  const [selectedSplit, setSelectedSplit] = useState<BeginnerSplit | null>(null)
  const [splitDetailOpen, setSplitDetailOpen] = useState(false)

  const filteredExercises = exercises.filter((e) => {
    const matchesGroup =
      selectedGroup === "Vsetko" || e.muscle === selectedGroup
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase())
    return matchesGroup && matchesSearch
  })

  const recommendedSplits = selectedWeightCategory
    ? beginnerSplits.filter((s) => s.weightCategory === selectedWeightCategory)
    : beginnerSplits

  const handleSplitClick = (split: BeginnerSplit) => {
    setSelectedSplit(split)
    setSplitDetailOpen(true)
  }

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
        <TabsContent value="plany" className="flex flex-col gap-6">
          {/* Weight Category Selection */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15">
                    <Scale className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-[family-name:var(--font-heading)]">
                      Odporucane plany pre zaciatocnikov
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Vyber svoju vahovu kategoriu pre personalizovane odporucania
                    </p>
                  </div>
                </div>
                <Select
                  value={selectedWeightCategory}
                  onValueChange={setSelectedWeightCategory}
                >
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Vyber vahu" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Vsetky kategorie</SelectItem>
                    {weightCategories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Splits for Beginners */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold font-[family-name:var(--font-heading)]">
                {selectedWeightCategory && selectedWeightCategory !== "all"
                  ? `Odporucane pre ${weightCategories.find((c) => c.id === selectedWeightCategory)?.label}`
                  : "Vsetky treningove plany pre zaciatocnikov"}
              </h3>
              {selectedWeightCategory && selectedWeightCategory !== "all" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedWeightCategory("")}
                >
                  Zobrazit vsetky
                </Button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {recommendedSplits.map((s) => (
                <Card
                  key={s.id}
                  className="cursor-pointer transition-all hover:border-primary/30 hover:shadow-md"
                  onClick={() => handleSplitClick(s)}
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
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {s.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge variant="outline">{s.level}</Badge>
                        <Badge variant="secondary" className="gap-1">
                          <Scale className="h-3 w-3" />
                          {weightCategories.find((c) => c.id === s.weightCategory)?.label}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {s.daysPerWeek}x do tyzdna
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {s.totalExercises} cvikov
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* General Plans Section */}
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold font-[family-name:var(--font-heading)]">
              Pokrocile plany
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {splits.map((s) => (
                <Card
                  key={s.name}
                  className="cursor-pointer transition-colors hover:border-primary/30"
                >
                  <CardContent className="flex flex-col gap-4 p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                        <Dumbbell className="h-6 w-6 text-muted-foreground" />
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
          </div>

          <Button variant="outline" className="gap-2 self-start">
            <Plus className="h-4 w-4" />
            Vytvorit vlastny plan
          </Button>

          {/* Split Detail Dialog */}
          <Dialog open={splitDetailOpen} onOpenChange={setSplitDetailOpen}>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
              {selectedSplit && (
                <>
                  <DialogHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Dumbbell className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <DialogTitle className="text-xl font-[family-name:var(--font-heading)]">
                          {selectedSplit.name}
                        </DialogTitle>
                        <DialogDescription>
                          {selectedSplit.description}
                        </DialogDescription>
                      </div>
                    </div>
                  </DialogHeader>

                  <div className="flex flex-col gap-5">
                    {/* Split Info */}
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge>{selectedSplit.level}</Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Calendar className="h-3 w-3" />
                        {selectedSplit.daysPerWeek}x do tyzdna
                      </Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Target className="h-3 w-3" />
                        {selectedSplit.totalExercises} cvikov
                      </Badge>
                      <Badge variant="outline" className="gap-1">
                        <Scale className="h-3 w-3" />
                        {weightCategories.find((c) => c.id === selectedSplit.weightCategory)?.label}
                      </Badge>
                    </div>

                    {/* Benefits */}
                    <div className="rounded-lg bg-muted/50 p-4">
                      <h4 className="mb-2 font-semibold font-[family-name:var(--font-heading)]">
                        Preco tento plan?
                      </h4>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {selectedSplit.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Schedule */}
                    <div className="flex flex-col gap-3">
                      <h4 className="font-semibold font-[family-name:var(--font-heading)]">
                        Tyzdenny rozvrh
                      </h4>
                      {selectedSplit.schedule.map((day, idx) => (
                        <Card key={idx}>
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-base">
                                {day.day}
                              </CardTitle>
                              <Badge variant="outline">{day.focus}</Badge>
                            </div>
                            <CardDescription className="flex flex-wrap gap-1">
                              {day.muscleGroups.map((mg) => (
                                <span
                                  key={mg}
                                  className="text-xs text-muted-foreground"
                                >
                                  {mg}
                                  {day.muscleGroups.indexOf(mg) <
                                    day.muscleGroups.length - 1 && " •"}
                                </span>
                              ))}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2">
                              {day.exercises.map((ex, exIdx) => (
                                <div
                                  key={exIdx}
                                  className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
                                >
                                  <span className="text-sm font-medium">
                                    {ex.name}
                                  </span>
                                  <span className="text-sm text-muted-foreground">
                                    {ex.sets} x {ex.reps}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <Button className="w-full gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Zacat tento plan
                    </Button>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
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
