import WellnessServices from "@/pages/WellnessServices";
import MyToolkit from "@/pages/MyToolkit";
import PlayGrow from "@/pages/PlayGrow";
import HealthStories, { HealthCategory } from "@/pages/HealthStories";
import HealthStory from "@/pages/HealthStory";
import Community from "@/pages/Community";
import PantryKitchen from "@/pages/PantryKitchen";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookTeaser from "./components/BookTeaser";
import { ThemeProvider } from "./contexts/ThemeContext";
import SupportTopic from "./pages/SupportTopic";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import RelationshipKeeper from "./pages/RelationshipKeeper";
import Rewards from "./pages/Rewards";
import Challenges from "./pages/Challenges";
import MealPrep from "./pages/MealPrep";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import BlogRSS from "./pages/BlogRSS";
import Journey from "./pages/Journey";
import Contact from "./pages/Contact";
import ClinicalRecipesApp from "./components/ClinicalRecipesApp";
import ClinicalRecipesPageComponent from "./pages/ClinicalRecipesPage";
import LabelScanner from "./pages/LabelScanner";
import Shop from "./pages/Shop";
import OneCart from "./pages/OneCart";
import InTheWorks from "./pages/InTheWorks";
import Cookbook from "./pages/Cookbook";
import Interests from "./pages/Interests";
import ThyroidCourse from "./pages/ThyroidCourse";
import ThyroidMasteryCourse from "./pages/products/ThyroidMasteryCourse";
import NoFluff from "./pages/NoFluff";
import Resources from "./pages/Resources";
import ResourcesStart from "./pages/ResourcesStart";
import ResourcesLibrary from "./pages/ResourcesLibrary";
import DashboardLayout from "@/components/DashboardLayout";
import Garden from "@/pages/Garden";
import PocketsOfPeace from "@/pages/PocketsOfPeace";
import GardenSeasonPost from "@/pages/GardenSeasonPost";
import KeepMoving from "@/pages/KeepMoving";
import RoastedVegetablesTrio from "@/pages/recipes/RoastedVegetablesTrio";
import QuinoaRiceMedley from "@/pages/recipes/QuinoaRiceMedley";
import PurpleCabbageBroccoliSlaw from "@/pages/recipes/PurpleCabbageBroccoliSlaw";
import DoGoodLentilBurgers from "@/pages/recipes/DoGoodLentilBurgers";
import ChickpeaBurgers from "@/pages/recipes/ChickpeaBurgers";
import GreenSmoothieBowl from "@/pages/recipes/GreenSmoothieBowl";
import GrowingFreshMint from "@/pages/recipes/GrowingFreshMint";
import HomemadePizza from "@/pages/recipes/HomemadePizza";
import KitchenRecipe from "@/pages/recipes/KitchenRecipe";
import MasonJarSalad from "@/pages/recipes/MasonJarSalad";

// Lead Magnet Pages
import FreeThyroidLabGuide from "./pages/FreethyroidLabGuide";
import FreeMealPlan from "./pages/FreeMealPlan";
import SymptomTracker from "./pages/SymptomTracker";
import SupplementGuide from "./pages/SupplementGuide";
import DoctorChecklist from "./pages/DoctorChecklist";
import Coaching from "./pages/Coaching";
import BehindTheScenes from "./pages/BehindTheScenes";
import InMyKitchen from "./pages/InMyKitchen";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import GoogleAnalytics from "./components/GoogleAnalytics";
import RouteSeo from "./components/RouteSeo";
import Chatbot from "./components/Chatbot";
import { opinions } from "@/content/opinions";
import { GA_MEASUREMENT_ID } from "./config/analytics";
import { CLINICAL_RECIPE_APP_URL } from "./config/clinicalRecipes";
import ShopRedirect from "./pages/ShopRedirect";
import HerbDictionary from "./pages/HerbDictionary";
import GuestContributors from "./pages/GuestContributors";
import WorkWithAskDoGood from "./pages/WorkWithAskDoGood";
import ProductDetail from "./pages/ProductDetail";
import ImageStudio from "./pages/ImageStudio";

// Clinical Recipe System page - using standalone component from pages folder

function LandingRedirect() {
  useEffect(() => {
    window.location.replace("/christopher-landing.html" + window.location.search + window.location.hash);
  }, []);
  return <p><a href="/christopher-landing.html">Open AskDoGood</a></p>;
}

function Router() {
  const [location] = useLocation();

  // Honor section links after the destination page has rendered.
  useEffect(() => {
    const scroll = () => {
      const id = window.location.hash.slice(1);
      const target = id ? document.getElementById(decodeURIComponent(id)) : null;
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

  return (
    <>
      <RouteSeo location={location} />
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
          {window.location.pathname !== "/my-toolkit" && <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />}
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
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
