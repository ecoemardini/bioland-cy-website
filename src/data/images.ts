// Image registry: every picture on the site, with its alt text, caption and credit.
// AI images carry the EU "AI-generated" icon and a caption, as in the printed kit (rule of 22 Oct 2026).
import type { ImageMetadata } from 'astro';

const eo = import.meta.glob<{ default: ImageMetadata }>('../assets/img/eo/*.jpg', { eager: true });
const ai = import.meta.glob<{ default: ImageMetadata }>('../assets/img/ai/*.jpg', { eager: true });
const layers = import.meta.glob<{ default: ImageMetadata }>('../assets/img/layers/*.png', { eager: true });
const rend = import.meta.glob<{ default: ImageMetadata }>('../assets/img/render/*.jpg', { eager: true });
const pick = (g: Record<string, { default: ImageMetadata }>, k: string) => {
  const hit = Object.entries(g).find(([p]) => p.endsWith('/' + k));
  if (!hit) throw new Error('Missing image ' + k);
  return hit[1].default;
};

export const COPERNICUS =
  'Contains modified Copernicus Sentinel data (2025). Copernicus DEM GLO-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA.';

export type Pic = {
  src: ImageMetadata;
  alt: string;
  caption: string;
  ai?: boolean;
  people?: boolean;
  recon?: boolean;
  credit?: string;
  render?: boolean; // a 3D render made in Blender for BIOLAND-Cy (not real data, not AI): captioned "3D render"
  sources?: string[]; // keys of REFS: the published evidence a picture follows
};

// Published sources behind the AI pictures. Captions cite them by `short` and link to /research#ref-<key>.
// No archaeological site names in our own text (coordinator's rule); `full` keeps each work's own title.
// Every source below was read in full text against the caption that cites it (full-text check, 20 Nov 2026), and each
// caption says only what its sources state. Notes: D2.2_Website_Social_Media/Reference_fulltext_check_2026-11-20.md.
export type Ref = { short: string; full: string; url: string };
export const REFS: Record<string, Ref> = {
  'atag-2024': { short: 'Atağ et al. 2024', full: 'Atağ, G., Kaptan, D. et al. 2024. Population genomic history of the endangered Anatolian and Cyprian mouflons in relation to worldwide wild, feral, and domestic sheep lineages. Genome Biology and Evolution 16(5): evae090.', url: 'https://doi.org/10.1093/gbe/evae090' },
  'clarke-2007': { short: 'Clarke 2007', full: 'Clarke, J. 2007. On the Margins of Southwest Asia: Cyprus during the 6th to 4th Millennia BC. Oxford: Oxbow Books.', url: 'https://search.worldcat.org/title/On-the-margins-of-Southwest-Asia-:-Cyprus-during-the-6th-to-4th-millennia-BC/oclc/916269398' },
  'croft-1991': { short: 'Croft 1991', full: 'Croft, P. 1991. Man and beast in Chalcolithic Cyprus. Bulletin of the American Schools of Oriental Research 282/283: 63–79.', url: 'https://doi.org/10.2307/1357262' },
  'falconer-fall-2013': { short: 'Falconer & Fall 2013', full: 'Falconer, S. E. and Fall, P. L. 2013. Household and community behavior at Bronze Age Politiko-Troullia, Cyprus. Journal of Field Archaeology 38(2): 101–119.', url: 'https://doi.org/10.1179/0093469013Z.00000000041' },
  'fotiadou-stylianidis-2021': { short: 'Fotiadou & Stylianidis 2021', full: 'Fotiadou, E. and Stylianidis, E. 2021. Documenting ancient threshing floors as part of our tangible/intangible cultural heritage from archive aerial photos: a case study in Cyprus. International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences XLVI-M-1-2021: 233–240.', url: 'https://doi.org/10.5194/isprs-archives-XLVI-M-1-2021-233-2021' },
  'frankel-2013': { short: 'Frankel et al. 2013', full: 'Frankel, D., Webb, J. M. and Pike-Tay, A. 2013. Seasonality and site function in Chalcolithic Cyprus. European Journal of Archaeology 16(1): 94–115.', url: 'https://doi.org/10.1179/1461957112Y.0000000020' },
  'karageorghis-2016': { short: 'Karageorghis et al. 2016', full: 'Karageorghis, V., Merker, G. S. and Mertens, J. R. 2016. The Cesnola Collection of Cypriot Art: Terracottas. New York: The Metropolitan Museum of Art.', url: 'https://www.metmuseum.org/met-publications/the-cesnola-collection-of-cypriot-terracottas' },
  'lorentz-2016': { short: 'Lorentz 2016', full: 'Lorentz, K. O. 2016. Challenges for funerary taphonomy viewed through prehistoric Cyprus. Journal of Archaeological Science: Reports 10: 757–768.', url: 'https://doi.org/10.1016/j.jasrep.2016.06.056' },
  'scire-calabrisotto-2020': { short: 'Scirè-Calabrisotto et al. 2020', full: 'Scirè-Calabrisotto, C., Webb, J. M., Frankel, D. et al. 2020. New evidence for diet and subsistence economy in Early and Middle Bronze Age Cyprus. Journal of Archaeological Science: Reports 33: 102518.', url: 'https://doi.org/10.1016/j.jasrep.2020.102518' },
  'vigne-2011': { short: 'Vigne et al. 2011', full: 'Vigne, J.-D., Carrère, I., Briois, F. and Guilaine, J. 2011. The early process of mammal domestication in the Near East: new evidence from the Pre-Neolithic and Pre-Pottery Neolithic in Cyprus. Current Anthropology 52(S4): S255–S271.', url: 'https://doi.org/10.1086/659306' },
  'webb-frankel-1999': { short: 'Webb & Frankel 1999', full: 'Webb, J. M. and Frankel, D. 1999. Characterizing the Philia facies: material culture, chronology, and the origin of the Bronze Age in Cyprus. American Journal of Archaeology 103(1): 3–43.', url: 'https://doi.org/10.2307/506576' },
  'webb-frankel-2001': { short: 'Webb & Frankel 2001', full: 'Webb, J. M. and Frankel, D. 2001. Clay cattle from Marki: iconography and ideology in Early and Middle Bronze Age Cyprus. Archaeologia Cypria 4: 71–82.', url: 'https://hdl.handle.net/10797/6393' },
  'met-bread': { short: 'The Met 74.51.1755', full: 'The Metropolitan Museum of Art, Cesnola Collection. Terracotta woman baking bread, Cypro-Archaic II, c. 600–480 BC, 74.51.1755.', url: 'https://www.metmuseum.org/art/collection/search/241310' },
  'met-donkey': { short: 'The Met 74.51.1788', full: 'The Metropolitan Museum of Art, Cesnola Collection. Donkey figurine (figurine of an ass with panniers), Cypro-Archaic II, c. 600–480 BC, 74.51.1788.', url: 'https://www.metmuseum.org/art/collection/search/241343' },
};

const realData = (k: string, alt: string, caption: string, credit = COPERNICUS): Pic => ({ src: pick(eo, k + '.jpg'), alt, caption, credit });
const aiPic = (k: string, alt: string, caption: string, o: { people?: boolean; recon?: boolean; sources?: string[] } = {}): Pic => ({
  src: pick(ai, k + '.jpg'), alt, caption, ai: true, ...o,
});
// 3D renders made in Blender for BIOLAND-Cy; any CC BY 3D scan they use is credited in the caption itself
const render3d = (k: string, alt: string, caption: string): Pic => ({ src: pick(rend, k + '.jpg'), alt, caption, render: true });

export const IMG = {
  hero: realData('D3', 'The whole island of Cyprus seen from orbit in a Sentinel-2 satellite image; towards the east it dissolves into the square pixels of the BIOLAND-Cy logo.',
    'The island from orbit: a Sentinel-2 image of 15 March 2025, dissolving into the pixel grid of the BIOLAND-Cy logo.'),
  eo3d1: realData('E01_EO3D', 'A three-dimensional satellite view across rolling farmland towards the Troodos mountains.',
    'Sentinel-2 image draped on the Copernicus terrain model, seen in 3D towards the Troodos (real data).'),
  // Research-page opening image (20 Nov 2026): rendered for BIOLAND-Cy from Sentinel-2, the Copernicus DEM and EMODnet bathymetry.
  eoIsland: realData('E03_island_seafloor', 'The whole island of Cyprus seen from above on a dark blue sea: dark forested Troodos mountains in the west, the brown and green central plain, and the shape of the sea floor around the island in shades of blue.',
    'Cyprus and the sea floor around it: the Sentinel-2 image of 15 March 2025 with relief shading from the Copernicus terrain model, and EMODnet sea depths offshore.',
    COPERNICUS + ' Sea depths: EMODnet Bathymetry Consortium, EMODnet Digital Bathymetry (CC BY 4.0).'),
  // 3D version (20 Nov 2026), rendered for BIOLAND-Cy in Blender (Cycles) from the same data; used on the Research page.
  eoIsland3d: realData('E04_island_3d', 'Three-dimensional view of the whole island of Cyprus seen from high above the sea to the south, lit by a low sun from the left: the dark Troodos mountains in the west, the orange-brown central plain and the long north-eastern peninsula, ringed by pale turquoise shallow water that falls away into near-black deep sea.',
    'Cyprus rising from its sea floor, in 3D: the Sentinel-2 image of 15 March 2025 on the Copernicus terrain model and EMODnet sea depths, heights exaggerated 1.5 times. The water, its clarity, the haze and the lighting are rendered in Blender.',
    COPERNICUS + ' Sea depths: EMODnet Bathymetry Consortium, EMODnet Digital Bathymetry (CC BY 4.0).'),
  eo3d2: realData('E02_EO3D', 'A three-dimensional satellite view over the folded foothills of the Troodos mountains.',
    'Foothills of the Troodos in 3D: Sentinel-2 on the Copernicus terrain model (real data).'),
  radar: realData('B4', 'Cyprus in Sentinel-1 radar coherence: stable ground in light tones, changing ground in dark blue.',
    'Sentinel-1 radar coherence, autumn 2020: where the ground stays the same and where it changes.',
    'Sentinel-1 coherence: Kellndorfer et al. 2022, Global Seasonal Sentinel-1 Interferometric Coherence (CC BY 4.0).'),
  seasons: realData('D2', 'Two maps of Cyprus side by side: green in spring, pale and dry in summer.',
    'Vegetation index (NDVI) in March and August 2025: the farming year seen from orbit.'),
  // AI reconstructions and illustrative pictures (approved in the D2.1 kit)
  potter: aiPic('S02', 'A potter works outside a round stone-and-mud house in a prehistoric village.', 'Potter outside a round house, c. 3000 BC', { people: true, recon: true, sources: ['clarke-2007', 'frankel-2013'] }),
  village: aiPic('W01', 'A Neolithic village of round houses seen across a green valley.', 'Neolithic village of round houses seen across the valley, c. 6500 BC', { people: true, recon: true, sources: ['clarke-2007', 'lorentz-2016'] }),
  foothills: aiPic('H01', 'Chalk hills and a dry river bed in green foothills.', 'Chalk hills and a dry river bed in the foothills, as they may have looked before farming'),
  cliffs: aiPic('L05B', 'White chalk cliffs above a turquoise sea.', 'White chalk cliffs on the south coast'),
  saltlake: aiPic('L06', 'A shallow coastal salt lake in winter with flamingos.', 'A coastal salt lake in winter, with flamingos'),
  forest: aiPic('L04', 'Pine forest in the mist.', 'Pine and golden oak forest of the Troodos in the mist'),
  satellite: aiPic('M04b', 'A Sentinel-2 satellite in orbit above the whole island of Cyprus.', "A Sentinel-2 satellite over Cyprus (artist's impression)"),
  aerial: aiPic('X01b', 'A village of round houses among small fields, seen from above.', 'Reimagined Chalcolithic village of round houses from 400 m, c. 3000 BC', { people: true, recon: true, sources: ['frankel-2013', 'clarke-2007'] }),
  mouflon: aiPic('C08', 'A Cyprus mouflon with curled horns on a rocky slope.', 'The Cyprus mouflon, found only on Cyprus, is thought to descend from early domestic sheep, brought by Neolithic settlers, that later went wild', { sources: ['atag-2024', 'vigne-2011', 'croft-1991'] }),
  lentils: aiPic('C09', 'Hands holding lentils over a woven basket.', 'Lentils, a staple crop', { people: true }),
  olives: aiPic('C10', 'Hands sorting olives in a basket.', 'Sorting olives', { people: true }),
  carob: aiPic('C11', 'A hand picking carob pods from a tree.', 'Carob pods', { people: true }),
  deer: aiPic('C12', 'A fallow deer stag in a pine forest.', 'Fallow deer, hunted in prehistoric Cyprus', { sources: ['croft-1991'] }),
  goat: aiPic('C13', 'A goat on a chalk hillside.', 'A goat on a chalk hillside'),
  plough: aiPic('S03', 'A woman ploughs a field with a pair of oxen.', 'Ploughing with cattle, c. 2000 BC', { people: true, recon: true, sources: ['webb-frankel-2001', 'scire-calabrisotto-2020'] }),
  spinning: aiPic('S04', 'A woman spins yarn with a hand spindle outside a house above a valley.', 'Spinning yarn, c. 1900 BC', { people: true, recon: true, sources: ['falconer-fall-2013'] }),
  bread: aiPic('S06', 'A woman bakes flat bread at a domed oven.', 'Baking bread, c. 600–480 BC', { people: true, recon: true, sources: ['met-bread', 'karageorghis-2016'] }),
  donkey: aiPic('S07', 'A man leads a pack donkey along a valley path.', 'A pack donkey carrying panniers, c. 600–480 BC', { people: true, recon: true, sources: ['met-donkey', 'karageorghis-2016'] }),
  threshing: aiPic('S10', 'A man threshes grain with two oxen on a round threshing floor.', 'Threshing on a round threshing floor, a practice in use from antiquity until the mid-20th century', { people: true, recon: true, sources: ['fotiadou-stylianidis-2021'] }),
  // Bioarchaeology section of the Research page (23 Nov 2026): studio stills rendered in Blender (Cycles) for BIOLAND-Cy
  bones: render3d('R01_animal_bones', 'A sheep skull with curved horns and a cattle knucklebone on a grey studio background, with a 5 cm scale bar.',
    'Animal bones of the kind studied in zooarchaeology: a sheep skull and a cattle knucklebone, rendered in Blender from 3D scans. An illustration, not finds from Cyprus. Scans: “Ram Skull”, RISD Nature Lab; “Ancient Dice, Cattle Astragalus”, GVSU Anthropology (Sketchfab, CC BY 4.0, recoloured).'),
  grains: render3d('R02_charred_grains', 'Charred grains and seeds on millimetre paper with a 1 cm scale bar: olive stones, barley and wheat grains, lentils and grape pips.',
    'Charred grains and seeds of the kind recovered from excavations: olive stones, barley and wheat grains, lentils and grape pips, modelled in Blender. An illustration, not real finds.'),
  isotopes: aiPic('I01', 'Gloved hands drill a small enamel sample from a sheep molar in a laboratory, next to a row of sample tubes.', 'Sampling a sheep molar for isotope analysis'),
  lab: aiPic('M01', 'Researchers at computers showing satellite maps of Cyprus.', 'Working with satellite maps at the Centre (illustration)', { people: true }),
  field: aiPic('M02', 'A researcher holds a tablet with a map in scrubland.', 'Checking the satellite against the ground (illustration)', { people: true }),
  drone: aiPic('M03', 'A green field with faint circular crop marks seen from a drone.', 'Drone survey over crop marks (illustration)'),
} satisfies Record<string, Pic>;

// The six whole-island layers for the scroll story (same framing, so they crossfade cleanly)
export const LAYERS = [
  { key: 'truecolour', src: pick(layers, 'truecolour.png'), label: 'Satellite image', data: 'Sentinel-2, 15 March 2025',
    title: 'One island, seen whole', text: 'Every pixel of this image is a measurement made by the Copernicus Sentinel-2 satellites, 786 km above Cyprus. It is where our work begins: the land as it is today.' },
  { key: 'ndvi_mar', src: pick(layers, 'ndvi_mar.png'), label: 'Spring vegetation', data: 'Sentinel-2 NDVI, March 2025',
    title: 'Green in spring…', text: 'A vegetation index (NDVI) turns the same image into a map of growth. In March the plains are green with cereals and the hills with fresh grazing.' },
  { key: 'ndvi_aug', src: pick(layers, 'ndvi_aug.png'), label: 'Summer vegetation', data: 'Sentinel-2 NDVI, August 2025',
    title: '…gold by summer', text: 'By August only the mountains, rivers and irrigated fields stay green. The contrast shows where water and growth potential lie, the limits every farming community has faced.' },
  { key: 'terrain', src: pick(layers, 'terrain.png'), label: 'Terrain', data: 'Copernicus DEM GLO-30',
    title: 'The frame of the land', text: 'Plant cover has changed since antiquity, but hills and valleys change far more slowly. The Copernicus elevation model gives us slope, shelter and the effort of moving on foot.' },
  { key: 'coherence', src: pick(layers, 'coherence.png'), label: 'Ground stability', data: 'Sentinel-1 radar coherence',
    title: 'Ground that changes, ground that stays', text: 'Radar sees through cloud. Its coherence shows where the surface stays stable from one pass to the next and where it is ploughed, grazed or grows.' },
  { key: 'water_bold', src: pick(layers, 'water_bold.png'), label: 'Streams and lakes', data: 'Copernicus DEM; JRC Global Surface Water',
    title: 'Where the water runs', text: 'Streams traced from the terrain, and lakes mapped from nearly four decades of Landsat records: the water that decided where people could live, herd and farm.' },
];
