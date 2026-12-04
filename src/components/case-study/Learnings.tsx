import RichText from "../ui/RichText";

interface LearningsProps {
  skills: string[];
  improvements: string[];
}

function Learnings({ skills, improvements }: LearningsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="border-t border-line pt-6">
        <p className="eyebrow text-link">What I developed</p>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink marker:text-link">
          {skills.map((skill) => (
            <li key={skill}>
              <RichText text={skill} />
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-card bg-ink p-6">
        <p className="eyebrow text-link-soft">What I’d improve next</p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-page marker:text-link-soft">
          {improvements.map((improvement) => (
            <li key={improvement}>
              <RichText text={improvement} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Learnings;
