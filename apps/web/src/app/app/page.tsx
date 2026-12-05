import {
  AudioLines,
  BrainCircuit,
  MessageCircle,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const experiences = [
  {
    title: "Talk to Pendo",
    description:
      "Have a natural, voice-first conversation with Pendo. The goal is a personality that listens, responds and feels present.",
    detail: "VOICE EXPERIENCE",
    icon: AudioLines,
  },
  {
    title: "Pendo LIVE",
    description:
      "Bring Pendo into a live-room simulation, where a host and audience can interact while Pendo follows the conversation.",
    detail: "LIVE AUDIENCE EXPERIENCE",
    icon: Radio,
  },
];

const foundations = [
  {
    icon: BrainCircuit,
    title: "A consistent personality",
    description:
      "A recognisable voice, conversational style and context across interactions.",
  },
  {
    icon: MessageCircle,
    title: "Natural conversation",
    description:
      "Responsive turn-taking, interruption handling and thoughtful follow-ups.",
  },
  {
    icon: Users,
    title: "Audience awareness",
    description:
      "An ability to follow a room, prioritise messages and choose when to speak.",
  },
];

export default function WorkspacePage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-5 py-8 md:px-8 md:py-10">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1.5 rounded-full px-3 py-1">
            <Sparkles className="size-3" />
            PENDO WORKSPACE
          </Badge>
          <span className="text-xs text-muted-foreground">
            Early product preview
          </span>
        </div>

        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">
            A little more <span className="font-serif italic text-[#8273ad]">personality.</span>
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
            This is where your experience with Pendo will take shape. Start
            with a conversation, bring Pendo into a live room, and build an
            AI personality that feels present.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight">
              Your experiences
            </h2>
            <p className="text-sm text-muted-foreground">
              Two ways to meet Pendo.
            </p>
          </div>
          <Badge variant="secondary">In development</Badge>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <Card
                key={experience.title}
                className="rounded-2xl border-border/70 bg-card shadow-sm"
              >
                <CardHeader className="gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#eeeaf3] text-[#71618f]">
                      <Icon className="size-5" />
                    </span>
                    <Badge variant="outline">Coming soon</Badge>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-muted-foreground">
                      {experience.detail}
                    </p>
                    <CardTitle className="text-xl">
                      {experience.title}
                    </CardTitle>
                    <CardDescription className="max-w-md text-sm leading-6">
                      {experience.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button disabled variant="outline" className="w-full sm:w-auto">
                    Not available yet
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">
            What makes Pendo different
          </h2>
          <p className="text-sm text-muted-foreground">
            The principles guiding the experience we are building.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {foundations.map((item) => {
            const Icon = item.icon;

            return (
              <Card
                key={item.title}
                className="rounded-2xl border-border/70 shadow-none"
              >
                <CardContent className="space-y-3 p-5">
                  <Icon className="size-5 text-[#8273ad]" />
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-border/70 pt-5">
        <p className="text-xs leading-5 text-muted-foreground">
          Pendo is an evolving product preview. Voice conversations, live
          audience interaction, accounts and settings are not connected yet.
          A WambuLabs creation.
        </p>
      </footer>
    </div>
  );
}

