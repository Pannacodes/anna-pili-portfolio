interface RichTextProps {
  text: string;
}

/** Renders text, showing anything between `backticks` as inline code. */
function RichText({ text }: RichTextProps) {
  return (
    <>
      {text.split("`").map((part, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            // Tinted with the surrounding text colour, so it works on light and charcoal boxes
            className="rounded-md bg-current/10 px-1 py-0.5 font-mono text-[0.85em]"
          >
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default RichText;
