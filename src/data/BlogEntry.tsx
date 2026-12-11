import NumaThreadPlacement, {
  metadata as numaThreadPlacementMetadata,
} from "../content/blog/numa-thread-placement";
import RestrictOverlap, {
  metadata as restrictOverlapMetadata,
} from "../content/blog/restrict-overlap";

export const blogEntries = [
  { metadata: restrictOverlapMetadata, Content: RestrictOverlap },
  { metadata: numaThreadPlacementMetadata, Content: NumaThreadPlacement },
];
