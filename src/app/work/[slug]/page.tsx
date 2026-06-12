"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const projects: Record<string, { name: string; tag: string }> = {
  "the-quiet-frame": { name: "The Quiet Frame", tag: "Creative Direction" },
  "after-midnight": { name: "After Midnight", tag: "Creative Direction" },
  "fading-echoes": { name: "Fading Echoes", tag: "Portrait Photographer" },
  "still-movement": { name: "Still Movement", tag: "Photographer" },
  "soft-grain": { name: "Soft Grain", tag: "Film Photography" },
  "vanishing-point": { name: "Vanishing Point", tag: "Landscape" },
};

export default function WorkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects[slug];

  if (!project) {
    return (
      <section className="min-h-screen flex flex-col justify-center" style={{ padding: "120px 24px" }}>
        <h1 className="font-display text-black" style={{ fontSize: "clamp(40px, 8vw, 80px)" }}>
          Project not found
        </h1>
        <Link href="/work" className="font-inter font-bold text-sm uppercase tracking-wider mt-4 text-black/60">
          &larr; Back to Work
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen" style={{ padding: "120px 24px 60px" }}>
      <Link href="/work" className="font-inter font-bold text-sm uppercase tracking-wider text-black/60 inline-block mb-12">
        &larr; Back to Work
      </Link>
      <h1 className="font-display text-black leading-none mt-8" style={{ fontSize: "clamp(40px, 10vw, 100px)", letterSpacing: "-0.03em" }}>
        {project.name}
      </h1>
      <span className="font-inter font-bold text-black/60 text-sm uppercase tracking-wider mt-4 block">
        {project.tag}
      </span>
    </section>
  );
}
