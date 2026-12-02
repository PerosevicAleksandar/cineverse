
"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/SectionTitle";
import { PersonCard } from "@/components/PersonCard";
import type { Actor, Director } from "@/lib/types";

type CastCrewClientProps = {
    actors: Actor[];
    directors: Director[];
};

export default function CastCrewClient({
    actors,
    directors
}: CastCrewClientProps) {

    const [filter, setFilter] = useState<"all" | "actors" | "directors">("all");

    return (
        <section className="py-16">
            <div className="container stack">
                <SectionTitle
                    eyebrow="Cast & Crew"
                    title="Meet our Cast and Crew"
                    description="Discover the talented actors and visionary directors who bring unforgettable stories to life."
                />

                <div className="stack-md">
                    <div className="flex gap-3">
                        {(["all", "actors", "directors"] as const).map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setFilter(option)}
                                className={`cursor-pointer rounded-lg border px-5 py-2 text-sm font-medium capitalize transition-colors ${filter === option
                                    ? "border-primary bg-primary text-white"
                                    : "border-border bg-surface text-muted hover:border-primary"
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    {(filter === "all" || filter === "directors") && (
                        <div className="stack-md">
                            <h2 className="text-2xl font-semibold">
                                Directors
                            </h2>
                            <div className="grid grid-cols-5 gap-5">
                                {directors.map((director) => (
                                    <PersonCard
                                        key={director.id}
                                        person={director}
                                        role="director"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {(filter === "all" || filter === "actors") && (
                        <div className="stack-md">
                            <h2 className="text-2xl font-semibold">
                                Actors
                            </h2>
                            <div className="grid grid-cols-5 gap-5">
                                {actors.map((actor) => (
                                    <PersonCard
                                        key={actor.id}
                                        person={actor}
                                        role="actor"
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
