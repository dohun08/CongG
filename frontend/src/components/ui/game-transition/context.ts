import { createContext } from "react";

type TransitionOptions = {
  state?: unknown;
  replace?: boolean;
};

type GameTransitionContextValue = {
  transitionTo: (to: string, options?: TransitionOptions) => void;
};

export const GameTransitionContext = createContext<GameTransitionContextValue>({
  transitionTo: () => {},
});
