import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Home } from "./screens/Home";
import { LandingPage } from "./screens/LandingPage";
import { Quiz, AxisResults } from "./screens/Quiz";
import { About } from "./screens/About";
import { Privacy } from "./screens/Privacy";
import { getResultsFromUrl, getResultsById } from "./lib/shareUtils";

type AppState = "home" | "quiz" | "results" | "about" | "privacy";

const App = () => {
  const [appState, setAppState] = useState<AppState>("home");
  const [previousState, setPreviousState] = useState<AppState | null>(null);
  const [results, setResults] = useState<AxisResults | undefined>(undefined);
  const [quizMode, setQuizMode] = useState<'normal' | 'rapid'>('normal');

  useEffect(() => {
    const loadResults = async () => {
      const params = new URLSearchParams(window.location.search);
      const resultId = params.get('r');

      if (resultId) {
        const dbResults = await getResultsById(resultId);
        if (dbResults) {
          setResults(dbResults);
          setAppState("results");
          return;
        }
      }

      const urlResults = getResultsFromUrl();
      if (urlResults) {
        setResults(urlResults);
        setAppState("results");
      }
    };

    loadResults();
  }, []);

  const handleStart = (mode: 'normal' | 'rapid') => {
    setQuizMode(mode);
    setAppState("quiz");
  };

  const handleQuizComplete = (quizResults: AxisResults) => {
    setResults(quizResults);
    setAppState("results");
  };

  const navigateTo = (target: AppState) => {
    setPreviousState(appState);
    setAppState(target);
  };

  const handleNavigateToAbout = () => navigateTo("about");
  const handleNavigateToPrivacy = () => navigateTo("privacy");

  const handleNavigateToHome = () => {
    setPreviousState(null);
    setAppState("home");
  };

  const handleNavigateBack = () => {
    if (previousState) {
      setAppState(previousState);
      setPreviousState(null);
    } else {
      setAppState("home");
    }
  };

  if (appState === "home") {
    return <Home onStart={handleStart} onNavigateToAbout={handleNavigateToAbout} />;
  }

  if (appState === "quiz") {
    return <Quiz mode={quizMode} onComplete={handleQuizComplete} onNavigateToHome={handleNavigateToHome} />;
  }

  if (appState === "about") {
    return (
      <About
        onNavigateToHome={previousState === "results" ? handleNavigateBack : handleNavigateToHome}
        onNavigateToPrivacy={handleNavigateToPrivacy}
        backLabel={previousState === "results" ? "Retour aux résultats" : "Retour à l'accueil"}
      />
    );
  }

  if (appState === "privacy") {
    return <Privacy onNavigateToHome={handleNavigateToHome} onNavigateBack={handleNavigateBack} />;
  }

  return <LandingPage results={results} onNavigateToAbout={handleNavigateToAbout} onNavigateToHome={handleNavigateToHome} />;
};

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
