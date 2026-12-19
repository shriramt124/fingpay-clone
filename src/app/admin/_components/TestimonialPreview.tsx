/** Shows a testimonial with the website's own card styles. */
export default function TestimonialPreview({ values }: { values: Record<string, string> }) {
  const name = values.name || "Name";
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <article
      className="testimonial-card is-expanded"
      style={{ height: "auto", minWidth: 0, flex: "none", border: "1px solid #e3e5ea" }}
    >
      <header className="testimonial-head">
        {values.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={values.avatar} alt="" className="testimonial-avatar" />
        ) : (
          <span className="testimonial-avatar fallback" aria-hidden="true">
            {initials}
          </span>
        )}
        <div>
          <p className="testimonial-name">{name}</p>
          <p className="testimonial-role">{values.role || "Role and company"}</p>
        </div>
      </header>
      <p className="testimonial-stars" aria-hidden="true">
        <span>★★★★★</span>
      </p>
      <p className="testimonial-quote">{values.quote ? `“${values.quote}”` : "The quote appears here."}</p>
    </article>
  );
}
