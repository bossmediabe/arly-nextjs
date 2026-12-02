import type { Paragraph } from "@/content/types";

export function RichText({ paragraphs, className }: { paragraphs: Paragraph[]; className?: string }) {
  return (
    <div className={className}>
      {paragraphs.map((runs, i) => (
        <p key={i} className="text-ink-mid leading-relaxed">
          {runs.map((run, j) => {
            let node: React.ReactNode = run.text;
            if (run.bold) node = <strong className="font-semibold text-ink">{node}</strong>;
            if (run.italic) node = <em>{node}</em>;
            return <span key={j}>{node}</span>;
          })}
        </p>
      ))}
    </div>
  );
}
