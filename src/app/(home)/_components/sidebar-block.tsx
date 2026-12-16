type SidebarBlockProps = {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function SidebarBlock({ title, action, children }: SidebarBlockProps) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-caption text-neutral-subtle">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}
