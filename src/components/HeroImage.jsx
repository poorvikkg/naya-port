import { HERO_CONFIG } from "./heroConfig";

export default function HeroImage({ className, imageClassName, fetchPriority }) {
  return (
    <picture className={className}>
      <source
        media="(max-width: 700px)"
        type="image/webp"
        srcSet={HERO_CONFIG.mobileCompositeWebp}
      />
      <source
        media="(max-width: 700px)"
        srcSet={HERO_CONFIG.mobileComposite}
      />
      <source type="image/webp" srcSet={HERO_CONFIG.compositeWebp} />
      <img
        src={HERO_CONFIG.composite}
        alt=""
        decoding="async"
        fetchPriority={fetchPriority}
        className={imageClassName}
      />
    </picture>
  );
}
