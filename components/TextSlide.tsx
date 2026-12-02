/** The second line is decorative; assistive technology reads the label once. */
export default function TextSlide({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`text-slide ${className}`}>
      <span className="text-slide-line text-slide-line--original">{children}</span>
      <span className="text-slide-line text-slide-line--copy" aria-hidden="true">{children}</span>
    </span>
  );
}
