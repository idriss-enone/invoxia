import { useEffect, useState } from "react";

export function useMediaQuery(query, defaultState = false) {
    const [matches, setMatches] = useState(() =>
        typeof window === "undefined"
            ? defaultState
            : window.matchMedia(query).matches 
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(query);

        const onChange = (event) => setMatches(event.matches);
        mediaQuery.addEventListener("change", onChange);
        return () => mediaQuery.removeEventListener("change", onChange);
    }, [query]);

    return matches;
}

export function useReducedMotion(defaultState = false) {
    return useMediaQuery("(prefers-reduced-motion: reduce)", defaultState);
}

export function usePreferredDark(defaultState = false) {
  return useMediaQuery("(prefers-color-scheme: dark)", defaultState);
}