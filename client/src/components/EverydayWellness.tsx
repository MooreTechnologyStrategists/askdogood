import { useState } from "react";
import { Action, Section } from "@/components/Experience";
import { dersPillars, fredsFoundation } from "@/content/wellnessFramework";

// Preserve the existing component name and #ders anchor for backward-compatible links.
export function DERSFoundation() {
  const orderedPillars = ["rest", "exercise", "diet", "spiritual"].map(key => dersPillars.find(p => p.key === key)!);
  const [selected,setSelected]=useState(0);
  const [checked,setChecked]=useState<Record<string,boolean>>({});
  const practices=[["Choose a realistic wind-down time.","Protect a short screen-free pause.","Remove one nonurgent task from your evening."],["Take a comfortable movement break.","Stretch gently or move to a favorite song.","Plan a movement activity that fits your abilities."],["Check your pantry before shopping.","Choose one familiar nourishing meal.","Prepare a snack for a busy day."],["Make time for prayer or reflection if meaningful to you.","Write down one thing you appreciate.","Offer encouragement to someone you trust."]];
  const p=orderedPillars[selected];
  return <Section id="ders" eyebrow="Our everyday foundation" title="FREDS: build a stronger foundation.">
    <p className="adg-lead">Rest, Exercise, Diet and Spirituality fill and strengthen the foundation of our lives. Select each letter to explore practical ways to make that foundation stronger.</p>
    <div style={{background:"#244E3B",color:"#FFF5E6",padding:"clamp(1rem, 4vw, 2rem)",borderRadius:"1.25rem"}}>
      <h3 style={{color:"#FFF5E6",marginTop:0}}>F — {fredsFoundation.name}</h3><p>{fredsFoundation.description}</p>
      <div className="adg-grid adg-grid-four">{orderedPillars.map((pillar,i)=><button type="button" className="adg-card" key={pillar.key} aria-pressed={selected===i} onClick={()=>setSelected(i)} style={{background:["#E4D5BA","#BCD1B4","#E9B69A","#EBD1CF"][i],color:"#203B2D",textAlign:"left",border:selected===i?"3px solid #fff5e6":"1px solid transparent"}}><strong style={{fontSize:"2rem",display:"block"}}>{["R","E","D","S"][i]}</strong>{pillar.key==="spiritual"?"Spirituality":pillar.name}<small style={{display:"block"}}>{practices[i].filter((_,j)=>checked[i+"-"+j]).length} of 3 checked</small></button>)}</div>
      <div className="adg-card" style={{color:"#261b15",background:"#faf5ef",marginTop:"1rem"}}><h3>{p.key==="spiritual"?"Spirituality":p.name}</h3><p>{p.description}</p><p><strong>Try one small practice today.</strong></p>{practices[selected].map((habit,j)=><label key={habit} className="adg-survey-choice"><input type="checkbox" checked={!!checked[selected+"-"+j]} onChange={e=>setChecked(v=>({...v,[selected+"-"+j]:e.target.checked}))}/>{habit}</label>)}<p>{Object.values(checked).filter(Boolean).length} of 12 everyday practices checked. Your check-in stays in this page until you leave or refresh.</p><Action href="/services#wellness-planner" secondary>Build my FREDS plan</Action></div>
      <p style={{marginBottom:0,marginTop:"1rem",fontWeight:600}}>Stronger individuals. Stronger families. Generational growth.</p>
    </div>
    <p className="adg-small">FREDS is a practical wellness education framework, not a medical assessment or relationship treatment. Faith, reflection and purpose are personal; participation in religious practice is never required. Safety comes first.</p>
  </Section>;
}

export function EverydayWellnessOffer() {
  return <Section id="everyday-wellness" tone eyebrow="Our signature guided workshop · Pilot" title="Your Everyday Wellness Plan.">
    <div className="adg-split"><div>
      <p className="adg-lead">Create a realistic seven-day plan for eating, moving, resting, and making space for what grounds you—based on your budget and actual life.</p>
      <p><strong>$25 per participant · One-time guided group workshop</strong></p>
      <p>Designed for adults who want a manageable starting point. No wellness expertise needed. Bring a notebook and a rough idea of your weekly food budget. Online participation requires an internet-connected device; tell us about access or accommodation needs when inquiring.</p>
      <p>Planned format: about 75 minutes, online or at a community location. Public session dates are not open yet. Confirm the date, format, accessibility, included materials, and cancellation terms before payment. There is no charge to inquire.</p>
      <div className="adg-actions"><Action href="/contact?topic=Everyday%20Wellness%20Plan%20pilot">Ask about the $25 workshop</Action><Action href="/services#wellness-planner" secondary>Try the free plan starter</Action></div>
      <p className="adg-small">Guided workshop support is separate from the self-paced toolkits below. General wellness education; no medical, therapy, or individualized dietary treatment is included.</p>
    </div><article className="adg-card"><h3>Leave with a plan you can use.</h3><ul className="adg-list">
      <li>A completed seven-day FREDS plan shaped around your week.</li><li>A meal outline and grocery list that consider your budget and ingredients.</li><li>A manageable movement step and rest routine.</li><li>A grounding practice of your choice.</li><li>One barrier named, with a fallback step or resource to explore.</li>
    </ul><h3>Practice, feedback, then your next step.</h3><p>Work through an example, draft your own plan, and revise it with facilitator feedback. Finish by adapting it to a different real-life challenge—such as a busier day or a smaller grocery budget.</p></article></div>
  </Section>;
}

export function WellnessPlanStarter() {
  const [values, setValues] = useState<Record<string, string>>({});
  const set = (key: string, value: string) => setValues(v => ({ ...v, [key]: value }));
  function save() {
    const text = ["AskDoGood — My seven-day FREDS plan starter", "Free self-directed worksheet; not the guided workshop.", "", ...[["week", "Week beginning"], ["goal", "What I want to make easier"], ["budget", "Weekly grocery budget"], ["foundation", "Foundation"], ...dersPillars.map(p => [p.key, p.name]), ["meals", "Meals and grocery list"], ["barrier", "My biggest barrier"], ["fallback", "My fallback step"], ["review", "When I will review my plan"]].map(([key, label]) => label + ": " + (values[key] || "________________")), "", "Choose habits that suit your needs. This worksheet does not provide medical advice.", "askdogood.com"].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "AskDoGood-Seven-Day-FREDS-Plan.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const fields = [
    ["week", "Week beginning", "Example: Monday, November 9"],
    ["goal", "What do I want to make easier this week?", "Choose one achievable goal."],
    ["budget", "My weekly grocery budget", "Optional: use a rough amount, not account details."],
    ["foundation", fredsFoundation.prompt, fredsFoundation.example],
    ...dersPillars.map(p => [p.key, p.prompt, p.example]),
    ["meals", "My meal outline and grocery list", "Use what you have; list what you need."],
    ["barrier", "What could get in the way?", "Example: working late or missing a grocery trip."],
    ["fallback", "My smaller fallback step", "What can I still do on a difficult day?"],
    ["review", "When will I check what worked?", "Choose a day to adjust the plan."],
  ];
  return <Section id="wellness-planner" eyebrow="Free plan starter" title="Put one good week on paper.">
    <p>Use this starter on your own, or bring it to a guided workshop. Your entries stay in this page’s memory and disappear when you leave or reload. Save a copy before leaving. Nothing you enter here is sent to AskDoGood.</p>
    <div className="adg-grid adg-grid-two">{fields.map(([key, label, hint]) => <div key={key}><label className="adg-label" htmlFor={"ders-" + key}>{label}</label><textarea id={"ders-" + key} className="adg-input" rows={2} maxLength={1500} value={values[key] || ""} placeholder={hint} onChange={e => set(key, e.target.value)} /></div>)}</div>
    <div className="adg-actions"><button type="button" className="adg-button" onClick={save}>Save my plan as text</button><button type="button" className="adg-button adg-button-secondary" onClick={() => window.print()}>Print or save as PDF</button></div>
    <p className="adg-small">The text download contains your entries. Printing includes this page. No account or payment required.</p>
  </Section>;
}
