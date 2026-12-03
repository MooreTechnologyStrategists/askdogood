import "./Home.css";
import { BriefcaseBusiness, ClipboardList, MoonStar, Sprout, Stethoscope } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Action, PageIntro, Section } from "@/components/Experience";
import { DERSFoundation } from "@/components/EverydayWellness";
import { mission, vision } from "@/content/experience";
import { catalogById } from "@/data/catalog";

const pathways = [
  {
    title: "Thyroid & Hormone Health",
    illustration: Stethoscope,
    description:
      "Organize your questions and prepare to discuss thyroid labs with your clinician.",
    free: ["Open the free thyroid lab guide", "/free-thyroid-lab-guide"],
    guide: "thyroid-lab-interpretation-guide",
    program: "thyroid-health-mastery",
  },
  {
    title: "Budget Nutrition & Container Gardening",
    illustration: Sprout,
    description:
      "Plan affordable meals and learn what you can grow in a small space.",
    free: ["Explore the garden resources", "/garden"],
    guide: "garden-to-table-wellness-bundle",
    program: "21-day-plant-based-reset",
  },
  {
    title: "Patient Advocacy & Appointment Prep",
    illustration: ClipboardList,
    description:
      "Gather your notes, decide what to ask, and make the most of your next visit.",
    free: ["Open the free appointment checklist", "/doctor-checklist"],
    guide: "black-womens-health-advocacy-toolkit",
    program: null,
  },
  {
    title: "Rest & Everyday Routines",
    illustration: MoonStar,
    description:
      "Make room for rest, comfortable movement, and a practice that grounds you.",
    free: ["Build a free FREDS plan", "/services#wellness-planner"],
    guide: "7-day-reset",
    program: null,
  },
  {
    title: "Family Foundation & Community Connection",
    illustration: MoonStar,
    description: "Explore everyday routines, supportive relationships and community resources at your own pace.",
    free: ["Explore community resources", "/community"],
    guide: null,
    program: null,
  },
  {
    title: "Career Progression, Success & Development",
    illustration: BriefcaseBusiness,
    description: "Whether you are seeking your first job, changing careers, returning to work or preparing for advancement, identify the skills and support that will help you move forward.",
    free: ["Build your career next step", "/support/career"],
    guide: null,
    program: null,
  },
  {
    title: "Work, Health & Sustainable Routines",
    illustration: MoonStar,
    description: "Make space for rest, movement, appointments and professional development around shifts, caregiving and demanding work schedules.",
    free: ["Build a work-friendly FREDS routine", "/services#wellness-planner"],
    guide: null,
    program: null,
  },
  {
    title: "Food, Work & Household Budgets",
    illustration: Sprout,
    description: "Plan affordable meals for busy workdays or job searches. Learn how food preparation and budgeting can support your energy and financial stability.",
    free: ["Plan meals around your workweek", "/recipes/planner"],
    guide: null,
    program: null,
  },
  {
    title: "Family Stability, Skills & Opportunity",
    illustration: BriefcaseBusiness,
    description: "Explore career readiness, digital skills, returning to work after caregiving, and family routines that support shared goals and generational growth.",
    free: ["Explore career and life-transition resources", "/support/career"],
    guide: null,
    program: null,
  },
] as const;

type Pathway = (typeof pathways)[number];

const trackGroups = [
 {name:"Care & Wellness",desc:"Restore daily rhythm, prepare for care conversations and make space for sustainable work and rest.",titles:["Thyroid & Hormone Health","Patient Advocacy & Appointment Prep","Rest & Everyday Routines","Work, Health & Sustainable Routines"]},
 {name:"Food & Nutrition",desc:"Nourish your household with familiar flavors, practical meals and a manageable grocery budget.",titles:["Budget Nutrition & Container Gardening","Food, Work & Household Budgets"]},
 {name:"Family & Community",desc:"Build supportive relationships and find resources that make daily life and family development more manageable.",titles:["Family Foundation & Community Connection","Family Stability, Skills & Opportunity"]},
 {name:"Career Progression & Development",desc:"Prepare for work, develop skills, advance in your role or explore your next chapter.",titles:["Career Progression, Success & Development"]},
] as const;
const extraResources: Record<string, readonly (readonly [string,string])[]> = {
 "Care & Wellness":[["Prepare for an appointment","/doctor-checklist"],["Make room for reflection","/pockets-of-peace"],["Build a weekly FREDS plan","/services#wellness-planner"]],
 "Food & Nutrition":[["Plan affordable meals","/recipes/planner"],["Explore our cookbook","/cookbook"],["Find grocery assistance","/#food-help"]],
 "Family & Community":[["Explore healthy connections","/support/relationships"],["Find community resources","/community"],["Try activities together","/play-grow"]],
 "Career Progression & Development":[["Career readiness and advancement","/support/career"],["Explore technology training at DCT","https://thedopecloudteacher.org"],["Ask about career support","/contact?topic=Career%20development"]],
};
const nextActions: Record<string,string[]> = {
 "Care & Wellness":["Choose one realistic rest or movement habit.","Write down one question for your next care conversation.","Set aside ten minutes to plan a routine around your work and family."],
 "Food & Nutrition":["Choose two affordable meals for the week.","Check your pantry before making a grocery list.","Plan one easy meal or snack for your busiest day."],
 "Family & Community":["Choose one safe, supportive person to check in with.","Set aside time for a family or community activity.","Identify one resource that could help your household move forward."],
 "Career Progression & Development":["Name your next career goal and one skill to develop.","Update one part of your résumé or portfolio.","Choose a learning resource and schedule one practice session."],
};
function WellnessQuiz({ initialPathway }: { initialPathway?: Pathway }) {
  const [referral,setReferral]=useState("");
  const [area,setArea]=useState("");
  const [group,setGroup]=useState(initialPathway ? trackGroups.find(g=>(g.titles as readonly string[]).includes(initialPathway.title))?.name || "" : "");
  const [focus,setFocus]=useState("");
  const [goal,setGoal]=useState(initialPathway?.title || "");
  const [careerGoal,setCareerGoal]=useState("");
  const [submitted,setSubmitted]=useState(false);
  const [checked,setChecked]=useState<Record<string,boolean>>({});
  const [showChecklist,setShowChecklist]=useState(false);
  const resultRef=useRef<HTMLDivElement>(null);
  const groupForFocus=focus==="D"?"Food & Nutrition":focus==="S"||focus==="F"?"Family & Community":"Care & Wellness";
  const activeGroup=group||groupForFocus;
  const current=trackGroups.find(g=>g.name===activeGroup)||trackGroups[0];
  const options=pathways.filter(p=>(current.titles as readonly string[]).includes(p.title));
  const pathway=options.find(p=>p.title===goal)||options[0];
  const items=nextActions[current.name];
  const count=items.filter(item=>checked[item]).length;
  const answered=[referral,area,group,focus].filter(Boolean).length;
  const guide=pathway?.guide?catalogById[pathway.guide]:undefined;
  const program=pathway?.program?catalogById[pathway.program]:undefined;
  function reset(){setReferral("");setArea("");setGroup("");setFocus("");setGoal("");setCareerGoal("");setSubmitted(false);setChecked({});setShowChecklist(false);}
  function save(){
    const content=["AskDoGood — Your free next-step checklist",current.name,pathway?.description||"",careerGoal?("Career goal: "+careerGoal):"","",...items.map(item=>(checked[item]?"[x] ":"[ ] ")+item),"","Resources:",...extraResources[current.name].map(([label,href])=>label+": "+(href.startsWith("/")?"https://askdogood.com"+href:href))].join("\n");
    const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="AskDoGood-Next-Step-Checklist.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function selectGroup(name:string){setGroup(name);setGoal("");setCareerGoal("");setSubmitted(false);setChecked({});setShowChecklist(false);}
  useEffect(()=>{if(submitted){resultRef.current?.focus({preventScroll:true});resultRef.current?.scrollIntoView({block:"start"});}},[submitted]);
  return <div className="adg-christopher-survey" data-clarity-mask="true">
    <div className="adg-card adg-survey-form">
      <p className="adg-eyebrow">Interactive guided survey · {answered} of 4 answered</p>
      <h3>Tell us a little about where you're starting.</h3>
      <p>Choose what fits your life today. No account is required. Your answers remain on this page and are not submitted to us.</p>
      <form onSubmit={e=>{e.preventDefault();setSubmitted(true);setShowChecklist(true);}}>
        <label className="adg-label" htmlFor="adg-referral">1. Where did you hear about us? (Optional)</label>
        <select className="adg-input" id="adg-referral" value={referral} onChange={e=>setReferral(e.target.value)}><option value="">Choose an option</option>{["Friend or family","Local gathering or partner","Social media","Web search","Other"].map(x=><option key={x}>{x}</option>)}</select>
        <label className="adg-label" htmlFor="adg-area">2. Where are you joining from? (Optional)</label>
        <select className="adg-input" id="adg-area" value={area} onChange={e=>setArea(e.target.value)}><option value="">Choose your area</option>{["Prince George’s County, MD","Washington, DC","Greater DMV","Outside the DMV"].map(x=><option key={x}>{x}</option>)}</select>
        <fieldset className="adg-survey-field"><legend>3. What feels most supportive right now?</legend>{trackGroups.map(g=><label key={g.name} className={"adg-survey-choice"+(group===g.name?" is-selected":"")}><input type="radio" name="adg-priority" value={g.name} checked={group===g.name} onChange={()=>selectGroup(g.name)} required/><span><strong>{g.name}</strong><small>{g.desc}</small></span></label>)}</fieldset>
        {group&&<><label htmlFor="adg-goal" className="adg-label">What would you like to work on first?</label><select id="adg-goal" className="adg-input" value={goal} onChange={e=>{setGoal(e.target.value);setSubmitted(false);}}><option value="">Help me choose</option>{options.map(p=><option key={p.title}>{p.title}</option>)}</select></>}
        {activeGroup==="Career Progression & Development"&&<><label className="adg-label" htmlFor="adg-career-goal">Your career goal (Optional)</label><select id="adg-career-goal" className="adg-input" value={careerGoal} onChange={e=>setCareerGoal(e.target.value)}><option value="">Choose a goal</option>{["Find my first job","Return to work","Advance in my career","Change careers","Start or grow a business","Develop a new skill"].map(x=><option key={x}>{x}</option>)}</select></>}
        <fieldset className="adg-survey-field"><legend>4. Which part of FREDS needs attention? (Optional)</legend><div className="adg-survey-pills">{[["F","Foundation"],["R","Rest"],["E","Exercise"],["D","Diet"],["S","Spirituality"]].map(([key,label])=><label key={key} className={"adg-survey-choice"+(focus===key?" is-selected":"")}><input type="radio" name="adg-focus" checked={focus===key} value={key} onChange={()=>{setFocus(key);setSubmitted(false);}}/>{label}</label>)}</div></fieldset>
        <div className="adg-actions"><button className="adg-button" type="submit">Find my recommended pathway</button><button className="adg-button adg-button-secondary" type="button" onClick={reset}>Reset survey</button></div>
      </form>
    </div>
    <div className="adg-card adg-survey-result" ref={resultRef} tabIndex={-1}>
      <p className="adg-eyebrow">{submitted?"Your recommended pathway":"Preview your next step"}</p>
      <h3>{current.name}</h3><p>{pathway?.description||current.desc}</p>
      {careerGoal&&<p><strong>Your goal:</strong> {careerGoal}</p>}
      {focus&&<p><strong>FREDS focus:</strong> {({F:"Foundation",R:"Rest",E:"Exercise",D:"Diet",S:"Spirituality"} as Record<string,string>)[focus]}</p>}
      <p><strong>Your next three gentle moves</strong></p><ol className="adg-list">{items.map(x=><li key={x}>{x}</li>)}</ol>
      <div className="adg-survey-links">{pathway&&<a className="adg-button" href={pathway.free[1]}>{pathway.free[0]}</a>}{extraResources[current.name].filter(([,href])=>href!==pathway?.free[1]).map(([label,href])=><a className="adg-button adg-button-secondary" key={href} href={href}>{label}</a>)}{[guide,program].filter(Boolean).map(p=>p?.internalPath&&<a key={p.internalPath} className="adg-text-link" href={p.internalPath}>{p.name} · {p.priceLabel}</a>)}</div>
      <div className="adg-actions"><button type="button" className="adg-button adg-button-secondary" aria-expanded={showChecklist} onClick={()=>setShowChecklist(v=>!v)}>{showChecklist?"Hide":"Open"} the free next-step checklist</button></div>
      {showChecklist&&<div className="adg-next-checklist"><h3>Your free next-step checklist</h3><p>{count} of {items.length} completed</p><progress max={items.length} value={count}/>{items.map(x=><label className="adg-survey-choice" key={x}><input type="checkbox" checked={!!checked[x]} onChange={e=>setChecked(v=>({...v,[x]:e.target.checked}))}/>{x}</label>)}<button type="button" className="adg-button" onClick={save}>Download my checklist</button></div>}
      <p className="adg-small">General education and resource guidance, not medical advice or a guarantee of employment.</p>
    </div>
  </div>;
}

const arrivalRoutes = [
  {id:"help",title:"I need help right now",description:"Rent, food, bills, job loss or a family need that cannot wait.",questions:[
    {label:"I need help with rent, housing or utilities",text:"Start with local assistance, not a paid program. Contact 211 to ask about housing, utility and emergency assistance in your area. If you have a notice or deadline, have it ready when you call.",links:[["Find local assistance through 211","https://www.211.org/"],["Call 211","tel:211"],["Explore benefit programs","https://www.usa.gov/benefit-finder"]]},
    {label:"I need food for myself or my family",text:"Find a food pantry or grocery assistance near you. Check the provider’s current hours and eligibility before traveling.",links:[["Find food assistance","https://www.211.org/"],["Explore local food resources","/#food-help"]]},
    {label:"I lost my job or need work",text:"Start with income and employment support. Connect with local workforce services, then choose practical career and training resources when you are ready.",links:[["Find an American Job Center","https://www.careeronestop.org/LocalHelp/AmericanJobCenters/find-american-job-centers.aspx"],["Explore benefits","https://www.usa.gov/benefit-finder"],["Plan my career next step","/support/career"]]},
    {label:"I am a caregiver and need support",text:"Caring for someone else while keeping your own household afloat can be demanding. Ask local assistance providers about food, housing, transportation and caregiver resources. You can also explore manageable routines at your own pace.",links:[["Find local assistance through 211","https://www.211.org/"],["Explore family resources","/community"],["Care and everyday routines","/services"]]},
    {label:"Something else is urgent",text:"Find the appropriate provider for your immediate need. AskDoGood is not an emergency, housing, benefits or medical service. If you are in immediate danger in the United States, call 911.",links:[["Find community assistance","/resources#right-now"],["Call or text 988 for crisis support","https://988lifeline.org/"]]},
  ]},
  {id:"talk",title:"I just need to talk",description:"A moment to breathe, reflect, ask a question or feel less alone.",questions:[
    {label:"I want a private moment to reflect",text:"Take a quiet moment without pressure to share anything. Explore reflection and encouragement at your own pace.",links:[["Pockets of Peace","/pockets-of-peace"]]},
    {label:"I want to reach a real person",text:"Prepare a message to AskDoGood to ask about conversation support. This is an inquiry, not live chat or a crisis service. Your email app opens a draft that you choose whether to send.",links:[["Prepare a message","/contact?topic=Conversation%20support"],["Email AskDoGood","mailto:askdogood@gmail.com"]]},
    {label:"I am working through relationship or family challenges",text:"Explore healthy boundaries and supportive relationships. If safety is a concern, prioritize professional support and a safe device.",links:[["Relationships and support","/support/relationships"],["Relationship safety resources","https://www.thehotline.org/get-help/"]]},
  ]},
  {id:"grow",title:"I am ready to improve my life",description:"Health, nourishment, relationships, skills and professional growth.",questions:[
    {label:"Care and wellness",text:"Build sustainable habits around your health, work and rest.",links:[["Explore care and wellness","/services"],["Build a FREDS plan","/services#wellness-planner"]]},
    {label:"Food and nutrition",text:"Make healthy, familiar food work for your schedule and budget.",links:[["Plan meals","/recipes/planner"],["Explore garden resources","/garden"]]},
    {label:"Family and community",text:"Build a stronger foundation through safe relationships, family routines and community connections.",links:[["Explore relationships","/support/relationships"],["Find community resources","/community"]]},
    {label:"Career progression and development",text:"Identify the skills, routines and support needed for your next professional chapter.",links:[["Career readiness and advancement","/support/career"],["Explore DCT technology education","https://thedopecloudteacher.org"]]},
  ]},
  {id:"play",title:"I am here to enjoy myself",description:"Music, games, food, culture and a little inspiration.",questions:[
    {label:"Play a game or music quiz",text:"A little fun belongs here too. Explore activities and challenge yourself without filling out a wellness survey.",links:[["Play and Grow","/play-grow"],["Music quizzes","/play-grow?track=music"]]},
    {label:"Discover something good to eat",text:"Explore recipes, pantry ideas and food stories.",links:[["DoGood Kitchen","/recipes/planner"],["Cookbook","/cookbook"]]},
    {label:"Explore music, stories or the outdoors",text:"Find cultural connections, reflections and movement ideas at your own pace.",links:[["Discover our community stories","/blog"],["Explore music and interests","/interests"],["Outside with DoGood","/keep-moving"]]},
  ]},
] as const;
function ArrivalGuide(){
  const [route,setRoute]=useState("");
  const [need,setNeed]=useState("");
  const panel=useRef<HTMLDivElement>(null);
  const result=useRef<HTMLDivElement>(null);
  const active=arrivalRoutes.find(x=>x.id===route);
  const chosen=active?.questions.find(q=>q.label===need);
  useEffect(()=>{if(route){panel.current?.focus({preventScroll:true});panel.current?.scrollIntoView({block:"start"});}},[route]);
  useEffect(()=>{if(need){result.current?.focus({preventScroll:true});result.current?.scrollIntoView({block:"nearest"});}},[need]);
  return <div className="adg-arrival-guide">
    <div className="adg-grid adg-grid-two">{arrivalRoutes.map((x,i)=><button type="button" key={x.id} className={"adg-arrival-card"+(route===x.id?" is-selected":"")} aria-pressed={route===x.id} onClick={()=>{setRoute(x.id);setNeed("");}}><span className="adg-eyebrow">0{i+1}</span><h3>{x.title}</h3><p>{x.description}</p><span className="adg-arrival-action">Choose this path →</span></button>)}</div>
    {active&&<div className="adg-card adg-arrival-panel" ref={panel} tabIndex={-1}>
      <p className="adg-eyebrow">Your starting point</p><h3>{active.title}</h3><p>Choose what fits your situation. No account or personal details required.</p>
      <div className="adg-arrival-options">{active.questions.map(q=><button type="button" key={q.label} className={"adg-button adg-button-secondary"+(need===q.label?" is-selected":"")} aria-pressed={need===q.label} onClick={()=>setNeed(q.label)}>{q.label}</button>)}</div>
      {chosen&&<div className="adg-arrival-result" ref={result} tabIndex={-1} aria-live="polite"><h3>{chosen.label}</h3><p>{chosen.text}</p><div className="adg-actions">{chosen.links.map(([label,href])=><a className="adg-button" key={href} href={href}>{label}</a>)}</div>{route==="help"&&<p className="adg-small">These independent providers determine eligibility and availability. AskDoGood does not pay rent, provide benefits or guarantee placement.</p>}</div>}
      <div className="adg-actions"><button type="button" className="adg-button adg-button-secondary" onClick={()=>{setRoute("");setNeed("");document.getElementById("welcome-pathways")?.scrollIntoView({block:"start"});}}>Choose a different starting point</button>{route==="grow"&&<a className="adg-text-link" href="#find-your-next-step">Explore the optional guided FREDS survey</a>}</div>
    </div>}
  </div>;
}

export default function Home() {
  const [entry, setEntry] = useState<{ pathway?: Pathway; version: number }>({ version: 0 });
  useEffect(() => {
    function revealHash() {
      if (!window.location.hash) return;
      let id: string;
      try { id=decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      const target=document.getElementById(id);
      if (!target) return;
      let parent=target.closest("details");
      while(parent){parent.open=true;parent=parent.parentElement?.closest("details")??null;}
      requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
    }
    revealHash();
    window.addEventListener("hashchange",revealHash);
    return ()=>window.removeEventListener("hashchange",revealHash);
  }, []);
  function startPath(title: string) {
    const pathway = pathways.find(p => p.title === title);
    setEntry(previous => ({ pathway, version: previous.version + 1 }));
  }
  return (
    <div className="adg-page adg-christopher-home">
      <PageIntro
        eyebrow="AskDoGood · Prince George’s County & Washington, DC"
        title="Real life. Real wellness. Real community."
        text="A warm, welcoming home for everyday health, nourishing food, stronger families and honest community care. Life does not have to be perfect before you can begin. Find practical guidance for the life you are actually living, and a clear next step toward the life you want to build."
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Columbia_Heights_14th_Street.JPG/1280px-Columbia_Heights_14th_Street.JPG"
        alt="Looking north along 14th Street NW in Columbia Heights, Washington, DC"
      >
        <div className="adg-actions">
          <Action href="#welcome-pathways">Find what I need</Action>
          <Action href="#ders" secondary>Explore FREDS Foundation</Action>
          <Action href="/resources#right-now" secondary>Get practical help now</Action>
        </div>
        <p className="adg-small">14th Street NW, Columbia Heights, 2008. Photo by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Columbia_Heights_14th_Street.JPG">AgnosticPreachersKid</a> · <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</p>
      </PageIntro>

      <Section id="welcome-pathways" eyebrow="Clarity over overwhelm" title="What brought you here today?">
        <p className="adg-lead">Come as you are. Start where you need to. No need to complete a survey to get help, enjoy a game or reach out.</p>
        <ArrivalGuide />
      </Section>

      <details className="adg-home-shelf" id="explore-life"><summary><span><strong>Learn &amp; grow</strong><small>Explore the four areas, FREDS and a guided personal plan.</small></span></summary>
      <Section id="our-four-areas" eyebrow="Explore at your own pace" title="Four areas of whole-life development">
        <p className="adg-lead">Our existing resources are organized into four connected areas. Explore them when you want to learn more, without having to remember where everything lives.</p>
        <div className="adg-grid adg-grid-two">
          {[
            { title: "Care & Wellness", background: "#E3EDE6", ink: "#244232", text: "Build sustainable routines that support your health, work, rest and personal development. Prepare for appointments and manage daily demands without putting yourself last.", href: "/services", action: "Explore care and wellness", question: "Work, Health & Sustainable Routines", questionLabel: "Help me balance work and wellness" },
            { title: "Food & Nutrition", background: "#F4EAD8", ink: "#261B15", text: "Stretch your grocery budget, prepare meals around work or training, and explore food and garden skills that can support household stability and personal growth.", href: "/recipes/planner", action: "Explore the kitchen", question: "Food, Work & Household Budgets", questionLabel: "Plan meals around my schedule" },
            { title: "Family & Community", background: "#F7E4E1", ink: "#73271E", text: "Strengthen safe, healthy family relationships, support caregivers and young people, connect with local resources, and build routines that make education and career advancement possible.", href: "/community", action: "Explore community", question: "Family Stability, Skills & Opportunity", questionLabel: "Connect family goals and career growth" },
            { title: "Career Progression, Success & Development", background: "#F3EBE2", ink: "#3B3028", text: "Find a starting point for employment, career changes, returning to work, advancement, entrepreneurship and lifelong learning. Connect practical life habits with career readiness and DCT technology education.", href: "/support/career", action: "Explore career development", question: "Career Progression, Success & Development", questionLabel: "Help me find my career next step" },
          ].map(door => <article className="adg-card" key={door.title} style={{background:door.background,color:door.ink}}>
            <h3 style={{color:door.ink}}>{door.title}</h3><p style={{color:door.ink}}>{door.text}</p>
            <div className="adg-actions"><Action href={door.href} secondary>{door.action}</Action><a className="adg-text-link" href="#find-your-next-step" onClick={() => startPath(door.question)}>{door.questionLabel}</a></div>
          </article>)}
        </div>
        <div className="adg-actions"><Action href="#find-your-next-step">Help me find my next step</Action></div>
      </Section>

      <Section eyebrow="About AskDoGood" title="Wellness built for the life you are actually living.">
        <div className="adg-editorial-split"><div><p className="adg-lead">Too many wellness spaces feel distant, clinical or overloaded with scattered advice. AskDoGood starts with a different question: what would actually help you today?</p><p>We meet people where they are, with accessible information, culturally familiar food, practical routines and encouragement rooted in community. Whether you are caring for family, working long hours, starting a new career or rebuilding after a difficult season, the goal is not perfection. It is a foundation strong enough to support your next chapter.</p><p>Our resources help you connect everyday decisions with the bigger picture: personal wellness, healthy relationships, meaningful work and a stronger community. Choose a starting point, take one achievable step, and return whenever you need something more.</p><Action href="/about" secondary>Read our mission &amp; vision</Action></div><div className="adg-editorial-principles">{[["Clarity over overwhelm","A clear starting lane, useful resources and practical next steps instead of another overwhelming list of advice."],["Grounded in everyday stewardship","FREDS connects rest, movement, nourishing food and spiritual grounding to the foundation of a whole life."],["Rooted in community","Built with families, caregivers and neighbors in Prince George’s County, Washington, DC and beyond in mind."]].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div>
      </Section>
      <DERSFoundation />

      <Section id="find-your-next-step" tone title="Find Your Next Step">
        <WellnessQuiz key={entry.version} initialPathway={entry.pathway} />
      </Section>

      </details>
      <details className="adg-home-shelf" id="explore-discovery"><summary><span><strong>Play &amp; discover</strong><small>Music, games, recipes, nature and stories.</small></span></summary>
      <Section id="discover" eyebrow="Live better. Grow together." title="Find something good today">
        <p className="adg-lead">Come for a little inspiration, stay for something useful. Explore at your own pace, share a discovery with a friend, and come back for a fresh daily mix.</p>
        <div className="adg-grid adg-grid-three">
          {[
            ["Culture Corner", "Explore the sounds, stories and cultural moments that connect generations. Test your music knowledge, revisit a memory, and discover something worth sharing.", "/play-grow?track=music", "Play a music quiz", "", ""],
            ["The DoGood Kitchen", "Make something good with what you already have. Explore pantry ideas and practical meal planning.", "/recipes/planner", "Explore the kitchen", "/images/personal/food/rosee-home-meal.webp", "A home-cooked meal"],
            ["Outside with DoGood", "Make room for movement and fresh air, at a pace that works for you.", "/keep-moving", "Find movement ideas", "/images/personal/rosee-garden-2026.webp", "Outdoor garden and fresh air"],
            ["Seasons of Growth", "Make a little space for reflection, encouragement and everyday peace.", "/pockets-of-peace", "Take a moment", "/images/personal/a-moment-with-dogood.webp", "A moment of reflection"],
            ["The Neighborhood Exchange", "Discover community resources and ways to connect with your neighbors.", "/community", "Explore community", "/images/community/st-luke-connections.webp", "Community connections"],
            ["Daily Play & Grow", "Try a rotating quiz, word puzzle or surprise reflection. No account needed.", "/play-grow", "Try today's activities", "/images/community/family-together.webp", "Family time together"],
          ].map(([title, description, href, label, image, alt]) => (
            <article className="adg-card" key={title} style={{padding:0, overflow:"hidden", display:"flex", flexDirection:"column"}}>
              {image ? <img src={image} alt={alt} loading="lazy" decoding="async" style={{width:"100%", aspectRatio:"16 / 10", objectFit:"cover", display:"block"}} /> : <div className="adg-culture-editorial" aria-hidden="true"><span>ASKDOGOOD / CULTURE</span><strong>Music.<br/>Memory.<br/>Meaning.</strong></div>}
              <div style={{padding:"1.25rem", display:"flex", flexDirection:"column", flex:1}}><h3>{title}</h3><p style={{flex:1}}>{description}</p><div style={{marginTop:"auto"}}><Action href={href} secondary>{label}</Action></div></div>
            </article>
          ))}
        </div>
        <div className="adg-actions"><Action href="/contact?topic=Community%20discovery">Share a local discovery or suggest a topic</Action></div>
      </Section>

      </details>
      <details className="adg-home-shelf" id="explore-support"><summary><span><strong>Community help &amp; resources</strong><small>Food assistance, grief support and local connections.</small></span></summary>
      <Section id="survivor-day" eyebrow="Saturday, November 21, 2026" title="International Survivors of Suicide Loss Day">
        <div className="adg-card">
          <p>If someone you love died by suicide, you may miss the sound of their laugh or wish someone would say their name. Whether your loss was recent or years ago, there’s room for you here.</p>
          <p>The American Foundation for Suicide Prevention brings people together to remember those they’ve lost. Find a gathering in the DC area or join Survivor Day Live online on November 21 at 7 p.m. Eastern.</p>
          <p><a className="underline" href="https://afsp.org/chapter/national-capital-area-survivor-day-events">Find local gatherings and the livestream</a></p>
          <p>If you need someone to talk to right now, you can reach a crisis counselor in the U.S. Call <a className="underline" href="tel:988?oai_link_source=model_response_hotline">988</a> or text <a className="underline" href="sms:988?oai_link_source=model_response_hotline">988</a>.</p>
        </div>
      </Section>

      <Section id="food-help" title="Find free groceries in Prince George’s County and DC">
        <p className="adg-lead">If groceries are tight this week, start with the pickup closest to home. Check the organizer’s page before heading out, especially on holidays.</p>
        <div className="adg-grid adg-grid-three">
          <article className="adg-card">
            <h3>Weekday pantries in Prince George’s County</h3>
            <p>County residents can visit the Hyattsville pantry at 6505 Belcrest Road, the Landover pantry at 425 Brightseat Road, or the Temple Hills pantry at 4235 28th Avenue. Regular hours are weekdays, 8 a.m. to 4:30 p.m.</p>
            <Action href="https://www.princegeorgescountymd.gov/departments-offices/food-pantry-services" secondary>Check county pantry details</Action>
          </article>
          <article className="adg-card">
            <h3>Free produce in Hyattsville</h3>
            <p>Walk up or drive up to First United Methodist Church, 6901 Belcrest Road, on the third Tuesday of the month. Pickup starts at noon. Call 301-985-5000 to confirm.</p>
            <Action href="https://www.hyattsville.org/937/Meals-Assistance" secondary>See the city’s produce giveaways</Action>
          </article>
          <article className="adg-card">
            <h3>Groceries in Shaw and Anacostia</h3>
            <p>Bread for the City offers monthly grocery pickups at 1525 7th Street NW and 1700 Marion Barry Avenue SE. Both pantries normally open Monday through Thursday, 9 a.m. to 3 p.m.</p>
            <Action href="https://breadforthecity.org/food/" secondary>Plan a Bread for the City visit</Action>
          </article>
        </div>
        <p>Need a closer pickup? <a className="adg-text-link" href="https://www.capitalareafoodbank.org/find-food-assistance/">Search the Capital Area Food Bank map.</a> To find more help or give directly to the regional campaign, visit <a className="adg-text-link" href="https://www.nbcwashington.com/community/how-to-donate-to-food-4-families-and-how-to-find-help/4174658/">NBC4 and Telemundo 44’s Food 4 Families</a>.</p>
        <figure className="my-5">
            <img className="adg-photo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Setting_up_Produce_Stand_%289560825549%29.jpg/960px-Setting_up_Produce_Stand_%289560825549%29.jpg" alt="A market vendor arranging tomatoes in green baskets" loading="lazy" />
            <figcaption className="adg-small">Setting up at the Columbia Heights Community Marketplace, 2013. Photo by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Setting_up_Produce_Stand_(9560825549).jpg">Hakim Fobia / USDA</a> · <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</figcaption>
          </figure>
        <p>Hosting a giveaway at your shop, church, or community center? Send the date, pickup address, eligibility details, and public event link so neighbors can find you.</p>
        <div className="adg-actions"><Action href="/contact?topic=Community%20food%20listing" secondary>Submit or update a food listing</Action></div>
      </Section>

      </details>
      <details className="adg-home-shelf" id="explore-offerings"><summary><span><strong>Guides, workshops &amp; activities</strong><small>Browse our existing tools, programs and optional products.</small></span></summary>
      <Section id="featured-experiences" title="Good things to explore right now" eyebrow="Made for real life">
        <div className="adg-grid adg-grid-three">
          <article className="adg-card">
            <p className="adg-eyebrow">Family-friendly discovery</p>
            <h3>Play & Grow</h3>
            <p>Hands-on activities, fresh ideas, and space to learn something new together. Curiosity belongs here.</p>
            <Action href="/play-grow">Explore Play & Grow</Action>
          </article>
          <article className="adg-card">
            <p className="adg-eyebrow">From our kitchen</p>
            <h3>The AskDoGood Cookbook</h3>
            <p>Take a peek at the recipes and the stories behind them. The cookbook is being prepared for release; join us for updates.</p>
            <Action href="/cookbook">Preview the cookbook</Action>
          </article>
          <article className="adg-card">
            <p className="adg-eyebrow">Community & connection</p>
            <h3>Practical Workshops</h3>
            <p>Bring useful everyday wellness conversations and activities to your neighborhood group or organization.</p>
            <Action href="/work-with-askdogood">Explore workshops</Action>
          </article>
        </div>
      </Section>



      <Section id="pathways" title="Explore wellness guides and tools">
        <div className="adg-grid adg-grid-four">
          {pathways.map(pathway => (
            <article className="adg-card adg-pathway-card" key={pathway.title}>
              <pathway.illustration
                className="adg-pathway-illustration"
                aria-hidden="true"
                strokeWidth={1.1}
              />
              <h3>{pathway.title}</h3>
              <p>{pathway.description}</p>
              <Action href={pathway.free[1]} secondary>
                {pathway.free[0]}
              </Action>
            </article>
          ))}
        </div>
        <p className="adg-lead">
          FREDS is our framework for building a stronger foundation through Rest, Exercise, Diet and Spirituality.
        </p>
        <div className="adg-actions">
          <Action href="/shop" secondary>
            Browse the shop
          </Action>
        </div>
      </Section>

      </details>
      <details className="adg-home-shelf" id="explore-story"><summary><span><strong>Our story &amp; community work</strong><small>Meet DoGood, learn our mission and explore group workshops.</small></span></summary>
      <Section
        id="meet-dogood"
        tone
        eyebrow="Meet RoSeé"
        title="A little good from DoGood. Pull up a chair."
      >
        <div className="adg-split">
          <img
            className="adg-photo"
            src="/images/personal/rosee-smiling.webp"
            alt="RoSeé Murphy, founder of AskDoGood"
            loading="lazy"
          />
          <div>
            <p>
              I’m RoSeé, also known as DoGood. I’m an Army veteran and cloud
              architect. I built AskDoGood to turn what I’ve lived and learned
              into something useful for our people.
            </p>
            <p>{mission}</p>
            <p>{vision}</p>
            <Action href="/about" secondary>
              Meet the founder
            </Action>
          </div>
        </div>
      </Section>

      <Section
        id="community-highlights"
        eyebrow="Wellness in the DMV"
        title="Bring practical wellness to your group"
      >
        <div className="adg-split">
          <div>
            <p>
              Across Prince George’s County and DC, we want wellness to feel
              like something you can talk about after church, at the senior
              center, or around the kitchen table. Our workshops make room for
              real questions, from stretching a grocery budget to building a
              routine that fits the week you actually have.
            </p>
            <p>
              Two recent stops for AskDoGood were the St. Luke recruitment and
              resource fair in Washington, DC, and the YPD Community Impact
              Event. We’ve also been talking with the University of Maryland
              Extension’s Expanded Food and Nutrition Education Program about
              a possible community nutrition pilot.
            </p>
            <p>
              If you bring people together at a church, senior center,
              nonprofit, or workplace, tell us what would be useful for your
              group. We’ll talk through what a workshop could look like.
            </p>
            <div className="adg-actions">
              <Action href="/contact?topic=Community%20workshop">
                Inquire About a Group Workshop
              </Action>
              <Action href="/work-with-askdogood" secondary>
                Explore Workshop Formats
              </Action>
            </div>
          </div>
          <div>
            <figure>
              <img
                className="adg-photo"
                src="/images/community/st-luke-connections.webp"
                alt="Attendees and recruiters talking beside resource tables at St. Luke"
                loading="lazy"
              />
              <figcaption className="adg-small">
                Connecting with neighbors at the St. Luke resource fair in
                Washington, DC.
              </figcaption>
              <div className="adg-actions">
                <Action href="/community" secondary>
                  See Community Highlights
                </Action>
              </div>
            </figure>
            <figure className="my-5">
              <img className="adg-photo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Watch_Out_%283678790941%29.jpg/960px-Watch_Out_%283678790941%29.jpg" alt="Close-up of a performer in a dark cap at an outdoor go-go set" loading="lazy" />
              <figcaption className="adg-small">Respect Street Go-Go at the Other Folklife Festival in DC, 2009. Photo by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Watch_Out_(3678790941).jpg">Steve Snodgrass</a> · <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</figcaption>
            </figure>
          </div>
        </div>
      </Section>
      </details>
    </div>
  );
}
