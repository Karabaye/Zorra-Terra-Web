import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FALLBACK_ICON_CENTERS = [
  { cx: 139.5, cy: 37, r: 37 },
  { cx: 446.5, cy: 82, r: 37 },
  { cx: 753.5, cy: 37, r: 37 },
  { cx: 1060.5, cy: 82, r: 37 },
];

function buildConnectorPaths(centers) {
  const gap = 12;
  const paths = [];
  for (let i = 0; i < centers.length - 1; i += 1) {
    const a = centers[i];
    const b = centers[i + 1];
    if (!a || !b) continue;
    const x1 = a.cx + a.r + gap;
    const y1 = a.cy;
    const x2 = b.cx - b.r - gap;
    const y2 = b.cy;
    const dx = Math.max(0, x2 - x1);
    const c1x = x1 + dx * 0.5;
    const c2x = x2 - dx * 0.5;
    paths.push(
      `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${y1.toFixed(1)}, ${c2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    );
  }
  return paths;
}

export default function BookingStepsFlow({ steps, showNumbers = false }) {
  const flowRef = useRef(null);
  const iconRefs = useRef([]);
  const [geometry, setGeometry] = useState(() => ({
    width: 1200,
    height: 300,
    paths: buildConnectorPaths(FALLBACK_ICON_CENTERS),
  }));

  useIsoLayoutEffect(() => {
    const flow = flowRef.current;
    if (!flow) return undefined;

    const update = () => {
      if (flow.offsetWidth === 0 || flow.offsetHeight === 0) return;
      const flowRect = flow.getBoundingClientRect();
      const centers = iconRefs.current.map((el) => {
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          cx: rect.left - flowRect.left + rect.width / 2,
          cy: rect.top - flowRect.top + rect.height / 2,
          r: rect.width / 2,
        };
      });
      if (centers.some((center) => !center)) return;
      const next = {
        width: flowRect.width,
        height: flowRect.height,
        paths: buildConnectorPaths(centers),
      };
      setGeometry((prev) =>
        prev.width === next.width && prev.height === next.height && prev.paths.join("|") === next.paths.join("|")
          ? prev
          : next,
      );
    };

    update();
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    resizeObserver?.observe(flow);
    window.addEventListener("resize", update);
    document.fonts?.ready?.then(update).catch(() => {});
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="ztd-steps__flow" aria-label="Booking steps" ref={flowRef}>
        <svg
          className="ztd-steps__lines"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {geometry.paths.map((path, i) => (
            <path key={i} d={path} />
          ))}
        </svg>

        <ol className="ztd-steps__list">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const stagger = i % 2 === 1 ? " is-lower" : "";
            return (
              <li key={step.title} className={`ztd-step${stagger}`}>
                <div
                  className="ztd-step__icon"
                  aria-hidden="true"
                  ref={(el) => {
                    iconRefs.current[i] = el;
                  }}
                >
                  <Icon strokeWidth={1.6} />
                  {showNumbers ? (
                    <span className="ztd-step__number" aria-hidden="true">
                      {i + 1}
                    </span>
                  ) : null}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="ztd-steps__flow ztd-steps__flow--mobile" aria-label="Booking steps">
        <ol className="ztd-steps__list ztd-steps__list--mobile">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="ztd-step ztd-step--mobile">
                <div className="ztd-step__rail" aria-hidden="true">
                  <div className="ztd-step__icon">
                    <Icon strokeWidth={1.6} />
                    {showNumbers ? (
                      <span className="ztd-step__number" aria-hidden="true">
                        {i + 1}
                      </span>
                    ) : null}
                  </div>
                  {i < steps.length - 1 ? <span className="ztd-step__line" /> : null}
                </div>
                <div className="ztd-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
