import { Action, PageIntro } from "@/components/Experience";

export default function BlogRSS() {
  return (
    <div className="adg-page">
      <PageIntro eyebrow="AskDoGood" title="Articles & Stories RSS" text="Follow AskDoGood in your feed reader using the link below.">
        <div className="adg-actions mt-4">
          <a className="adg-button" href="/blog-rss.xml">Open the RSS feed</a>
          <Action href="/blog" secondary>Browse articles</Action>
        </div>
      </PageIntro>
    </div>
  );
}
