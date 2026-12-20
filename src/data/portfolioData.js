import heroModelEmerald from '../assets/images/hero-model-emerald.jpg';
import heroEditorial from '../assets/images/hero-editorial.jpg';
import bridalRoyalModel from '../assets/images/bridal-royal-model.jpg';
import showcaseEmeraldNecklace from '../assets/images/showcase-emerald-necklace.jpg';
import showcasePearlEarrings from '../assets/images/showcase-pearl-earrings.jpg';
import showcaseGemstoneBracelet from '../assets/images/showcase-gemstone-bracelet.jpg';
import collectionRings from '../assets/images/collection-rings.jpg';
import collectionNecklaces from '../assets/images/collection-necklaces.jpg';
import collectionEarrings from '../assets/images/collection-earrings.jpg';
import collectionBracelets from '../assets/images/collection-bracelets.jpg';
import featureChandelierDiamonds from '../assets/images/feature-chandelier-diamonds.jpg';
import campaignGoldSlate from '../assets/images/campaign-gold-slate.jpg';
import moodGemstones from '../assets/images/mood-gemstones.jpg';
import moodSketches from '../assets/images/mood-sketches.jpg';
import moodTextures from '../assets/images/mood-textures.jpg';
import conceptPearlPendant from '../assets/images/concept-pearl-pendant.jpg';
import conceptEmeraldStudy from '../assets/images/concept-emerald-study.jpg';
import conceptSapphirePendant from '../assets/images/concept-sapphire-pendant.jpg';

export const BRAND_INFO = {
  name: 'YASASWINI',
  category: 'Fine Jewellery Studio',
  tagline: 'Adorn yourself with stories, crafted in gold and dreams.',
  footerMotto: 'Luxury in Every Detail.',
  designer: 'Kaluva Sudha Yasaswini',
  email: 'yasaswini.kaluva23@gmail.com',
  github: 'https://github.com/yasaswinikaluva-24',
  atelierLocation: 'Hyderabad · Private Studio & Digital Salon',
  hours: 'By Private Appointment · Mon – Sat'
};

export const HERO_DATA = {
  eyebrow: 'HIGH JEWELLERY MAISON · EDITION 2026',
  title: 'YASASWINI',
  scriptAccent: 'Haute Joaillerie',
  tagline: 'Adorn yourself with stories, crafted in gold and dreams.',
  subcopy:
    'A contemporary international fine jewellery house inspired by Indian royal craftsmanship, luminous emeralds, and architectural gold.',
  ctaLabel: 'EXPLORE COLLECTIONS',
  secondaryCta: 'Enter 3D Atelier',
  image: heroModelEmerald,
  imageAlt:
    'Editorial fashion model in emerald silk wearing an elaborate YASASWINI emerald, diamond, and South Sea pearl necklace with matching chandelier earrings against a deep forest green backdrop',
  plateCaption: 'Campaign Plate I · Royal Emerald, Diamond & Pearl Suite'
};

export const COLLECTIONS_DATA = [
  {
    id: '01',
    roman: 'I',
    title: 'Signature Rings',
    category: 'Solitaire & Botanical Halos',
    proportion: 'tall',
    imagePosition: '50% 52%',
    subtitle: 'Sculpted lotus-petal pavé halos and cathedral mounts engineered to elevate solitary fire.',
    image: collectionRings,
    description:
      'Delicate floral pavé petals cradle a brilliant-cut center diamond atop an elongated 18k champagne gold shank, balancing royal Indian botanical grace with contemporary architectural clarity.',
    inspirationNote:
      'Each ring begins as a graphite elevation before being realized in our real-time 3D Atelier below.',
    details: [
      { label: 'Collection', value: 'Signature Rings' },
      { label: 'Stone Focus', value: 'Brilliant Solitaire & Micro-Pavé' },
      { label: 'Precious Alloy', value: '18k Champagne Gold' }
    ],
    showAtelierCta: true
  },
  {
    id: '02',
    roman: 'II',
    title: 'Royal Necklaces',
    category: 'Articulated Couture Silhouettes',
    proportion: 'wide',
    imagePosition: '50% 62%',
    subtitle: 'Whisper-fine gold filigree medallions and suspended pear-cut drops sculpted for fluid light.',
    image: collectionNecklaces,
    description:
      'An airy openwork silhouette uniting diamond-set filigree wings with a suspended pear-cut centerpiece, sculpted to catch warm evening light with effortless fluidity.',
    inspirationNote:
      'Rooted in Indian royal latticework and feather-light suspension.',
    details: [
      { label: 'Collection', value: 'Royal Necklaces' },
      { label: 'Craft Technique', value: 'Openwork Filigree & Pavé' },
      { label: 'Precious Alloy', value: '18k Soft Gold' }
    ],
    showAtelierCta: false
  },
  {
    id: '03',
    roman: 'III',
    title: 'Statement Earrings',
    category: 'Linear Drops & Light Play',
    proportion: 'portrait',
    imagePosition: '50% 48%',
    subtitle: 'Architectural gold links and faceted marquise drops choreographed for luminous movement.',
    image: collectionEarrings,
    description:
      'Crisp geometric gold bars flow through articulated oval links into marquise and pear-cut diamonds, translating classical chandelier proportions into modern evening silhouettes.',
    inspirationNote:
      'Designed around kinetic balance so every turn of the head awakens fresh fire.',
    details: [
      { label: 'Collection', value: 'Statement Earrings' },
      { label: 'Gemstone Cuts', value: 'Marquise & Pear-Cut Diamonds' },
      { label: 'Precious Alloy', value: '18k Polished Champagne Gold' }
    ],
    showAtelierCta: false
  },
  {
    id: '04',
    roman: 'IV',
    title: 'Timeless Bracelets',
    category: 'Botanical Cuffs & Links',
    proportion: 'square',
    imagePosition: '50% 64%',
    subtitle: 'Satin-brushed laurel leaves articulated with micro-pavé brilliance for seamless wrist contour.',
    image: collectionBracelets,
    description:
      'Hand-finished botanical leaf segments alternate between warm brushed gold and luminous pavé diamond clusters, wrapping the wrist in quiet ceremonial splendour.',
    inspirationNote:
      'Inspired by gilded coronation wreaths and heritage Indian cuff articulation.',
    details: [
      { label: 'Collection', value: 'Timeless Bracelets' },
      { label: 'Surface Finish', value: 'Satin Brushed & High Polish' },
      { label: 'Precious Alloy', value: '18k Champagne Gold' }
    ],
    showAtelierCta: false
  }
];

export const SIGNATURE_SHOWCASE = [
  {
    id: 'solitaire-ring',
    index: '01',
    indexLabel: 'No. 01',
    category: 'Signature Solitaire',
    layout: 'feature-wide',
    imagePosition: '62% 52%',
    title: 'The Lumière Solitaire Ring',
    materials: '18k Satin Champagne Gold · 2.4ct Brilliant Diamond',
    caption:
      'A sculptural satin-gold band rising organically into a four-prong bezel cradle that floods the diamond pavilion with warm amber fire.',
    image: heroEditorial,
    description:
      'Forged with a tactile brushed gold shoulder that tapers toward a radiant brilliant-cut solitaire, celebrating architectural restraint and enduring warmth.',
    inspirationNote:
      'Paired with our interactive 3D ring study for bespoke metal and gemstone exploration.',
    details: [
      { label: 'Piece', value: 'Diamond Solitaire Ring' },
      { label: 'Primary Stone', value: 'Round Brilliant Diamond' },
      { label: 'Setting', value: 'Sculpted Half-Bezel Cathedral' }
    ],
    showAtelierCta: true
  },
  {
    id: 'emerald-necklace',
    index: '02',
    indexLabel: 'No. 02',
    category: 'Haute Joaillerie',
    layout: 'portrait-right',
    imagePosition: '50% 50%',
    scriptNote: 'Sovereign Emerald',
    title: 'The Nizami Emerald Collar',
    materials: '18k Champagne Gold · Octagonal Emeralds · Marquise Diamonds',
    caption:
      'Graduated step-cut Zambian emeralds framed by luminous marquise diamond clusters along an articulated gold collar of royal heritage.',
    image: showcaseEmeraldNecklace,
    description:
      'An heirloom statement collar evoking royal court treasuries, pairing deep velvety emerald tables with crisp white diamond petalwork.',
    inspirationNote:
      'Every emerald link is individually hinged to drape seamlessly along the neckline.',
    details: [
      { label: 'Piece', value: 'Emerald Statement Necklace' },
      { label: 'Gemstones', value: 'Step-Cut Emeralds & Marquise Diamonds' },
      { label: 'Metalwork', value: '18k Champagne Gold' }
    ],
    showAtelierCta: false
  },
  {
    id: 'pearl-earrings',
    index: '03',
    indexLabel: 'No. 03',
    category: 'Luminous Heritage',
    layout: 'diptych-left',
    imagePosition: '50% 42%',
    title: 'Apsara South Sea Pearl Drops',
    materials: '18k Champagne Gold · South Sea Pearls · Pavé Diamonds',
    caption:
      'Botanical diamond crests suspending matched teardrop South Sea pearls with a warm ivory orient.',
    image: showcasePearlEarrings,
    description:
      'Intricately pierced floral gold crests encrusted with pavé diamonds culminate in lustrous drop pearls, uniting temple-garden ornamentation with Parisian lightness.',
    inspirationNote:
      'Crafted to frame the jawline with soft, candlelight pearl radiance.',
    details: [
      { label: 'Piece', value: 'Pearl and Gold Earrings' },
      { label: 'Pearls', value: 'Matched South Sea Teardrops' },
      { label: 'Accent Stones', value: 'Full-Cut Pavé Diamonds' }
    ],
    showAtelierCta: false
  },
  {
    id: 'gemstone-bracelet',
    index: '04',
    indexLabel: 'No. 04',
    category: 'Atelier Cuff',
    layout: 'diptych-right',
    imagePosition: '50% 52%',
    title: 'Maharani Emerald & Pearl Line',
    materials: '18k Gold · Step-Cut Emeralds · Diamonds · Akoya Pearls',
    caption:
      'A rhythmic mosaic of vivid emeralds, milgrain-framed diamonds, and luminous pearls in hand-beaded bespoke box links.',
    image: showcaseGemstoneBracelet,
    description:
      'Alternating emerald-cut green gems, crisp white diamonds, and cabochon pearls nestled inside hand-beaded 18k champagne gold links.',
    inspirationNote:
      'Celebrates the iconic green, ivory, and gold trinity of the YASASWINI maison.',
    details: [
      { label: 'Piece', value: 'Luxury Gemstone Bracelet' },
      { label: 'Triad', value: 'Emerald, Diamond & Pearl' },
      { label: 'Craft Detail', value: 'Hand-Milgrain Box Links' }
    ],
    showAtelierCta: false
  }
];

export const STORY_DATA = {
  eyebrow: 'THE HOUSE PHILOSOPHY',
  headlineLine1: 'Jewellery is not merely worn.',
  headlineItalic: 'It is remembered.',
  scriptSignature: 'Yasaswini Studio',
  lead: 'Every creation at YASASWINI begins in quiet reverence—where Indian royal heritage meets contemporary architectural discipline.',
  body1:
    'Founded by Kaluva Sudha Yasaswini, the studio bridges traditional hand-painted gouache craft with modern digital precision. Each silhouette is imagined first on textured cotton paper with brass calipers and fine ink before entering real-time 3D light.',
  body2:
    'Guided by an abiding love for deep emeralds, luminous pearls, and warm champagne gold, our pieces are conceived not as fleeting ornaments, but as intimate heirlooms carrying emotion across generations.',
  primaryImage: moodSketches,
  primaryAlt:
    'Hand-painted jewellery gouache illustrations, technical orthographic drafting, brass calipers, and jeweller loupe on an atelier desk',
  secondaryImage: moodGemstones,
  secondaryAlt:
    'Curated loose emerald, diamond, natural pearls, and burgundy garnet arranged with brass tweezers on warm ivory linen',
  pillars: [
    { label: 'HERITAGE', value: 'Indian Royal Craftsmanship' },
    { label: 'CRAFT', value: 'Gouache & Orthographic Study' },
    { label: 'INNOVATION', value: 'Real-Time 3D Digital Atelier' }
  ]
};

export const BRIDAL_EDIT_DATA = {
  eyebrow: 'THE ROYAL BRIDAL EDIT',
  scriptHeading: 'Sacred Splendour',
  titleLine1: 'A LEGACY OF',
  titleHighlight: 'ELEGANCE',
  supportingPhrase: 'For moments that become heirlooms.',
  description:
    'Inspired by the ceremonial majesty of Indian royal courts, our Bridal Edit layers uncut-style diamonds, deep cabochon emeralds, and luminous South Sea pearls in 18k champagne gold.',
  image: bridalRoyalModel,
  imageAlt:
    'Regal Indian bride in warm ivory and champagne gold embroidered silk wearing layered emerald, diamond, and pearl bridal necklaces, jhumka earrings, and maang tikka against deep forest green velvet',
  highlights: [
    { title: 'Layered Haar & Choker', detail: 'Graduated emeralds & brilliant diamond settings' },
    { title: 'Luminous Pearl Drapes', detail: 'Hand-knotted pearls in warm ivory hues' },
    { title: 'Heritage Maang Tikka', detail: 'Delicate floral crown balance in 18k gold' }
  ]
};

export const GALLERY_PLATES = [
  {
    id: 'gal-diamonds',
    num: '01',
    roman: 'Plate I',
    layout: 'tall-left',
    imagePosition: '50% 45%',
    eyebrow: 'LIGHT & REFRACTION',
    title: 'Chandelier Diamond Drops',
    subtitle: 'Marquise and pear-cut facets studied for nocturnal fire and suspended grace.',
    image: featureChandelierDiamonds,
    description:
      'Macro light study examining how pear-shaped facets and articulated gold links scatter nocturnal brilliance.',
    inspirationNote: 'Inspired by palace chandelier prisms and suspended droplet geometry.',
    details: [
      { label: 'Category', value: 'Jewellery Close-Up' },
      { label: 'Gemstones', value: 'Pear & Marquise Diamonds' }
    ]
  },
  {
    id: 'gal-metals',
    num: '02',
    roman: 'Plate II',
    layout: 'wide-right',
    imagePosition: '50% 50%',
    eyebrow: 'GOLD CRAFTSMANSHIP',
    title: 'Alchemy of Precious Alloys',
    subtitle: 'Sculpted planes of mirror-burnished champagne gold, blush rose gold, and twisted platinum.',
    image: campaignGoldSlate,
    description:
      'Tactile study of architectural 18k champagne gold, blush rose gold, and satin platinum forms poised on dark slate.',
    inspirationNote: 'Explores how brushed versus mirror-burnished facets sculpt shadow and warmth.',
    details: [
      { label: 'Category', value: 'Gold Craftsmanship' },
      { label: 'Finishes', value: 'Satin Brushed & Mirror Polish' }
    ]
  },
  {
    id: 'gal-pearl',
    num: '03',
    roman: 'Plate III',
    layout: 'square-left',
    imagePosition: '50% 50%',
    eyebrow: 'GEMSTONE STUDY',
    title: 'Baroque Pearl & Garnet Medallion',
    subtitle: 'Organic South Sea orient cradled within sculpted rose-champagne gold curves.',
    image: conceptPearlPendant,
    description:
      'An asymmetrical freshwater baroque pearl nestled inside sculpted openwork curves beneath a deep burgundy garnet.',
    inspirationNote: 'Contrasting organic pearl contours against crisp bezel geometry.',
    details: [
      { label: 'Category', value: 'Gemstone Photography' },
      { label: 'Materials', value: 'Baroque Pearl & Deep Garnet' }
    ]
  },
  {
    id: 'gal-textures',
    num: '04',
    roman: 'Plate IV',
    layout: 'medium-right',
    imagePosition: '50% 50%',
    eyebrow: 'DESIGN INSPIRATION',
    title: 'Travertine, Silk & Gold Leaf',
    subtitle: 'Raw mineral textures and gilded leaf forming the sensory lexicon of the maison.',
    image: moodTextures,
    description:
      'Raw limestone, gilded leaf, and champagne silk drapery forming the sensory foundation of the maison palette.',
    inspirationNote: 'Natural mineral textures inform every brushed gold surface finish.',
    details: [
      { label: 'Category', value: 'Design Inspiration' },
      { label: 'Palette', value: 'Ivory, Travertine & Gold Leaf' }
    ]
  },
  {
    id: 'gal-emerald-sketch',
    num: '05',
    roman: 'Plate V',
    layout: 'landscape-left',
    imagePosition: '50% 50%',
    eyebrow: 'ATELIER ARCHIVE',
    title: 'Step-Cut Elevation Study',
    subtitle: 'Hand-painted gouache ring study paired with orthographic atelier drafting.',
    image: conceptEmeraldStudy,
    description:
      'Traditional hand-painted gouache ring study paired with scaled orthographic front and profile engineering views.',
    inspirationNote: 'Honouring classical European and Indian haute joaillerie drafting.',
    details: [
      { label: 'Category', value: 'Design Sketch' },
      { label: 'Medium', value: 'Gouache & Graphite on Cotton Paper' }
    ]
  },
  {
    id: 'gal-sapphire-sketch',
    num: '06',
    roman: 'Plate VI',
    layout: 'portrait-right',
    imagePosition: '50% 50%',
    eyebrow: 'ROYAL ARCHIVE',
    title: 'Sovereign Drop Pendant Study',
    subtitle: 'Orthographic proportions rendered in rich jewel gouache with a luminous pearl drop.',
    image: conceptSapphirePendant,
    description:
      'Orthographic pendant proportions paired with rich hand-rendered jewel tones and a suspended pearl droplet.',
    inspirationNote: 'Balancing heritage regal motifs with modern symmetrical clarity.',
    details: [
      { label: 'Category', value: 'Editorial Illustration' },
      { label: 'Medium', value: 'Hand-Rendered Gouache Plate' }
    ]
  }
];
