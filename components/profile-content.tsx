"use client"

import {
  User,
  Mail,
  Calendar,
  Dumbbell,
  Flame,
  TrendingUp,
  Edit,
  Trophy,
  Target,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const achievements = [
  { name: "Prvý tréning", icon: Dumbbell, earned: true },
  { name: "7-dňová séria", icon: Flame, earned: true },
  { name: "30 tréningov", icon: Trophy, earned: true },
  { name: "Benchpress 100kg", icon: TrendingUp, earned: false },
  { name: "100 tréningov", icon: Target, earned: false },
]

const stats = [
  { label: "Celkom tréningov", value: "47" },
  { label: "Najdlhšia séria", value: "12 dní" },
  { label: "Priemerne kcal/deň", value: "2,150" },
  { label: "Zdieľané príspevky", value: "8" },
]

export function ProfileContent() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-heading)] md:text-3xl">
          Profil
        </h1>
        <p className="text-muted-foreground">
          Uprav si profil a sleduj svoje úspechy.
        </p>
      </div>

      {/* Profile header */}
      <Card>
        <CardContent className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-start">
          <Avatar className="h-24 w-24">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
              MK
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col items-center gap-3 sm:items-start">
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-bold font-[family-name:var(--font-heading)]">
                Marek Kovac
              </h2>
              <p className="text-sm text-muted-foreground">
                marek.kovac@email.com
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <Badge>Pokročilý</Badge>
                <Badge variant="outline" className="gap-1">
                  <Calendar className="h-3 w-3" />
                  Členom od Jan 2025
                </Badge>
              </div>
            </div>
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg bg-muted/50 p-3 text-center"
                >
                  <p className="text-lg font-bold font-[family-name:var(--font-heading)]">
                    {s.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="uprava" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="uprava">Úprava profilu</TabsTrigger>
          <TabsTrigger value="uspechy">Úspechy</TabsTrigger>
        </TabsList>

        {/* Edit Profile */}
        <TabsContent value="uprava">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Edit className="h-5 w-5 text-primary" />
                Osobné údaje
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Meno</Label>
                  <Input id="name" defaultValue="Marek Kovac" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="marek.kovac@email.com"
                  />
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="weight">Aktuálna váha (kg)</Label>
                  <Input id="weight" type="number" defaultValue="78.5" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="height">Výška (cm)</Label>
                  <Input id="height" type="number" defaultValue="182" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="type">Typ používateľa</Label>
                  <Select defaultValue="pokrocily">
                    <SelectTrigger id="type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="zaciatocnik">Začiatočník</SelectItem>
                      <SelectItem value="pokrocily">Pokročilý</SelectItem>
                      <SelectItem value="socialny">Sociálne orientovaný</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="calorieTarget">Kalorický cieľ (kcal/deň)</Label>
                  <Input
                    id="calorieTarget"
                    type="number"
                    defaultValue="2200"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="proteinTarget">Cieľ bielkovín (g/deň)</Label>
                  <Input
                    id="proteinTarget"
                    type="number"
                    defaultValue="150"
                  />
                </div>
              </div>

              <Button className="self-start gap-2">
                <User className="h-4 w-4" />
                Uložiť zmeny
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements */}
        <TabsContent value="uspechy">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {achievements.map((a) => (
              <Card
                key={a.name}
                className={
                  a.earned
                    ? "border-primary/30"
                    : "opacity-50"
                }
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      a.earned ? "bg-primary/15" : "bg-muted"
                    }`}
                  >
                    <a.icon
                      className={`h-6 w-6 ${
                        a.earned ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-medium">{a.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.earned ? "Získané" : "Nezískané"}
                    </p>
                  </div>
                  {a.earned && (
                    <Badge className="ml-auto" variant="secondary">
                      Splnené
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
