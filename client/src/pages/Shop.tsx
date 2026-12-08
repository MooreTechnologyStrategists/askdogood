import WellnessPaths from "@/components/WellnessPaths";
import {
  Action,
  PageIntro,
  Section,
  OfferCards,
  Reassurance,
} from "@/components/Experience";
import { catalogById, flagshipDigitalProducts } from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";

const reset = catalogById["7-day-reset"];
const resetCheckout = reset?.checkoutState === "live" &&
  reset.platform === "stripe" && /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(reset.checkoutUrl || "")
  ? reset.checkoutUrl
  : undefined;
export default function Shop() {
  return (
    <div className="adg-page">
      <PageIntro
        eyebrow="Shop AskDoGood"
        title="Eat better. Spend smarter."
        text="Try the One-Cart Dinner Plan, then explore practical guides and tools for everyday life."
      >
        <div className="adg-card mt-6 max-w-3xl p-5 sm:p-7" aria-labelledby="featured-one-cart">
          <p className="adg-eyebrow">Featured · Free first week</p>
          <h2 id="featured-one-cart" className="text-2xl font-semibold sm:text-3xl">Eat Better, Still Eat Good: The One-Cart Dinner Plan</h2>
          <p className="mt-2">Five dinners, one grocery list that scales for two or four, and a plan to turn Sunday’s cooking into Tuesday’s dinner.</p>
          <div className="adg-actions mt-4">
            <a className="adg-button" href="/one-cart" onClick={() => trackEvent("one_cart_open", {product_id: "one-cart-dinner-plan", product_brand: "askdogood"})}>Try the free week</a>
          </div>
          <p className="adg-small mt-3">No account or payment needed.</p>
        </div>
        <div className="adg-actions mt-4">
          <Action href="#offers" secondary>Browse wellness guides</Action>
          <Action href="#good-finds" secondary>Explore Good Finds</Action>
        </div>
      </PageIntro>
      <Section eyebrow="Wellness guides" title="The 7-Day Reset">
        {reset && (
          <div className="adg-card mt-6 max-w-3xl p-5 sm:p-7" aria-labelledby="featured-reset">
            <p className="adg-eyebrow">Digital guide</p>
            <h2 id="featured-reset" className="text-2xl font-semibold sm:text-3xl">{reset.name}</h2>
            <p className="mt-2">{reset.shortSummary}</p>
            <p className="mt-3"><strong>{reset.priceLabel}</strong> one-time purchase</p>
            <div className="adg-actions mt-4">
              {resetCheckout ? (
                <a className="adg-button" href={resetCheckout}
                  onClick={() => trackEvent("begin_checkout", {
                    product_id: reset.id,
                    product_brand: "askdogood",
                    currency: "USD",
                    value: Number(reset.priceLabel.replace(/[^0-9.]/g, "")) || undefined,
                    item_list_name: "Shop featured reset",
                    items: [{ item_id: reset.id, item_name: reset.name, item_brand: "AskDoGood", quantity: 1 }],
                  })}
                >Buy the 7-Day Reset for {reset.priceLabel}</a>
              ) : (
                <Action href="/product/7-day-reset">View the 7-Day Reset</Action>
              )}
              <Action href="#reset-sample" secondary>Read the free sample</Action>
            </div>
            {resetCheckout && <p className="adg-small mt-3">Secure checkout through Stripe.</p>}
          </div>
        )}
      </Section>
      <Section id="reset-sample" eyebrow="Read before you buy" title="A free daily reflection sample">
        <article className="adg-card max-w-3xl p-5 sm:p-7" aria-labelledby="reset-reflection">
          <p className="adg-small">Excerpt from AskDoGood’s free 7-Day Health Reset. This sample is separate from the paid guide.</p>
          <h3 id="reset-reflection" className="mt-3 text-xl font-semibold">Daily Reflection</h3>
          <ul className="adg-list mt-3">
            <li>What gave me energy today?</li>
            <li>What drained me today?</li>
            <li>What did I eat that helped?</li>
            <li>What is one thing I can repeat tomorrow?</li>
          </ul>
          <p className="adg-small mt-3">For educational use only, not medical advice.</p>
          <div className="adg-actions mt-4">
            <Action href="/product/7-day-reset" secondary>See what’s in the paid 7-Day Reset</Action>
          </div>
        </article>
      </Section>
      <Section id="offers" title="Care. Food. Your everyday routine.">
        <WellnessPaths />
        <Reassurance />
      </Section>
      <Section
        eyebrow="Explore a specific topic"
        title="More wellness guides & tools."
      >
        <p>
          Choose a resource for food planning, health education, or appointment
          preparation.
        </p>
        <details className="adg-card adg-details">
          <summary>Browse the additional digital resources</summary>
          <OfferCards
            ids={flagshipDigitalProducts
              .filter(p => p.id !== "7-day-reset")
              .map(p => p.id)}
          />
        </details>
      </Section>
      <Section id="good-finds" eyebrow="The Good Finds Collection" title="Live better. Spend smarter.">
        <p>Practical shopping guides for everyday life. Start with what you already own; these are optional ideas, not required purchases.</p>
        <p>Partner links are not active in this collection yet. When they become available, we will clearly identify links that may earn us a commission.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">The Good Kitchen</h3><p className="mt-2">Meal-prep containers, food scales, cutting boards and air fryers. Start with what you already own.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/free-meal-plan">Start with our free meal plan</a><a className="adg-button adg-button-secondary" href="/downloads/budget-grocery-meal-prep.html">Get the budget grocery checklist</a><a className="adg-button" href="/product/21-day-plant-based-reset">Explore the 21-Day Plant-Based Reset</a></div></article>
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">The Good Move</h3><p className="mt-2">Walking shoes, resistance bands and exercise mats. Choose equipment that fits your mobility and budget.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/keep-moving">Find ways to move</a><a className="adg-button" href="/product/7-day-reset">Explore the 7-Day Reset</a></div></article>
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">The Good Reset</h3><p className="mt-2">Sleep masks, comfortable bedding and a simple wind-down journal.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/services#wellness-planner">Start a free DERS plan</a><a className="adg-button" href="/product/7-day-reset">Get the 7-Day Reset</a></div></article>
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">The Good Soul</h3><p className="mt-2">Gratitude journals, devotionals and books for reflection.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/pockets-of-peace">Find a pocket of peace</a><a className="adg-button" href="/product/dogood-wellness-circle">Explore the wellness membership</a></div></article>
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">The Good Garden</h3><p className="mt-2">Planters, hand tools, watering cans and seed-starting supplies.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/garden">Explore the garden</a><a className="adg-button" href="/product/garden-to-table-wellness-bundle">See the Garden to Table bundle</a></div></article>
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">The Wellness Corner</h3><p className="mt-2">Appointment notebooks and validated upper-arm blood pressure monitors; check with your care team about fit.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/doctor-checklist">Get the appointment checklist</a><a className="adg-button" href="/product/black-womens-health-advocacy-toolkit">Explore the advocacy toolkit</a></div></article>
          <article className="adg-card p-5"><h3 className="text-xl font-semibold">Beauty & Self-Care</h3><p className="mt-2">Satin bonnets, gentle detangling tools and everyday accessories.</p><div className="adg-actions mt-4"><a className="adg-button adg-button-secondary" href="/journey">Read our story</a><a className="adg-button" href="/product/dogood-wellness-circle">Explore the wellness membership</a></div></article>
        </div>
        <div className="adg-actions"><Action href="/resources">Explore free wellness resources</Action><Action href="#stay-connected" secondary>Join the free newsletter</Action></div><p className="adg-small">For organizations: <Action href="/work-with-askdogood" secondary>Explore community workshops</Action></p>
      </Section>
      <Section
        tone
        eyebrow="For groups and organizations"
        title="Looking for a workshop?"
      >
        <p>
          Explore practical community programming. Scope, availability, and
          price are agreed before booking.
        </p>
        <div className="adg-actions">
          <Action href="/work-with-askdogood">See workshop options</Action>
        </div>
      </Section>
    </div>
  );
}
