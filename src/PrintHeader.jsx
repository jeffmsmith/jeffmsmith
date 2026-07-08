export default function PrintHeader() {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 py-8">
      {/* Profile image */}
      <div className="flex-shrink-0">
        <img
          src="/profile.jpg"
          alt="Jeff M. Smith"
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-2 border-accent shadow-lg"
        />
      </div>

      {/* Name + title + tagline */}
      <div className="flex-1 min-w-0">
        <h1 className="font-poppins text-3xl sm:text-4xl font-bold text-body tracking-tight">
          Jeff M. Smith
        </h1>
        <p className="text-lg sm:text-xl text-body-muted mt-1 font-light">
          Lead Full Stack Software Engineer &middot; AI Platform Engineer
        </p>
        <p className="text-sm text-body-muted mt-2 max-w-xl leading-relaxed">
          Building production LLM platforms, multi-agent orchestration, and
          scalable cloud systems. 26 years shipping software from QA to
          architecture.
        </p>
      </div>
    </header>
  );
}
