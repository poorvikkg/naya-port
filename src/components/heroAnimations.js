export function getParallaxOffset(event, distance) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

  return {
    x: horizontal * distance * -1,
    y: vertical * distance * -1,
  };
}
