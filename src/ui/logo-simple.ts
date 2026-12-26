


// #region Imports

import losSmaUrl from '../assets/logo-simple-small.webp'; // What: Logo-Simple Small URL. Why: Most screens need only the mark's 85px copy. How: Vite resolves this to the image's fingerprinted URL.
import losWebUrl from '../assets/logo-simple.webp';       // What: Logo-Simple WebP URL. Why: The densest phone screens need the mark's 131px copy. How: Vite resolves this to the image's fingerprinted URL.

// #endregion Imports



/**
 * logo-simple.ts = Logo Simple
 *
 * @summary
 * What the browser needs to choose between the simple mark's copies: the list
 * that offers them by width and the width the mark is drawn at, so it can pick
 * the smallest copy that's sharp on the screen it's drawing for. The full
 * logo's sources live in pages/home/logo-sources.ts.
 *
 * Sections:
 *  - Constants
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const LOS_SET_STR = `${ losSmaUrl } 85w, ${ losWebUrl } 131w`; // What: Logo-Simple Set String. Why: The browser reads each copy as an address and a width. How: This lists both copies, smallest first, at the widths design/logos/render.mts gives them.
const LOS_SIZ_STR = '2.8rem';                                  // What: Logo-Simple Sizes String. Why: The browser picks a copy before it has the stylesheet, and sizes can't read a custom property. How: This gives the mark's box, the p04 rhythm step (about 44.876px), in rems of the browser's own 16px default, since sizes is worked out before any stylesheet.

// #endregion Constants



// #region Exports

export { LOS_SET_STR, LOS_SIZ_STR }; // What: Named Exports. Why: Every place that draws the mark offers the same copies. How: This exports the list and the drawn width.

// #endregion Exports


