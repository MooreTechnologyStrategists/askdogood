import { useEffect, useState } from "react";
import { Action, PageIntro, Section } from "@/components/Experience";
import { dinners, grocery, quantity, type Protein, type Size } from "@/data/oneCart";
import { trackEvent } from "@/lib/analytics";

const storageKey = "adg-one-cart-v1";
const blank = {size: 2 as Size, protein: "chicken" as Protein, budget: "", owned: {} as Record<string, boolean>, prices: {} as Record<string, string>, voted: false};
function restore(): typeof blank {
  try { return { ...blank, ...JSON.parse(localStorage.getItem(storageKey) ?? "{}") }; }
  catch { return blank; }
}
const dollars = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
const event = (name: string) => trackEvent(name, {product_id:"one-cart-dinner-plan", product_brand:"askdogood"});

export default function OneCart() {
  const [plan, setPlan] = useState(restore);
  const [feedback, setFeedback] = useState("");
  const menu = dinners(plan.protein);
  const list = grocery(menu, plan.size);
  const missing = list.filter(([name]) => !plan.owned[name]);
  const entered = missing.filter(([name]) => (plan.prices[name] ?? "") !== "");
  const total = entered.reduce((sum, [name]) => sum + Math.round(Number(plan.prices[name]) * 100), 0) / 100;
  const complete = entered.length === missing.length;
  const budget = Number(plan.budget);
  const priced = (name: string, value: string) => setPlan(p => ({...p, prices:{...p.prices, [name]:value}}));
  function resize(next: Partial<Pick<typeof blank, "size" | "protein">>) {
    setPlan(p => ({...p, ...next, prices: {}, owned: {}}));
    setFeedback("Quantities refreshed. Recheck what you have and enter prices for the new cart.");
  }
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(plan)); } catch { /* usable without storage */ }
  }, [plan]);
  function shopText() {
    return ["AskDoGood | One-Cart Dinner Plan", `Free week · Serves ${plan.size}`, "",
      ...["Produce","Meat & eggs","Frozen","Pantry"].flatMap(aisle => {
        const rows = missing.filter(item => item[3] === aisle);
        return rows.length ? [aisle, ...rows.map(([name, amount, unit]) => `[ ] ${name}: ${quantity(amount, unit)}`), ""] : [];
      }), ...(!missing.length ? ["You already have everything on the list."] : [])].join("\n");
  }
  function saveList() {
    const url = URL.createObjectURL(new Blob([shopText()], {type:"text/plain;charset=utf-8"}));
    const link = document.createElement("a");
    link.href=url; link.download="AskDoGood-One-Cart-Groceries.txt"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback("Grocery list downloaded.");
    event("one_cart_list_download");
  }
  return (
    <div className="adg-page">
      <PageIntro eyebrow="AskDoGood Kitchen · Free week" title="Eat Better, Still Eat Good." text="Five dinners. One grocery cart. A plan for what’s left.">
        <p className="mt-3 max-w-2xl">Start with lemon-mustard chicken or pintos. Stretch Sunday’s cooking into smoky Tuesday bowls and a crispy Thursday hash. Keep the flavor, skip the second grocery run.</p>
        <div className="adg-actions mt-5"><Action href="#one-cart-settings">Build my cart</Action><Action href="#one-cart-dinners" secondary>See the five dinners</Action></div>
        <p className="adg-small mt-3">Free to use. No account required.</p>
      </PageIntro>
      <Section id="one-cart-settings" eyebrow="01 · Make it yours" title="Who’s eating?">
        <div className="adg-card grid gap-5 p-5 sm:grid-cols-3 sm:p-7">
          <label className="grid gap-2 content-start font-semibold">People at the table
            <select value={plan.size} onChange={e=>resize({size:Number(e.target.value) as Size})} className="min-w-0 rounded-lg border border-stone-400 bg-white p-2 text-stone-900">
              <option value={2}>2 people</option><option value={4}>4 people</option>
            </select>
          </label>
          <label className="grid gap-2 content-start font-semibold">Sunday main
            <select value={plan.protein} onChange={e=>resize({protein:e.target.value as Protein})} className="min-w-0 rounded-lg border border-stone-400 bg-white p-2 text-stone-900">
              <option value="chicken">Lemon-mustard chicken</option><option value="beans">Lemon-mustard pintos</option>
            </select><small className="font-normal">Pintos swap in for chicken; Wednesday still uses eggs.</small>
          </label>
          <label className="grid gap-2 content-start font-semibold">Grocery budget in dollars <span className="text-sm font-normal">(optional)</span>
            <input className="min-w-0 rounded-lg border border-stone-400 bg-white p-2 text-stone-900" type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 35" value={plan.budget} onChange={e=>{if (e.target.value === "" || Number(e.target.value) >= 0) setPlan(p=>({...p,budget:e.target.value}));}} />
          </label>
        </div>
      </Section>
      <Section id="one-cart-groceries" eyebrow="02 · Shop what you need" title="One aisle at a time">
        <p>Check off anything you already have enough of. Enter prices from your store for an optional budget check. Use the total price for the packages you’ll actually buy, even if the recipe needs less.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {["Produce","Meat & eggs","Frozen","Pantry"].map(aisle => <fieldset className="adg-card min-w-0 p-4" key={aisle}>
            <legend className="px-2 text-lg font-semibold">{aisle}</legend>
            {list.filter(item=>item[3]===aisle).map(([name,amount,unit])=><div key={name} className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300/50 py-2 last:border-none">
              <label className="flex min-h-10 items-center gap-2">
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-[#27473a]" aria-label={`Already have ${name}`} checked={!!plan.owned[name]} onChange={e=>{const checked=e.target.checked;setPlan(p=>({...p,owned:{...p.owned,[name]:checked}}));}} /> 
                <span className={plan.owned[name]?"line-through":undefined}><strong>{name}</strong><br/><small>{quantity(amount,unit)}</small></span>
              </label>
              {!plan.owned[name] && <label className="flex items-center gap-1 text-sm">$ <input className="w-20 rounded-lg border border-stone-400 bg-white p-2 text-stone-900" aria-label={`Store price for ${name}`} type="number" min="0" step="0.01" inputMode="decimal" placeholder="0.00" value={plan.prices[name]??""} onChange={e=>{const value=e.target.value;if(value===""||Number(value)>=0)priced(name,value);}} /></label>}
            </div>)}
            {!list.some(item=>item[3]===aisle) && <p>Nothing to buy in this aisle.</p>}
          </fieldset>)}
        </div>
        <div className="adg-card p-5">
          <p><strong>{missing.length} {missing.length===1?"item":"items"} left to shop</strong></p>
          <p className="mt-1" aria-live="polite">{complete ? "Cart total" : `Subtotal · ${entered.length} of ${missing.length} prices entered`}: <strong>{dollars.format(total)}</strong>.
            {plan.budget !== "" && (total>budget ? ` Already ${dollars.format(total-budget)} over your target.` : complete ? ` ${dollars.format(budget-total)} left in your budget.` : " Add remaining prices to check your budget.")}</p>
          {plan.budget !== "" && total > budget && <p className="adg-small mt-2">{plan.protein === "chicken" ? "Try the pinto version and compare at your store. Changing the menu resets your list checks and prices." : "Compare store brands. The rice pouches can also be replaced with plain cooked brown rice: about 1½ cups cooked per pouch; cook a fresh batch as needed."}</p>}
          <div className="adg-actions mt-3"><button type="button" className="adg-button" onClick={saveList}>Download my grocery list</button></div>
          <p className="adg-small mt-2" role="status">{feedback || "Your checklist and prices stay in this browser."}</p>
        </div>
      </Section>
      <Section id="one-cart-dinners" eyebrow="03 · Cook once, use it twice" title="Five dinners, mapped out">
        <p>Amounts below serve {plan.size}. If you cook for four, use a second sheet pan or cook in batches instead of crowding the pan.</p>
        <div className="grid gap-3">
          {menu.map((meal,i)=><details className="adg-card adg-details p-4" key={meal.day} open={i===0?true:undefined}>
            <summary><span className="adg-eyebrow">{meal.day} · {meal.time}</span><span className="block text-lg font-semibold">{meal.name}</span></summary>
            <p className="mt-3"><strong>Pull out:</strong> {meal.items.map(([n,a,u])=>`${quantity(a*plan.size/2,u)} ${n.toLowerCase()}`).join(" · ")}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6">{meal.steps.map(step=><li key={step}>{step}</li>)}</ol>
            <p className="mt-3"><strong>Set yourself up:</strong> {meal.next}</p>
            {i === 0 && <p className="mt-2"><strong>Short on time?</strong> {plan.protein === "chicken" ? "Use enough fully cooked plain rotisserie chicken for both meals instead of raw thighs. Warm only tonight’s portion with the lemon and mustard to 165°F and chill Tuesday’s portion right away." : "Use the stovetop pinto method as written."} Microwave the cubed potatoes in a covered, vented microwave-safe dish with a splash of water until fork-tender. Cook in batches if needed, then briefly brown tonight’s portion in a hot skillet. Freeze Thursday’s portion as planned.</p>}
          </details>)}
        </div>
        <p className="adg-small">Get leftovers into shallow containers and chill within two hours (one hour above 90°F). Refrigerate at 40°F or below, use refrigerated leftovers within 3–4 days, and reheat to 165°F. <a className="underline" href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely/">USDA storage guidance</a> · <a className="underline" href="https://ask.fsis.usda.gov/article/How-do-I-reheat-leftovers-safely">USDA reheating guidance</a></p>
      </Section>
      <Section id="one-cart-four-week" eyebrow="At the table" title="Put a little go-go on while you cook.">
        <p>Chuck Brown helped shape go-go by bringing funk, soul and more together into a sound DC made its own. In 2020, DC made it the city’s official music. <a className="underline" href="https://dcyac.dc.gov/release/mayor-bowser-signs-bill-designate-go-go-music-official-music-dc">Read the DC announcement</a>.</p>
        <div className="adg-card p-5">
          <h3 className="text-xl font-semibold">Would you use four more weeks?</h3>
          <p className="mt-2">We’re considering a $19 pack with four new menus, four scaled grocery lists and more quick swaps. It isn’t for sale yet.</p>
          <div className="adg-actions mt-3"><button type="button" className="adg-button" disabled={plan.voted} onClick={()=>{event("one_cart_pack_interest");setPlan(p=>({...p,voted:true}));}}>{plan.voted ? "Thanks for weighing in" : "I’d try the $19 pack"}</button></div>
          <p className="adg-small mt-2" role="status">{plan.voted ? "No sign-up or charge." : "This is an interest check, not a pre-order."}</p>
        </div>
      </Section>
    </div>
  );
}
