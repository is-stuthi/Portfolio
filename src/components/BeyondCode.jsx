export default function BeyondCode() {
  return (
    <div>
    <section id="beyond" className="py-24 px-6 md:px-8">
      <div className="mx-auto max-w-6xl">
        <span className="font-mono-label text-accent text-sm uppercase tracking-wider">
          Beyond the Keyboard
        </span>

        <div className="mt-6 rounded-2xl border border-border bg-surface overflow-hidden md:grid md:grid-cols-[280px_1fr]">
          {/* Image */}
          <div className="h-72 md:h-full">
            <img
              src="/dance.jpg"
              alt="Bharatanatyam"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-zinc-50">
              Bharatanatyam
            </h2>

            <p className="mt-5 text-zinc-400 leading-relaxed">
              Outside of computer science, I've been training in Bharatanatyam
              for over a decade and am currently pursuing{" "}
              <span className="text-zinc-200 font-medium">Vidwat</span> under
              the Karnataka State Board. Dance has been one of the biggest
              constants in my life, giving me opportunities to perform at
              temples, cultural festivals, and stage productions while teaching
              me discipline, patience, and consistency.
            </p>

            <p className="mt-5 text-zinc-400 leading-relaxed">
              The years of training have shaped my discipline and perseverance
              just as much as my academic journey has.
            </p>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}