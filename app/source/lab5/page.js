import SourceListing from "@/components/SourceListing";

const title = "Floyd-Warshall with SIMD";
export const metadata = { title: `${title} | Xiaopei Tan` };

export default function Lab5Source() {
  return (
    <SourceListing
      title={title}
      directory="lab5"
      files={["AP-Flow-SIMD.cpp", "The-Tips-Floyd-Bits-Packed-SIMD.cpp"]}
    >
      <p>
        The first version uses a byte per path capacity. For the second,
        I only needed a yes or no for each pair of nodes, so I used one bit.
      </p>
    </SourceListing>
  );
}
