import DoorImage from "@/components/DoorImage";
import Footer from "@/components/footer";
import GallerySlider from "@/components/sections/GallerySlider";
import MainSection from "@/components/sections/MainSection";
import MiddleSection from "@/components/sections/MiddleSection";
import StorySection from "@/components/sections/StorySection";
import VideoPlayer from "@/components/sections/VideoPlayer";
import TextWithGradient from "@/components/TextWithGradient";

export default function Home() {
  return (
    <div className="py-10">
      <div className="flex flex-col justify-center items-center mb-10">
        <TextWithGradient className="text-3xl">B & H</TextWithGradient>
        <TextWithGradient>Wedding</TextWithGradient>
      </div>
      <div className="grid lg:grid-cols-3 mb-10">
        <div className="order-2 lg:order-1 flex flex-col items-center justify-center grow text-xl text-center pr-4">
          <TextWithGradient>1 April 2022</TextWithGradient>
          <TextWithGradient>
            Celebrating our most important day
          </TextWithGradient>
        </div>
        <DoorImage
          img="/couple-gate.png"
          className="order-1 lg:order-2 mb-10 lg:mb-0 w-40 lg:w-auto mx-auto"
        />
        <div className="lg:order-3 hidden lg:flex flex-col items-center justify-center grow text-4xl pl-4">
          <TextWithGradient>Ben</TextWithGradient>
          <TextWithGradient>&</TextWithGradient>
          <TextWithGradient>Hannah</TextWithGradient>
        </div>
      </div>
      <StorySection
        className="container mx-auto px-4 lg:px-20 mb-10"
        title="Story"
        paragraph1="Urna turpis nibh nulla ornare ut. Tristique et, et in enim ultrices
          convallis. Risus mi, tellus dapibus morbi neque id et purus. Mi
          tincidunt commodo mattis tortor, est. Eu tempus eget risus sed orci
          venenatis, nibh. Viverra pellentesque turpis donec ac augue viverra
          sollicitudin natoque vulputate. Elementum faucibus commodo sed
          placerat sollicitudin pellentesque cras ultricies suscipit. Sit vitae
          volutpat, odio pellentesque pharetra. Blandit neque fringilla mi arcu
          arcu in. Nunc quisque lobortis pharetra maecenas commodo malesuada sit
          tortor nunc."
        paragraph2="Tortor, pharetra, maecenas nec bibendum lorem egestas. Velit nisl a
          viverra diam, id blandit nisl, tempor. Iaculis et ipsum, dui
          venenatis. Mi ultricies gravida sit semper lobortis id laoreet. Lacus,
          scelerisque libero phasellus non egestas condimentum et nunc. Commodo
          diam sodales donec cras sed vel. Senectus in venenatis nisl lectus
          congue ultricies non."
      />
      <div className="container mx-auto px-4 lg:px-20 mb-10 lg:mb-30">
        <VideoPlayer videoId="rm0DDfgBZE8" />
      </div>
      <MiddleSection className="max-w-100 mx-auto text-center text-3xl mb-20 px-4 lg:px-none" />
      <MainSection className="container mx-auto px-4 lg:px-10 mb-10" />
      <GallerySlider
        className="container max-w-full lg:max-w-350 mx-auto px-4 lg:px-10 mb-10"
        title="Media"
        images={[
          "couple-church.png",
          "table.png",
          "together.png",
          "couple-gate.png",
          "couple-wheet.png",
        ]}
      />

      <Footer />
    </div>
  );
}
