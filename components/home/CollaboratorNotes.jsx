const notes = [
  {
    quote:
      "Clean, well-structured Bootstrap 5 refactor. Mobile navigation and responsive clinic service sections worked immediately across every device we tested.",
    author: "Dr. H. Al-Mansoor",
    role: "Director, Lulu Health Clinical Services",
  },
  {
    quote:
      "Strong attention to component boundaries and API reliability. Every edge case—validation, rate limiting, and persistence—was verified before handoff.",
    author: "R. Patel",
    role: "Senior Software Engineer & Project Reviewer",
  },
];

export default function CollaboratorNotes() {
  return (
    <section
      className="mx-auto max-w-[1120px] border-t border-[#d5dceb] px-6 py-16 dark:border-[#1d2742]"
      aria-labelledby="notes-heading"
    >
      <div className="mb-8">
        <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#0d395c] dark:text-[#7cc4fa]">
          04 // COLLABORATOR_NOTES
        </span>
        <h2
          id="notes-heading"
          className="mt-2 text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff]"
        >
          Notes from Collaborators
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {notes.map((note) => (
          <blockquote
            key={note.author}
            className="cyber-corners flex flex-col justify-between rounded-md border border-[#d5dceb] bg-white p-6 dark:border-[#1d2742] dark:bg-[#0c1222]"
          >
            <div>
              <span
                className="font-mono text-2xl leading-none text-[#0d395c] dark:text-[#7cc4fa]"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#14192b] dark:text-[#eef2ff]">
                {note.quote}
              </p>
            </div>
            <footer className="mt-6 border-t border-[#d5dceb] pt-4 dark:border-[#1d2742]">
              <p className="text-[14px] font-semibold text-[#14192b] dark:text-[#eef2ff]">
                {note.author}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#4a5470] dark:text-[#96a3c2]">
                {note.role}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
