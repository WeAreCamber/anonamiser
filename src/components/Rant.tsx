interface RantProps {
  title: string;
  date: string;
  content: string;
}

export function Rant({ title, date, content }: RantProps) {
  return (
    <article className="mb-12 border-b-4 border-dotted border-gray-400 pb-8 last:border-0">
      <h2 className="text-3xl font-bold mb-2 font-serif text-black bg-transparent p-0 inline-block border-b-2 border-black">
        {title}
      </h2>
      <div className="text-sm font-mono text-gray-600 mb-4 bg-gray-200 inline-block px-1 border border-gray-400">
        POSTED ON: {date} | BY: THE MISER
      </div>
      <div className="prose prose-lg max-w-none font-serif text-lg leading-relaxed">
        {content.split('\n').map((paragraph, idx) => (
          <p key={idx} className="mb-4 text-justify">
            {paragraph}
          </p>
        ))}
      </div>
      <div className="mt-6 flex gap-2">
        <button className="bg-[#C0C0C0] border-2 border-outset px-2 py-1 text-xs font-bold active:border-inset">
          EMAIL THIS RANT (DOES NOTHING)
        </button>
        <button className="bg-[#C0C0C0] border-2 border-outset px-2 py-1 text-xs font-bold active:border-inset">
          PRINT
        </button>
      </div>
    </article>
  );
}