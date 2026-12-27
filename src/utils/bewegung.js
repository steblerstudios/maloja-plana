// Will die Person weniger Bewegung? Zwei Wege: der Schalter in der App (main.jsx setzt data-reduce-motion) oder
// die Einstellung im System. CSS beachtet beide (tokens.css); ein scrollIntoView mit behavior 'smooth' übergeht sie.
export const bewegungRuhig = () => {
  try {
    if (document.documentElement.dataset.reduceMotion === '1') return true;
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch { return false; }
};

// `behavior` für scrollIntoView.
export const sprungArt = () => (bewegungRuhig() ? 'auto' : 'smooth');
