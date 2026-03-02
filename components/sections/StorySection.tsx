import TextWithGradient from "../TextWithGradient";

export default function StorySection({
  title,
  paragraph1,
  paragraph2,
  className,
}: {
  title: string;
  paragraph1: string;
  paragraph2: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="mb-5">
        <TextWithGradient className="text-4xl">{title}</TextWithGradient>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TextWithGradient className="text-justify">
          {paragraph1}
        </TextWithGradient>
        <TextWithGradient className="text-justify">
          {paragraph2}
        </TextWithGradient>
      </div>
    </div>
  );
}
