// Places a react-tiny-popover centered above its target, kept inside the visible screen.
//
// The library's own boundary handling measures against document.body, which this app sizes to one
// screen (height:100%). Once the page scrolls, that box scrolls away while the hand stays pinned to
// the bottom of the screen, so the library pushed popovers far above the card. Measuring against the
// window instead keeps the popover next to its card at any scroll position.
export const SCREEN_MARGIN = 8;

export const abovePopoverLocation = (padding = 10) => ({childRect, popoverRect, parentRect}) => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let left = childRect.left + childRect.width / 2 - popoverRect.width / 2;
    left = Math.min(left, viewportWidth - popoverRect.width - SCREEN_MARGIN);
    left = Math.max(left, SCREEN_MARGIN);

    let top = childRect.top - popoverRect.height - padding;
    if (top < SCREEN_MARGIN) {
        // No room above (target near the top of the screen): open below it instead
        top = Math.min(childRect.bottom + padding, viewportHeight - popoverRect.height - SCREEN_MARGIN);
    }

    // The library expects a position relative to its parent element (document.body)
    return {top: top - parentRect.top, left: left - parentRect.left};
};
