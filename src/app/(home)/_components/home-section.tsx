type HomeSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function HomeSection({ title, children }: HomeSectionProps) {
  return (
    <section className="flex flex-col gap-8">
      <h2 className="text-title-3 text-neutral">{title}</h2>
      {children}
    </section>
  );
}
