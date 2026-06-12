export default function AboutPage() {
  return (
    <section className="min-h-screen flex flex-col justify-center" style={{ padding: "120px 24px 60px" }}>
      <h1 className="font-display text-black leading-none mb-8" style={{ fontSize: "clamp(60px, 15vw, 200px)", letterSpacing: "-0.03em" }}>
        ABOUT
      </h1>
      <p className="font-inter text-black font-semibold max-w-2xl" style={{ fontSize: "clamp(16px, 1.5vw, 21px)", lineHeight: 1.6 }}>
        I&apos;m a multidisciplinary designer focused on strategy-driven branding, digital experiences, and thoughtful visual storytelling. Every project is approached with intention, curiosity, and a commitment to craft.
      </p>
    </section>
  );
}
