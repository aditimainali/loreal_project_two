import type {ProductSpotlight, PromptStarter} from '../types/chat';

export const HERO_ATELIER_IMAGE =
  './src/assets/images/loreal_hero_atelier_1795761260155.jpg';

export const PRODUCT_SPOTLIGHTS: ProductSpotlight[] = [
  {
    id: 'revitalift-hyaluronic',
    category: 'Skincare',
    line: 'Revitalift Derm Intensives',
    name: '1.5% Pure Hyaluronic Acid Serum',
    keyActive: 'Macro & Micro Hyaluronic Acid',
    description:
      'Dual-molecular hydration serum formulated to visibly plump skin, smooth fine dehydration lines, and reinforce barrier resilience without heaviness.',
    image: './src/assets/images/loreal_skincare_serum_1795761262317.jpg',
    imageAlt:
      'L’Oréal ruby glass hyaluronic acid facial serum bottle resting on warm travertine stone',
    advisorPrompt:
      'Tell me how to layer the Revitalift 1.5% Pure Hyaluronic Acid Serum into a morning and evening skincare routine.',
  },
  {
    id: 'true-match-nude',
    category: 'Makeup',
    line: 'True Match Nude',
    name: 'Plumping Tinted Serum & Color Riche',
    keyActive: '1% Hyaluronic Acid · Mineral Pigments',
    description:
      'Breathable skin-first foundation serum paired with satin-matte lip pigments for luminous, buildable Parisian coverage that moves naturally.',
    image: './src/assets/images/loreal_makeup_foundation_1795761261424.jpg',
    imageAlt:
      'L’Oréal glass tinted serum foundation bottle beside a black and gold matte lipstick on travertine',
    advisorPrompt:
      'Help me choose between True Match Nude Tinted Serum and Infallible Fresh Wear, plus a matching Color Riche lip shade.',
  },
  {
    id: 'elvive-hyaluron-plump',
    category: 'Haircare',
    line: 'Elvive Hyaluron Plump',
    name: '72H Moisture Replenishing System',
    keyActive: '2% Hyaluronic Care Complex',
    description:
      'Weightless botanical haircare elixir and cleansing ritual engineered to seal the hair cuticle, restore bounce, and tame humidity-induced frizz.',
    image: './src/assets/images/loreal_haircare_elixir_1795761262419.jpg',
    imageAlt:
      'Translucent amethyst glass botanical haircare serum bottle on polished travertine marble',
    advisorPrompt:
      'Design a complete L’Oréal Elvive haircare routine for dry, frizz-prone, color-treated hair.',
  },
  {
    id: 'loreal-luxe-fragrance',
    category: 'Fragrances',
    line: 'L’Oréal Luxe Haute Parfumerie',
    name: 'Warm Amber & Floral Signatures',
    keyActive: 'Orange Blossom · Vanilla Bourbon · Amber',
    description:
      'Explore iconic L’Oréal Luxe fragrance silhouettes across warm floral, luminous citrus, and woody amber accords curated for day-to-evening wear.',
    image: './src/assets/images/loreal_fragrance_flacon_1795761262468.jpg',
    imageAlt:
      'Faceted architectural crystal perfume flacon with warm amber scent and gold geometric cap',
    advisorPrompt:
      'Recommend a signature fragrance from the L’Oréal Luxe portfolio if I love warm amber, vanilla, and white florals.',
  },
];

export const PROMPT_STARTERS: PromptStarter[] = [
  {
    id: 'skincare-routine',
    category: 'Skincare',
    label: 'Morning anti-aging & hydration routine',
    prompt:
      'Can you build a 4-step morning skincare routine using L’Oréal Paris Revitalift products for combination skin?',
  },
  {
    id: 'makeup-base',
    category: 'Makeup',
    label: 'Long-wear luminous base & lip pairing',
    prompt:
      'What L’Oréal makeup products give a natural, long-wearing radiant finish for warm-neutral undertones?',
  },
  {
    id: 'haircare-repair',
    category: 'Haircare',
    label: 'Repair ritual for heat-styled hair',
    prompt:
      'My hair feels brittle from heat styling. Which L’Oréal Elvive or EverPure routine should I follow?',
  },
  {
    id: 'fragrance-guide',
    category: 'Fragrances',
    label: 'Day-to-evening fragrance layering',
    prompt:
      'Compare fresh floral vs. warm amber fragrances in the L’Oréal Luxe portfolio for evening wear.',
  },
];
