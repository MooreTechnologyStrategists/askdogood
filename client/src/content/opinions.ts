import { withEditorialRevision } from "./articleRevisions";
import type { BlogPost } from "./blogTypes";

type OpinionArt = {alt: string; caption: string; photoCredit: string; photoSource: string; photoLicense?: { label: string; href: string }};
const baseOpinions: (Omit<BlogPost,"title"|"excerpt"|"content"|"readTime"> & OpinionArt)[] = [
  {
    id: "washington-can-call-it-a-delay",
    category: "Opinion",
    date: "2026-12-07",
    author: "RoSeé “DoGood” Murphy",
    tags: ["Head Start","Child care","Faith","Accountability"],
    image: "/images/editorial/child-care-classroom-photo.webp",
    alt: "An empty early-childhood classroom with small yellow chairs, low tables, and a rug patterned with colored circles.",
    caption: "An early-childhood classroom, shown for context. It is not presented as a site affected by the funding decision.",
    photoCredit: "Mariquitas CK, via Wikimedia Commons",
    photoSource: "https://commons.wikimedia.org/wiki/File:Empty_classroom_at_CommuniKids.jpg",
    photoLicense: { label: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  {
    id: "when-a-nation-becomes-comfortable-with-a-lie",
    category: "Opinion",
    date: "2026-12-07",
    author: "RoSeé “DoGood” Murphy",
    tags: ["Corruption","Public accountability","Faith","Watergate"],
    image: "/images/editorial/watergate-recorder-photo.webp",
    alt: "A tape recorder from President Nixon’s Oval Office, displayed in the Gerald R. Ford Presidential Museum’s Watergate exhibit.",
    caption: "A tape recorder from President Nixon’s Oval Office, on display in the Watergate exhibit.",
    photoCredit: "Gerald R. Ford Presidential Museum, via Wikimedia Commons",
    photoSource: "https://commons.wikimedia.org/wiki/File:Tape_recorder_from_President_Nixon%27s_Oval_Office.jpg",
    photoLicense: { label: "Public domain", href: "https://creativecommons.org/publicdomain/mark/1.0/" },
  }
];
export const opinions = baseOpinions.map(withEditorialRevision);
