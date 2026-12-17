import { useState } from "react";
import { Link } from "wouter";
import { marked } from "marked";
import SEO from "@/components/SEO";
import { opinions } from "@/content/opinions";
import "./opinion-edition.css";

type Opinion = typeof opinions[number];

export function OpinionEdition() {
  return (
    <section className="adg-opinion adg-opinion-edition" id="say-it-out-loud" aria-labelledby="opinion-edition-title">
      <div className="adg-opinion-shell">
        <p className="adg-opinion-kicker">AskDoGood Opinion</p>
        <h2 id="opinion-edition-title">Say It Out Loud</h2>
        <p className="adg-opinion-intro">Faith, public power, and the things we learn to live with. Essays by RoSeé “DoGood” Murphy and AskDoGood Editorial.</p>
        <div className="adg-opinion-grid">
          {opinions.map(post => (
            <article className="adg-opinion-card" key={post.id}>
              <Link href={`/blog/${post.id}`} className="adg-opinion-card-link">
                <img src={post.image} alt="" width="1200" height="800" />
                <div className="adg-opinion-card-copy">
                  <p className="adg-opinion-kicker">Opinion · {post.readTime}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="adg-opinion-read" aria-hidden="true">Read the essay <span>→</span></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OpinionArticle({post}: {post: Opinion}) {
  const related = opinions.find(item => item.id !== post.id);
  const [copyStatus, setCopyStatus] = useState("");
  const url = `https://askdogood.com/blog/${post.id}`;
  const date = new Intl.DateTimeFormat("en-US", {month:"long", day:"numeric", year:"numeric", timeZone:"UTC"}).format(new Date(post.date));
  const html = marked.parse(post.content, {async:false});
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({title:post.title, url});
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopyStatus("Link copied.");
    } catch (err) {
      if (!(err instanceof Error && err.name === "AbortError")) setCopyStatus(url);
    }
  }
  return (
    <div className="adg-opinion">
      <SEO title={post.title} description={post.excerpt} image={post.image} imageAlt={post.alt}
        url={url} type="article" author={post.author} publishedTime={post.date} modifiedTime={post.modifiedDate} section="Opinion" tags={post.tags}
        schema={{"@context":"https://schema.org","@type":"OpinionNewsArticle",headline:post.title,description:post.excerpt,
          image:`https://askdogood.com${post.image}`,author:{"@type":"Person",name:post.author},
          publisher:{"@type":"Organization",name:"AskDoGood"},datePublished:post.date,dateModified:post.modifiedDate ?? post.date,mainEntityOfPage:url}}
      />
      <article className="adg-opinion-article" aria-labelledby="opinion-title">
        <header className="adg-opinion-shell adg-opinion-header">
          <Link className="adg-opinion-back" href="/blog#say-it-out-loud">← Say It Out Loud</Link>
          <p className="adg-opinion-kicker">AskDoGood · Opinion</p>
          <h1 id="opinion-title">{post.title}</h1>
          <p className="adg-opinion-deck">{post.excerpt}</p>
          <div className="adg-opinion-meta">
            <p><strong>{post.author}</strong><br/><time dateTime={post.date}>{date}</time> · {post.readTime}</p>
            <button type="button" className="adg-opinion-share" onClick={share}>Share essay</button>
          </div>
          {copyStatus && <p className="adg-opinion-share-status" role="status">{copyStatus}</p>}
        </header>
        <figure className="adg-opinion-shell adg-opinion-hero">
          <img src={post.image} alt={post.alt} width="1200" height="800" fetchPriority="high" />
          <figcaption>
            {post.caption} {post.illustration ? <>Artwork: {post.photoCredit}.</> : <>Photo: <a href={post.photoSource}>{post.photoCredit}</a>{post.photoLicense && <> · <a href={post.photoLicense.href}>{post.photoLicense.label}</a></>} · Cropped.</>}
          </figcaption>
        </figure>
        <div className="adg-opinion-prose" dangerouslySetInnerHTML={{__html:html}} />
        {related && <aside className="adg-opinion-related" aria-label="More from Say It Out Loud">
          <p className="adg-opinion-kicker">Also in Say It Out Loud</p>
          <Link href={`/blog/${related.id}`}>{related.title} <span aria-hidden="true">→</span></Link>
        </aside>}
      </article>
    </div>
  );
}
