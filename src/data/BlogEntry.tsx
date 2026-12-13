import NumaThreadPlacement, {
  metadata as numaThreadPlacementMetadata,
} from "../content/blog/numa-thread-placement";
import RestrictBenchmark, {
  metadata as restrictBenchmarkMetadata,
} from "../content/blog/restrict-benchmark";

import RestrictOverlap, {
  metadata as restrictOverlapMetadata,
} from "../content/blog/restrict-overlap";
import ThreadHandlesDuringUnwinding, {
  metadata as threadHandlesDuringUnwindingMetadata,
} from "../content/blog/thread-handles-during-unwinding";

export const blogEntries = [
  {
    metadata: threadHandlesDuringUnwindingMetadata,
    Content: ThreadHandlesDuringUnwinding,
  },
  { metadata: restrictOverlapMetadata, Content: RestrictOverlap },
  { metadata: restrictBenchmarkMetadata, Content: RestrictBenchmark },
  { metadata: numaThreadPlacementMetadata, Content: NumaThreadPlacement },
];
