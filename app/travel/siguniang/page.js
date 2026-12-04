import TravelAlbum from "@/components/TravelAlbum";
import lodge from "@/assets/travel/siguniang/1707.webp";
import valley from "@/assets/travel/siguniang/1708.webp";
import meadow from "@/assets/travel/siguniang/1726.webp";
import snowSlope from "@/assets/travel/siguniang/1743.webp";
import peaksAboveClouds from "@/assets/travel/siguniang/1761.webp";
import peaksThroughClouds from "@/assets/travel/siguniang/1766.webp";

const title = "Mount Siguniang Climb";

export const metadata = { title: `${title} (2023) | Xiaopei Tan` };

function clip(id, orientation, caption) {
  const path = `/travel/siguniang/${id}`;
  const [width, height] = orientation === "portrait" ? [720, 1280] : [1280, 720];

  return {
    video: { src: `${path}.mp4`, poster: `${path}-poster.webp`, width, height },
    caption,
  };
}

const entries = [
  {
    image: peaksAboveClouds,
    alt: "Climbers on a snowy trail with peaks rising above a layer of clouds",
    caption: "On the snowy trail above a sea of clouds.",
  },
  clip(1701, "landscape", "Cloud-covered hills along the drive into the mountains."),
  {
    image: lodge,
    alt: "A wood-paneled room with two beds and a window overlooking the mountains",
    caption: "A room with a mountain view before the climb.",
  },
  {
    image: valley,
    alt: "A balcony overlooking a green valley under a dark sky",
    caption: "The valley from the balcony as clouds moved in.",
  },
  {
    image: meadow,
    alt: "A backpacker standing in a rocky meadow beneath a cloud-covered mountain",
    caption: "A pause in the meadow below the clouds.",
  },
  clip(1733, "portrait", "Mist drifting across a forested slope."),
  clip(1741, "portrait", "Following the boot prints up the snow slope."),
  {
    image: snowSlope,
    alt: "Two climbers with poles walking uphill across a blue-gray snowfield",
    caption: "Two climbers heading uphill in the blue light.",
  },
  clip(1748, "landscape", "A sweep across the snowy peaks above the cloud layer."),
  clip(1750, "portrait", "Snow-dusted flags on the ridge overlooking the clouds."),
  clip(1763, "portrait", "Yellow flowers beside the trail in the mist."),
  {
    image: peaksThroughClouds,
    alt: "Snow-covered ridges partly visible through clouds above dark forested slopes",
    caption: "One more look at the snowy ridges through the clouds.",
  },
];

export default function SiguniangAlbum() {
  return <TravelAlbum title={title} year="2023" entries={entries} />;
}
