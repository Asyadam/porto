interface Props {
  title: string;
}

export default function SectionTitle({
  title,
}: Props) {
  return (
    <h2
      className="mb-8 text-5xl font-black text-black dark:text-white"
    >
      {title}
    </h2>
  );
}