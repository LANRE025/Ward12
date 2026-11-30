import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Stethoscope,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Activity,
  Layers,
  Sparkles,
  Pill,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ward12 · Health-System Planner & Care Routing" },
      {
        name: "description",
        content:
          "Dual-surface health platform: patient symptom triage and health workforce strain planning across 40 synthetic health systems.",
      },
      { property: "og:title", content: "Ward12 · Health-System Planner & Care Routing" },
      {
        property: "og:description",
        content:
          "Dual-surface health platform: patient symptom triage and health workforce strain planning across 40 synthetic health systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:py-14">
      {/* Hero Header */}
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-50/50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Dual-Surface Digital Health Platform</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Right Care, Right Place, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent dark:from-teal-400 dark:to-cyan-400">
            Balanced Health Systems
          </span>
        </h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          Connecting deterministic patient symptom routing with health workforce strain planning to
          safely relieve doctor-delivered consultation pressures.
        </p>
      </div>

      {/* Two Primary Portal Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Portal 1: Patient Symptom Routing */}
        <Link
          to="/find-care"
          className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Card className="relative flex h-full flex-col justify-between overflow-hidden border-border/80 transition-all duration-200 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-lg dark:hover:shadow-teal-950/20">
            <div className="absolute top-0 right-0 -mr-10 -mt-10 h-36 w-36 rounded-full bg-teal-500/10 blur-2xl group-hover:bg-teal-500/20" />

            <CardHeader className="space-y-4 p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-500/20 dark:bg-teal-950/50 dark:text-teal-400">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <Badge
                  variant="outline"
                  className="border-teal-500/30 text-teal-700 dark:text-teal-300 font-medium"
                >
                  Patient Pathway
                </Badge>
              </div>

              <div className="space-y-2">
                <CardTitle className="text-2xl font-bold tracking-tight text-foreground group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  Where should I go for care?
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed sm:text-base">
                  Guided symptom assessment for users. Determine whether a minor condition can be
                  managed safely with self-care, a community pharmacy, a clinic, or urgent emergency
                  care.
                </CardDescription>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-2 pt-2 text-xs text-muted-foreground sm:text-sm">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>10-step clinical safety questionnaire & red-flag escalation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Pill className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>Integrated local pharmacy & clinic directory finder</span>
                </li>
              </ul>
            </CardHeader>

            <CardContent className="p-6 pt-0 sm:p-8 sm:pt-0">
              <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow transition-colors group-hover:bg-teal-600 dark:group-hover:bg-teal-500">
                <span>Start Symptom Check</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Portal 2: Health-System Planner */}
        <Link
          to="/planner"
          className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Card className="relative flex h-full flex-col justify-between overflow-hidden border-border/80 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-lg dark:hover:shadow-cyan-950/20">
            <div className="absolute top-0 right-0 -mr-10 -mt-10 h-36 w-36 rounded-full bg-cyan-500/10 blur-2xl group-hover:bg-cyan-500/20" />

            <CardHeader className="space-y-4 p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-500/20 dark:bg-cyan-950/50 dark:text-cyan-400">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <Badge
                  variant="outline"
                  className="border-cyan-500/30 text-cyan-700 dark:text-cyan-300 font-medium"
                >
                  Health System Planner
                </Badge>
              </div>

              <div className="space-y-2">
                <CardTitle className="text-2xl font-bold tracking-tight text-foreground group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  Workforce & Strain Dashboard
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed sm:text-base">
                  Analytics workbench for planners. Compare workforce pressure across 40 countries
                  and model how pharmacy-first diversion relieves doctor-delivered consultation
                  capacity.
                </CardDescription>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-2 pt-2 text-xs text-muted-foreground sm:text-sm">
                <li className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>Workforce density vs. system strain quadrant scatter</span>
                </li>
                <li className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>Country profiles with historical pandemic recovery trends</span>
                </li>
                <li className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>
                    Interactive impact estimator with low, central & high scenario presets
                  </span>
                </li>
              </ul>
            </CardHeader>

            <CardContent className="p-6 pt-0 sm:p-8 sm:pt-0">
              <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow transition-colors group-hover:bg-cyan-600 dark:group-hover:bg-cyan-500">
                <span>Open Planner Dashboard</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
