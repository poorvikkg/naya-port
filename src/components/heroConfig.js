const publicPath = import.meta.env.BASE_URL;

export const HERO_CONFIG = {
  name: "POORVIK",
  loaderName: "POORVIK KUTHYALA",
  composite: `${publicPath}images/com.png`,
  compositeWebp: `${publicPath}images/com.webp`,
  mobileComposite: `${publicPath}images/mobile.png`,
  mobileCompositeWebp: `${publicPath}images/mobile.webp`,
  animation: {
    fadeDuration: 1.5,
    zoomDuration: 12,
    endScale: 1.02,
    loaderExpandDuration: 1500,
    loaderEase: "cubic-bezier(0.65,0,0.35,1)",
    parallaxDistance: 9,
    parallaxSpring: { stiffness: 48, damping: 24, mass: 0.8 },
  },
};
