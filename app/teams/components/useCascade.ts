import { useEffect, type RefObject } from "react";

// Where a sheet starts on the page. Pinned sheets report where they are stuck, so this adds up the ones before it
export function sheetTop(sheet: HTMLElement): number {
  let y = 0;
  for (let el = sheet; el.previousElementSibling; el = el.previousElementSibling as HTMLElement) {
    y += (el.previousElementSibling as HTMLElement).offsetHeight + parseFloat(getComputedStyle(el).marginTop);
  }
  return y;
}

// The hero of the home and IAM pages is pinned and sinks back while the page slides over it.
// This does the same for every sheet in a stack. A sheet taller than the screen is read to its end
// first, then pinned. CSS cannot know a sheet's height, so it is measured here; the motion is all CSS.
export default function useCascade(stack: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = stack.current;
    if (!el) return;
    const sheets = Array.from(el.children) as HTMLElement[];
    const measure = () => {
      const tops = sheets.map(sheetTop);
      const screen = window.innerHeight;
      sheets.forEach((sheet, i) => {
        const beyond = Math.max(0, sheet.offsetHeight - screen);
        sheet.style.setProperty("--pin", `${-beyond}px`);
        sheet.style.setProperty("--sink-from", `${tops[i] + beyond}px`);
        if (i + 1 < sheets.length) sheet.style.setProperty("--sink-to", `${tops[i + 1]}px`);
      });
    };
    const watch = new ResizeObserver(measure);
    sheets.forEach((sheet) => watch.observe(sheet));
    window.addEventListener("resize", measure);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [stack]);
}
