import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/ui/header";
import DesktopLayout from "@/components/layout";
import { GameTransitionContext } from "@/components/ui/game-transition/context";
import GameTransitionOverlay from "@/components/ui/game-transition";
import { PageReveal } from "@/components/ui/game-transition/style";
import OnboardingPage from "@/pages/onboarding";
import CompanyPage from "@/pages/company";
import CompanyDetailPage from "@/pages/company/detail";
import CompanyCalcurationPage from "@/pages/company/calcuration";
import PlayPage from "@/pages/play";
import PlayResultPage from "@/pages/play/result";
import PlayPolicyPage from "@/pages/play/policy";
import PlayWaterPage from "@/pages/play/water";
import PlayCheckpointPage from "@/pages/play/checkpoint";
import PlaySecondPolicyPage from "@/pages/play/policy-second";
import PlayThirdPolicyPage from "@/pages/play/policy-third";
import PlayGame2IntroPage from "@/pages/play/game2/intro";
import PlayGame2Page from "@/pages/play/game2";
import PlayGame3IntroPage from "@/pages/play/game3/intro";
import PlayGame3Page from "@/pages/play/game3";

const TRANSITION_DURATION_MS = 2000;

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const hideHeader = location.pathname.startsWith("/play");

  const [overlayVisible, setOverlayVisible] = useState(false);
  const [revealKey, setRevealKey] = useState(0);
  const timerRef = useRef<number | null>(null);
  const pendingNavRef = useRef<{ to: string; state?: unknown; replace?: boolean } | null>(null);

  const transitionTo = useCallback(
    (to: string, options?: { state?: unknown; replace?: boolean }) => {
      if (timerRef.current !== null) return;
      pendingNavRef.current = { to, ...options };
      setOverlayVisible(true);
      timerRef.current = window.setTimeout(() => {
        const nav = pendingNavRef.current;
        if (nav) {
          navigate(nav.to, { state: nav.state, replace: nav.replace });
        }
        pendingNavRef.current = null;
        timerRef.current = null;
        setOverlayVisible(false);
        setRevealKey((k) => k + 1);
      }, TRANSITION_DURATION_MS);
    },
    [navigate],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <GameTransitionContext.Provider value={{ transitionTo }}>
      <DesktopLayout header={hideHeader ? undefined : <Header />}>
        <PageReveal key={revealKey}>
          <Routes>
            <Route path="/" element={<OnboardingPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/company/:companyId" element={<CompanyDetailPage />} />
            <Route path="/company/calcuration" element={<CompanyCalcurationPage />} />
            <Route path="/play" element={<PlayPage />} />
            <Route path="/play/result" element={<PlayResultPage />} />
            <Route path="/play/checkpoint" element={<PlayCheckpointPage />} />
            <Route path="/play/policy" element={<PlayPolicyPage />} />
            <Route path="/play/water" element={<PlayWaterPage />} />
            <Route path="/play/policy-2" element={<PlaySecondPolicyPage />} />
            <Route path="/play/game2/intro" element={<PlayGame2IntroPage />} />
            <Route path="/play/game2" element={<PlayGame2Page />} />
            <Route path="/play/policy-3" element={<PlayThirdPolicyPage />} />
            <Route path="/play/game3/intro" element={<PlayGame3IntroPage />} />
            <Route path="/play/game3" element={<PlayGame3Page />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageReveal>
      </DesktopLayout>
      <GameTransitionOverlay visible={overlayVisible} />
    </GameTransitionContext.Provider>
  );
}
