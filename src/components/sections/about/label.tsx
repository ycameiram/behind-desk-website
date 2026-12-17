type AboutLabelProps = { id?: string; as?: "h2" | "p"; children: string };

/** The founder's capitalised section titles, kept as written. */
export function AboutLabel({ id, as: Tag = "h2", children }: AboutLabelProps) {
  return (
    <Tag
      id={id}
      className="font-sans text-lg leading-[1.4] font-semibold tracking-[0.02em] text-gold-text in-[.surface-navy]:text-gold"
    >
      {children}
    </Tag>
  );
}
