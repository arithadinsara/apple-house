/** Sends a small dot from a product button toward the navbar cart icon. */
export function flyToCart(source: DOMRect) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cart = document.getElementById("nav-cart");
  if (!cart) return;

  const to = cart.getBoundingClientRect();
  const startX = source.left + source.width / 2 - 8;
  const startY = source.top + source.height / 2 - 8;
  const dx = to.left + to.width / 2 - 8 - startX;
  const dy = to.top + to.height / 2 - 8 - startY;

  const dot = document.createElement("span");
  dot.setAttribute("aria-hidden", "true");
  dot.style.cssText = [
    "position:fixed",
    "z-index:80",
    `left:${startX}px`,
    `top:${startY}px`,
    "width:16px",
    "height:16px",
    "border-radius:999px",
    "background:#f5f5f7",
    "border:1px solid rgba(0,0,0,.35)",
    "pointer-events:none",
    "box-shadow:0 10px 24px rgba(0,0,0,.25)",
  ].join(";");
  document.body.appendChild(dot);

  const animation = dot.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy - 70}px) scale(1.05)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.35)`, opacity: 0.15 },
    ],
    { duration: 720, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" },
  );

  animation.onfinish = () => dot.remove();
  cart.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
    { duration: 380, delay: 520 },
  );
}
