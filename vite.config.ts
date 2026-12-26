


// #region Imports

import reaPluFun from '@vitejs/plugin-react'; // What: React Plugin Function. Why: Vite needs the React plugin to compile JSX. How: This is called first in the plugins array.


import { defineConfig } from 'vite';                             // What: Define Config. Why: Vite's config helper passes the config through with its types. How: This wraps VIT_CON_OBJ.
import { HER_SIZ_STR  } from './src/pages/home/logo-sources.ts'; // What: Hero Sizes String. Why: The logo's preload has to ask for the same copy as the hero's image. How: The preload's imagesizes reads this.
import { lofSetFun    } from './src/pages/home/logo-sources.ts'; // What: Logo-Full Set Function. Why: The logo's preload has to offer the same copies as the hero's image. How: The preload's imagesrcset calls this with the built addresses.


import type { Plugin } from 'vite'; // What: Plugin. Why: The page minifier is a Vite plugin. How: This types minHtmFun's return, which types its hook.

// #endregion Imports



/**
 * vite.config.ts = Vite Config
 *
 * @summary
 * The build and dev server config, setting only what the site needs beyond
 * Vite's defaults, such as, for production builds only, compacting index.html,
 * which Vite processes but never minifies, so the page's comments and
 * indentation stay out of what visitors download. Everything else stays at
 * Vite's default, including copying the files in public/, such as the icons,
 * into the build untouched.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region logPreFun

/**
 * logPreFun = Logo Preload Function
 *
 * @summary
 * Builds the Vite plugin that has the shipped page fetch the hero's full logo
 * while the site's script is still loading. The logo is the home page's
 * largest first paint, and React adds its image only once the script has run,
 * so the browser otherwise finds it late. For production builds only, this
 * adds a high priority preload to the page's head that offers the same copies
 * at the same sizes as the hero's image, so the browser fetches the copy the
 * hero will use. The build stops if a copy is missing, so a renamed logo can't
 * quietly drop the preload.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * logPreFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const logPreFun = () : Plugin => ({ // What: Logo Preload Function. Why: The hero's logo shouldn't wait for the script before it starts loading. How: This returns a build-only Vite plugin that preloads it from the page itself.


	apply : 'build',        // What: Apply. Why: Only a build knows the logo's hashed names. How: This runs the plugin only during a production build.
	name  : 'logo-preload', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : ( htmTexStr, cotIndObj ) => { // What: Transform Index HTML Hook. Why: The preload belongs in the page's head. How: This finds the logo's built copies and adds one tag offering them.


		const [ smaUrlStr, medUrlStr, larUrlStr ] = [ 'logo-full-small.webp', 'logo-full-medium.webp', 'logo-full.webp' ].map( ( souNamStr ) => { // What: Small URL String. Why: The built names carry a hash. How: This is the 426px copy's built address. // What: Medium URL String. Why: The built names carry a hash. How: This is the 736px copy's built address. // What: Large URL String. Why: The built names carry a hash. How: This is the 968px copy's built address.


			const bunFilObj = Object.values( cotIndObj.bundle ?? {} ).find( ( bunCurObj ) => bunCurObj.type === 'asset' && bunCurObj.names.includes( souNamStr ) ); // What: Bundle File Object. Why: The bundle records each asset's original name. How: This finds the copy by it.


			if ( !bunFilObj ) throw new Error( `The build should have ${ souNamStr } for the page to preload, and has none.` ); // What: Missing Copy Guard. Why: A renamed logo would quietly drop the preload. How: This stops the build, naming the file it looked for.



			return `/${ bunFilObj.fileName }`; // What: Copy Address Return. Why: The preload names the copy from the site's root. How: This puts a slash before its built path.


		} );



		return { // What: Page And Tag Return. Why: Vite adds the tags a hook returns to the page. How: This keeps the page as it is and adds the preload.


			html : htmTexStr, // What: HTML. Why: The page itself stays as it is. How: This hands it back unchanged.

			tags : [ { // What: Tags. Why: The logo should start loading with the page. How: This adds one preload link for it, at the priority the hero's image asks for.


				injectTo : 'head', // What: Inject To. Why: The browser should find the preload before the page's body. How: This places the tag at the head's end.
				tag      : 'link', // What: Tag. Why: A preload is a link element. How: This names it.

				attrs : { // What: Attributes. Why: The preload is only useful if it picks the copy the hero's image does. How: This offers the same copies, sizes, and priority.


					as            : 'image',                                      // What: As. Why: The browser ranks and checks a preload by its kind. How: This says it's an image.
					fetchpriority : 'high',                                       // What: Fetch Priority. Why: The logo is the page's largest first paint. How: This matches the priority the hero's image asks for.
					href          : larUrlStr,                                    // What: Hypertext Reference. Why: A browser that can't read the list of copies still needs an address. How: This names the largest copy, as the image's src does.
					imagesizes    : HER_SIZ_STR,                                  // What: Image Sizes. Why: The browser needs the logo's drawn width to choose a copy. How: This gives the hero's own sizes.
					imagesrcset   : lofSetFun( smaUrlStr, medUrlStr, larUrlStr ), // What: Image Source Set. Why: The browser chooses between the copies by width. How: This lists the built copies the way the hero does.
					rel           : 'preload',                                    // What: Relationship. Why: The link asks for an early fetch. How: This marks it a preload.
					type          : 'image/webp'                                  // What: Type. Why: A browser without WebP should skip the fetch. How: This names the format.


				}


			} ]


		};


	}


});

// #endregion logPreFun



// #region minHtmFun

/**
 * minHtmFun = Minify HTML Function
 *
 * @summary
 * Builds the Vite plugin that compacts the shipped index.html. Vite injects
 * the bundle's script and stylesheet tags into the page but otherwise ships
 * it as written, with every comment and indentation level the formatting
 * rules give it. For production builds only, this re-serializes the
 * page's JSON-LD on one line, which also fails the build if that JSON is
 * ever invalid, strips the page's HTML comments and the comment inside its
 * external script tag, trims every line, and drops blank lines. The
 * newlines between lines are kept, so text wrapped across lines keeps the
 * space between its words. It runs after Vite's own transforms, so the tags
 * Vite injects are compacted too. The dev server serves the page as written.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * minHtmFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const minHtmFun = () : Plugin => ({ // What: Minify HTML Function. Why: index.html ships as written unless something minifies it. How: This returns a build-only Vite plugin that does.


	apply : 'build',               // What: Apply. Why: The dev server should serve the page as written. How: This runs the plugin only during npm run build.
	name  : 'minify-shipped-page', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : { // What: Transform Index HTML Hook. Why: Vite processes index.html but doesn't minify it. How: This compacts the page after Vite's own changes.


		order : 'post', // What: Order. Why: The page should be compacted only after Vite has injected the bundle's script and stylesheet tags. How: This runs after Vite's own transforms.

		handler : ( htmTexStr ) => { // What: Handler. Why: This is the plugin's actual work. How: This rewrites each JSON-LD script on one line, strips comments, then drops indentation and blank lines.


			return htmTexStr                                                                               // What: Compacted Page Return. Why: Vite writes whatever this returns as the shipped page. How: This chains each compaction over the page's text.
				.replace( /(?<=<script type='application\/ld\+json'>)[\s\S]*?(?=<\/script>)/g, ( jsoTexStr ) => JSON.stringify( JSON.parse( jsoTexStr ) ) ) // What: JSON-LD Compaction. Why: Structured data reads the same without its indentation, and invalid JSON should stop the build rather than ship. How: This parses each JSON-LD script's contents and writes them back on one line.
				.replace( /(<script\b[^>]*\bsrc=[^>]*>)\s*(?:\/\*[\s\S]*?\*\/\s*)+(<\/script>)/g, '$1$2' ) // What: External Script Comment Strip. Why: An external script's only content is its comment. How: This empties the tag.
				.replace( /<!--[\s\S]*?-->/g, '' )                                                         // What: HTML Comment Strip. Why: Comments mean nothing to the browser. How: This removes every HTML comment.
				.split( '\n' )                                                                             // What: Line Split. Why: Indentation and blank lines are dropped line by line. How: This splits the page into lines.
				.map( ( linTexStr ) => linTexStr.trim() )                                                  // What: Indentation Trim. Why: Indentation means nothing to the browser. How: This trims each line.
				.filter( Boolean )                                                                         // What: Blank Line Filter. Why: Blank lines mean nothing to the browser. How: This drops every empty line.
				.join( '\n' );                                                                             // What: Line Join. Why: The page has to be one string again. How: This rejoins the remaining lines with newlines, which keep the spaces between words in wrapped text.


		}


	}


});

// #endregion minHtmFun


const VIT_CON_OBJ = defineConfig({ // What: Vite Config Object. Why: Vite reads its whole configuration from this file's default export. How: This builds the config, including the plugins above.


	build   : { assetsInlineLimit : 0, sourcemap : true },          // What: Build. Why: Vite inlines any asset under 4 KB as a data: URI, which the Content-Security-Policy refuses as an image source, so the simple mark's small copy would vanish, and a live error is easier to trace in readable source, which is public on GitHub already. How: This turns inlining off, so every asset ships as its own file, and writes a source map beside the script, which browsers fetch only for their developer tools.
	css     : { modules : { localsConvention : 'camelCaseOnly' } }, // What: CSS. Why: CSS modules expose each class name as a camelCase key only, so a modifier class such as .forFieDiv--full is read as cssModObj.forFieDivFull, per the CSS modules rules. How: This sets the locals convention.
	plugins : [ reaPluFun(), logPreFun(), minHtmFun() ]             // What: Plugins. Why: Vite builds the site through these plugins, in this order. How: This lists React, the logo preload, and the page minifier.


});

// #endregion Helpers



// #region Exports

export default VIT_CON_OBJ; // What: Default Export. Why: Vite reads its config from this file's default export. How: This exports VIT_CON_OBJ.

// #endregion Exports


