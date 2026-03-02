import TextWithGradient from "./TextWithGradient";

export default function Footer() {
  return (
    <div className="flex flex-col gap-6 items-center justify-center border-t-4 border-[#b48739] pt-5">
      <TextWithGradient className="space-y-3 text-center">
        <div className="text-3xl">Rezervați Data</div>
        <div className="text-xl">1 Aprilie 2022</div>
      </TextWithGradient>

      <TextWithGradient className="text-center">
        Vă așteptăm cu drag
      </TextWithGradient>

      <TextWithGradient className="text-center text-sm">
        Locație: Mi Piace, Chișinău
      </TextWithGradient>

      <TextWithGradient className="text-xs">
        Made by Daniel Petcov
      </TextWithGradient>
    </div>
  );
}
