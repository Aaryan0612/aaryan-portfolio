import { Suspense, lazy, useState } from "react";
import IntroExperienceSection from "./sections/IntroExperienceSection";

const AppShell = lazy(() => import("./components/navigation/AppShell"));

export default function App() {
  const [portfolioUnlocked, setPortfolioUnlocked] = useState(false);

  function handleRevealChange(isUnlocked) {
    if (!isUnlocked) {
      return;
    }

    setPortfolioUnlocked(true);
  }

  return (
    <>
      <IntroExperienceSection onRevealChange={handleRevealChange} />
      {portfolioUnlocked ? (
        <Suspense fallback={null}>
          <AppShell showChrome />
        </Suspense>
      ) : null}
    </>
  );
}
