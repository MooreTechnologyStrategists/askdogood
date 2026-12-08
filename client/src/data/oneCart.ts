export type Size = 2 | 4;
export type Protein = "chicken" | "beans";
type Ingredient = [name: string, amount: number, unit: string, aisle: string];
export type Dinner = {day: string; name: string; time: string; items: Ingredient[]; steps: string[]; next: string};
const produce = "Produce", pantry = "Pantry", cold = "Meat & eggs", frozen = "Frozen";
const chicken: Ingredient = ["Boneless chicken thighs", 2, "lb", cold];
const pintos = (n: number): Ingredient => ["No-salt-added pinto beans", n, "15-oz can", pantry];
const cabbage = (n: number): Ingredient => ["Shredded cabbage or slaw mix", n, "oz", produce];
const potato: Ingredient = ["Gold potatoes", 1.5, "lb", produce];
const collards = (n: number): Ingredient => ["Chopped frozen collards", n, "oz", frozen];
const rice: Ingredient = ["Plain microwave brown rice", 1, "8.8-oz pouch", pantry];
const oil = (n: number): Ingredient => ["Olive oil", n, "tbsp", pantry];
const paprika = (n: number): Ingredient => ["Smoked paprika", n, "tsp", pantry];
const garlic = (n: number): Ingredient => ["Garlic powder", n, "tsp", pantry];
const vinegar = (n: number): Ingredient => ["Apple cider vinegar", n, "tbsp", pantry];
const mustard = (n: number): Ingredient => ["Yellow or Dijon mustard", n, "tbsp", pantry];
export function dinners(protein: Protein): Dinner[] {
  const isChicken = protein === "chicken";
  return [
    {day:"Sunday",name:isChicken?"Lemon-mustard chicken, crispy potatoes & tangy slaw":"Lemon-mustard pintos, crispy potatoes & tangy slaw",time:isChicken?"40–45 min":"35–40 min",
      items:[isChicken?chicken:pintos(2),potato,cabbage(6),["Lemon",1,"",produce],mustard(2),oil(3),paprika(1),garlic(1),vinegar(1)],
      steps:["Heat oven to 425°F. Cube the potatoes. Toss with half the oil and paprika; roast on a sheet pan for about 30 minutes, turning halfway, until browned and tender.",
        (isChicken?"Mix half the mustard with the lemon juice, garlic powder and half of the remaining oil. Coat the chicken, then roast it on a separate pan until the thickest piece reaches 165°F, about 22–28 minutes.":"Mix half the mustard with lemon juice and garlic powder. Drain and rinse the beans, then warm with the mixture and half of the remaining oil for 5–7 minutes."),
        "Toss cabbage with the remaining mustard and oil, plus the vinegar. Serve half the potatoes and half the main with the slaw."],
      next:"Pack half the main in a shallow container and refrigerate promptly for Tuesday. Freeze half the cooked potatoes promptly for Thursday."},
    {day:"Monday",name:"Smoky pinto beans, collards & brown rice",time:"20 min",
      items:[pintos(1),collards(8),rice,oil(1),paprika(1),garlic(.5),vinegar(1)],
      steps:["Warm the oil with paprika and garlic powder for 30 seconds. Add drained, rinsed beans and a splash of water. Simmer about 7 minutes.",
        "Cook collards according to the package; finish with vinegar. Heat rice according to the package and divide between bowls. Top with beans and greens."],
      next:"The remaining frozen collards go into Thursday’s hash. Take out only what you need tonight."},
    {day:"Tuesday",name:isChicken?"Smoky chicken-and-pinto bowls":"Double-pinto smoky bowls",time:"15–20 min",
      items:[pintos(1),rice,cabbage(4),oil(1),paprika(1),vinegar(1)],
      steps:["Warm the drained, rinsed beans in oil with paprika and a splash of water. Stir in Sunday’s reserved main and reheat it to 165°F.",
        "Heat rice according to the pouch. Toss cabbage with vinegar. Build bowls with rice, the warmed main and the crisp cabbage."],
      next:"Use the rest of the shredded cabbage in Wednesday’s skillet."},
    {day:"Wednesday",name:"Peppery cabbage & egg rice skillet",time:"20 min",
      items:[cabbage(6),["Eggs",4,"",cold],rice,oil(1),garlic(.5),["Black pepper",.25,"tsp",pantry],vinegar(1)],
      steps:["Heat oil in a large skillet. Cook cabbage with pepper and garlic powder until tender-crisp, about 5 minutes. Stir in the rice and cook until hot.",
        "Push the rice aside and scramble the eggs until set. Stir together and cook until the egg mixture reaches 160°F. Finish with a splash of vinegar."],
      next:"Move the frozen roast potatoes to the refrigerator tonight so they’re ready to crisp up tomorrow."},
    {day:"Thursday",name:"Crispy potato, smoky pinto & collard hash",time:"20–25 min",
      items:[pintos(1),collards(8),oil(1),paprika(1),garlic(.5),mustard(1),vinegar(1)],
      steps:["Heat the oil in a skillet. Add the thawed potatoes from Sunday in one layer; brown them, turning once.",
        "Cook the collards according to the package. Add them to the skillet with the drained, rinsed beans, paprika and garlic powder; heat through to 165°F. Stir the mustard and vinegar together and toss through just before serving."],
      next:"Use any remaining dry seasonings and vinegar for your next cart; they don't need to be repurchased."},
  ];
}
export function grocery(menu: Dinner[], size: Size): Ingredient[] {
  const items = new Map<string, Ingredient>();
  for (const dinner of menu) for (const [name, amount, unit, aisle] of dinner.items) {
    items.set(name, [name, (items.get(name)?.[1] ?? 0) + amount * size / 2, unit, aisle]);
  }
  return [...items.values()];
}
export function quantity(amount: number, unit: string) {
  return `${amount}${unit ? ` ${unit}${amount > 1 && / (can|pouch)$/.test(unit) ? "s" : ""}` : ""}`;
}
