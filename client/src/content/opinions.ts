import { withEditorialRevision } from "./articleRevisions";
import type { BlogPost } from "./blogTypes";

type OpinionArt = {illustration?: boolean; alt: string; caption: string; photoCredit: string; photoSource: string; photoLicense?: { label: string; href: string }};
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
const newEditorial: BlogPost & OpinionArt = {
  "id": "speech-transparency-and-ai-trust",
  "title": "When Power Wants the Last Word: Kimmel, the Epstein Veto, and AI",
  "excerpt": "Three headlines, one uncomfortable question: who gets to decide what we can see, hear, and trust?",
  "category": "Opinion",
  "author": "AskDoGood Editorial",
  "date": "2026-12-17",
  "modifiedDate": "2026-12-17",
  "readTime": "5 min read",
  "tags": [
    "Public accountability",
    "Free expression",
    "AI literacy",
    "Media",
    "Transparency"
  ],
  "image": "/images/editorial/power-transparency-20261217.webp",
  "alt": "Original editorial illustration of a microphone, records, and connected nodes representing AI and trust.",
  "caption": "Original AskDoGood editorial illustration. It depicts themes, not a photograph of the events.",
  "photoCredit": "AskDoGood",
  "photoSource": "https://askdogood.com/",
  "illustration": true,
  "content": "The news this morning raises a question that deserves more than a shouting match: who gets to control what society can know, and what happens when people stop insisting on evidence?\n\nThree stories invite that question. They are not identical, and we should not pretend they are. But each offers a reason to be curious about power, institutional independence and accountability.\n\n## 1. Jimmy Kimmel renewed: criticism is not a crisis\n\nReuters reported on December 16 that ABC has extended Jimmy Kimmel's show through May 2028. The agreement also includes changes to summer programming and budget reductions. A renewal is a business decision, not definitive proof that a political movement is disappearing. But it is worth reflecting on why the ability to criticize people in power matters.\n\nWe do not have to agree with a comedian, journalist, or neighbor to defend the value of disagreement. Truth becomes harder to find when people believe they have to approve of the messenger before listening to the message. It is equally important that the freedom to criticize is accompanied by a willingness to be criticized.\n\n## 2. The Epstein veto: transparency must include survivors\n\nOn December 16, President Trump vetoed a second bill seeking greater disclosure of records related to Jeffrey Epstein. This followed the original transparency law signed in 2025. AP reported that the newer bill had overwhelming bipartisan backing and would provide additional ways to enforce disclosure. Trump argued that the measure raised constitutional, privacy, and resource concerns. Lawmakers planned to consider an override; as of this morning's reporting, the outcome was not established.\n\nThere is a difference between transparency and turning other people's trauma into entertainment. Survivors' identities and sensitive details deserve protection. At the same time, public institutions should provide an intelligible account of why they withhold records, whether the reasons are lawful, and what independent review is available.\n\nA name in a file is not proof that someone committed a crime. Allegations, documents, corroborated findings, and convictions are different categories. We can insist on accountability without making unsupported accusations about anyone.\n\nThe bipartisan support for the bill and conflict between the veto and some Republican lawmakers illustrate a concrete fracture over this issue. That is not enough to declare that every right-wing institution or voter has lost influence. Political momentum must be assessed with more than a handful of headlines.\n\n## 3. AI: containment is not the same thing as censorship\n\nArtificial intelligence can help people learn, translate, create, and analyze information. It can also fabricate material, impersonate people, and misrepresent evidence. Some AI systems can call tools and initiate actions. Those capabilities deserve limits, not because technology should stop advancing, but because authority and responsibility should never be confused.\n\nContainment in a technical sense means giving a system only the data and actions it needs; checking what it produces; preventing unauthorized disclosures; and retaining a human-controlled way to stop it. NIST's generative AI risk guidance and OWASP's agentic application security guidance offer useful starting points.\n\nThe civic parallel is modest: when a system becomes powerful, people deserve to understand the rules governing it, who can review mistakes, and what happens when authority is abused.\n\n## What we can do today\n\n- Read more than one reliable account before forwarding a claim.\n- Separate facts, disputed claims, and commentary. Verify dates, context, and whether the latest event changed the story.\n- Respect the privacy of people whose traumatic experiences become public news.\n- Ask leaders and technology providers what their accountability mechanisms actually do.\n- Learn the fundamentals of AI and media literacy. Being skeptical does not mean being cynical.\n\nThe point is not to panic. It is to build the habit of asking better questions. A healthy community can tolerate disagreement, protect vulnerable people, and still demand evidence from the powerful.\n\nFor practical AI literacy, scam awareness, and secure AI learning pathways, explore [The Dope Cloud TeacHer's AI Under the Hood program](https://thedopecloudteacher.org/ai-under-the-hood.html). \n\n## Sources and further reading\n\n- [Reuters, December 16: ABC extends Kimmel's show through May 2028](https://www.reuters.com/business/media-telecom/disneys-abc-extends-jimmy-kimmels-late-night-run-through-may-2028-2026-12-16/)\n- [Associated Press, December 17: Trump vetoes Epstein records bill](https://apnews.com/article/14fa6bd167f3d963478b39b570112299)\n- [Georgia Public Broadcasting, December 17: second Epstein transparency bill](https://www.gpb.org/news/2026/12/17/trump-vetoes-second-epstein-transparency-bill)\n- [NIST AI 600-1: Generative Artificial Intelligence Profile](https://doi.org/10.6028/NIST.AI.600-1)\n- [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/)"
};
export const opinions: (BlogPost & OpinionArt)[] = [newEditorial, ...baseOpinions.map(withEditorialRevision)];
