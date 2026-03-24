"use client"

import { useState } from "react"
import {
  Heart,
  MessageCircle,
  Share2,
  Dumbbell,
  UtensilsCrossed,
  MoreHorizontal,
  Send,
  Plus,
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const posts = [
  {
    id: 1,
    author: "Peter Novák",
    initials: "PN",
    time: "Pred 2 hodinami",
    type: "workout" as const,
    content: "Dnešný Push Day bol brutálne náročný! Nový osobný rekord na bench press - 90kg x 5. Cesta hore pokračuje!",
    details: "Push Day: Bench Press 90kg x5, Overhead Press 55kg x8, Incline DB Press 30kg x10",
    likes: 24,
    comments: [
      { author: "Jana K.", initials: "JK", text: "Super výkon! Gratulácia k novému rekordu." },
      { author: "Tomáš H.", initials: "TH", text: "Pecka! Skús ešte pause reps na bench, pomohlo mi to." },
    ],
  },
  {
    id: 2,
    author: "Eva Horváthová",
    initials: "EH",
    time: "Pred 5 hodinami",
    type: "recipe" as const,
    content: "Dnes som vyskúšala nový recept na proteínové palacinky a sú fantastické! Zdieľam recept pre všetkých.",
    details: "2 vajcia, 50g ovsená múka, 25g proteínový prášok, 100ml mlieko. Pridať jahody a med.",
    likes: 42,
    comments: [
      { author: "Marek K.", initials: "MK", text: "Vyzerá super! Idem vyskúšať." },
    ],
  },
  {
    id: 3,
    author: "Marek Kováč",
    initials: "MK",
    time: "Pred 1 dňom",
    type: "workout" as const,
    content: "Leg Day hotový. 12ty deň v sérii tréningov, cítim sa skvelé. Squat ide hore a hore!",
    details: "Leg Day: Squat 100kg x6, Leg Press 160kg x10, Romanian DL 80kg x8, Leg Curl 45kg x12",
    likes: 18,
    comments: [
      { author: "Peter N.", initials: "PN", text: "12 dní v kuse? Legenda!" },
      { author: "Eva H.", initials: "EH", text: "Tak to je motivácia. Ja mám zatiaľ 5 dní." },
      { author: "Adam B.", initials: "AB", text: "Squat 100kg je super cieľ! Pokračuj." },
    ],
  },
  {
    id: 4,
    author: "Jana Kováčová",
    initials: "JK",
    time: "Pred 1 dňom",
    type: "recipe" as const,
    content: "Môj obľúbený post-workout snack: Grécky jogurt s orechmi a troškou medu. Jednoduché a plné bielkovín!",
    details: "200g grécky jogurt, 30g vlašské orechy, 1 čaj. lyžica medu. 280 kcal, 22g bielkovín.",
    likes: 31,
    comments: [],
  },
]

export function CommunityContent() {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set())
  const [expandedComments, setExpandedComments] = useState<Set<number>>(new Set())

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleComments = (id: number) => {
    setExpandedComments((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-3xl">
            Komunita
          </h1>
          <p className="text-muted-foreground">
            Zdieľaj, motivuj a sleduj ostatných.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nový príspevok
        </Button>
      </div>

      <Tabs defaultValue="vsetko" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="vsetko">Všetko</TabsTrigger>
          <TabsTrigger value="treningy">Tréningy</TabsTrigger>
          <TabsTrigger value="recepty">Recepty</TabsTrigger>
        </TabsList>

        {(["vsetko", "treningy", "recepty"] as const).map((tab) => (
          <TabsContent key={tab} value={tab} className="flex flex-col gap-4">
            {posts
              .filter(
                (p) =>
                  tab === "vsetko" ||
                  (tab === "treningy" && p.type === "workout") ||
                  (tab === "recepty" && p.type === "recipe")
              )
              .map((post) => (
                <Card key={post.id}>
                  <CardHeader className="flex flex-row items-start justify-between p-5 pb-3">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                          {post.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{post.author}</p>
                          <Badge
                            variant="secondary"
                            className="text-xs"
                          >
                            {post.type === "workout" ? (
                              <Dumbbell className="mr-1 h-3 w-3" />
                            ) : (
                              <UtensilsCrossed className="mr-1 h-3 w-3" />
                            )}
                            {post.type === "workout" ? "Tréning" : "Recept"}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {post.time}
                        </p>
                      </div>
                    </div>
                    {post.author === "Marek Kovac" && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Možnosti</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Upraviť príspevok</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Vymazať príspevok
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3 px-5 pb-5">
                    <p className="text-sm leading-relaxed">{post.content}</p>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {post.details}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 border-t border-border pt-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 text-xs"
                        onClick={() => toggleLike(post.id)}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            likedPosts.has(post.id)
                              ? "fill-chart-3 text-chart-3"
                              : ""
                          }`}
                        />
                        {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 text-xs"
                        onClick={() => toggleComments(post.id)}
                      >
                        <MessageCircle className="h-4 w-4" />
                        {post.comments.length}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                        <Share2 className="h-4 w-4" />
                        Zdieľať
                      </Button>
                    </div>

                    {/* Comments */}
                    {expandedComments.has(post.id) && (
                      <div className="flex flex-col gap-3 border-t border-border pt-3">
                        {post.comments.map((c, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <Avatar className="h-7 w-7">
                              <AvatarFallback className="bg-muted text-xs font-medium">
                                {c.initials}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 rounded-lg bg-muted/50 p-2">
                              <p className="text-xs font-medium">{c.author}</p>
                              <p className="text-xs text-muted-foreground">
                                {c.text}
                              </p>
                            </div>
                          </div>
                        ))}
                        <div className="flex items-center gap-2">
                          <Input
                            placeholder="Napísať komentár..."
                            className="text-xs"
                          />
                          <Button size="icon" className="h-9 w-9 shrink-0">
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Odoslať</span>
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
