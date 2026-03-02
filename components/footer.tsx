import TextWithGradient from "./TextWithGradient";

export default function Footer() {
  return (
    <div className="flex flex-col gap-6 items-center justify-center ">
      <TextWithGradient className="space-y-3 text-center">
        <div className="text-3xl">Save The Date</div>
        <div className="text-xl">1 April 2022</div>
      </TextWithGradient>
      <TextWithGradient>Kehadiran Anda kami Tunggu</TextWithGradient>
      <TextWithGradient className="text-xs">
        Made by Petcov Daniel
      </TextWithGradient>
    </div>
  );
}
