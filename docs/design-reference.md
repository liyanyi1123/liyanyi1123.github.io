# Illustrated portfolio reference lock

The six user-supplied poster references are the implementation target, in their supplied order.

| Screen | Content | Composition to preserve |
| --- | --- | --- |
| 1 | Introduction | Large central portrait, two-line brand at upper left, vertical left statement, heavy title crossing the portrait's right edge, small copy at lower right |
| 2 | Education | Red-haired figure on right, small figures on left, large vertical title near the center, right-aligned secondary heading |
| 3 | Experience | Floral portrait on left, large count and title over the flowers, four short text groups in a staggered arrangement on right |
| 4 | CultureWeave | Umbrella illustration on left, monogram and stacked bold project title on right, restrained supporting text |
| 5 | Highway project | Flower portrait across center, short description on left, oversized project number at right |
| 6 | Contact | Girl and cat centered, copy on left, vertical statement at right, large closing word near the bottom |

Typography uses heavy black display text, small gray body text, and fixed size steps for desktop, tablet, and phone. Background colors match each source. No cards, gradients, added decoration, or colored metric panels.

All editable copy, navigation, controls, and labels are HTML. Bitmap assets contain illustration only. Image cleanup is performed locally. No external image API is used.

Intentional adaptations: original branding becomes Li Yanyi; sample text becomes bilingual resume content; small language/menu controls are added; full resume descriptions and project videos open in accessible reading dialogs; phone layouts reposition copy around the same illustrations to preserve readability.

Verification targets: illustration placement; heading position/weight/size; vertical type; background colors; whitespace and text column widths; all six screens; English wrapping; phone overflow; dialog keyboard behavior; language persistence; working video playback and contact actions.

## Fidelity and verification ledger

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
