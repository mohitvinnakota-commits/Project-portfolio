import Link from "next/link";

const projects = [
  { name: "The Quiet Frame", slug: "the-quiet-frame", tag: "Creative Direction", img: "https://framerusercontent.com/images/MAICvu30gzVRiLdmzlo78ldg.jpg?scale-down-to=2048&width=1600&height=2400" },
  { name: "After Midnight", slug: "after-midnight", tag: "Creative Direction", img: "https://framerusercontent.com/images/5KEqwfMagg9nPHUyUiHwWd1PKY.jpg?scale-down-to=2048&width=1808&height=2400" },
  { name: "Fading Echoes", slug: "fading-echoes", tag: "Portrait Photographer", img: "https://framerusercontent.com/images/xHCd0vDdCSDRAUvrDuToXj3rSw.jpg?scale-down-to=2048&width=2293&height=2389" },
  { name: "Still Movement", slug: "still-movement", tag: "Photographer", img: "https://framerusercontent.com/images/f4zrOOu1mmGducZ3itAKZ11k.jpg?scale-down-to=2048&width=1808&height=2400" },
  { name: "Soft Grain", slug: "soft-grain", tag: "Film Photography", img: "https://framerusercontent.com/images/UbEbxo8GdPAgtCSocyXJ32VvWE.jpg?scale-down-to=2048&width=1770&height=2386" },
  { name: "Vanishing Point", slug: "vanishing-point", tag: "Landscape", img: "https://framerusercontent.com/images/P9PTaPB89rhLwERgBprVp9A8bQE.jpg?scale-down-to=2048&width=1600&height=2400" },
];

export default function WorkPage() {
  return (
    <section className="min-h-screen" style={{ padding: "120px 24px 60px" }}>
      <h1 className="font-display text-black leading-none mb-16" style={{ fontSize: "clamp(60px, 15vw, 200px)", letterSpacing: "-0.03em" }}>
        ALL WORK
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
            <div className="border-2 border-black mb-4 overflow-hidden" style={{ aspectRatio: "4/5", background: "#f2f0e8" }}>
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <h3 className="font-display text-black" style={{ fontSize: "clamp(20px, 2vw, 28px)", letterSpacing: "-0.02em" }}>
              {p.name}
            </h3>
            <span className="font-inter text-black font-bold text-xs uppercase tracking-wider opacity-60">
              {p.tag}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
