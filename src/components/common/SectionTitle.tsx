interface Props {
  title: string;
}

export default function SectionTitle({
  title,
}: Props) {
  return (
    <h2
      className="
      text-5xl
      font-black
      mb-8
      dark:text-white
      "
    >
      {title}
    </h2>
  );
}