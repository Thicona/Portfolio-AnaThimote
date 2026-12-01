const skillsList = [
  {
    name: "React.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#61DAFB]" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "React Native",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#61DAFB]" aria-hidden="true">
        <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    ),
  },
  {
    name: "JavaScript (ES6+)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
        <path
          d="M10.5 15.8c0 1.4-.8 2.2-2.2 2.2-1 0-1.7-.5-2-1.2l1.2-.7c.2.4.5.6.9.6.5 0 .8-.3.8-.9v-4.5h1.3v4.5zm6.5.2c0 1.3-1 2-2.6 2-1.3 0-2.2-.6-2.6-1.5l1.2-.7c.3.5.8.9 1.5.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.3-1l-.5-.2c-1.3-.5-2-1.1-2-2.3 0-1.2.9-2 2.3-2 1.1 0 1.9.4 2.3 1.3l-1.1.7c-.2-.4-.6-.7-1.1-.7-.6 0-.9.3-.9.7 0 .5.3.7 1.2 1l.5.2c1.4.5 2.1 1.1 2.1 2.3z"
          fill="#121010"
        />
      </svg>
    ),
  },
  {
    name: "HTML5",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" fill="#E34F26" />
        <path
          d="M12 19.8l5.2-1.5L18.4 4.5H12v15.3z"
          fill="#EF652A"
        />
        <path
          d="M12 10.5H9.2L9 8h3V6H6.8l.6 6.5H12v-2zm0 5.3l-2.6-.7-.2-1.9H7.2l.3 3.5L12 18v-2.2z"
          fill="#EBEBEB"
        />
        <path
          d="M12 10.5v2h2.6l-.3 2.6-2.3.7V18l4.5-1.3.6-6.2H12zm0-4.5v2h5.2l.2-2H12z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "CSS3",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" fill="#1572B6" />
        <path d="M12 19.8l5.2-1.5L18.4 4.5H12v15.3z" fill="#33A9DC" />
        <path
          d="M12 10.5H8.8l.2 2H12v-2zm0-4.5H6.8l.2 2H12V6zm0 9.8l-2.6-.7-.2-1.9H7.2l.3 3.5L12 18v-2.2z"
          fill="#EBEBEB"
        />
        <path
          d="M12 10.5v2h2.6l-.3 2.6-2.3.7V18l4.5-1.3.6-6.2H12zm0-4.5v2h5.2l.2-2H12z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#38BDF8]" aria-hidden="true">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M21.4 10.6l-8-8a2 2 0 0 0-2.8 0L8.8 4.4l2.3 2.3a2.4 2.4 0 0 1 3 3l2.2 2.2a2.4 2.4 0 1 1-1.4 1.4l-2.1-2.1v5.5a2.4 2.4 0 1 1-2 0V11a2.4 2.4 0 0 1-1.3-3.1L7.3 5.7l-4.7 4.9a2 2 0 0 0 0 2.8l8 8a2 2 0 0 0 2.8 0l8-8a2 2 0 0 0 0-2.8z"
          fill="#F05032"
        />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-text" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="titulo-habilidades"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold tracking-widest text-highlight uppercase">
          Stack Técnica
        </p>
        <h2
          id="titulo-habilidades"
          className="mt-2 font-display text-3xl font-semibold text-text sm:text-4xl"
        >
          O que eu sei usar
        </h2>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {skillsList.map((skill) => (
            <li
              key={skill.name}
              className="flex items-center gap-3.5 rounded-md border border-border bg-surface px-4 py-3.5 text-sm font-medium text-text transition-colors hover:border-text"
            >
              <span className="shrink-0">{skill.icon}</span>
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
