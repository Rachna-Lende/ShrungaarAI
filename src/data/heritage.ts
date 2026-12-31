// Regional pages. Each statement is limited to what the listed reference supports
// or to what is visible in this catalogue's own artwork.

export interface Source {
  title: string;
  url: string;
}

export interface Region {
  slug: string;
  name: string;
  /** Matches an id in BRIDAL_LOOKS. */
  lookId: string;
  textile: string;
  about: string;
  sources: readonly Source[];
}

const wiki = (title: string, page: string): Source => ({ title: `Wikipedia: ${title}`, url: `https://en.wikipedia.org/wiki/${page}` });

export const REGIONS: readonly Region[] = [
  {
    slug: 'maharashtra', name: 'Maharashtra', lookId: 'maharashtrian', textile: 'Nauvari and Paithani',
    about: 'The Nauvari, or kashta sari, is usually a single nine-yard cloth, draped with the pleats tucked at the back. Paithani is a sari named after the town of Paithan; Yeola in Nashik district is now its largest maker.',
    sources: [wiki('Kasta sari', 'Kasta_sari'), wiki('Paithani', 'Paithani')],
  },
  {
    slug: 'gujarat', name: 'Gujarat', lookId: 'gujarati', textile: 'Panetar and Bandhani',
    about: 'The Panetar is a white or ivory and red bridal sari. Bandhani is a tie-dye craft in which tiny portions of cloth are tied before dyeing, building a pattern of dots.',
    sources: [wiki('Bandhani', 'Bandhani')],
  },
  {
    slug: 'rajasthan', name: 'Rajasthan', lookId: 'rajasthani', textile: 'Rajputi poshak',
    about: 'This collection shows a Rajputi bridal poshak: a skirt, fitted top and odhni with bandhani and gota patti work, worn with an aad and a borla.',
    sources: [wiki('Bandhani', 'Bandhani')],
  },
  {
    slug: 'punjab', name: 'Punjab', lookId: 'punjabi', textile: 'Phulkari',
    about: 'Phulkari is a folk embroidery of the Punjab region, traditionally made by women. The jutti is footwear common in Punjab, traditionally of embroidered leather.',
    sources: [wiki('Phulkari', 'Phulkari'), wiki('Jutti', 'Jutti')],
  },
  {
    slug: 'west-bengal', name: 'West Bengal', lookId: 'bengali', textile: 'Red Banarasi silk',
    about: 'This collection pairs a red Banarasi sari with a mukut and shankha-pola bangles. Banarasi saris are woven in Varanasi and are known for gold and silver zari brocade on fine silk.',
    sources: [wiki('Banarasi sari', 'Banarasi_sari')],
  },
  {
    slug: 'uttar-pradesh', name: 'Uttar Pradesh', lookId: 'north-indian', textile: 'Banarasi silk',
    about: 'Banarasi saris are made in Varanasi. They are known for gold and silver zari brocade, fine silk and rich embroidery, which makes them relatively heavy.',
    sources: [wiki('Banarasi sari', 'Banarasi_sari')],
  },
  {
    slug: 'tamil-nadu', name: 'Tamil Nadu', lookId: 'tamil', textile: 'Kanjivaram silk',
    about: 'Kanjivaram silk saris take their name from Kanchipuram in Tamil Nadu. This look adds temple-style jewellery, a vaddanam at the waist and a jasmine gajra.',
    sources: [wiki('Kanchipuram silk', 'Kanchipuram_sari')],
  },
  {
    slug: 'kerala', name: 'Kerala', lookId: 'kerala', textile: 'Kasavu set-mundu',
    about: 'The mundum neriyatum is the traditional clothing of women in Kerala: a lower mundu and an upper neriyatu, an older form of the sari.',
    sources: [wiki('Mundum neriyatum', 'Mundum_neriyatum'), wiki('Kerala sari', 'Kerala_sari')],
  },
  {
    slug: 'odisha', name: 'Odisha', lookId: 'odia', textile: 'Sambalpuri ikat',
    about: 'A Sambalpuri sari is a handwoven ikat sari from western Odisha: the warp and weft are tie-dyed before weaving. Traditional motifs include the conch, the wheel and the flower.',
    sources: [wiki('Sambalpuri sari', 'Sambalpuri_sari')],
  },
  {
    slug: 'karnataka', name: 'Karnataka', lookId: 'kannada', textile: 'Ilkal sari',
    about: 'The Ilkal sari takes its name from the town of Ilkal in Bagalkot district. The body and pallu warps are joined with a series of loops, a technique called tope teni, and the border is usually red or maroon.',
    sources: [wiki('Ilkal sari', 'Ilkal_sari')],
  },
  {
    slug: 'telangana', name: 'Telangana', lookId: 'telangana', textile: 'Pochampally ikat',
    about: 'The Pochampally sari is an ikat sari made in Bhoodan Pochampally in Yadadri Bhuvanagiri district, known for traditional geometric patterns. This catalogue styles it as a bridal look.',
    sources: [wiki('Pochampally sari', 'Pochampally_Saree')],
  },
  {
    slug: 'goa', name: 'Goa', lookId: 'goan', textile: 'Red saddo sari',
    about: 'In the early period of Portuguese rule, Goan Catholic women married in a white sari and later changed at home into a red dress or sari known as the saddo. This look is inspired by that red sari; many Goan brides today and in other communities dress differently.',
    sources: [wiki('Goan Catholics', 'Goan_Catholics')],
  },
  {
    slug: 'jammu-and-kashmir', name: 'Jammu and Kashmir', lookId: 'kashmiri', textile: 'Pheran with tilla embroidery',
    about: 'The pheran is a traditional Kashmiri outfit. Tilla, gold or silver threadwork, is popular on festive and bridal pherans. This look is inspired by that embroidery; Kashmiri communities have their own wedding dress and headgear, which are not shown.',
    sources: [wiki('Pheran', 'Pheran')],
  },
  {
    slug: 'andhra-pradesh', name: 'Andhra Pradesh', lookId: 'andhra', textile: 'Dharmavaram silk',
    about: 'Dharmavaram silk sarees are handwoven with mulberry silk and zari in Dharmavaram, Andhra Pradesh, and are a registered geographical indication. The source describes the weave; the bridal styling here is ours.',
    sources: [wiki('Dharmavaram silk sari', 'Dharmavaram_silk_sari')],
  },
  {
    slug: 'manipur', name: 'Manipur', lookId: 'meitei', textile: 'Potloi',
    about: 'A bride from a Hindu Meitei family wears the potloi, a round embroidered skirt. A bride following the traditional Meitei religion (Sanamahism) wears a striped phanek mayek naiba instead, which is not shown here.',
    sources: [wiki('Meitei marriage', 'Meitei_marriage')],
  },
  {
    slug: 'himachal-pradesh', name: 'Himachal Pradesh', lookId: 'gaddi', textile: 'Luanchari',
    about: 'The luanchari is a traditional one-piece garment of the Gaddi community: a choli stitched to a very full skirt. The source does not describe it as bridal wear; this bridal styling is ours, and other Himachali communities dress differently.',
    sources: [wiki('Ghagra choli', 'Ghagra_choli')],
  },
  {
    slug: 'assam', name: 'Assam', lookId: 'assamese', textile: 'Mekhela sador',
    about: 'The mekhela sador is a two-piece garment worn by women in Assam, generally of Assam silk such as muga, eri or pat. Assamese jewellery is traditionally made of gold, or gold-plated silver, often with gemstones or enamel.',
    sources: [wiki('Mekhela sador', 'Mekhela_sador'), wiki('Assamese jewellery', 'Assamese_jewellery')],
  },
];
