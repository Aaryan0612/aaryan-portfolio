import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../constants/navigation";

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);

    if (!sections.length) return undefined;

    function getCenteredSection() {
      const viewportCenter = window.innerHeight / 2;
      const sectionAtCenter = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= viewportCenter && rect.bottom >= viewportCenter;
      });

      if (sectionAtCenter?.id) {
        return sectionAtCenter.id;
      }

      const closestSection = sections
        .map((section) => {
          const rect = section.getBoundingClientRect();
          const sectionCenter = rect.top + rect.height / 2;
          return {
            id: section.id,
            distance: Math.abs(sectionCenter - viewportCenter),
          };
        })
        .sort((a, b) => a.distance - b.distance)[0];

      return closestSection?.id ?? "hero";
    }

    const observer = new IntersectionObserver(
      () => {
        const centeredSection = getCenteredSection();

        if (centeredSection) {
          setActiveSection(centeredSection);
        }
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    setActiveSection(getCenteredSection());

    return () => observer.disconnect();
  }, []);

  return activeSection;
}
