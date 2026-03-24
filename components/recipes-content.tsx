"use client"

import { useState } from "react"
import {
  Search,
  Flame,
  Clock,
  ChefHat,
  ArrowUpDown,
  SlidersHorizontal,
  X,
  ArrowUp,
  ArrowDown,
  Wheat,
  Beef,
  Droplets,
  Zap,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

const categories = ["Vsetko", "Ranajky", "Obed", "Vecera", "Snack", "Smoothie"]

const dietTags = [
  { id: "high-protein", label: "Vysoky obsah bielkovin", icon: Beef },
  { id: "low-carb", label: "Nizky obsah sacharidov", icon: Wheat },
  { id: "low-fat", label: "Nizky obsah tukov", icon: Droplets },
  { id: "gluten-free", label: "Bezlepkove", icon: Wheat },
  { id: "quick", label: "Rychle (do 15 min)", icon: Zap },
]

const recipes = [
  {
    name: "Proteinova ovsena kasa",
    category: "Ranajky",
    calories: 420,
    protein: 35,
    carbs: 45,
    fat: 12,
    time: "10 min",
    difficulty: "Jednoduche",
    tags: ["high-protein", "quick"],
    ingredients: [
      { name: "Ovsene vlocky", amount: "80g" },
      { name: "Proteinovy prasok", amount: "30g" },
      { name: "Mlieko", amount: "200ml" },
      { name: "Banan", amount: "1 ks" },
      { name: "Med", amount: "1 lyzica" },
    ],
  },
  {
    name: "Grileny kuraci steak s ryzou",
    category: "Obed",
    calories: 650,
    protein: 48,
    carbs: 65,
    fat: 15,
    time: "30 min",
    difficulty: "Stredne",
    tags: ["high-protein", "gluten-free"],
    ingredients: [
      { name: "Kuracie prsia", amount: "200g" },
      { name: "Jasmova ryza", amount: "100g" },
      { name: "Brokolica", amount: "150g" },
      { name: "Olivovy olej", amount: "1 lyzica" },
    ],
  },
  {
    name: "Losos s grilovanou zeleninou",
    category: "Vecera",
    calories: 520,
    protein: 42,
    carbs: 18,
    fat: 28,
    time: "25 min",
    difficulty: "Stredne",
    tags: ["high-protein", "low-carb", "gluten-free"],
    ingredients: [
      { name: "Losos filet", amount: "180g" },
      { name: "Cuketa", amount: "1 ks" },
      { name: "Paprika", amount: "1 ks" },
      { name: "Olivovy olej", amount: "1 lyzica" },
    ],
  },
  {
    name: "Grecky jogurt s orechmi",
    category: "Snack",
    calories: 280,
    protein: 22,
    carbs: 18,
    fat: 16,
    time: "5 min",
    difficulty: "Jednoduche",
    tags: ["high-protein", "low-carb", "gluten-free", "quick"],
    ingredients: [
      { name: "Grecky jogurt", amount: "200g" },
      { name: "Vlasske orechy", amount: "30g" },
      { name: "Med", amount: "1 caj. lyzica" },
    ],
  },
  {
    name: "Proteinove palacinky",
    category: "Ranajky",
    calories: 380,
    protein: 32,
    carbs: 35,
    fat: 10,
    time: "15 min",
    difficulty: "Jednoduche",
    tags: ["high-protein", "low-fat", "quick"],
    ingredients: [
      { name: "Vajcia", amount: "2 ks" },
      { name: "Ovsena muka", amount: "50g" },
      { name: "Proteinovy prasok", amount: "25g" },
      { name: "Mlieko", amount: "100ml" },
    ],
  },
  {
    name: "Zeleny smoothie",
    category: "Smoothie",
    calories: 220,
    protein: 8,
    carbs: 35,
    fat: 5,
    time: "5 min",
    difficulty: "Jednoduche",
    tags: ["low-fat", "gluten-free", "quick"],
    ingredients: [
      { name: "Spenat", amount: "50g" },
      { name: "Banan", amount: "1 ks" },
      { name: "Jablko", amount: "1 ks" },
      { name: "Voda", amount: "200ml" },
    ],
  },
  {
    name: "Tuniakovy salat",
    category: "Obed",
    calories: 350,
    protein: 35,
    carbs: 12,
    fat: 18,
    time: "10 min",
    difficulty: "Jednoduche",
    tags: ["high-protein", "low-carb", "gluten-free", "quick"],
    ingredients: [
      { name: "Tuniak v konzerve", amount: "150g" },
      { name: "Mieany salat", amount: "100g" },
      { name: "Rajciny", amount: "2 ks" },
      { name: "Olivovy olej", amount: "1 lyzica" },
    ],
  },
  {
    name: "Vajickovy wrap",
    category: "Ranajky",
    calories: 320,
    protein: 18,
    carbs: 28,
    fat: 14,
    time: "10 min",
    difficulty: "Jednoduche",
    tags: ["quick"],
    ingredients: [
      { name: "Tortilla", amount: "1 ks" },
      { name: "Vajcia", amount: "2 ks" },
      { name: "Sunka", amount: "50g" },
      { name: "Syr", amount: "30g" },
    ],
  },
  {
    name: "Quinoa salat s avokadovym dressingom",
    category: "Obed",
    calories: 480,
    protein: 14,
    carbs: 52,
    fat: 24,
    time: "20 min",
    difficulty: "Stredne",
    tags: ["gluten-free"],
    ingredients: [
      { name: "Quinoa", amount: "100g" },
      { name: "Avokado", amount: "1 ks" },
      { name: "Cervenà fazula", amount: "100g" },
      { name: "Rajciny", amount: "100g" },
    ],
  },
  {
    name: "Kuraci salat s cottage cheese",
    category: "Vecera",
    calories: 380,
    protein: 45,
    carbs: 8,
    fat: 18,
    time: "15 min",
    difficulty: "Jednoduche",
    tags: ["high-protein", "low-carb", "gluten-free", "quick"],
    ingredients: [
      { name: "Kuracie prsia", amount: "150g" },
      { name: "Cottage cheese", amount: "150g" },
      { name: "Uhorka", amount: "1 ks" },
      { name: "Olivovy olej", amount: "1 lyzica" },
    ],
  },
]

type SortDirection = "asc" | "desc"
type SortField = "name" | "calories" | "protein" | "carbs" | "fat" | "time"

interface FilterState {
  caloriesRange: [number, number]
  proteinRange: [number, number]
  carbsRange: [number, number]
  fatRange: [number, number]
  selectedTags: string[]
}

type Recipe = typeof recipes[number]

const defaultFilters: FilterState = {
  caloriesRange: [0, 800],
  proteinRange: [0, 60],
  carbsRange: [0, 80],
  fatRange: [0, 40],
  selectedTags: [],
}

export function RecipesContent() {
  const [selectedCategory, setSelectedCategory] = useState("Vsetko")
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null)
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [tempFilters, setTempFilters] = useState<FilterState>(defaultFilters)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const activeFilterCount = [
    filters.caloriesRange[0] > 0 || filters.caloriesRange[1] < 800,
    filters.proteinRange[0] > 0 || filters.proteinRange[1] < 60,
    filters.carbsRange[0] > 0 || filters.carbsRange[1] < 80,
    filters.fatRange[0] > 0 || filters.fatRange[1] < 40,
    filters.selectedTags.length > 0,
  ].filter(Boolean).length

  const filtered = recipes
    .filter((r) => {
      const matchCat = selectedCategory === "Vsetko" || r.category === selectedCategory
      const matchSearch = r.name.toLowerCase().includes(search.toLowerCase())
      const matchCalories = r.calories >= filters.caloriesRange[0] && r.calories <= filters.caloriesRange[1]
      const matchProtein = r.protein >= filters.proteinRange[0] && r.protein <= filters.proteinRange[1]
      const matchCarbs = r.carbs >= filters.carbsRange[0] && r.carbs <= filters.carbsRange[1]
      const matchFat = r.fat >= filters.fatRange[0] && r.fat <= filters.fatRange[1]
      const matchTags = filters.selectedTags.length === 0 || filters.selectedTags.every((tag) => r.tags.includes(tag))
      return matchCat && matchSearch && matchCalories && matchProtein && matchCarbs && matchFat && matchTags
    })
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "calories":
          comparison = a.calories - b.calories
          break
        case "protein":
          comparison = a.protein - b.protein
          break
        case "carbs":
          comparison = a.carbs - b.carbs
          break
        case "fat":
          comparison = a.fat - b.fat
          break
        case "time":
          comparison = parseInt(a.time) - parseInt(b.time)
          break
        default:
          comparison = a.name.localeCompare(b.name)
      }
      return sortDirection === "asc" ? comparison : -comparison
    })

  const handleApplyFilters = () => {
    setFilters(tempFilters)
    setIsFilterOpen(false)
  }

  const handleResetFilters = () => {
    setTempFilters(defaultFilters)
  }

  const handleClearAllFilters = () => {
    setFilters(defaultFilters)
    setTempFilters(defaultFilters)
  }

  const toggleSortDirection = () => {
    setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
  }

  const handleTagToggle = (tagId: string) => {
    setTempFilters((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tagId)
        ? prev.selectedTags.filter((t) => t !== tagId)
        : [...prev.selectedTags, tagId],
    }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-3xl">
          Recepty
        </h1>
        <p className="text-muted-foreground">
          Zdravé recepty s detailnymi informaciami o kaloriach a ingredienciach.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Hladat recepty..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filter Sheet */}
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filtre
              {activeFilterCount > 0 && (
                <Badge variant="default" className="ml-1 h-5 w-5 rounded-full p-0 text-xs">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="font-[family-name:var(--font-heading)]">
                Filtre receptov
              </SheetTitle>
              <SheetDescription>
                Upravte filtre pre zobrazenie receptov podla vasich preferencii.
              </SheetDescription>
            </SheetHeader>

            <div className="flex flex-col gap-6 py-6">
              {/* Calorie Range */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-accent" />
                    Kalorie
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    {tempFilters.caloriesRange[0]} - {tempFilters.caloriesRange[1]} kcal
                  </span>
                </div>
                <Slider
                  min={0}
                  max={800}
                  step={50}
                  value={tempFilters.caloriesRange}
                  onValueChange={(value) =>
                    setTempFilters((prev) => ({ ...prev, caloriesRange: value as [number, number] }))
                  }
                  className="w-full"
                />
              </div>

              {/* Protein Range */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Beef className="h-4 w-4 text-chart-1" />
                    Bielkoviny
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    {tempFilters.proteinRange[0]} - {tempFilters.proteinRange[1]}g
                  </span>
                </div>
                <Slider
                  min={0}
                  max={60}
                  step={5}
                  value={tempFilters.proteinRange}
                  onValueChange={(value) =>
                    setTempFilters((prev) => ({ ...prev, proteinRange: value as [number, number] }))
                  }
                  className="w-full"
                />
              </div>

              {/* Carbs Range */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Wheat className="h-4 w-4 text-chart-5" />
                    Sacharidy
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    {tempFilters.carbsRange[0]} - {tempFilters.carbsRange[1]}g
                  </span>
                </div>
                <Slider
                  min={0}
                  max={80}
                  step={5}
                  value={tempFilters.carbsRange}
                  onValueChange={(value) =>
                    setTempFilters((prev) => ({ ...prev, carbsRange: value as [number, number] }))
                  }
                  className="w-full"
                />
              </div>

              {/* Fat Range */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-chart-2" />
                    Tuky
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    {tempFilters.fatRange[0]} - {tempFilters.fatRange[1]}g
                  </span>
                </div>
                <Slider
                  min={0}
                  max={40}
                  step={5}
                  value={tempFilters.fatRange}
                  onValueChange={(value) =>
                    setTempFilters((prev) => ({ ...prev, fatRange: value as [number, number] }))
                  }
                  className="w-full"
                />
              </div>

              <Separator />

              {/* Diet Tags */}
              <div className="flex flex-col gap-3">
                <Label>Specialne diety a oznacenia</Label>
                <div className="flex flex-col gap-2">
                  {dietTags.map((tag) => {
                    const Icon = tag.icon
                    return (
                      <div
                        key={tag.id}
                        className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <Checkbox
                          id={tag.id}
                          checked={tempFilters.selectedTags.includes(tag.id)}
                          onCheckedChange={() => handleTagToggle(tag.id)}
                        />
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor={tag.id} className="flex-1 cursor-pointer text-sm">
                          {tag.label}
                        </Label>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <SheetFooter className="flex-row gap-2">
              <Button variant="outline" onClick={handleResetFilters} className="flex-1">
                Resetovat
              </Button>
              <SheetClose asChild>
                <Button onClick={handleApplyFilters} className="flex-1">
                  Aplikovat filtre
                </Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        {/* Sort Controls */}
        <div className="flex gap-2">
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortField)}>
            <SelectTrigger className="w-full sm:w-44">
              <ArrowUpDown className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Podla nazvu</SelectItem>
              <SelectItem value="calories">Podla kalorii</SelectItem>
              <SelectItem value="protein">Podla bielkovin</SelectItem>
              <SelectItem value="carbs">Podla sacharidov</SelectItem>
              <SelectItem value="fat">Podla tukov</SelectItem>
              <SelectItem value="time">Podla casu</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleSortDirection}
            title={sortDirection === "asc" ? "Vzostupne" : "Zostupne"}
          >
            {sortDirection === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Aktivne filtre:</span>
          {(filters.caloriesRange[0] > 0 || filters.caloriesRange[1] < 800) && (
            <Badge variant="secondary" className="gap-1">
              <Flame className="h-3 w-3" />
              {filters.caloriesRange[0]}-{filters.caloriesRange[1]} kcal
            </Badge>
          )}
          {(filters.proteinRange[0] > 0 || filters.proteinRange[1] < 60) && (
            <Badge variant="secondary" className="gap-1">
              <Beef className="h-3 w-3" />
              {filters.proteinRange[0]}-{filters.proteinRange[1]}g bielkovin
            </Badge>
          )}
          {(filters.carbsRange[0] > 0 || filters.carbsRange[1] < 80) && (
            <Badge variant="secondary" className="gap-1">
              <Wheat className="h-3 w-3" />
              {filters.carbsRange[0]}-{filters.carbsRange[1]}g sacharidov
            </Badge>
          )}
          {(filters.fatRange[0] > 0 || filters.fatRange[1] < 40) && (
            <Badge variant="secondary" className="gap-1">
              <Droplets className="h-3 w-3" />
              {filters.fatRange[0]}-{filters.fatRange[1]}g tukov
            </Badge>
          )}
          {filters.selectedTags.map((tagId) => {
            const tag = dietTags.find((t) => t.id === tagId)
            return tag ? (
              <Badge key={tagId} variant="secondary">
                {tag.label}
              </Badge>
            ) : null
          })}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearAllFilters}
            className="h-6 gap-1 px-2 text-xs"
          >
            <X className="h-3 w-3" />
            Zrusit vsetky
          </Button>
        </div>
      )}

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Button
            key={c}
            size="sm"
            variant={selectedCategory === c ? "default" : "outline"}
            onClick={() => setSelectedCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Najdených <span className="font-medium text-foreground">{filtered.length}</span> receptov
        </p>
        <p className="text-sm text-muted-foreground">
          Zoradene: {sortDirection === "asc" ? "vzostupne" : "zostupne"}
        </p>
      </div>

      {/* Recipe cards */}
      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((recipe) => (
            <RecipeCard
              key={recipe.name}
              recipe={recipe}
              isExpanded={expandedRecipe === recipe.name}
              onToggle={() =>
                setExpandedRecipe(
                  expandedRecipe === recipe.name ? null : recipe.name
                )
              }
            />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold">Ziadne recepty</h3>
              <p className="text-sm text-muted-foreground">
                Pre zadane kriteria neboli najdene ziadne recepty.
              </p>
            </div>
            <Button variant="outline" onClick={handleClearAllFilters}>
              Zrusit filtre
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function RecipeCard({
  recipe,
  isExpanded,
  onToggle,
}: {
  recipe: Recipe
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <Card
      className="cursor-pointer transition-colors hover:border-primary/30"
      onClick={onToggle}
    >
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
            <ChefHat className="h-6 w-6 text-accent" />
          </div>
          <Badge variant="secondary">{recipe.category}</Badge>
        </div>

        <div>
          <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)]">
            {recipe.name}
          </h3>
          <div className="mt-2 flex flex-wrap gap-1">
            <Badge variant="outline" className="text-xs">
              {recipe.difficulty}
            </Badge>
            {recipe.tags.slice(0, 2).map((tagId) => {
              const tag = dietTags.find((t) => t.id === tagId)
              return tag ? (
                <Badge key={tagId} variant="secondary" className="text-xs">
                  {tag.label.split(" ")[0]}
                </Badge>
              ) : null
            })}
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Flame className="h-4 w-4 text-accent" />
            {recipe.calories} kcal
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {recipe.time}
          </div>
        </div>

        {/* Macros */}
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-3">
          <div className="text-center">
            <p className="text-sm font-semibold text-chart-1">{recipe.protein}g</p>
            <p className="text-xs text-muted-foreground">Bielkoviny</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-chart-5">{recipe.carbs}g</p>
            <p className="text-xs text-muted-foreground">Sacharidy</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-accent">{recipe.fat}g</p>
            <p className="text-xs text-muted-foreground">Tuky</p>
          </div>
        </div>

        {/* Expanded ingredients */}
        {isExpanded && (
          <div className="border-t border-border pt-4">
            <h4 className="mb-2 text-sm font-semibold">Ingrediencie</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Surovina</TableHead>
                  <TableHead className="text-right text-xs">Mnozstvo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recipe.ingredients.map((ing, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-sm">{ing.name}</TableCell>
                    <TableCell className="text-right text-sm text-muted-foreground">
                      {ing.amount}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
