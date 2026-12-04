import { Action, Section } from "@/components/Experience";
export default function BookTeaser() {
  const days = Math.max(0, Math.ceil((Date.UTC(2026,11,15)-Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate()))/86400000));
  return <Section id="memoir-launch" tone eyebrow="Author spotlight · December 15, 2026" title="Starting From Scratch in the Basement">
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 16rem),1fr))",gap:"1.5rem",alignItems:"center"}}>
      <img src="/images/personal/rosee-at-the-table.webp" alt="Author RoSeé Murphy" loading="lazy" style={{width:"100%",maxHeight:"300px",objectFit:"cover",borderRadius:"1rem"}}/>
      <div><p className="adg-eyebrow">{days > 0 ? days + " days until scheduled release" : "Scheduled release: December 15, 2026"}</p><p>A memoir of loss, faith, rebuilding and finding purpose when life asks you to begin again. RoSeé Murphy shares a personal journey of starting over and choosing what to build next.</p><p>Scheduled for release through Amazon KDP on December 15. Purchase details will be shared when confirmed.</p><div className="adg-actions"><Action href="/contact?topic=Memoir%20interest">Ask for book launch updates</Action></div></div>
    </div>
  </Section>;
}
