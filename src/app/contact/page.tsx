export default function ContactPage() {
  return (
    <section className="min-h-screen flex flex-col justify-center" style={{ padding: "120px 24px 60px" }}>
      <h1 className="font-display text-black leading-none mb-8" style={{ fontSize: "clamp(60px, 15vw, 200px)", letterSpacing: "-0.03em" }}>
        CONTACT
      </h1>
      <p className="font-inter text-black font-semibold" style={{ fontSize: "clamp(18px, 2vw, 24px)" }}>
        hello@email.com
      </p>
    </section>
  );
}
