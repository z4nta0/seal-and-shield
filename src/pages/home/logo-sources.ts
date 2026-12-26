


/**
 * logo-sources.ts = Logo Sources
 *
 * @summary
 * What the browser needs to choose between the full logo's copies: how wide
 * each place on the home page draws it, and the list that offers the copies by
 * width. The build's preload of the hero's logo has to ask for the same copy
 * as the hero's image, so both read these. The file imports nothing, since
 * vite.config.ts loads it outside the app, where an image can't be imported.
 * The simple mark's sources live in ui/logo-simple.ts.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

// #region ABO_SIZ_STR

/**
 * ABO_SIZ_STR = About Sizes String, HER_SIZ_STR = Hero Sizes String
 *
 * @summary
 * The widths the stylesheets draw the full logo at, written for an image's
 * sizes attribute, which can't read a custom property. Each vw length is the
 * horizontal rhythm step the logo's width reads, and each rem length is the
 * vertical rhythm step it never goes below. A rem here is the browser's own
 * 16px default rather than the site's 11px base, since sizes is worked out
 * before any stylesheet, so each floor is its step times 11/16. A logo width
 * that changes in the stylesheets has to change here too.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const ABO_SIZ_STR = 'max( 11.44rem, 18.5vw )';                                                  // What: About Sizes String. Why: The browser picks a copy before it has the stylesheet. How: This gives .aboLogIma's width, step 021 with the p09 floor.
const HER_SIZ_STR = '( max-width : 900px ) max( 15.16rem, 32.47vw ), max( 20.08rem, 24.51vw )'; // What: Hero Sizes String. Why: The browser picks a copy before it has the stylesheet. How: This gives .herLogIma's width, step 023 with the p10 floor at 900px wide and below, and step 022 with the p11 floor above that.

// #endregion ABO_SIZ_STR

// #endregion Constants



// #region Helpers

// #region lofSetFun

/**
 * lofSetFun = Logo-Full Set Function
 *
 * @summary
 * Writes the full logo's copies as an image's srcset, each address with its
 * width in pixels, so the browser can choose the smallest one that's sharp on
 * the screen it's drawing for. The widths are the ones design/logos/render.mts
 * gives the copies.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param smaUrlStr - Small URL String: The 426px copy's address.
 * @param medUrlStr - Medium URL String: The 736px copy's address.
 * @param larUrlStr - Large URL String: The 968px copy's address.
 *
 * @returns The srcset text.
 *
 * @example
 * ```ts
 * lofSetFun('/s.webp', '/m.webp', '/l.webp') // => '/s.webp 426w, ...'
 * ```
 *
*/

function lofSetFun ( smaUrlStr : string, medUrlStr : string, larUrlStr : string ) : string {


	return `${ smaUrlStr } 426w, ${ medUrlStr } 736w, ${ larUrlStr } 968w`; // What: Source Set Return. Why: The browser reads each copy as an address and a width. How: This joins the three, smallest first.


}

// #endregion lofSetFun

// #endregion Helpers



// #region Exports

export { ABO_SIZ_STR, HER_SIZ_STR, lofSetFun }; // What: Named Exports. Why: Each image and the build's preload describe the logo's copies the same way. How: This exports both sizes and the srcset writer.

// #endregion Exports


