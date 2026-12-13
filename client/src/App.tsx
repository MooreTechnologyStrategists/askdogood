import HealthStories, { HealthCategory } from "@/pages/HealthStories";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import { lazy, Suspense, useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookTeaser from "./components/BookTeaser";
import { ThemeProvider } from "./contexts/ThemeContext";
import ClinicalRecipesApp from "./components/ClinicalRecipesApp";
import DashboardLayout from "@/components/DashboardLayout";

// Lead Magnet Pages

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import GoogleAnalytics from "./components/GoogleAnalytics";
import RouteSeo from "./components/RouteSeo";
import Chatbot from "./components/Chatbot";
import { opinions } from "@/content/opinions";
import { GA_MEASUREMENT_ID } from "./config/analytics";
import { CLINICAL_RECIPE_APP_URL } from "./config/clinicalRecipes";

const WellnessServices = lazy(() => import("@/pages/WellnessServices"));
const MyToolkit = lazy(() => import("@/pages/MyToolkit"));
const PlayGrow = lazy(() => import("@/pages/PlayGrow"));
const HealthStory = lazy(() => import("@/pages/HealthStory"));
const Community = lazy(() => import("@/pages/Community"));
const PantryKitchen = lazy(() => import("@/pages/PantryKitchen"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const SupportTopic = lazy(() => import("./pages/SupportTopic"));
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const RelationshipKeeper = lazy(() => import("./pages/RelationshipKeeper"));
const Rewards = lazy(() => import("./pages/Rewards"));
const Challenges = lazy(() => import("./pages/Challenges"));
const MealPrep = lazy(() => import("./pages/MealPrep"));
const Profile = lazy(() => import("./pages/Profile"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const BlogRSS = lazy(() => import("./pages/BlogRSS"));
const Journey = lazy(() => import("./pages/Journey"));
const Contact = lazy(() => import("./pages/Contact"));
const ClinicalRecipesPageComponent = lazy(() => import("./pages/ClinicalRecipesPage"));
const LabelScanner = lazy(() => import("./pages/LabelScanner"));
const Shop = lazy(() => import("./pages/Shop"));
const OneCart = lazy(() => import("./pages/OneCart"));
const InTheWorks = lazy(() => import("./pages/InTheWorks"));
const Cookbook = lazy(() => import("./pages/Cookbook"));
const Interests = lazy(() => import("./pages/Interests"));
const ThyroidCourse = lazy(() => import("./pages/ThyroidCourse"));
const ThyroidMasteryCourse = lazy(() => import("./pages/products/ThyroidMasteryCourse"));
const NoFluff = lazy(() => import("./pages/NoFluff"));
const Resources = lazy(() => import("./pages/Resources"));
const ResourcesStart = lazy(() => import("./pages/ResourcesStart"));
const ResourcesLibrary = lazy(() => import("./pages/ResourcesLibrary"));
const Garden = lazy(() => import("@/pages/Garden"));
const PocketsOfPeace = lazy(() => import("@/pages/PocketsOfPeace"));
const GardenSeasonPost = lazy(() => import("@/pages/GardenSeasonPost"));
const KeepMoving = lazy(() => import("@/pages/KeepMoving"));
const RoastedVegetablesTrio = lazy(() => import("@/pages/recipes/RoastedVegetablesTrio"));
const QuinoaRiceMedley = lazy(() => import("@/pages/recipes/QuinoaRiceMedley"));
const PurpleCabbageBroccoliSlaw = lazy(() => import("@/pages/recipes/PurpleCabbageBroccoliSlaw"));
const DoGoodLentilBurgers = lazy(() => import("@/pages/recipes/DoGoodLentilBurgers"));
const ChickpeaBurgers = lazy(() => import("@/pages/recipes/ChickpeaBurgers"));
const GreenSmoothieBowl = lazy(() => import("@/pages/recipes/GreenSmoothieBowl"));
const GrowingFreshMint = lazy(() => import("@/pages/recipes/GrowingFreshMint"));
const HomemadePizza = lazy(() => import("@/pages/recipes/HomemadePizza"));
const KitchenRecipe = lazy(() => import("@/pages/recipes/KitchenRecipe"));
const MasonJarSalad = lazy(() => import("@/pages/recipes/MasonJarSalad"));
const FreeThyroidLabGuide = lazy(() => import("./pages/FreethyroidLabGuide"));
const FreeMealPlan = lazy(() => import("./pages/FreeMealPlan"));
const SymptomTracker = lazy(() => import("./pages/SymptomTracker"));
const SupplementGuide = lazy(() => import("./pages/SupplementGuide"));
const DoctorChecklist = lazy(() => import("./pages/DoctorChecklist"));
const Coaching = lazy(() => import("./pages/Coaching"));
const BehindTheScenes = lazy(() => import("./pages/BehindTheScenes"));
const InMyKitchen = lazy(() => import("./pages/InMyKitchen"));
const Signup = lazy(() => import("./pages/Signup"));
const Login = lazy(() => import("./pages/Login"));
const ShopRedirect = lazy(() => import("./pages/ShopRedirect"));
const HerbDictionary = lazy(() => import("./pages/HerbDictionary"));
const GuestContributors = lazy(() => import("./pages/GuestContributors"));
const WorkWithAskDoGood = lazy(() => import("./pages/WorkWithAskDoGood"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const ImageStudio = lazy(() => import("./pages/ImageStudio"));

function LandingRedirect() {
  useEffect(() => {
    window.location.replace("/christopher-landing.html" + window.location.search + window.location.hash);
  }, []);
  return <p><a href="/christopher-landing.html">Open AskDoGood</a></p>;
}

function PageScroll() {
  const [location] = useLocation();

  // Honor section links after the destination page has rendered.
  useEffect(() => {
    const scroll = () => {
      const id = window.location.hash.slice(1);
      let target = document.getElementById(id);
      if (!target && id) {
        try { target = document.getElementById(decodeURIComponent(id)); }
        catch { return; }
      }
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      else if (!id) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    const frame = requestAnimationFrame(scroll);
    window.addEventListener("hashchange", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scroll);
    };
  }, [location]);
  return null;
}

function Router() {
  const [location] = useLocation();

  return (
    <>
      <RouteSeo location={location} />
      <Suspense fallback={<p role="status" className="p-6">Loading AskDoGood…</p>}>
      <PageScroll />
      <Switch>
        <Route path="/services" component={WellnessServices} />
        <Route path="/my-toolkit" component={MyToolkit} />
        <Route path="/" component={LandingRedirect} />
        <Route path="/explore" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />

        {/* Auth */}
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/relationship-keeper" component={RelationshipKeeper} />
        <Route path="/profile" component={Profile} />
        <Route path="/rewards" component={Rewards} />
        <Route path="/challenges" component={Challenges} />

        {/* Content */}
        <Route path="/about" component={About} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/rss" component={BlogRSS} />
        <Route path="/feed" component={BlogRSS} />
        <Route path="/journey" component={Journey} />
        <Route path="/play-grow" component={PlayGrow} />
        <Route path="/health-stories" component={HealthStories} />
        <Route path="/health-stories/category/:categorySlug" component={HealthCategory} />
        <Route path="/health-stories/:slug" component={HealthStory} />
        <Route path="/keep-moving" component={KeepMoving} />
        <Route path="/interests" component={Interests} />
        <Route path="/garden" component={Garden} />
        <Route path="/pockets-of-peace" component={PocketsOfPeace} />
        <Route path="/no-fluff" component={NoFluff} />
        <Route path="/support/:topic" component={SupportTopic} />
        <Route path="/resources" component={Resources} />
        <Route path="/resources/start" component={ResourcesStart} />
        <Route path="/resources/library" component={ResourcesLibrary} />
        <Route path="/contact" component={Contact} />
        <Route path="/behind-the-scenes" component={BehindTheScenes} />
        <Route
          path="/behind-the-scenes/in-my-kitchen"
          component={InMyKitchen}
        />
        <Route path="/work-with-askdogood" component={WorkWithAskDoGood} />
        <Route path="/guest-contributors" component={GuestContributors} />
        <Route path="/herbs" component={HerbDictionary} />
        <Route path="/garden/:season" component={GardenSeasonPost} />

        {/* Wellness */}
        <Route path="/meal-prep" component={MealPrep} />
        <Route
          path="/clinical-recipes"
          component={ClinicalRecipesPageComponent}
        />
        <Route path="/recipes/planner" component={PantryKitchen} />
        <Route path="/whats-good-to-eat" component={PantryKitchen} />
        <Route path="/community" component={Community} />
        <Route path="/label-scanner" component={LabelScanner} />

        {/* Recipe Pages */}
        <Route
          path="/recipe/roasted-vegetables-trio"
          component={RoastedVegetablesTrio}
        />
        <Route path="/recipe/quinoa-rice-medley" component={QuinoaRiceMedley} />
        <Route
          path="/recipe/purple-cabbage-broccoli-slaw"
          component={PurpleCabbageBroccoliSlaw}
        />
        <Route
          path="/recipe/dogood-lentil-burgers"
          component={DoGoodLentilBurgers}
        />
        <Route path="/recipe/chickpea-burgers" component={ChickpeaBurgers} />
        <Route
          path="/recipe/green-smoothie-bowl"
          component={GreenSmoothieBowl}
        />
        <Route path="/recipe/growing-fresh-mint" component={GrowingFreshMint} />
        <Route path="/recipe/homemade-pizza" component={HomemadePizza} />
        <Route path="/recipe/mason-jar-salad" component={MasonJarSalad} />
        <Route path="/recipe/:slug" component={KitchenRecipe} />

        {/* Commerce */}
        <Route path="/shop" component={Shop} />
        <Route path="/one-cart" component={OneCart} />
        <Route path="/merch" component={Shop} />
        <Route path="/cookbook" component={Cookbook} />
        <Route path="/in-the-works" component={InTheWorks} />
        <Route
          path="/course/thyroid-health-mastery"
          component={ThyroidCourse}
        />

        {/* Product Pages with Gumroad Integration */}
        <Route
          path="/product/thyroid-mastery-course"
          component={ThyroidMasteryCourse}
        />
        <Route path="/product/:slug" component={ProductDetail} />

        {/* Lead Magnet Pages */}
        <Route path="/free-thyroid-lab-guide" component={FreeThyroidLabGuide} />
        <Route path="/free-meal-plan" component={FreeMealPlan} />
        <Route path="/symptom-tracker" component={SymptomTracker} />
        <Route path="/supplement-guide" component={SupplementGuide} />
        <Route path="/doctor-checklist" component={DoctorChecklist} />

        {/* Coaching */}
        <Route path="/coaching" component={Coaching} />
        <Route path="/image-studio" component={ImageStudio} />

        {/* Errors */}
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </>
  );
}

function App() {
  const [location] = useLocation();
  const readingOpinion = opinions.some(post => location === `/blog/${post.id}`);
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <div className="flex flex-col min-h-screen">
            <a className="adg-skip" href="#main-content">
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="flex-1 adg-site-content">
              <Router />
            </main>

            {!readingOpinion && <Chatbot />}
            <Footer />
            <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
