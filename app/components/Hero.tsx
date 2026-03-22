export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 py-24 md:py-32 text-center animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
        Rare State
      </h1>
      <p className="text-lg md:text-xl text-text-secondary max-w-xl mb-2 animate-fade-in-delay-1">
        A mental health platform designed for real-time support and deeper
        emotional insight.
      </p>
      <p className="text-base text-text-secondary mb-8 animate-fade-in-delay-2">
        Currently in development.
      </p>
      <a
        href="#status"
        className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white font-medium rounded-full transition-colors duration-200 hover:bg-accent-hover animate-fade-in-delay-3"
      >
        Coming Soon
      </a>
    </section>
  );
}
