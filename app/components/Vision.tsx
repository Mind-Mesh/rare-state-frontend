export function Vision() {
  const features = [
    "AI-driven insights (planned)",
    "Real-time support tools (planned)",
    "Thoughtful journaling experience",
  ];

  return (
    <section className="px-6 py-16 md:py-20 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">
          Our Vision
        </h2>
        <ul className="space-y-4">
          {features.map((feature, index) => (
            <li
              key={index}
              className="text-base md:text-lg text-text-secondary"
            >
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
