import type Lenis from "lenis";

/**
 * Handle on the single Lenis instance. Lenis only runs on pointer-precise
 * (desktop) devices — see SmoothScroll — so every helper here must also
 * work with plain native scrolling.
 */
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function getLenis() {
  return instance;
}

/** Scroll to a selector or offset. */
export function scrollTo(target: string | number, offset = 0) {
  if (instance) {
    instance.scrollTo(target, { offset, duration: 1.2 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target + offset, behavior: "smooth" });
    return;
  }
  const el = document.querySelector(target);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "smooth" });
}

/**
 * Freeze/unfreeze page scrolling.
 *
 * On iOS, `overflow:hidden` alone does not stop the page behind a modal
 * from rubber-banding, so we also pin the body and restore the offset
 * afterwards. Without this the invitation cover drifts while a guest
 * swipes on it.
 */
let savedScrollY = 0;
let locked = false;

export function setScrollLocked(next: boolean) {
  if (next === locked) return;
  locked = next;

  const body = document.body;

  if (next) {
    savedScrollY = window.scrollY;
    instance?.stop();
    body.style.position = "fixed";
    body.style.top = `-${savedScrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
  } else {
    body.style.position = "";
    body.style.top = "";
    body.style.left = "";
    body.style.right = "";
    body.style.width = "";
    body.style.overflow = "";
    document.documentElement.style.overscrollBehavior = "";
    window.scrollTo(0, savedScrollY);
    instance?.start();

    /*
     * Scroll-linked animations measured their targets while the body was
     * pinned, when the document had collapsed to viewport height — so every
     * section read as "not reached yet" and sat at opacity 0. Restoring the
     * position fires no scroll event when savedScrollY is already 0, so
     * nothing ever re-measured and the page stayed blank until the guest
     * scrolled. Nudge the listeners once layout has settled.
     */
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      window.dispatchEvent(new Event("scroll"));
    });
  }
}

/** Release the lock on unmount so a route change can never strand the page. */
export function releaseScrollLock() {
  if (locked) setScrollLocked(false);
}
