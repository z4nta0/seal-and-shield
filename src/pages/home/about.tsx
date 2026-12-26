


// #region Imports

import cssModObj from './about.module.css';      // What: CSS Module Object. Why: The section is styled in its own module, whose class names Vite hashes. How: Every element reads its class from this object.
import lofMedUrl from './logo-full-medium.webp'; // What: Logo-Full Medium URL. Why: The densest phone screens need the full logo's 736px copy. How: Vite resolves this to the image's fingerprinted URL, which the logo's srcSet offers.
import lofSmaUrl from './logo-full-small.webp';  // What: Logo-Full Small URL. Why: Most screens need only the full logo's 426px copy. How: Vite resolves this to the image's fingerprinted URL, which the logo's srcSet offers.
import lofWebUrl from './logo-full.webp';        // What: Logo-Full WebP URL. Why: The About section shows the full logo. How: Vite resolves this to the largest copy's fingerprinted URL, which the logo's img element names and its srcSet offers.


import { ABO_SIZ_STR  } from './logo-sources.ts'; // What: About Sizes String. Why: The browser needs the logo's drawn width to choose a copy. How: The logo's sizes attribute reads this.
import { lofSetFun    } from './logo-sources.ts'; // What: Logo-Full Set Function. Why: The browser chooses between the logo's copies by width. How: The logo's srcSet attribute calls this with the three addresses.
import { useRevSecFun } from './reveal.ts';       // What: Use Reveal Section Function. Why: The section's blocks fade in once the section scrolls into view. How: This returns the ref the section attaches, and its blocks reveal 100ms apart.

// #endregion Imports



/**
 * about.tsx = About
 *
 * @summary
 * The page's third section. Its left column shows the full logo over an info
 * card of the company's key facts, such as its phone number; its right column
 * tells the company's story and closes with the values it stands for. At 900px
 * wide and below, the columns stack, with the logo and card on top. Each block
 * fades in as the section scrolls into view. Its id, about, is what every
 * About link on the site scrolls to.
 *
 * Sections:
 *  - Constants
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

// #region ABO_VAL_ARR

/**
 * ABO_VAL_ARR = About Value Array
 *
 * @summary
 * The company's three values, in display order. Every row shares one shape,
 * so its fields carry no comments of their own:
 *
 * - `desStr` (String): Description String, the value's sentence.
 *
 * - `titStr` (String): Title String, the value's heading, which also serves
 *   as the row's React key.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const ABO_VAL_ARR = [ // What: About Value Array. Why: The story closes with what the company stands for. How: Each row holds a value's title and sentence.


	{ // What: Integrity Value Row. Why: Honesty is the first thing a client needs from a roofer. How: This promises no hidden costs or shortcuts.


		desStr : 'We show up, tell the truth, and do the work right. No hidden costs, no shortcuts.',
		titStr : 'Integrity'


	},

	{ // What: Quality Value Row. Why: Materials and workmanship decide how long a roof lasts. How: This names the Conklin-certified products.


		desStr : 'We use premium materials (Conklin-certified products) and back our work with professional craftsmanship.',
		titStr : 'Quality'


	},

	{ // What: Reliability Value Row. Why: Clients want one company with them from start to finish. How: This promises it from inspection to walk-through.


		desStr : 'From the first inspection to the final walk-through, Seal and Shield is there every step of the way.',
		titStr : 'Reliability'


	}


];

// #endregion ABO_VAL_ARR

// #endregion Constants



// #region Components

// #region AboSecCom

/**
 * AboSecCom = About Section Component
 *
 * @summary
 * Renders the About section: the logo and info card on the left, the story and
 * values on the right, stacking with the logo and card on top at 900px wide
 * and below. The logo's column and each piece of the text column, from its
 * label to each value, are scroll-reveal blocks, revealed 100ms apart once the
 * section scrolls into view; the values also delay their own fade by 80ms
 * each, so they settle one after another. The logo's light backdrop is
 * decorative and hidden from assistive technology.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The About section element.
 *
 * @example
 * ```tsx
 * AboSecCom() // => <AboSecCom />
 * ```
 *
*/

function AboSecCom () : React.JSX.Element {


	const secEleRef = useRevSecFun( 100 ); // What: Section Element Reference. Why: The section's blocks fade in as it scrolls into view. How: This is the ref the reveal hook watches, staggering the blocks 100ms apart.



	return (


		<section
			ref={ secEleRef }

			id='about'

			className={ cssModObj.homAboSec }
		>{ /* What: Home About Section Element. Why: The page's third section introduces the company. How: Its id, kept as is because it's a link target, is where every About link on the site scrolls to. */ }


			<div className={ cssModObj.pagConDiv }>{ /* What: Page Container Div Element. Why: The section's content lines up with the page's content width. How: This centers a capped-width column with the page's side padding. */ }


				<div className={ cssModObj.aboLayDiv }>{ /* What: About Layout Div Element. Why: The logo and details sit beside the story. How: This lays them out in two columns, stacking them with the logo and details on top at 900px wide and below. */ }


					<div
						className={ cssModObj.aboVisDiv }

						data-scroll-reveal-block
					>{ /* What: About Visual Div Element. Why: The logo's column pairs the logo with the company's key facts. How: This stacks the logo over the info card, beside the story or above it at 900px wide and below, and fades in as one block. */ }


						<div
							className={ cssModObj.logBacDiv }

							aria-hidden='true'
						/>{ /* What: Logo Background Div Element. Why: A light panel sets the logo off from the page. How: This is decorative and hidden from assistive technology. */ }

						<img
							className={ cssModObj.aboLogIma }

							height={ 943 } // What: Intrinsic Image Size. Why: The browser should hold the image's space before it loads, so nothing below it shifts. How: The width and height give its aspect ratio, while the CSS still sets its displayed size.
							loading='lazy'
							sizes={ ABO_SIZ_STR }
							src={ lofWebUrl }
							srcSet={ lofSetFun( lofSmaUrl, lofMedUrl, lofWebUrl ) }
							width={ 968 } // What: Intrinsic Image Size. Why: The browser should hold the image's space before it loads, so nothing below it shifts. How: The width and height give its aspect ratio, while the CSS still sets its displayed size.

							alt='Seal and Shield LLC'
						/>{ /* What: About Logo Image Element. Why: The full logo anchors its column. How: Its alt text repeats the name the image shows. */ }


						<div className={ cssModObj.infCarDiv }>{ /* What: Info Card Div Element. Why: Visitors want the company's key facts at a glance. How: This lists them as label and value rows. */ }


							<div className={ cssModObj.infRowDiv }>{ /* What: Info Row Div Element. Why: The founding year shows how long the company has been at it. How: This pairs the label with 2024. */ }


								<span className={ cssModObj.infLabSpa }>Founded</span>{ /* What: Info Label Span Element. Why: Each value needs its label. How: This names the row. */ }

								<span className={ cssModObj.infValSpa }>2024</span>{ /* What: Info Value Span Element. Why: This is the fact itself. How: This shows the year. */ }


							</div>

							<div className={ cssModObj.infRowDiv }>{ /* What: Info Row Div Element. Why: A local business should say where it's based. How: This pairs the label with Lawrence. */ }


								<span className={ cssModObj.infLabSpa }>Based In</span>{ /* What: Info Label Span Element. Why: Each value needs its label. How: This names the row. */ }

								<span className={ cssModObj.infValSpa }>Lawrence, KS</span>{ /* What: Info Value Span Element. Why: This is the fact itself. How: This shows the town. */ }


							</div>

							<div className={ cssModObj.infRowDiv }>{ /* What: Info Row Div Element. Why: The phone number belongs with the company's details. How: This pairs the label with a dialing link. */ }


								<span className={ cssModObj.infLabSpa }>Phone</span>{ /* What: Info Label Span Element. Why: Each value needs its label. How: This names the row. */ }

								<a
									className={ cssModObj.infValAnc }

									href='tel:7853041957'
								>{ /* What: Info Value Anchor Element. Why: Visitors reading the details can call straight away. How: This dials the number on phones. */ }
									(785) 304-1957
								</a>


							</div>

							<div className={ cssModObj.infRowDiv }>{ /* What: Info Row Div Element. Why: Callers should know when someone will answer. How: This pairs the label with the business hours. */ }


								<span className={ cssModObj.infLabSpa }>Hours</span>{ /* What: Info Label Span Element. Why: Each value needs its label. How: This names the row. */ }

								<span className={ cssModObj.infValSpa }>8 a.m. – 5 p.m.</span>{ /* What: Info Value Span Element. Why: This is the fact itself. How: This shows the hours. */ }


							</div>


						</div>


					</div>



					<div className={ cssModObj.aboTexDiv }>{ /* What: About Text Div Element. Why: The second column tells the company's story. How: This stacks the label, heading, divider, story, and values beside the logo, or below it at 900px wide and below. */ }


						<p
							className={ cssModObj.eyeLabPar }

							data-scroll-reveal-block
						>{ /* What: Eyebrow Label Paragraph Element. Why: A short label sits above each section's heading. How: This names the section in uppercase, and fades in right after the logo's column. */ }
							Who We Are
						</p>

						<h2
							className={ cssModObj.secTitHea }

							data-scroll-reveal-block
						>{ /* What: Section Title Heading Element. Why: The section needs its own heading. How: This is the section's h2. */ }
							About Seal and Shield
						</h2>

						<div
							className={ cssModObj.secDivDiv }

							data-scroll-reveal-block
						/>{ /* What: Section Divider Div Element. Why: A short rule separates the heading from the story. How: This draws it. */ }

						<p
							className={ cssModObj.aboBodPar }

							data-scroll-reveal-block
						>{ /* What: About Body Paragraph Element. Why: The story opens with when the company started and why. How: This gives its founding year, mission, and home town. */ }
							Seal and Shield LLC was founded in 2024 with a simple mission: provide Kansas businesses
							with trustworthy, high-quality commercial roofing they can count on for years to come.
							Based in Lawrence, Kansas, we combine hands-on expertise with premium materials to
							deliver results that protect your investment.
						</p>

						<p
							className={ cssModObj.aboBodPar }

							data-scroll-reveal-block
						>{ /* What: About Body Paragraph Element. Why: The Conklin partnership sets the company apart. How: This explains what it gives clients. */ }
							As an authorized Conklin distributor, we have direct access to some of the most
							advanced commercial roofing coatings available, and we back every job with the
							kind of craftsmanship and communication that earns long-term relationships.
						</p>



						<div className={ cssModObj.aboValDiv }>{ /* What: About Values Div Element. Why: The story closes with what the company stands for. How: This lists the three values. */ }


							{ ABO_VAL_ARR.map( ( valRecObj, valIndNum ) => ( // What: Value Map. Why: Each value gets its own row. How: This renders one row per value, passing its position for the fade delay.


								<div
									key={ valRecObj.titStr }

									className={ cssModObj.valIteDiv }

									style={{ transitionDelay : `${ valIndNum * 80 }ms` }}

									data-scroll-reveal-block
								>{ /* What: Value Item Div Element. Why: Each value reads as its own row. How: This pairs a marker with the value's text, delaying its fade 80ms per row. */ }


									<div
										className={ cssModObj.valMarDiv }

										aria-hidden='true'
									/>{ /* What: Value Marker Div Element. Why: A short bar marks each value. How: This is decorative and hidden from assistive technology. */ }

									<div>{ /* What: Value Text Div Element. Why: The title and sentence stack beside the marker. How: This holds the two. */ }


										<h3 className={ cssModObj.valTitHea }>{ valRecObj.titStr }</h3>{ /* What: Value Title Heading Element. Why: Each value is named. How: This is the value's h3. */ }

										<p className={ cssModObj.valDesPar }>{ valRecObj.desStr }</p>{ /* What: Value Description Paragraph Element. Why: Each value is explained in a sentence. How: This shows it beneath the title. */ }


									</div>


								</div>


							))}


						</div>


					</div>


				</div>


			</div>


		</section>


	);


}

// #endregion AboSecCom

// #endregion Components



// #region Exports

export { AboSecCom }; // What: Named Export. Why: The home page renders the About section third. How: This exports AboSecCom.

// #endregion Exports


