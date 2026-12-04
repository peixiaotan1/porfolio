import TravelAlbum from "@/components/TravelAlbum";
import windowView from "@/assets/travel/yubeng/2998.webp";
import valleyHike from "@/assets/travel/yubeng/3017.webp";
import snowHike from "@/assets/travel/yubeng/3026.webp";
import snowByStream from "@/assets/travel/yubeng/3037.webp";
import snowySlope from "@/assets/travel/yubeng/3042.webp";
import rockyValley from "@/assets/travel/yubeng/3040.webp";
import mountainStream from "@/assets/travel/yubeng/3039.webp";

const title = "Yubeng Village, Diqing";

export const metadata = { title: `${title} | Xiaopei Tan` };

const photos = [
  {
    image: valleyHike,
    alt: "A hiker in a red jacket beneath low clouds",
    caption: "Low clouds over the valley on the hike.",
  },
  {
    image: windowView,
    alt: "A wooden window framing a green valley",
    caption: "A view of the valley from indoors.",
  },
  {
    image: snowHike,
    alt: "A hiker with trekking poles standing on snow",
    caption: "Crossing a patch of snow beside the stream.",
  },
  {
    image: snowByStream,
    alt: "White water flowing between boulders and patches of snow",
    caption: "The stream rushing over rocks beside the snow.",
  },
  {
    image: snowySlope,
    alt: "Snow and exposed rock on a steep slope below misty mountains",
    caption: "Snow clinging to a steep mountainside.",
  },
  {
    image: rockyValley,
    alt: "A rocky valley floor beneath low clouds",
    caption: "Looking up the valley toward the clouds.",
  },
  {
    image: mountainStream,
    alt: "A mountain stream flowing past a broad bank of snow",
    caption: "A wide snowbank along the mountain stream.",
  },
];

export default function YubengAlbum() {
  return <TravelAlbum title={title} year="2024" entries={photos} />;
}
