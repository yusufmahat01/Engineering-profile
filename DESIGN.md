---
name: Engineering profile of Muhammad Yusuf Bin Mahat
description: An engineer's portfolio, painted like a rocket the team built and flew.
colors:
  navy: "#0a1f3a"
  navy-lift: "#14304f"
  gold: "#f6c200"
  gold-lift: "#ffd433"
  ground: "#dfe7ee"
  paper: "#ffffff"
  ink-2: "#42566c"
  ink-2-on-navy: "#b9c7d6"
  rule: "#b9c6d2"
  rule-on-ground: "#a9b9c8"
  rule-on-navy: "#35506e"
  steel: "#7f98b3"
typography:
  display:
    fontFamily: 'Archivo, "Archivo Wide Stand-in", Arial, sans-serif'
    fontSize: "calc(min(100cqw - 2 * var(--gutter), var(--max)) / 16.8)"
    fontWeight: 740
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: 'Archivo, "Archivo Wide Stand-in", Arial, sans-serif'
    fontSize: "min(clamp(1.9rem, 1.1rem + 2.9vw, 3.5rem), 13vw)"
    fontWeight: 720
    lineHeight: 1.04
    letterSpacing: "-0.024em"
    fontVariation: "'wdth' 125"
  headline-small:
    fontFamily: 'Archivo, "Archivo Wide Stand-in", Arial, sans-serif'
    fontSize: "clamp(1.625rem, 1.2rem + 1.6vw, 2.5rem)"
    fontWeight: 720
    lineHeight: 1.04
    letterSpacing: "-0.024em"
    fontVariation: "'wdth' 125"
  statement:
    fontFamily: 'Archivo, "Archivo Wide Stand-in", Arial, sans-serif'
    fontSize: "clamp(1.625rem, 1.15rem + 1.75vw, 2.625rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.014em"
    fontVariation: "'wdth' 112"
  title-large:
    fontFamily: 'Archivo, "Archivo Wide Stand-in", Arial, sans-serif'
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2.125rem)"
    fontWeight: 720
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: 'Archivo, "Archivo Wide Stand-in", Arial, sans-serif'
    fontSize: "1.25rem"
    fontWeight: 680
    lineHeight: 1.25
    letterSpacing: "-0.008em"
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: 'Archivo, "Archivo Text Stand-in", Arial, sans-serif'
    fontSize: "clamp(1.125rem, 0.95rem + 0.55vw, 1.375rem)"
    fontWeight: 420
    lineHeight: 1.45
  body:
    fontFamily: 'Archivo, "Archivo Text Stand-in", Arial, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 420
    lineHeight: 1.6
  data:
    fontFamily: 'Archivo, "Archivo Text Stand-in", Arial, sans-serif'
    fontSize: "1.1875rem"
    fontWeight: 420
    lineHeight: 1.3
    fontFeature: "'tnum'"
  label:
    fontFamily: 'Archivo, "Archivo Text Stand-in", Arial, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.2
  caption:
    fontFamily: 'Archivo, "Archivo Text Stand-in", Arial, sans-serif'
    fontSize: "1rem"
    fontWeight: 420
    lineHeight: 1.45
  mark:
    fontFamily: 'Archivo, "Archivo Text Stand-in", Arial, sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 420
    lineHeight: 1.3
rounded:
  control: "4px"
  focus: "2px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  gap: "clamp(20px, 2.6vw, 40px)"
  section: "clamp(76px, 9vw, 132px)"
  bar: "60px"
  max: "1604px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
    height: "52px"
  button-gold-hover:
    backgroundColor: "{colors.gold-lift}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
    height: "52px"
  button-outline-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  button-outline-on-navy:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
    height: "52px"
  button-outline-on-navy-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
  arrow-button:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    size: "48px"
  arrow-button-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  bay-button:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    height: "44px"
  bay-button-hover:
    backgroundColor: "{colors.paper}"
  bay-button-chosen:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  bar:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.navy}"
    height: "{spacing.bar}"
  bar-cv:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  bar-cv-hover:
    backgroundColor: "{colors.navy-lift}"
  menu-panel:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "8px 20px"
    width: "min(260px, 80vw)"
  rocket-window:
    backgroundColor: "rgb(255 255 255 / .16)"
    rounded: "{rounded.control}"
---

# Design System: Engineering profile of Muhammad Yusuf Bin Mahat

## Overview

**Creative North Star: "The Painted Airframe"**

The site is painted like Tuah, the small competition rocket in the first screen. Tuah has a white body, a navy nose, a navy wedge at the tail, and a gold crescent and star. The page uses the same paint: pale sky ground, white, deep navy and one gold. The colours come from a real object, so the page needs no other decoration.

Real photographs and drawings carry the page. Rockets are shown from the side, and rockets that stand together are drawn at one scale. Names and headings use very wide letters, like a name painted along a body tube. Reading text uses the same typeface at normal width. The page refuses two habits of rocket websites: black screens with glowing colours, and white lines on blueprint blue.

There is one planned movement. When the page opens, the rocket slides into place and, on a wide screen, the navy field rises under it (1.3 seconds). After that, things move only when the reader uses a control. If the reader's device asks for less motion, the opening, the smooth scrolling and the glides are off.

**Key Characteristics:**
- Four paints: pale sky, white, navy and one gold.
- One typeface, Archivo. The width of the letters shows importance.
- Navy fields cut with a long curve, like the paint on Tuah's tail.
- Rockets at one scale, nose left on a wide screen and nose up on a phone.
- Flat surfaces, square photographs, 4px corners on controls only.
- No cards. Space and thin lines make the groups.

## Colors

Four paints from one rocket. There is no neutral grey: each grey is a lighter step of the navy. Selected text is navy on gold, and the scroll bar is navy on Pale Sky.

### Primary
- **Tail Navy** (#0a1f3a): Main text and line work on light sections, the background of the navy fields, and the CV button in the top bar.
- **Lifted Navy** (#14304f): One step lighter. Hover on the CV button in the top bar, and on table rows in a navy field.

### Secondary
- **Crescent Gold** (#f6c200): The only accent. It marks the main action, the item chosen now, the leading result, the email address, and the keyboard focus on navy.
- **Bright Gold** (#ffd433): Hover on the gold button, nothing else.

### Neutral
- **Pale Sky** (#dfe7ee): The ground of the top bar, the first screen, and the Inside, CAD and Papers sections.
- **White** (#ffffff): The ground of the other light sections, the paper behind every drawing, and the text on navy.
- **Slate** (#42566c): Secondary text on light grounds: captions, labels, dates, file sizes.
- **Mist** (#b9c7d6): Secondary text on navy.
- **Line Blue** (#b9c6d2 on white, #a9b9c8 on Pale Sky, #35506e on navy): The thin lines between rows. Each ground has its own value.
- **Steel** (#7f98b3): Data bars on navy. The leading row is gold instead.

### Named Rules
**The Gold Points Rule.** Gold always points at something: the main action, the item chosen now, the leading result, the address to write to. It is never the background of a section and never decoration.

**The Navy Edge Rule.** On white and on Pale Sky a gold line needs navy with it, because gold alone is too pale there (1.7:1 and 1.3:1). Use a navy edge along the gold line, as on the rocket window, the chosen drawing and the current link in the top bar, or a bold navy name beside it, as on the chosen bay. Never set gold text on these grounds.

**The Field Switch Rule.** A navy field sets its background and changes five values (`--ink`, `--on-ink`, `--ink-2`, `--rule`, `--focus`), and everything inside follows. Its contents are not styled a second time.

## Typography

**Display Font:** Archivo at 125% width (with Arial, sans-serif)
**Body Font:** Archivo at 100% width (with Arial, sans-serif)

One variable font file, served from the site itself, holds every width and weight. Wide letters look like painted titling. Normal width stays easy to read. The code sets the width with `font-stretch`. Two resized copies of Arial hold the space while the font loads, so the text does not jump. There is no second typeface and no monospace.

### Hierarchy
- **Display** (740, width 125%, line height 1, -0.025em): The name. Its size comes from the page width, so it fills one full line: 79px on a 1440px screen, 95px at most. On a phone it takes two lines, and the divisor is 10.6 instead of 16.8. The email address in the contact field uses the same cut, up to 5rem.
- **Headline** (720, width 125%, up to 3.5rem, line height 1.04): Section headings. A small cut, up to 2.5rem, heads the paired lists, such as Education and Certificates.
- **Statement** (600, width 112%, up to 2.625rem, line height 1.18): A full sentence used as a heading on navy. It is lighter and narrower because it runs over several lines. The contact heading is a smaller one, up to 2rem.
- **Title, large** (720, width 125%, up to 2.125rem, line height 1.1): Names of rockets and projects.
- **Title** (680, width 112%, 1.25rem, line height 1.25): Jobs, degrees, test grains, drawings. Titles of papers are long, so they use normal width at 620.
- **Lead** (420, up to 1.375rem, line height 1.45): The text under the name.
- **Body** (420, 1.0625rem, line height 1.6, 68ch at most): All reading text.
- **Data** (420, 1.1875rem, line height 1.3): Numbers in the results table. The leading row is 680.
- **Label** (650, 1.0625rem, line height 1.2): Button text. Links in the bar, document links and bay buttons use 560.
- **Caption** (420, 1rem, line height 1.45): Under pictures, in Slate or Mist.
- **Mark** (420, 0.9375rem, line height 1.3): Names and lengths on a rocket drawing. The chosen bay is 680.

### Named Rules
**The Width Rule.** The width of the letters shows the level: 125% for names and section headings, 112 to 118% for small headings and sentence headings, 100% for reading. Keep the wide cut out of running text.

**The Steady Figures Rule.** Figures that are compared, or that change in place, are tabular: the spec lists, the results table, dates and the sheet counter.

## Layout

The content column is 1604px wide at most, with a side margin of 16 to 56px. Two pictures leave it and run to the screen edge: the first rocket and the test-firing photograph. Most sections have 76 to 132px of space above and below.

Most sections split 7 to 5: the heading on the left, its explanation on the right. The columns are 20 to 40px apart, so the second one starts on the same vertical line in almost every section. Groups of three use equal columns. Inside a group, gaps are small (mostly 8 to 24px).

Two light sections that touch never share a ground. One is white and the other is Pale Sky.

The layout changes at four widths:
- **350px (21.875em) and below:** The name in the bar and the icon in the first CV button are hidden.
- **760px (47.5em):** Columns start. Below this there is one column, and the first rocket stands upright beside the text.
- **860px (53.75em):** The row of links replaces the Menu button.
- **1000px (62.5em):** The full layout. The drawing set moves beside the large sheet.

When the page is printed, navy fields turn white, most controls are left out, and the text of every bay is shown.

### Named Rules
**The One Scale Rule.** Rockets shown together share one scale: each width is the real length divided by 2.9 m, the length of the longest rocket. On a wide screen a 1 metre bar gives the scale. On a phone the rockets stand side by side, at 158px for each metre.

## Elevation & Depth

The page is flat. Depth comes from paint: navy beside Pale Sky, and white paper on Pale Sky. The top bar stays in place while the page scrolls, and it has no shadow.

**Shadow Vocabulary**
- **Menu drop** (`box-shadow: 0 18px 40px -12px rgb(10 31 58 / .5)`): Under the phone menu.
- **Chosen ring** (`box-shadow: 0 0 0 3px #f6c200, 0 0 0 4.5px #0a1f3a`): Around the chosen drawing. It is a hard line with no blur, so it looks like paint, not like light.

### Named Rules
**The Flat Paint Rule.** Only the phone menu has a soft shadow, because it opens over the page. Everything else lies flat.

## Shapes

Controls have 4px corners: buttons, bay buttons, the menu panel, the rocket window and the small portrait in the bar. Sections, photographs and drawings are square. A data bar is square at its start and rounded at its free end.

Lines are thin and exact. Buttons have a 2px border, bay buttons 1.5px, and rows a 1px line between them. A length is shown with a bracket 9px high, as on a drawing. It sits under the 1 metre label and under the name of each bay.

The four icons (down, left, right, copy) were drawn for this site. They use a 24-unit box, a 2-unit line with square ends, and are shown at 20px.

### Named Rules
**The Tail Curve Rule.** A navy field meets a light section in one long curve, taken from the paint on Tuah's tail. Between sections the curve is 40 to 120px high. The one straight edge is the test-firing photograph, which fills the top of its field.

**The Taper Rule.** The line between two rockets starts as a point on the left and grows to 5px on the right, like the navy wedge on Tuah. The same shape, 12 by 5px, marks the items in the job lists.

## Components

### Buttons
Plain and almost square.
- **Shape:** 4px corners, 2px border, 12px by 22px padding, at least 52px high.
- **Gold:** Crescent Gold with navy text (9.9:1). It is kept for the CV download. Hover: Bright Gold.
- **Outline:** No fill. The border and the text take the text colour of the field. Hover fills it: navy with white text on a light ground, white with navy text in a navy field.
- **States:** Colours change in 0.16s. A pressed button moves down 1px. Keyboard focus is a 3px outline, 3px away, navy on light grounds and gold on navy. No control is ever disabled, so there is no disabled style.
- **Smaller buttons:** The CV button in the bar is navy, 44px high, and turns Lifted Navy on hover. The arrows of the drawing set are 48px squares that fill with navy on hover.

### Chips
Bay buttons, to choose a part of the rocket.
- **Style:** No fill, 1.5px navy border, 4px corners, 8px by 14px padding, at least 44px high.
- **State:** Hover fills with white. The chosen bay is navy with white text. One bay is always chosen.

### Document Links
The most used control. A claim has its document next to it.
- **Style:** The name of the document is underlined, at weight 560. The line has 55% of the strength of the text, which stays above 3:1 on every ground. The file type and size follow in small secondary text (0.875em), for example "PDF, 2.7 MB".
- **State:** Hover makes the underline thicker, from 1px to 2px.

### Lists and Containers
There are no cards. A list is a set of rows with a 1px line between them.
- **Data list:** The label is on the left in secondary text. In the rocket specs, the value is on the right at weight 620.
- **Space in a row:** 6px above and below in the rocket specs, 13px in the facts list, 30px in the job list.

### Inputs
The site has no form. Its one input is the rocket window, described below.

### Navigation
- **Bar:** 60px high, Pale Sky, always at the top. The portrait (40px) and the name are on the left. The links and the CV button are on the right.
- **Hover:** A 2px navy line along the bottom of the link.
- **Current section:** A 3px gold line with a 2px navy line above it.
- **Phone menu:** A Menu button opens a navy panel, 260px wide at most, with rows 50px high. A 3px gold line marks the current section.

### Rocket Window
The signature of the site. The reader slides a gold frame along the rocket and sees that part of the section drawing enlarged below it.
- **Frame:** 4px of gold with a 1.5px navy edge inside and outside. It covers a quarter of the rocket, or 15% on a phone.
- **Drawing:** Navy lines on white, joined to the frame by a pale beam. A bracket above each bay gives its name and length. A label stays over the part of its bay that is in view. It hides when it does not fit whole, because a cut length reads as a wrong number. The chosen bay always shows its label, with the name in bold and a gold line on its bracket. On a phone only the chosen bay has a label.
- **Movement:** The drawing follows the frame directly. A bay button makes it glide there in 0.32 to 0.9 seconds, slowing at the end. Arrow keys go one bay at a time. Home and End go to the first and the last bay.
- **Without the script:** The full drawing scrolls sideways, and the text of every bay is shown.

### Drawing Set
One large sheet with its thumbnails.
- **Chosen thumbnail:** The Chosen ring. Hover on a thumbnail fades it to 70%.
- **Loading and error:** The large sheet fades to 35% while the next one loads. If it does not load, the note under it says so and points to the PDF.

### Results Table
The number comes first, then a bar 8px high under it. The length of the bar is the value divided by the best value in its column. Bars are Steel, and gold in the leading row. On a phone each row becomes a block, with the four figures side by side.

## Do's and Don'ts

### Do:
- **Do** keep gold (#f6c200) for the CV button, the item chosen now and the leading result. Text on gold is navy (#0a1f3a).
- **Do** give a gold line on white or on Pale Sky a navy edge of at least 1.5px, or a bold navy name beside it.
- **Do** change `--ink`, `--on-ink`, `--ink-2`, `--rule` and `--focus` when you add a navy field, and leave its contents alone.
- **Do** draw a new rocket from the side, nose left, at the shared scale (length divided by 2.9 m).
- **Do** write the file type and size next to a document link.
- **Do** make buttons and menu links at least 44px high, with 4px corners on buttons and a 3px focus outline.

### Don't:
- **Don't** set gold text on white or on Pale Sky (1.7:1 and 1.3:1).
- **Don't** add a second accent. Green, orange and red come only from photographs, renders and drawing sheets.
- **Don't** put content in cards, and don't give it a soft shadow.
- **Don't** round photographs, drawings or sections. The small portrait in the bar is the one exception.
- **Don't** put a small label above a heading, and don't set labels in capitals.
- **Don't** fade or slide sections in while the page scrolls.
- **Don't** add another typeface, and don't use the wide cut for running text.
