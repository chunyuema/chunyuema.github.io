import NumaThreadPlacement, {
  metadata as numaThreadPlacementMetadata,
} from "../content/blog/numa-thread-placement";
import RestrictBenchmark, {
  metadata as restrictBenchmarkMetadata,
} from "../content/blog/restrict-benchmark";

import RestrictOverlap, {
  metadata as restrictOverlapMetadata,
} from "../content/blog/restrict-overlap";

export const blogEntries = [
  { metadata: restrictOverlapMetadata, Content: RestrictOverlap },
  { metadata: restrictBenchmarkMetadata, Content: RestrictBenchmark },
  { metadata: numaThreadPlacementMetadata, Content: NumaThreadPlacement },
];
