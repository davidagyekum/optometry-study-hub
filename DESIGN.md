---
version: alpha
name: Optometry Study Hub
description: A calm clinical study atlas for focused KNUST optometry review.
colors:
  midnight-anatomy: "#061b33"
  deep-navy: "#0a2d52"
  clinical-teal: "#148f91"
  clinical-teal-ink: "#0d6b6d"
  clinical-teal-action: "#0d6b6d"
  clinical-teal-soft: "#e7f5f3"
  diagram-blue: "#3a7ea3"
  diagram-blue-ink: "#2d6685"
  diagram-blue-soft: "#e8f1f7"
  recall-coral: "#ed6c62"
  recall-coral-action: "#9c3e37"
  recall-coral-soft: "#fff0ed"
  perception-violet: "#7357a6"
  perception-violet-soft: "#f0ebf8"
  lecture-gold: "#b78524"
  lecture-gold-soft: "#fbf3df"
  study-ink: "#10233a"
  quiet-text: "#617186"
  fine-line: "#dfe7ec"
  paper: "#ffffff"
  page-wash: "#f4f8f9"
  focus-gold: "#ffc857"
  focus-on-light: "#061b33"
typography:
  display-hero:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "clamp(58px, 7.4vw, 112px)"
    fontWeight: 400
    lineHeight: 0.89
    letterSpacing: "-0.055em"
  display-section:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "clamp(32px, 4vw, 54px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "38px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  card-title:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  question-title:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "clamp(24px, 4vw, 30px)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  metric-value:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.05
  subheading:
    fontFamily: "'Segoe UI', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "'Segoe UI', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontFamily: "'Segoe UI', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "'Segoe UI', Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: "'Segoe UI', Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1.45
    letterSpacing: "0.18em"
  data-label:
    fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0px"
  sm: "4px"
  control: "7px"
  md: "8px"
  chip: "999px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "22px"
  panel: "24px"
  section: "32px"
  spacious: "48px"
  region: "64px"
components:
  button-primary:
    backgroundColor: "{colors.clinical-teal-action}"
    textColor: "{colors.paper}"
    typography: "{typography.body-small}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#0a4a4c"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.study-ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
    height: "48px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.study-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
    height: "48px"
  filter-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.study-ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.chip}"
    padding: "8px 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.study-ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  status-callout:
    backgroundColor: "{colors.clinical-teal-soft}"
    textColor: "{colors.study-ink}"
    rounded: "{rounded.none}"
    padding: "15px 18px"
---

# Design System: Optometry Study Hub

## Overview

**Creative North Star: "The Clinical Study Atlas"**

The interface feels like a carefully edited atlas opened on a focused study desk: calm, scholarly, and encouraging, with enough clinical precision to support serious review without impersonating an official institution. Deep navy frames major destinations, white paper surfaces hold the learning material, and measured optical geometry gives the identity a subject-specific signature.

The system is information-rich but not visually frantic. Editorial serif headings create orientation and authority; a plain sans-serif carries instructions and long-form learning; compact monospaced labels mark sequence and data. Course accents help students locate themselves, while teal remains the consistent interaction color. Avoid gamified edtech tropes, glossy commercial dashboards, and ornamental clinical imagery that competes with course content.

**Key Characteristics:**

- Editorial serif hierarchy over a practical sans-serif reading layer.
- Midnight navy anchors with white paper surfaces on a cool page wash.
- Clinical teal for interaction, using its darker ink and action tone where normal-size text or white button labels require stronger contrast; course colors remain orienting accents.
- Fine rules, square containers, compact curved controls, and circular optical motifs.
- Responsive, evidence-aware layouts that remain calm under dense educational content.

## Colors

The palette pairs dark anatomical navy with cool paper neutrals, then uses restrained clinical and course accents to clarify action, content family, and state.

### Primary

- **Midnight Anatomy:** The authoritative field for headers, heroes, privacy panels, recommendations, and high-contrast framing.
- **Clinical Teal:** The primary interaction voice for calls to action, progress, selected states, links, and completion cues. Its pale companion supports selected or explanatory surfaces.

### Secondary

- **Diagram Blue:** A cool instructional accent for diagrams, mechanisms, course identity, progress, and secondary structured emphasis.
- **Recall Coral:** A warm recall signal for hero emphasis, submission actions, flags, warnings, clinical connections, and error-adjacent feedback. Use the pale companion for supportive warning surfaces.

### Tertiary

- **Perception Violet:** A course-orientation accent for visual-perception content and its related progress cues.
- **Lecture Gold:** A course and evidence accent for lecture-specific identity, source cautions, and warm informational states.

### Neutral

- **Study Ink:** The default high-contrast text color on light surfaces.
- **Quiet Text:** Supporting copy, metadata, secondary labels, and de-emphasized detail.
- **Fine Line:** Borders, dividers, table rules, and structural separation.
- **Paper:** Primary reading, card, dialog, and control surface.
- **Page Wash:** The cool off-white page foundation that separates paper surfaces without visual noise.
- **Focus Gold:** The dedicated keyboard-focus outline; it is functional, conspicuous, and never repurposed as decoration.

### Named Rules

**The One Interaction Voice Rule.** Clinical Teal owns ordinary action and selection. Course accents orient content; they do not replace the interaction color without a semantic reason.

**The Evidence Color Rule.** Coral and gold must communicate a real distinction such as urgency, submission, source caution, or course identity—not generic excitement.

## Typography

**Display Font:** Georgia (with Times New Roman and serif fallbacks)  
**Body Font:** Segoe UI (with Arial and sans-serif fallbacks)  
**Label/Mono Font:** SFMono-Regular (with Consolas and Liberation Mono fallbacks)

**Character:** The serif is editorial, human, and academically composed; the sans-serif is familiar and highly legible for sustained study. Monospace appears sparingly for numbering, technical identifiers, and compact data—not for general prose.

### Hierarchy

- **Display:** Regular serif, fluid and tightly tracked, for the home hero and the largest destination headings.
- **Headline:** Regular serif with a compact line-height for course, module, hub, dialog, and section introductions.
- **Title:** Regular serif around the 28–30px range for cards, questions, metrics, and local content headings.
- **Headline:** A 38px editorial bridge between local titles and fluid destination displays.
- **Card Title:** The 30px editorial title role for local atlas plates and grouped learning surfaces.
- **Question Title:** The editorial title at a responsive 24–30px operational scale so answer content remains visible on phones.
- **Metric Value:** The 30px editorial numeral role for result, progress, and summary values.
- **Subheading:** An 18px sans-serif role for compact reading hierarchy below editorial titles.
- **Body:** Regular sans-serif with generous line-height for explanations and study prose; long reading text should remain in a comfortable measure, generally no wider than about 70 characters.
- **Body Small:** Regular sans-serif for cards, metadata explanations, controls, and supporting text.
- **Caption:** A 12px sans-serif role for secondary metadata and compact supporting detail.
- **Label:** Heavy uppercase sans-serif with wide tracking for eyebrows, course codes, state labels, and metric captions.
- **Data Label:** Small monospace for numbered markers, compact identifiers, and technical sequence cues.

### Named Rules

**The Editorial-to-Operational Rule.** Serif establishes place and meaning; sans-serif carries instructions and sustained reading; monospace identifies data. Do not swap those jobs casually.

**The Quiet Weight Rule.** Large serif headings rely on scale and spacing, not bold weight. Reserve heavy sans-serif for compact labels and actions.

## Layout

The system uses fluid page gutters with fixed maximum reading and dashboard widths. Major hubs and grids cap near 1380px; study layouts cap near 1330px; assessment workspaces cap near 1220px. Desktop compositions favor two-column course cards, three-column module grids, sidebar-plus-content study layouts, and navigator-plus-question assessment layouts. Repeated gaps cluster around 12, 18, 22, 24, 32, 48, and 64px, with fluid `clamp()` padding for large regions.

Desktop structure progressively collapses rather than merely shrinking. Course grids become one column around 1100px, study and assessment sidebars collapse around 1000–980px, and most content becomes a single column around 740px. At phone widths, the header wraps into two rows, primary navigation shares the full width, course imagery shortens, filters stack, and touch targets remain at least 44–48px high. Tables and dense module progress rows scroll horizontally when their structure cannot collapse truthfully.

**The Reading First Rule.** On narrow screens, preserve the main learning or question flow before auxiliary navigation, metadata, and decorative imagery.

**The Honest Reflow Rule.** Dense relationships may scroll or restack, but must not be compressed until labels, values, or controls become ambiguous.

## Elevation & Depth

Depth is quietly lifted: cool tonal layering and fine borders do most of the structural work, while low-opacity ambient shadows separate important paper surfaces. Cards use restrained broad shadows; interactive primary actions receive a compact teal-tinted lift; dialogs and enlarged figures receive the strongest elevation against a darkened backdrop. Insets communicate selection or progress without making content feel detached.

### Shadow Vocabulary

- **Card Ambient** (`0 12px 38px rgba(20,39,57,.06)`): Course and module cards that need slight separation from the page wash.
- **Workspace Ambient** (`0 16px 48px rgba(31,54,70,.06)`): Assessment and large working surfaces.
- **Action Lift** (`0 8px 25px rgba(20,143,145,.22)`): Primary actions only.
- **Dialog Lift** (`0 30px 100px rgba(0,0,0,.42)`): Enlarged figures and modal content over a backdrop.

### Named Rules

**The Quiet Lift Rule.** Resting surfaces remain restrained. Strong depth is reserved for modal hierarchy or a direct interactive emphasis.

## Shapes

The form language contrasts architectural rectangular surfaces with gently curved controls and circular optical details. Cards, notes, tables, assessment choices, and callouts are predominantly square-cornered and border-defined. Buttons use a compact 7px radius; inputs use 4–8px; filter chips use a pill shape only because they represent compact selectable categories. Circular forms belong to the eye mark, iris motif, progress rings, numbered markers, close buttons, and other genuinely radial functions.

**The Optical Circle Rule.** Circles signal the product's optical identity or a naturally radial control. Do not scatter decorative pills and circles across ordinary content.

**The Paper Edge Rule.** Content surfaces should read as sheets, panels, and atlas plates; keep their corners square unless interaction semantics benefit from curvature.

## Components

Components feel tactile and confident: clear targets, fine structural borders, restrained state changes, and no ambiguous decoration.

### Buttons

- **Shape:** Compactly curved controls with a 7px radius and a 48px standard minimum height.
- **Primary:** Clinical Teal with white text, strong sans-serif action weight, 22px horizontal padding, and a quiet teal action shadow.
- **Hover / Focus:** Hover darkens teal and lifts by 1px. Keyboard focus uses a 3px Focus Gold outline with a 3px offset. Reduced-motion preferences remove meaningful transition duration.
- **Secondary:** White paper, Study Ink text, and a fine cool border; hover shifts border and text to Clinical Teal.
- **Text:** Underlined Clinical Teal text with a clear underline offset; use for tertiary navigation and low-emphasis actions.
- **Destructive:** Destructive meaning is expressed with dark coral-red text and explicit copy, not by making every dangerous action a filled red button.

### Chips

- **Style:** Filter chips are white, fine-bordered, pill-shaped controls with 44px minimum height and a compact checkbox or radio affordance.
- **State:** Selected chips use a very pale Clinical Teal surface and a Clinical Teal border. At narrow phone widths they become full-width soft rectangles for easier scanning and touch.

### Cards / Containers

- **Corner Style:** Square atlas plates rather than rounded dashboard tiles.
- **Background:** Paper over Page Wash, usually with a Fine Line border.
- **Shadow Strategy:** Card Ambient or a still quieter dashboard shadow; dense metric tiles may remain completely flat.
- **Border:** Course and module cards receive a 4px top rule in the relevant course accent.
- **Internal Padding:** Usually 20–38px, growing with content complexity and viewport size.

### Inputs / Fields

- **Style:** White background, Study Ink text, a 1px cool border, and a small 4px radius. Text areas resize vertically and retain comfortable line-height.
- **Focus:** The global Focus Gold outline is mandatory; selected answer rows also gain a teal border, pale teal surface, and inset teal rule.
- **Error / Disabled:** Validation uses a pale coral field with a left coral rule. Disabled groups reduce opacity without removing labels or state context.

### Navigation

The header is a Midnight Anatomy band with a compact optical mark, uppercase brand label, quiet privacy note, and three plain-language destinations. Navigation controls are transparent at rest, subtly lightened on hover and current state, and wrap below the brand on small screens rather than disappearing into an unlabeled menu.

### Study Callouts

Callouts use a pale semantic field and a 3–4px left rule: teal for learning structure, blue for mechanisms, coral for clinical or corrective emphasis, and gold for source caution. Labels are compact and explicit; color alone never carries the meaning.

### Assessment Choices

Answer rows are square paper controls with a visible native input, generous 58px minimum height, and a fine border. Selection adds a pale teal field, teal border, and inset leading rule. Flagged, answered, current, correct, and incorrect states require text, shape, or border differences in addition to color.

## Do's and Don'ts

### Do:

- **Do** use Midnight Anatomy to frame major destinations and Paper on Page Wash for sustained study.
- **Do** keep Clinical Teal as the ordinary action and selection color across courses.
- **Do** use Georgia for orientation and editorial hierarchy, Segoe UI for reading and operation, and monospace only for compact technical cues.
- **Do** preserve 44–48px touch targets, visible Focus Gold outlines, reduced-motion behavior, and non-colour-only state cues.
- **Do** let course accents identify content families through top rules, progress, labels, and pale supporting fields.
- **Do** keep large learning surfaces square, bordered, and quietly lifted.

### Don't:

- **Don't** present the interface as an official KNUST portal through institutional seals, ceremonial styling, or unsupported authority cues.
- **Don't** turn the product into a gamified edtech dashboard with confetti, streaks, glossy gradients, or decorative scoring theatrics.
- **Don't** use course colors as competing primary-action colors or decorate unrelated elements with them.
- **Don't** replace explicit labels, instructions, or status text with color alone.
- **Don't** round every container into a pill or soft tile; reserve curvature for controls, chips, and optical geometry.
- **Don't** introduce heavy shadows, glass effects, or ornamental clinical imagery that competes with the actual course figures.
