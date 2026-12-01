type ComingSoonProps = {
  title: string;
  description?: string;
};

export default function ComingSoon({
  title,
  description = "This part of the Airbnb experience is mocked for the assignment.",
}: ComingSoonProps) {
  return (
    <section className="coming-soon">
      <h1>{title}</h1>
      <p>{description}</p>
      <span className="coming-soon-pill">Coming soon</span>
    </section>
  );
}
