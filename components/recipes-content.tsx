"use client"

import { useState } from "react"
import {
  UtensilsCrossed,
  Search,
  Flame,
  Clock,
  ChefHat,
  ArrowUpDown,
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

const categories = ["Vsetko", "Ranajky", "Obed", "Vecera", "Snack", "Smoothie"]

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
    ingredients: [
      { name: "Tuniak v konzerve", amount: "150g" },
      { name: "Mieany salat", amount: "100g" },
      { name: "Rajciny", amount: "2 ks" },
      { name: "Olivovy olej", amount: "1 lyzica" },
    ],
  },
]

type Recipe = typeof recipes[number]

export function RecipesContent() {
  const [selectedCategory, setSelectedCategory] = useState("Vsetko")
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null)

  const filtered = recipes
    .filter((r) => {
      const matchCat = selectedCategory === "Vsetko" || r.category === selectedCategory
      const matchSearch = r.name.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
    .sort((a, b) => {
      if (sortBy === "calories") return a.calories - b.calories
      if (sortBy === "protein") return b.protein - a.protein
      if (sortBy === "time") return parseInt(a.time) - parseInt(b.time)
      return a.name.localeCompare(b.name)
    })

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

      {/* Filters */}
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
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-48">
            <ArrowUpDown className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Podla nazvu</SelectItem>
            <SelectItem value="calories">Podla kalorii</SelectItem>
            <SelectItem value="protein">Podla bielkovin</SelectItem>
            <SelectItem value="time">Podla casu</SelectItem>
          </SelectContent>
        </Select>
      </div>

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

      {/* Recipe cards */}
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
          <Badge variant="outline" className="mt-1 text-xs">
            {recipe.difficulty}
          </Badge>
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
