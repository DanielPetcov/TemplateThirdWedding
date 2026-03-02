import { cn } from "@/lib/utils";

export default function DoorImage({
  img,
  className,
}: {
  img: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <img
        src={img}
        className="w-auto max-w-full rounded-t-full outline-2 outline-offset-8"
      />
    </div>
  );
}
