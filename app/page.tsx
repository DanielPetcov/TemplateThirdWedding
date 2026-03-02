import Footer from "@/components/footer";
import FirstSection from "@/components/sections/FirstSection";
import Form from "@/components/sections/Form";
import GallerySlider from "@/components/sections/GallerySlider";
import MainSection from "@/components/sections/MainSection";
import MiddleSection from "@/components/sections/MiddleSection";
import StorySection from "@/components/sections/StorySection";
import VideoPlayer from "@/components/sections/VideoPlayer";

export default function Home() {
  return (
    <div className="py-10">
      <FirstSection />
      <StorySection
        className="container mx-auto px-4 lg:px-20 mb-10"
        title="Povestea noastră"
        paragraph1="Ne-am întâlnit într-un moment în care niciunul dintre noi nu se aștepta ca viața să ni se schimbe atât de frumos. Dintr-o simplă conversație s-a născut o prietenie, iar din prietenie a crescut o iubire sinceră, plină de încredere și sprijin. Am învățat să râdem împreună, să visăm împreună și să ne susținem unul pe celălalt în fiecare pas."
        paragraph2="De-a lungul timpului, am construit amintiri care ne-au apropiat tot mai mult și ne-au convins că vrem să ne petrecem restul vieții împreună. Astăzi, privim cu emoție către viitor și suntem recunoscători pentru fiecare clipă care ne-a adus aici. Vă invităm să fiți alături de noi în această zi specială."
      />

      <div className="container mx-auto px-4 lg:px-20 mb-10 lg:mb-30">
        <VideoPlayer videoId="rm0DDfgBZE8" />
      </div>

      <MiddleSection className="max-w-100 mx-auto text-center text-3xl mb-20 px-4 lg:px-none" />

      <MainSection className="container mx-auto px-4 lg:px-10 mb-10" />

      <GallerySlider
        className="container max-w-full lg:max-w-350 mx-auto px-4 lg:px-10 mb-10"
        title="Galerie"
        images={[
          "couple-church.png",
          "table.png",
          "together.png",
          "couple-gate.png",
          "couple-wheet.png",
        ]}
      />

      <Form />

      <Footer />
    </div>
  );
}
