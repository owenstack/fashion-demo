# Halden — design plan

## Idea

A quiet showroom built like a tailor's pattern table. The cloth earns the sale;
typography and space do the persuading. The one theatrical gesture is the
oversized Halden wordmark at the foot of the hero.

## Color

- Paper `#F1F1EE` is the page ground: cool, neutral, not yellowed.
- Ink `#1B1D1C` carries all small text, including secondary copy.
- Stone `#A9A9A1` is used for rules and borders only. It is too light for small
  text on Paper, so secondary copy uses Loden or Ink.
- Mist `#DCDDD8` marks image fields and form inputs.
- Loden `#343E31` is reserved for the cloth section and footer.
- Garnet `#6B1F2E` appears only on focus rings, the bag count, and "Last few".

## Type

- Display: Newsreader, optical display size, weight 300, tracking -0.01em,
  sentence case. No italics or tinted words.
- Body: Hanken Grotesk 400/500, 16–17px. Prices and UI sit in the same family.
- Scale: 1.25 from a 17px base. Body line-height 1.55, serif text 1.6.
  Maximum measure 62ch.
- No all-caps labels, eyebrow text, or monospace.

## Grid and page structure

12-column asymmetric editorial grid. Left-aligned copy. Section padding
`clamp(72px, 10vw, 160px)`. No rounded cards, shadows, or gradients.

```
HOME
┌────────────────────────────────────────────────────┐
│ Halden      Shop Collections Journal About   Bag(0) │
├────────────────────────────────────────────────────┤
│ subline                       │                     │
│ Clothes made to be worn       │   4:5 hero image    │
│ for years.                    │   cols 8–12         │
│ [Shop new arrivals]           │                     │
│ H A L D E N  — bleeds off the bottom                │
├────────────────────────────────────────────────────┤
│ category rows 1–7             │ swapping image 8–12 │
├────────────────────────────────────────────────────┤
│ one large featured piece 6 cols + four 3-col pieces │
├────────────────────────────────────────────────────┤
│ LODEN — three fabric columns: comp, gsm, mill, age  │
├────────────────────────────────────────────────────┤
│ notes: date | title | one-line summary              │
├────────────────────────────────────────────────────┤
│ newsletter                                           │
│ LODEN footer                                         │
└────────────────────────────────────────────────────┘

COLLECTION
The collection                         24 pieces  Sort
filters 1–3                     product grid 4–12
                                three / two / one columns

PRODUCT
large image + thumb rail 1–7    sticky details 8–12
cloth definition list | fit | shipping + returns
```

The bag is a right-hand slide-in panel with a focus trap, Escape to close, and
focus returned to the bag trigger.

## Principles

1. Evidence over atmosphere: composition, weight, mill, and wear belong in the
   cloth section, not scattered as decoration.
2. Space is the signal. Images sit directly on Paper, without frames.
3. One accent, three jobs. Garnet never becomes decoration.
4. Motion must answer something: the initial wipe, the category swap, the bag
   drawer, and the added-to-bag confirmation.
5. The page must work at 360px and 1920px, by keyboard, and with reduced motion.

## Against the generic defaults

- Cream and terracotta become cool Paper with Loden and a restrained Garnet.
- The centered split hero becomes an asymmetric 12-column composition. The
  headline sits in 1–7, the portrait in 8–12, and the wordmark bleeds off the
  bottom edge.
- Rounded cards with soft shadows become borderless image blocks.
- Uppercase eyebrows and middle-dot metadata are removed. Data is used once,
  in the cloth section, where it carries information.
- The equal featured grid becomes one large piece and four standard pieces.
- Scroll fade-ups and hover lifts are replaced by one load wipe and motion that
  responds to an action.

## Final review

Removed the footer Social column. A single generic Instagram link added a fourth
column without helping anyone choose a piece; the Shop and Help columns carry
the useful routes.
