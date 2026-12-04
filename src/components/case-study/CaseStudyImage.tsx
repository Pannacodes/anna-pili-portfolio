interface CaseStudyImageProps {
  src?: string;
  alt: string;
  label: string;
  aspect?: string;
}

function CaseStudyImage({
  src,
  alt,
  label,
  aspect = "aspect-video",
}: CaseStudyImageProps) {
  return (
    <figure>
      {src ? (
        <img src={src} alt={alt} className="h-auto w-full object-contain" />
      ) : (
        // Placeholder: set the image `src` in the project file (src/content/projects) to replace it.
        <div
          className={`flex w-full ${aspect} items-center justify-center rounded-card border border-dashed border-line bg-accent p-6 text-center`}
        >
          <p className="text-sm text-muted">Image placeholder: {label}</p>
        </div>
      )}
    </figure>
  );
}

export default CaseStudyImage;
