import heroEditorial from '../assets/images/hero-editorial.jpg';
import featureChandelierDiamonds from '../assets/images/feature-chandelier-diamonds.jpg';
import campaignGoldSlate from '../assets/images/campaign-gold-slate.jpg';
import collectionRings from '../assets/images/collection-rings.jpg';
import collectionNecklaces from '../assets/images/collection-necklaces.jpg';
import collectionEarrings from '../assets/images/collection-earrings.jpg';
import collectionBracelets from '../assets/images/collection-bracelets.jpg';
import moodGemstones from '../assets/images/mood-gemstones.jpg';
import moodMetals from '../assets/images/mood-metals.jpg';
import moodSketches from '../assets/images/mood-sketches.jpg';
import moodTextures from '../assets/images/mood-textures.jpg';
import conceptPearlPendant from '../assets/images/concept-pearl-pendant.jpg';
import conceptSignetRing from '../assets/images/concept-signet-ring.jpg';
import conceptEmeraldStudy from '../assets/images/concept-emerald-study.jpg';
import conceptSapphirePendant from '../assets/images/concept-sapphire-pendant.jpg';

export const HERO_DATA = {
  eyebrow: 'THE ART OF FINE JEWELLERY',
  headlineLine1: 'Elegance That Speaks.',
  headlineLine2: 'Beauty That Lasts.',
  description:
    'Discover a world where artistic imagination meets timeless jewellery design. Every creation tells a story of elegance, craftsmanship and individuality.',
  campaignBadge: 'THE SIGNATURE COLLECTION — 2026',
  image: heroEditorial,
  imageAlt:
    'Luxury 18k antique gold solitaire diamond jewellery and delicate chain staged in dramatic black and warm gold lighting',
  captionTitle: 'The Signature Solitaire & Chain Study',
  captionDetail: 'Concept Portfolio Study · 18k Antique Gold'
};

export const LUXURY_COLLECTIONS = [
  {
    id: '01',
    title: 'The Diamond Collection',
    category: 'Diamond Studies',
    subtitle: 'High-dispersion pear & marquise crystal compositions',
    image: featureChandelierDiamonds,
    description:
      'Faceted marquise clusters and cascading pear-cut drops studied against dark obsidian slate to examine fire, symmetry, and nocturnal brilliance.',
    inspirationNote:
      'Inspired by chandelier light refraction and clean geometric suspension.',
    details: [
      { label: 'Classification', value: 'Concept Design Study' },
      { label: 'Cut Focus', value: 'Pear & Marquise Facets' },
      { label: 'Proposed Metal', value: '18k Antique Gold' }
    ],
    showAtelierCta: false
  },
  {
    id: '02',
    title: 'Royal Necklace Collection',
    category: 'Necklaces',
    subtitle: 'Openwork filigree & articulated pendant silhouettes',
    image: collectionNecklaces,
    description:
      'A poetic openwork pendant silhouette pairing fine pavé motifs with a suspended pear-cut centerpiece on a whisper-fine chain.',
    inspirationNote:
      'Rooted in botanical wing symmetry and lightweight negative space.',
    details: [
      { label: 'Classification', value: 'Concept Design Study' },
      { label: 'Silhouette', value: 'Articulated Filigree Pendant' },
      { label: 'Proposed Metal', value: '18k Champagne Gold' }
    ],
    showAtelierCta: false
  },
  {
    id: '03',
    title: 'Elegant Earrings',
    category: 'Earrings',
    subtitle: 'Architectural gold links & luminous evening drops',
    image: collectionEarrings,
    description:
      'Linear gold bar studs transitioning through sculpted oval links into pear-shaped drops engineered for graceful movement.',
    inspirationNote:
      'Balancing crisp architectural geometry with fluid drop proportions.',
    details: [
      { label: 'Classification', value: 'Concept Design Study' },
      { label: 'Silhouette', value: 'Articulated Drop Earrings' },
      { label: 'Proposed Metal', value: '18k Polished Gold' }
    ],
    showAtelierCta: false
  },
  {
    id: '04',
    title: 'Signature Rings',
    category: 'Rings',
    subtitle: 'Botanical petal halos & cathedral solitaire mounts',
    image: collectionRings,
    description:
      'Sculpted floral pavé petals framing a brilliant-cut solitaire center stone atop a slender, luminous antique gold band.',
    inspirationNote:
      'Explore the interactive 3D ring model in the Design Studio below.',
    details: [
      { label: 'Classification', value: 'Concept Design Study' },
      { label: '3D Experience', value: 'Interactive Ring in Design Studio' },
      { label: 'Proposed Metal', value: '18k Champagne & Antique Gold' }
    ],
    showAtelierCta: true
  }
];

export const MODEL_CAMPAIGNS = [
  {
    id: 'campaign-necklace',
    tag: '01 · DIAMOND NECKLACE CAMPAIGN',
    title: 'Royal Sapphire & Diamond Drop',
    caption: 'Hand-rendered royal pendant study uniting pear framing, pavé borders, and freshwater pearl drop.',
    image: conceptSapphirePendant,
    aspect: 'portrait',
    details: [
      { label: 'Campaign Study', value: 'Diamond & Sapphire Necklace' },
      { label: 'Status', value: 'Gouache & Orthographic Concept' }
    ]
  },
  {
    id: 'campaign-earrings',
    tag: '02 · ELEGANT EARRINGS & GOLD FINISH',
    title: 'Sculpted Antique & Rose Gold',
    caption: 'Contrasting mirror-polished curves, satin brushing, and fine twisted wire across precious alloys.',
    image: campaignGoldSlate,
    aspect: 'portrait',
    details: [
      { label: 'Campaign Study', value: 'Precious Metalwork Edition' },
      { label: 'Status', value: 'Surface & Finish Study' }
    ]
  },
  {
    id: 'campaign-bridal-bracelet',
    tag: '03 · BRIDAL JEWELLERY CAMPAIGN',
    title: 'Laurel Botanical Cuff',
    caption: 'Articulated satin-gold leaf links with graduated micro-pavé accents contoured for ceremonial elegance.',
    image: collectionBracelets,
    aspect: 'portrait',
    details: [
      { label: 'Campaign Study', value: 'Bridal Bracelet Concept' },
      { label: 'Status', value: 'Concept Design Study' }
    ]
  },
  {
    id: 'campaign-statement',
    tag: '04 · MODERN STATEMENT CAMPAIGN',
    title: 'Architectural Metal & Light',
    caption: 'Bold faceted planes of 18k antique gold, blush rose gold, and satin platinum on dark slate.',
    image: moodMetals,
    aspect: 'portrait',
    details: [
      { label: 'Campaign Study', value: 'Modern Statement Form' },
      { label: 'Status', value: 'Material & Texture Study' }
    ]
  }
];

export const BRIDAL_CAMPAIGN = {
  eyebrow: 'ROYAL BRIDAL COLLECTION',
  heading: 'AN ETERNAL BRIDAL STORY',
  description:
    'Celebrating timeless traditions through the art of exquisite jewellery design—pairing ceremonial heritage proportions with luminous diamond geometry and warm antique gold.',
  note: 'Bridal Concept Showcase · Original Design Direction (Not Commercial Merchandise)',
  image: moodGemstones,
  imageAlt: 'Curated bridal gemstones including diamond, emerald, burgundy garnet, champagne sapphire, and natural pearls'
};

export const DESIGNER_STORY = {
  eyebrow: 'DESIGNER STORY',
  heading: 'BEHIND EVERY CREATION IS A STORY.',
  image: moodSketches,
  imageAlt: 'Traditional jewellery gouache paintings, orthographic technical sketches, brass calipers, and loupe on wooden atelier bench',
  lead: 'I am Kaluva Sudha Yasaswini — an aspiring jewellery designer and B.Tech Information Technology student.',
  body1:
    'My creative journey grows from an appreciation for subtle elegance: how delicate proportions, luminous stone cuts, and warm antique gold surfaces come together to express individuality.',
  body2:
    'Combining creative design curiosity with a technical background in Information Technology allows me to bridge hand-drawn jewellery concepts with interactive 3D digital visualization—presenting honest design studies as I continue learning and evolving.',
  pillars: [
    { label: 'EDUCATION', value: 'B.Tech Information Technology' },
    { label: 'DISCIPLINE', value: 'Jewellery Concepts & Aesthetics' },
    { label: 'TECHNOLOGY', value: 'Three.js 3D Digital Studio' }
  ]
};

export const DESIGN_PROCESS = [
  {
    step: '01',
    title: 'Inspiration',
    description: 'Gathering visual references from classical motifs, botanical curves, light play, and nocturnal architecture.'
  },
  {
    step: '02',
    title: 'Concept & Sketch',
    description: 'Translating early ideas into graphite thumbnails, proportional elevations, and gouache colour studies.'
  },
  {
    step: '03',
    title: 'Material Exploration',
    description: 'Evaluating 18k antique gold, rose gold, platinum finishes, and harmonious gemstone pairings.'
  },
  {
    step: '04',
    title: 'Digital Design',
    description: 'Building interactive 3D geometry in Three.js to study curvature, reflections, and spatial balance.'
  },
  {
    step: '05',
    title: 'Final Creation',
    description: 'Curating documented concept studies with editorial presentation and honest design specifications.'
  }
];

export const CONCEPT_GALLERY = [
  {
    id: 'concept-pearl',
    badge: 'CONCEPT DESIGN STUDY · 01',
    title: 'Pearl Pendant',
    subtitle: 'Aurelia Baroque Pearl & Garnet Medallion',
    image: conceptPearlPendant,
    materials: '18k Rose-Champagne Gold · Baroque Pearl · Deep Garnet',
    description:
      'An organic openwork frame cradling an asymmetrical freshwater baroque pearl beneath a bezel-set burgundy garnet accent.',
    inspirationNote:
      'Created as a concept study contrasting sculptural gold curves against organic pearl lustre.'
  },
  {
    id: 'concept-ring',
    badge: 'CONCEPT DESIGN STUDY · 02',
    title: 'Signature Ring',
    subtitle: 'Travertine Brushed Signet Solitaire',
    image: conceptSignetRing,
    materials: 'Satin-Brushed 18k Antique Gold · Brilliant-Cut Crystal',
    description:
      'A modern signet-inspired solitaire ring concept with softly tapered brushed gold shoulders and low-profile light clearance.',
    inspirationNote:
      'Explores architectural solidity and tactile matte gold grain paired with crisp facet reflections.'
  },
  {
    id: 'concept-emerald',
    badge: 'CONCEPT DESIGN STUDY · 03',
    title: 'Emerald Study',
    subtitle: 'Vendôme Step-Cut & Baguette Elevation',
    image: conceptEmeraldStudy,
    materials: '18k Yellow Gold Concept · Step-Cut Center & Side Baguettes',
    description:
      'An architectural three-stone proportion study combining gouache illustration with precise front and profile drafting.',
    inspirationNote:
      'Practiced to align traditional orthographic ring elevations with balanced baguette shoulder angles.'
  }
];

export const INSPIRATION_TILES = [
  {
    id: 'insp-textures',
    label: 'TEXTURES & PALETTE',
    title: 'Travertine, Silk & Gold Leaf',
    image: moodTextures
  }
];
