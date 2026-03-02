import TextWithGradient from "../TextWithGradient";

export default function MiddleSection({ className }: { className?: string }) {
  return (
    <h2 className={className}>
      <img src="/flower-1.png" className="max-w-15 lg:max-w-20 mx-auto" />
      <TextWithGradient className="text-wrap">
        There is only one happiness in this life, to love and be loved
      </TextWithGradient>
    </h2>
  );
}
