import Link from "next/link";

const projects = [
  { name: "The Quiet Frame", slug: "the-quiet-frame", tag: "Creative Direction" },
  { name: "After Midnight", slug: "after-midnight", tag: "Creative Direction" },
  { name: "Fading Echoes", slug: "fading-echoes", tag: "Portrait Photographer" },
  { name: "Still Movement", slug: "still-movement", tag: "Photographer" },
  { name: "Soft Grain", slug: "soft-grain", tag: "Film Photography" },
  { name: "Vanishing Point", slug: "vanishing-point", tag: "Landscape" },
];

export default function WorkV2Page() {
  return (
    <section className="min-h-screen" style={{ padding: "120px 24px 60px" }}>
      <h1 className="font-display text-black leading-none mb-16" style={{ fontSize: "clamp(60px, 15vw, 200px)", letterSpacing: "-0.03em" }}>
        WORK V2
      </h1>
      <div className="flex flex-col">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="group flex items-center gap-6 py-6"
            style={{ borderBottom: i < projects.length - 1 ? "1px solid #111" : "none" }}
          >
            <span className="font-inter font-bold text-black text-sm tracking-wider min-w-[30px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-black" style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}>
              {p.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
