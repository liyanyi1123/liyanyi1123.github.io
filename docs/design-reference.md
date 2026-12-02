# Illustrated portfolio reference lock

## Skills media update, 2026-12-02

The user requested real photos and videos within the existing draw-and-flip cards. The current paper card, open illustrated canvas, black typography and stable card dimensions are the locked design target; no redesign is introduced. Refero's icon guidance supplies consistent Lucide glyphs, hover/focus labels and 44px touch controls. Browser plugin is unavailable, so rendered checks use the bundled Playwright runtime and local Chrome.

The deck now contains six skills and four interests, including hiking. Supplied photographs and videos use contained framing so their complete compositions remain visible. Supplementary stock photos are identified as illustrative and link to their source. Cards remain reversible; separate native buttons handle flipping, video playback and sound, avoiding nested interactive controls.

Only an active, visible video loads and plays, initially muted and inline. Hover or keyboard focus reveals play/pause and sound controls; touch devices show them continuously. Flipping, switching cards, opening a dialog or backgrounding the page pauses and mutes videos. Reduced-motion users see a poster and can start playback explicitly. The inactive card face is inert, and keyboard focus follows the flip button to the newly visible face.

The current implementation includes the later user-requested four internship screens, local super-resolution artwork, and icon-based contact links. These updates supersede the original single-screen experience layout described in the initial reference ledger below.

The six user-supplied poster references are the implementation target, in their supplied order.

| Screen | Content | Composition to preserve |
| --- | --- | --- |
| 1 | Introduction | Large central portrait, two-line brand at upper left, vertical left statement, heavy title crossing the portrait's right edge, small copy at lower right |
| 2 | Education | Red-haired figure on right, small figures on left, large vertical title near the center, right-aligned secondary heading |
| 3 | Experience | Floral portrait on left, large count and title over the flowers, four short text groups in a staggered arrangement on right |
| 4 | CultureWeave | Umbrella illustration on left, monogram and stacked bold project title on right, restrained supporting text |
| 5 | Highway project | Flower portrait across center, short description on left, oversized project number at right |
| 6 | Contact | Girl and cat centered, copy on left, vertical statement at right, large closing word near the bottom |

Typography uses heavy black display text, small gray body text, and fixed size steps for desktop, tablet, and phone. Background colors match each source. The six illustrated spreads retain their unframed layouts without gradients or added decoration. The separate Skills & Life section uses cards as requested in the later reference.

All editable copy, navigation, controls, and labels are HTML. Bitmap assets contain illustration only. Image cleanup is performed locally. No external image API is used.

Intentional adaptations: original branding becomes Li Yanyi; sample text becomes bilingual resume content; small language/menu controls are added; full resume descriptions and project videos open in accessible reading dialogs; phone layouts reposition copy around the same illustrations to preserve readability.

Verification targets: illustration placement; heading position/weight/size; vertical type; background colors; whitespace and text column widths; all six screens; English wrapping; phone overflow; dialog keyboard behavior; language persistence; working video playback and contact actions.

## Initial fidelity and verification ledger

Reviewed on 2026-12-01 against all six supplied references, including actual browser screenshots of every screen.

| Surface | Result |
| --- | --- |
| Introduction | Preserved central portrait, upper-left signature, two-column vertical statement, overlapping display name, right-side role and lower-right introduction |
| Education | Preserved red-haired figure, left miniatures, vertical central heading and right display title; school details occupy the left text areas |
| Experience | Preserved floral portrait, large count, overlaid heading and staggered right-hand columns; restored flower outlines after text cleanup |
| CultureWeave | Preserved left umbrella, right monogram, bold stacked title and compact supporting text |
| Highway project | Preserved bouquet portrait, left text and oversized Part. 02; project facts replace the sample caption |
| Contact | Preserved central portrait, vertical right statement, left contact area and bottom closing; adjusted closing text to clear the illustration |
| Reading dialogs | Seven working dialogs share the same typography, paper background and relevant illustration; complete bilingual resume and project information remains readable |

Browser checks cover desktop, 1024px tablet, and 390px / 320px mobile layouts. Both languages were checked for horizontal overflow. All seven dialogs open and close, Escape restores focus, language switching synchronizes the document and dialogs, and the contact-number copy action reports success. Project video selection loads the selected film; playback works and closing the dialog pauses it. No browser console errors or warnings were reported.

Static verification checks 65 bilingual fields, two education records, four internships, two projects, six spreads, seven dialogs, unique IDs, dialog targets, local assets, contact values, and compatibility redirects for the removed Research/Career categories. Build, JavaScript syntax and whitespace checks pass.

Visual adaptations are deliberate: English and Chinese have different line lengths; mobile moves text around the artwork; full descriptions use reading dialogs to retain the references' sparse poster compositions. Several supplied images are only about 730px wide, so enlarged artwork remains softer than the live HTML text. Original font files were not supplied; local fonts approximate their weight and proportions.

## Navigation and Skills & Life reference lock

The later user-supplied screenshot adds persistent navigation, a resume download, and a deck beside a drawn profile card. Preserve these interaction and layout cues while keeping the existing illustrated site's black typography and quiet surfaces.

| Decision | Source and role | Implementation |
| --- | --- | --- |
| Six navigation destinations and resume download | User request and screenshot header | Full desktop navigation, compact menu on smaller screens, active section highlight |
| Deck beside drawn card | User screenshot | Left deck and right profile card on desktop; compact deck above the card on phones |
| Six skills and three interests | Resume and explicit user content | Bilingual card fronts, descriptions and supporting experience on the reverse |
| Image placeholders | User explicitly plans to supply images later | Stable image slots for art and AI, photography, and travel |
| Colors and typography | Existing site, supplemented by screenshot's pastel cards | Black commands, pale green skill cards, pale peach hobby cards, restrained borders |

The original screenshot's gradient canvas and nested outer panel are intentionally omitted to retain continuity with the established site. Card dimensions remain stable when switching languages, drawing, and flipping. Keyboard controls use native buttons, reduced-motion preferences disable rotation, and reverse-side descriptions are associated with the active card for assistive technology.

Validated on 2026-12-01 using local Chrome through the bundled Playwright runtime (Browser plugin not available). Viewports: 1440 x 1000, 1280 x 800, 1121 x 800, 1024 x 768, 768 x 1024, 390 x 844, and 320 x 700. Both languages passed navigation, header overflow, every card's reverse-side content, previous/next wrapping, random drawing without repeats, keyboard flipping, language persistence, and mobile menu checks. The downloaded PDF's SHA-256 matches the supplied resume. All seven reading dialogs still open and close. No JavaScript or console errors were observed. The active navigation now recognizes the final section at the page bottom even when that section cannot reach the normal scroll boundary. Safari and Firefox were not tested.

## Four internship screens and sharper artwork

The user explicitly chose four consecutive screens within the existing scrolling homepage, rather than separate URLs. The employment navigation target contains all four screens and remains active throughout. Each screen shows exactly one internship, its employer's logo, team, role, dates, summary, two source-backed results, and its complete reading dialog. The two ByteDance roles have separate screens and retain their distinct teams and dates.

The floral portrait and large black numbering come from the original experience reference. A portrait crop preserves the complete face on both desktop and mobile. Each desktop section occupies at least the available viewport below navigation; small screens allow content to grow naturally. Previous and next arrows connect the sequence to education and the portfolio.

All six illustrations have 1600px and 3200px WebP versions produced locally with super-resolution. The original paper colors are preserved outside the artwork. Responsive image candidates and the introduction preload use matching size hints. Originals remain available as source assets; these enhanced derivatives are not claimed to be recovered original high-resolution artwork.

The contact screen now has matching email, WeChat and Instagram rows. Email opens a mail composer, the phone number remains callable, the copy control copies the supplied WeChat/phone number, and Instagram opens the user-provided `liyanyi1123` profile in a new tab. Contact content and closing text have separate space on mobile.

Validation covers 1440, 1280, 1024, 768, 390 and 320px widths in both languages, including 1x/2x/3x pixel densities. Checks cover four full-height sections, all logos, all internship dialogs, sequential navigation, section highlighting, responsive high-resolution selection, contact links/icons, and the copied clipboard value. No horizontal overflow, clipped text or JavaScript errors were found. Safari and Firefox remain untested.

## Illustrated card section reference lock

The user requested that Skills & Life match the rest of the site while retaining random drawing and flipping, and removed the highway event-detection project. Direct implementation targets the existing illustrated site, using the CultureWeave page's asymmetric composition, the education page's bold black display type, and the former highway page's bouquet illustration. Live Refero tools are unavailable; bundled typography and visual-QA references supplement these concrete user-provided references.

| Decision | Source | Adaptation |
| --- | --- | --- |
| Open illustrated canvas | Existing CultureWeave and highway spreads | Place the bouquet illustration directly on the page, beside the card deck |
| Black display title and quiet body text | Existing education/contact typography | Reuse the same font families, ink and muted text colors |
| Paper cards with fine outlines | User's retained card interaction and existing paper background | A single active card sits above two paper outlines; remove green, pink and purple card surfaces |
| Random draw, flip, arrows and discovered count | Existing nine-card behavior | Keep the same data and accessible controls, with one integrated draw area |
| Remove project content | User instruction | Remove its screen, reading dialog and card evidence; reuse only its illustration |

The section remains unframed and full-width, and the card itself is the only framed interactive object. Illustration colors supply the accents. Mobile puts the illustration before the deck and allows the section to grow without clipping either card face. Existing PDF source content is outside this website-layout change.

Validated on 2026-12-01 with bundled Playwright and local Chrome (Browser plugin not available). Visual/content checks passed at 1920, 1440, 1024, 768, 760, 390 and 320px, in both languages, across all nine front and back faces. Interaction regression also covered 1280 and 1121px: drawing all cards without repetition, previous/next wrapping, keyboard flipping, language persistence, navigation, all six reading dialogs and the original PDF download. The real animated flip was checked with reduced motion disabled. No console errors, horizontal overflow, clipped card content or obsolete project content were found.

The rendered card section matches the locked paper/ink palette, open illustration placement and bold black title. On mobile the layout becomes a continuous illustrated page followed by the deck; the full text remains available. Placeholder hobby images now use neutral paper tones. Safari and Firefox remain untested.

## Larger text and vertical page transitions

The user requested a 2px increase for body text, followed by explicitly selecting vertical full-screen transitions. Body paragraphs, card descriptions, supporting labels and contact values now use the larger sizes; display headings retain their established hierarchy. Small-screen school spacing, the introduction note position, project flow height and card height accommodate the larger text.

Each of the nine existing screens has a viewport-height outer wrapper. The illustration keeps its own aspect ratio and composition within that wrapper. Native CSS scroll snapping retains screen alignment; controlled scrolling provides the vertical transition. One wheel gesture turns one page; oversized screens retain internal reading space, and a new gesture at the boundary advances. Navigation links and previous/next page controls use the same screen targets. Deep links, browser history and reading dialogs retain their behavior. Reduced-motion preferences remove animated scrolling.

Desktop page controls sit at the bottom right. On mobile, each screen ends with its own controls, preserving an unobstructed reading area for the larger text and contact links.

The existing illustrated layouts are the visual target. Refero's motion reference supplies continuity, directional movement and reduced-motion rules. No looping decoration or new illustration assets are introduced.

Validated with local Chrome on 2026-12-01: page transitions at 1440, 1024, 768, 390 and 320px; wheel gestures, actual touch input, navigation, history, deep links, dialogs, intermediate animation frames and reduced motion all passed. Larger text was checked in both languages from 320 to 1920px, including every card face. The final layout passed desktop/mobile card and typography regression checks, with no console errors, horizontal overflow or text clipping. Mobile contact controls were visually inspected for obstruction. Safari and Firefox remain untested.

The subsequent request for a smoother slide uses the same directional-motion reference: a quintic easing curve gives the scroll zero velocity and acceleration at both ends, and the arriving section follows with 24px of travel and a restrained opacity change. Adjacent screens take about 0.8 seconds; longer navigation is capped at one second. This longer timing is specific to the user's illustrated portfolio and explicit request. Snapping is suspended only during the animation. New navigation interrupts the current transition; resize, backgrounding and reduced-motion changes settle it and clear temporary animation state.

## Personal media and annotated revisions, 2026-12-02

The user's annotated screenshots are the reference lock for this revision. The paper backgrounds, illustration placement, navigation and page transitions are retained. The introduction uses a single-line English name and AI product positioning without a decorative standalone initial. Its revised copy connects four AI product management internships with telecommunications and engineering training. School marks sit above the education entries. The master's English title is Master of Science in Telecommunications.

Company and department share a baseline on desktop, separated by a hyphen; the department retains its body type. Narrow screens allow long English department names to wrap for readability. Experience dialogs are single-column text with accessible, visually hidden company headings. CultureWeave uses one consistently sized wordmark, a single-line subtitle and an inline video gallery. Project details remain available in a secondary text dialog. The contact page displays a quiet date from `profile.updatedAt`, independent of the visitor's clock.

Skill and interest cards now contain the user's photography, travel and hiking images, knowledge-graph demo, and Art x AI video. Four supporting photographs fill the remaining relevant skill cards and link to their source. Personal images use contain sizing to preserve the full photograph. Videos start muted when their card enters view, expose pause and audio controls on hover or keyboard focus, and keep controls visible for touch users. Hidden, flipped or backgrounded videos pause and mute. Reduced-motion users start playback explicitly. The flip is a native button on each face; video controls are separate buttons.

Validated using bundled Playwright and local Chrome (Browser plugin unavailable): both languages at 1440, 1280, 1024, 768, 390 and 320px for the revised introduction, education, four employer headers, text dialogs, portfolio and contact date. Screenshots were inspected at desktop and mobile sizes; the HKUST mark uses its navy variant, and the mobile education note sits below the illustration. All ten cards passed front/back layout checks, with autoplay, audio toggling, manual pause, keyboard flip, nonrepeating draws and background pause tested on desktop and touch viewports. Inline project video switching, dialog pause and page-exit pause passed. Page snapping, intermediate animation frames, touch gestures, history and reduced motion passed regression checks. No page errors or horizontal overflow were observed. Safari and Firefox were not tested.
