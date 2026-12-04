import "./Home.css";
import BookTeaser from "@/components/BookTeaser";
import { BriefcaseBusiness, ClipboardList, MoonStar, Sprout, Stethoscope } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Action, Section } from "@/components/Experience";
import { mission, vision } from "@/content/experience";
import { catalogById } from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";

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

function WellnessQuiz({ initialPathway }: { initialPathway?: Pathway }) {
  const [pathway, setPathway] = useState<Pathway | null>(initialPathway ?? null);
  const [format, setFormat] = useState<"free" | "guide" | "program" | null>(
    null
  );
  const heading = useRef<HTMLHeadingElement>(null);
  const step = format ? 3 : pathway ? 2 : 1;

  useEffect(() => {
    if (step > 1) heading.current?.focus();
  }, [step]);

  function chooseFormat(choice: NonNullable<typeof format>) {
    setFormat(choice);
    trackEvent("wellness_quiz_complete");
  }

  const productId = format === "program" ? pathway?.program : pathway?.guide;
  const product =
    format !== "free" && productId ? catalogById[productId] : undefined;

  function goBack() {
    if (format) setFormat(null);
    else {
      setPathway(null);
      heading.current?.focus();
    }
  }

  return (
    <div className="adg-card" data-clarity-mask="true">
      <p className="adg-eyebrow">Step {step} of 3</p>
      <h3 ref={heading} tabIndex={-1}>
        {step === 1
          ? "What would you like support with?"
          : step === 2
            ? "How would you like to get started?"
            : pathway?.title}
      </h3>
      {step === 1 && (
        <div className="adg-actions">
          {pathways.map(option => (
            <button
              key={option.title}
              type="button"
              className="adg-button adg-button-secondary"
              onClick={() => {
                setPathway(option);
                trackEvent("wellness_quiz_start");
              }}
            >
              {option.title}
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="adg-actions">
          <button
            type="button"
            className="adg-button adg-button-secondary"
            onClick={() => chooseFormat("free")}
          >
            Start with a free resource
          </button>
          {pathway?.guide && (
          <button
            type="button"
            className="adg-button adg-button-secondary"
            onClick={() => chooseFormat("guide")}
          >
            Use a self-paced guide or toolkit
          </button>
          )}
          {pathway?.program && (
            <button
              type="button"
              className="adg-button adg-button-secondary"
              onClick={() => chooseFormat("program")}
            >
              Explore a structured program
            </button>
          )}
        </div>
      )}
      {format && pathway && (
        <>
          <p>{product?.shortSummary ?? pathway.description}</p>
          <div className="adg-actions">
            {product?.internalPath && (
              <a className="adg-button" href={product.internalPath}>
                View {product.name} · {product.priceLabel}
              </a>
            )}
            <a
              className={
                product?.internalPath
                  ? "adg-button adg-button-secondary"
                  : "adg-button"
              }
              href={pathway.free[1]}
            >
              {pathway.free[0]}
            </a>
          </div>
          {["Career Progression, Success & Development", "Work, Health & Sustainable Routines", "Food, Work & Household Budgets", "Family Stability, Skills & Opportunity"].includes(pathway.title) && <div className="adg-actions"><Action href="/support/career" secondary>Career readiness and life transitions</Action><Action href="https://thedopecloudteacher.org" secondary>Explore DCT technology learning</Action><Action href="/contact?topic=Career%20development" secondary>Ask about career support</Action></div>}
          <fieldset key={pathway.title + format} style={{marginTop:"1.25rem",padding:"1rem",border:"1px solid #B2CAB9",borderRadius:"0.75rem"}}>
            <legend style={{fontWeight:600}}>My next-step checklist</legend>
            {["Open the recommended resource.","Choose one small action that fits my real life.","Pick a day to review what worked."].map(item => <label key={item} style={{display:"flex",gap:".65rem",alignItems:"baseline",margin:".5rem 0"}}><input type="checkbox" />{item}</label>)}
            <button type="button" className="adg-button adg-button-secondary" onClick={() => window.print()}>Print my next steps</button>
          </fieldset>
        </>
      )}
      {step > 1 && (
        <button
          type="button"
          className="adg-button adg-button-secondary"
          onClick={goBack}
        >
          Back
        </button>
      )}
      <p className="adg-small">
        Your answers stay in this quiz. These recommendations are for wellness and career education, not medical advice or a guarantee of employment.
      </p>
    </div>
  );
}


const foundationSteps = [
  {key:"F", name:"Foundation", title:"Build the home you want to pass down.", copy:"Healing is noticing what we inherited and choosing what we carry forward. Start with one promise, one routine, or one safe conversation that helps your household grow.", choices:["Name one pattern I want to change and one person who can support me.","Pick one household routine the children can count on, and decide who will handle it.","Keep one promise this week and make time to check how it went."], href:"#family-foundation", link:"Explore Heal, Restructure, Rebuild"},
  {key:"R", name:"Rest", title:"Give yourself a stopping point.", copy:"Rest can mean sleep, a pause, or getting one thing off your plate so you can breathe.", choices:["Make ten quiet minutes before bed.","Move one non-urgent task to another day.","Ask for help with one thing on my list."], href:"/pockets-of-peace", link:"Find a Pocket of Peace"},
  {key:"E", name:"Exercise", title:"Move in a way that fits today.", copy:"Make room for movement you enjoy and can do comfortably, indoors or out.", choices:["Take a short walk or roll at my pace.","Put on one song and move as I am able.","Pick a time to move with someone I enjoy."], href:"/keep-moving", link:"Find movement ideas"},
  {key:"D", name:"Diet", title:"Make one meal work for you.", copy:"Start with what you have and make food that fits your budget and your actual week.", choices:["Pick two pantry ingredients that can become a meal.","Plan one option for a busy night.","Invite someone at home to choose a meal with me."], href:"/recipes/planner", link:"Explore the DoGood Kitchen"},
  {key:"S", name:"Spirituality", title:"Make room for what grounds you.", copy:"Faith, prayer, quiet reflection, or time in nature can help you reconnect with what matters to you.", choices:["Take a moment to pray or reflect.","Write down one thing I am grateful for.","Make time for a practice I want to share with my family."], href:"/pockets-of-peace", link:"Explore reflection and rest"},
] as const;

function FoundationExperience() {
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState<string[]>([]);
  const pillar = foundationSteps[active]!;
  const serif = {fontFamily:"Georgia, 'Times New Roman', serif", fontWeight:600, lineHeight:1.15} as const;
  const cardStyle = {background:"#fffcf7",color:"#2e241f",border:"1px solid #d9cbbf",borderRadius:"1.05rem",padding:"clamp(1rem, 2.8vw, 1.6rem)"} as const;
  return (
    <>
      <Section id="ders" eyebrow="The AskDoGood framework · FREDS" title="Where do you want to begin?">
        <p className="adg-lead">Explore five connected pillars and choose anything you want to try this week. One step is enough.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 17rem),1fr))",gap:"1rem",alignItems:"start"}}>
          <div style={{...cardStyle,display:"grid",gap:".5rem"}} aria-label="Choose a FREDS pillar">
            {foundationSteps.map((p,index) => <button key={p.key} type="button" aria-pressed={active===index} onClick={()=>setActive(index)} style={{display:"grid",gridTemplateColumns:"2rem 1fr",alignItems:"center",gap:".55rem",textAlign:"left",minHeight:"56px",padding:".65rem",borderRadius:".65rem",border:active===index?"2px solid #244b3a":"1px solid #d9cbbf",background:active===index?"#e3ede4":"#fffcf7",color:"#2e241f",cursor:"pointer"}}>
              <span style={{...serif,fontSize:"1.6rem",color:"#963b31"}}>{p.key}</span><span><strong>{p.name}</strong><small style={{display:"block",color:"#584942"}}>{checked.filter(id=>id.startsWith(p.key)).length} of 3 chosen</small></span>
            </button>)}
          </div>
          <div style={{...cardStyle,background:active===3||active===4?"#fff7f4":"#f5f9f3",borderColor:"#aebfac"}}>
            <p className="adg-eyebrow" style={{color:"#963b31"}}>{pillar.key} · {pillar.name}</p>
            <h3 style={{...serif,fontSize:"clamp(1.65rem,3vw,2.2rem)",color:"#244b3a"}}>{pillar.title}</h3>
            <p>{pillar.copy}</p>
            <fieldset style={{border:0,padding:0,margin:"1rem 0",minWidth:0}}>
              <legend style={{fontWeight:750,marginBottom:".5rem"}}>Choose your next small steps</legend>
              {pillar.choices.map((choice,i)=>{const id=pillar.key+i;return <label key={id} style={{display:"flex",alignItems:"flex-start",gap:".65rem",padding:".65rem",marginBottom:".45rem",border:"1px solid #d9cbbf",borderRadius:".6rem",minHeight:"48px",background:checked.includes(id)?"#e3ede4":"#fffcf7",cursor:"pointer"}}><input type="checkbox" checked={checked.includes(id)} onChange={e=>setChecked(old=>e.target.checked?[...old,id]:old.filter(x=>x!==id))} style={{accentColor:"#244b3a",width:"1.1rem",height:"1.1rem",flexShrink:0,marginTop:".2rem"}}/>{choice}</label>})}
            </fieldset>
            <Action href={pillar.href}>{pillar.link}</Action>
            <p aria-live="polite" style={{fontSize:".9rem",marginTop:"1rem"}}>{checked.length} of 15 steps chosen across FREDS</p>
            <progress aria-label="Total FREDS steps chosen" max={15} value={checked.length} style={{width:"100%",accentColor:"#244b3a"}}/>
            <div className="adg-actions"><button type="button" className="adg-button adg-button-secondary" onClick={()=>setChecked([])}>Clear my choices</button><Action href="/services#wellness-planner" secondary>Build my weekly plan</Action></div>
            <p className="adg-small">No account needed. Choices are not sent or saved and clear when you leave.</p>
          </div>
        </div>
      </Section>
      <Section id="family-foundation" eyebrow="Put Foundation into practice" title="Heal. Restructure. Rebuild.">
        <div className="adg-grid adg-grid-three">
          {[
            ["Heal what keeps repeating.","Name a pattern you do not want to pass down. Decide what is yours to own and what kind of support would help you do something different."],
            ["Restructure the everyday.","When it is safe, make a clear plan for who handles one routine. Ask what the children need to be able to count on and keep the agreement simple."],
            ["Rebuild through follow-through.","Keep one promise your family can see: a weekly meal, a check-in with the children, or showing up when you said you would. Review what worked next week."]
          ].map(([title,copy])=><article key={title} style={cardStyle}><h3 style={{...serif,color:"#244b3a"}}>{title}</h3><p>{copy}</p></article>)}
        </div>
        <p style={{padding:"1rem",background:"#f6e3df",color:"#2e241f",borderLeft:"4px solid #963b31",marginTop:"1rem"}}><strong>Safety first.</strong> Rebuilding does not mean returning to an unsafe relationship. Start with a trusted support person instead. FREDS is practical education, not medical advice or relationship treatment.</p>
        <div className="adg-actions"><Action href="/community">Find community resources</Action><Action href="/support/career" secondary>Build career and family stability</Action></div>
      </Section>
    </>
  );
}

export default function Home() {
  const [entry, setEntry] = useState<{ pathway?: Pathway; version: number }>({ version: 0 });
  useEffect(() => {
    function revealSection() {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;
      let parent = target.parentElement;
      while (parent) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
        parent = parent.parentElement;
      }
      if (hash === "find-your-next-step") { const detail = target.querySelector("details"); if (detail) detail.open = true; }
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    revealSection(); window.addEventListener("hashchange", revealSection);
    return () => window.removeEventListener("hashchange", revealSection);
  }, []);
  function startPath(title: string) {
    const pathway = pathways.find(p => p.title === title);
    setEntry(previous => ({ pathway, version: previous.version + 1 }));
  }
  return (
    <div className="adg-page">
      <section className="adg-intro" style={{background:"#faf5ef",color:"#2e241f"}}>
        <div className="container" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 21rem),1fr))",gap:"clamp(1rem,4vw,3rem)",alignItems:"center",paddingBlock:"clamp(1.5rem,5vw,3.5rem)"}}>
          <div>
            <p className="adg-eyebrow" style={{color:"#963b31"}}>AskDoGood · Prince George’s County &amp; DC</p>
            <h1 style={{fontFamily:"Georgia, 'Times New Roman', serif",fontWeight:600,fontSize:"clamp(2.65rem,6vw,5rem)",lineHeight:1.05,letterSpacing:"-.035em",color:"#244b3a",maxWidth:"14ch"}}>Good habits.<br/>Stronger homes.</h1>
            <p className="adg-lead" style={{maxWidth:"48ch",color:"#584942"}}>Practical wellness, affordable living and stronger families. Build what you want to pass down.</p>
            <div className="adg-actions"><Action href="#ders">Choose a first step</Action></div>
          </div>
          <aside style={{background:"#e3ede4",color:"#2e241f",padding:"clamp(1.15rem,3vw,2rem)",border:"1px solid #b6c7b8",borderRadius:"1.1rem"}}>
            <p className="adg-eyebrow" style={{color:"#963b31"}}>F is for Foundation</p>
            <h2 style={{fontFamily:"Georgia, 'Times New Roman', serif",fontWeight:600,fontSize:"clamp(1.7rem,4vw,2.5rem)",lineHeight:1.15,color:"#244b3a"}}>Heal. Restructure. Rebuild.</h2>
            <p>Rest, Exercise, Diet and Spirituality strengthen our foundation. We believe in rebuilding safe, healthy two-parent households through trust, shared responsibilities and showing up for our children. Single parents, co-parents and caregivers belong here, too.</p>
            <a className="adg-text-link" href="#family-foundation">Explore our foundation</a>
          </aside>
        </div>
      </section>

      <BookTeaser />
      <FoundationExperience />

      <Section id="welcome-pathways" eyebrow="Clarity over overwhelm" title="Explore AskDoGood">
        <p className="adg-lead">Find what matters to you today.</p>
        <div className="adg-grid adg-grid-two">
          {[
            { title: "Care & Wellness", background: "#E3EDE6", ink: "#244232", text: "Practical health resources, rest and everyday routines.", href: "/services", action: "Explore care and wellness", question: "Work, Health & Sustainable Routines", questionLabel: "Help me balance work and wellness" },
            { title: "Food & Nutrition", background: "#F4EAD8", ink: "#261B15", text: "Affordable meals, pantry ideas and gardening.", href: "/recipes/planner", action: "Explore the kitchen", question: "Food, Work & Household Budgets", questionLabel: "Plan meals around my schedule" },
            { title: "Family & Community", background: "#F7E4E1", ink: "#73271E", text: "Healthy relationships, local resources and family support.", href: "/community", action: "Explore community", question: "Family Stability, Skills & Opportunity", questionLabel: "Connect family goals and career growth" },
            { title: "Career & Development", background: "#F3EBE2", ink: "#3B3028", text: "Career readiness, new skills and lifelong learning.", href: "/support/career", action: "Explore career development", question: "Career Progression, Success & Development", questionLabel: "Help me find my career next step" },
          ].map(door => <article className="adg-card" key={door.title} style={{background:door.background,color:door.ink}}>
            <h3 style={{color:door.ink}}>{door.title}</h3><p style={{color:door.ink}}>{door.text}</p>
            <div className="adg-actions"><Action href={door.href} secondary>{door.action}</Action><a className="adg-text-link" href="#find-your-next-step" onClick={() => startPath(door.question)}>{door.questionLabel}</a></div>
          </article>)}
        </div>
        <div className="adg-actions"><Action href="#find-your-next-step">Help me find my next step</Action></div>
      </Section>


      <Section id="find-your-next-step" tone title="Need help choosing?">
        <details open={entry.version > 0 || undefined} style={{padding:"1rem",border:"1px solid #d9cbbf",borderRadius:".75rem",background:"#fffcf7"}}>
          <summary style={{cursor:"pointer",fontWeight:700,color:"#244b3a"}}>Find my next step — three quick questions</summary>
          <div style={{marginTop:"1rem"}}><WellnessQuiz key={entry.version} initialPathway={entry.pathway} /></div>
        </details>
      </Section>

      <Section id="discover" eyebrow="Live better. Grow together." title="Find something good today">
        <p className="adg-lead">Come for a little inspiration, stay for something useful. Explore at your own pace, share a discovery with a friend, and come back for a fresh daily mix.</p>
        <div className="adg-grid adg-grid-three">
          {[
            ["Culture Corner", "Music, memories and a little friendly trivia. Discover something you can share across generations.", "/play-grow?track=music", "Play a music quiz", "/assets/img/blog/assigned/from-the-streets-to-the-mainstream-how-hip-hop-dominates-pop-culture-today.webp", "Hip-hop music and pop culture"],
            ["The DoGood Kitchen", "Make something good with what you already have. Explore pantry ideas and practical meal planning.", "/recipes/planner", "Explore the kitchen", "/images/personal/food/rosee-home-meal.webp", "A home-cooked meal"],
            ["Outside with DoGood", "Make room for movement and fresh air, at a pace that works for you.", "/keep-moving", "Find movement ideas", "/images/personal/rosee-garden-2026.webp", "Outdoor garden and fresh air"],
            ["Seasons of Growth", "Make a little space for reflection, encouragement and everyday peace.", "/pockets-of-peace", "Take a moment", "/images/personal/a-moment-with-dogood.webp", "A moment of reflection"],
            ["The Neighborhood Exchange", "Discover community resources and ways to connect with your neighbors.", "/community", "Explore community", "/images/community/st-luke-connections.webp", "Community connections"],
            ["Daily Play & Grow", "Try a rotating quiz, word puzzle or surprise reflection. No account needed.", "/play-grow", "Try today's activities", "/images/community/family-together.webp", "Family time together"],
          ].map(([title, description, href, label, image, alt]) => (
            <article className="adg-card" key={title} style={{padding:0, overflow:"hidden", display:"flex", flexDirection:"column"}}>
              <img src={image} alt={alt} loading="lazy" decoding="async" style={{width:"100%", aspectRatio:"16 / 10", objectFit:"cover", display:"block"}} />
              <div style={{padding:"1.25rem", display:"flex", flexDirection:"column", flex:1}}><h3>{title}</h3><p style={{flex:1}}>{description}</p><div style={{marginTop:"auto"}}><Action href={href} secondary>{label}</Action></div></div>
            </article>
          ))}
        </div>
        <div className="adg-actions"><Action href="/contact?topic=Community%20discovery">Share a local discovery or suggest a topic</Action></div>
      </Section>

      <details style={{borderTop:"1px solid #d9cbbf",paddingBlock:"1rem"}}><summary className="container" style={{cursor:"pointer",fontWeight:700,color:"#244b3a",paddingBlock:".75rem"}}>Community care, food assistance and featured resources</summary>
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



      </details>

      <details style={{borderTop:"1px solid #d9cbbf",paddingBlock:"1rem"}}><summary className="container" style={{cursor:"pointer",fontWeight:700,color:"#244b3a",paddingBlock:".75rem"}}>All wellness guides and tools</summary>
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

      <details style={{borderTop:"1px solid #d9cbbf",paddingBlock:"1rem"}}><summary className="container" style={{cursor:"pointer",fontWeight:700,color:"#244b3a",paddingBlock:".75rem"}}>Meet DoGood and explore our community work</summary>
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
            <figure className="my-5"><img className="adg-photo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Columbia_Heights_14th_Street.JPG/1280px-Columbia_Heights_14th_Street.JPG" alt="Looking north along 14th Street NW in Columbia Heights, Washington, DC" loading="lazy"/><figcaption className="adg-small">14th Street NW, Columbia Heights, 2008. Photo by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Columbia_Heights_14th_Street.JPG">AgnosticPreachersKid</a> · <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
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
