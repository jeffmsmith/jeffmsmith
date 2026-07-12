export default function TopContent({ onToggle, isDark }) {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 py-8">
      {/* Profile image */}
      <div className="flex-shrink-0">
        <img
          src="/profile.jpg"
          alt="Jeff Smith"
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-2 border-accent shadow-lg"
        />
      </div>

      {/* Name + title + tagline */}
      <div className="flex-1 min-w-0">
        <h1 className="font-poppins text-3xl sm:text-4xl font-bold text-body tracking-tight">
          JEFF SMITH
        </h1>
        <p className="text-lg sm:text-xl text-body-muted mt-1 font-light">
          Lead Full Stack Software Engineer | AI Platform Engineer
        </p>
        <p className="text-sm text-body-muted mt-2 max-w-xl leading-relaxed">
          Full-stack engineer and founder specializing in production LLM
          platforms, multi-agent orchestration, RAG, OpenAI-compatible APIs, and
          GPU inference on AWS. Expertise in C#, Python (FastAPI),
          TypeScript/React, PostgreSQL/pgvector, and cloud deployment (Cognito
          OIDC, EC2, Ansible). Background leading distributed teams and
          delivering secure, compliance-aware systems (OAuth2, HITRUST, HIPAA).
        </p>
      </div>

      {/* Social + theme toggle */}
      <div className="top-icon flex items-center gap-3 flex-shrink-0 mt-4 sm:mt-0 print:hidden">
        <a
          href="https://www.linkedin.com/in/jeff-m-smith/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg hover:bg-accent-dim transition-colors"
          aria-label="LinkedIn"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            className="h-5 w-5"
          >
            <path
              fill="currentColor"
              d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"
            />
          </svg>
        </a>
        <a
          href="https://github.com/jeffmsmith/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg hover:bg-accent-dim transition-colors"
          aria-label="GitHub"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="h-5 w-5"
          >
            <path
              fill="currentColor"
              d="M6.81348 34.235C9.24811 38.3138 13.0939 41.4526 17.6772 42.9784C18.6779 43.1614 19.0425 42.5438 19.0425 42.0134C19.0425 41.7938 19.0388 41.4058 19.0339 40.8866C19.0282 40.2852 19.0208 39.5079 19.0155 38.6124C13.4524 39.8206 12.2787 35.931 12.2787 35.931C11.3689 33.6215 10.0576 33.0064 10.0576 33.0064C8.2417 31.7651 10.1951 31.7896 10.1951 31.7896C12.2025 31.9321 13.2584 33.8511 13.2584 33.8511C15.0424 36.9071 17.94 36.0243 19.0794 35.5135C19.2611 34.2207 19.7767 33.3391 20.3489 32.8394C15.908 32.3348 11.2387 30.6183 11.2387 22.9545C11.2387 20.7715 12.0184 18.9863 13.2977 17.5879C13.0914 17.082 12.4051 15.0488 13.4929 12.2949C13.4929 12.2949 15.1725 11.7571 18.9934 14.3453C20.5883 13.9021 22.2998 13.6798 24.0003 13.6725C25.6983 13.6798 27.4099 13.9021 29.0072 14.3453C32.8256 11.7571 34.5016 12.2949 34.5016 12.2949C35.5931 15.0488 34.9067 17.082 34.7005 17.5879C35.9823 18.9863 36.757 20.7715 36.757 22.9545C36.757 30.638 32.0804 32.3286 27.6247 32.8234C28.343 33.441 28.9827 34.6614 28.9827 36.5277C28.9827 38.3152 28.9717 39.8722 28.9644 40.9035C28.9608 41.4143 28.9581 41.7962 28.9581 42.0134C28.9581 42.5487 29.3178 43.1712 30.3332 42.976C33.9844 41.7572 37.1671 39.5154 39.5403 36.5903C35.8734 41.1108 30.274 44 23.9997 44C16.6943 44 10.3038 40.0832 6.81348 34.235Z"
            />
          </svg>
        </a>

        {/* Print link */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.print();
          }}
          className="p-2 rounded-lg hover:bg-accent-dim transition-colors"
          aria-label="Print resume"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M6 9V2h12v7" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
        </a>

        {/* Theme toggle */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onToggle();
          }}
          className="p-2 rounded-lg hover:bg-accent-dim transition-colors"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </a>
      </div>
    </header>
  );
}
