"use client"

import Link from "next/link"
import {
  Dumbbell,
  Flame,
  UtensilsCrossed,
  Users,
  ArrowRight,
  TrendingUp,
  Shield,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Dumbbell,
    title: "Treningy",
    description:
      "Predpripravene plany aj moznost vytvarat vlastne workouty. Sleduj vahy, opakovania a progres.",
  },
  {
    icon: Flame,
    title: "Kalorie",
    description:
      "Jednoduchý zapis kalorii s dennym a tyzdennym prehladom. Priemer a ciele na dosah.",
  },
  {
    icon: UtensilsCrossed,
    title: "Recepty",
    description:
      "Zdravé recepty s detailnym rozpisom ingrediencii a kalorickych hodnot.",
  },
  {
    icon: Users,
    title: "Komunita",
    description:
      "Zdielaj treningy a recepty, komentuj prispevky ostatnych a motivuj sa navzajom.",
  },
]

const stats = [
  { value: "10k+", label: "Aktivnych uzivatelov" },
  { value: "500+", label: "Receptov" },
  { value: "1M+", label: "Zaznamenanych treningov" },
  { value: "50+", label: "Treningovych planov" },
]

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Dumbbell className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-[family-name:var(--font-heading)]">
              FitTrack
            </span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#funkcie" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Funkcie
            </a>
            <a href="#statistiky" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Statistiky
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                Prihlasit sa
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">Registracia</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.45_0.12_155_/_0.12),transparent_70%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-20 text-center md:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Tvoja cesta k lepsej forme
            </span>
          </div>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-6xl">
            Vsetko pre tvoj
            <span className="text-primary"> fitness </span>
            na jednom mieste
          </h1>
          <p className="max-w-xl text-pretty text-lg text-muted-foreground">
            Treningy, kalorie, recepty a komunita v jednej aplikacii. Sleduj svoj
            progres a dosiahni svoje ciele.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Zacat zadarmo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" asChild>
              <a href="#funkcie">Zistit viac</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="funkcie" className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold font-[family-name:var(--font-heading)] md:text-4xl">
              Vsetko co potrebujes
            </h2>
            <p className="mt-3 text-muted-foreground">
              Komplexne riesenie pre tvoj zdravy zivotny styl.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="border-border transition-colors hover:border-primary/30">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)]">
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="statistiky" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-bold text-primary font-[family-name:var(--font-heading)]">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center">
          <div className="flex items-center gap-4">
            <Shield className="h-8 w-8 text-primary" />
            <BarChart3 className="h-8 w-8 text-accent" />
          </div>
          <h2 className="max-w-lg text-balance text-3xl font-bold font-[family-name:var(--font-heading)]">
            Pripraveny na zmenu?
          </h2>
          <p className="max-w-md text-muted-foreground">
            Pripoj sa k tisickam ludi, ktori uz menia svoje zvyky s FitTrack.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              Zaregistrovat sa
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Dumbbell className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold font-[family-name:var(--font-heading)]">
              FitTrack
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {"2026 FitTrack. Vsetky prava vyhradene."}
          </p>
        </div>
      </footer>
    </div>
  )
}
