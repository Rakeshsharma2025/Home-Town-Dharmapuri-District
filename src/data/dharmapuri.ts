import { CultureStory, EconomyStat, Festival, FoodItem, Place, ReachOption } from '../types';

const wiki = (filename: string, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;

export const HERO_STATS = [
  { label: 'District HQ', value: 'Tagadur (Old Name)', sub: 'Northwest Tamil Nadu' },
  { label: 'Elevation', value: '468 m (1,535 ft)', sub: 'Eastern Ghats Plateau' },
  { label: 'Best Time', value: 'Oct – Mar', sub: 'Cool & Misty Season' },
  { label: 'Language', value: 'தமிழ் (Tamil)', sub: 'Warm Kongu–Salem dialect' },
  { label: 'PIN & Area', value: '636 701', sub: '4,497 km² District' },
];

export const ITINERARY_PRESETS = [
  {
    id: 'classic-day',
    title: 'Classic 1-Day Explorer',
    subtitle: 'Heritage morning → Waterfalls afternoon → Sunset ghat',
    placeIds: ['adhiyamankottai', 'subramanya-siva-memorial', 'hogenakkal-falls', 'chinnar-dam-thoppur'],
  },
  {
    id: 'hills-heritage',
    title: 'Hills & Sacred Springs',
    subtitle: 'Misty coffee bends, rural valleys & hilltop Shiva temple',
    placeIds: ['kottai-kovil', 'vathalmalai', 'muthur-harur', 'theerthamalai'],
  },
];

export const PLACES: Place[] = [
  {
    id: 'hogenakkal-falls',
    name: 'Hogenakkal Falls',
    tamilName: 'ஒகேனக்கல் அருவி',
    subtitle: 'The "Niagara of India" on the Kaveri',
    category: 'nature',
    categoryLabel: 'Waterfalls & Nature',
    distanceKm: '46 km from Dharmapuri',
    driveMinutesFromTown: 70,
    visitDuration: '3 – 4 hrs',
    visitHoursNumeric: 3.5,
    crowdLevel: 'High',
    bestTime: 'October to March (Moderate & safe flow)',
    timing: '6:00 AM – 6:00 PM (Coracles usually until 5:00 PM)',
    entryFee: 'Modest entry/parking fee; coracle rides charged per boat',
    coordinates: [12.1182, 77.7779],
    images: [
      wiki('Hogenakkal_Falls_Close.jpg'),
      wiki('Hogenakkal_Falls_Tamil_Nadu.jpg'),
      wiki('Hogenakkal_Coracle.jpg'),
      wiki('Parisal_Boating_in_Hogenakkal_falls_in_tamil_nadu.jpg'),
    ],
    fallbackImage: '/images/placeholder-nature.svg',
    shortDescription:
      'Thunderous cascades where the Kaveri River slices through ancient carbonatite rock formations, famed for traditional coracle rides and medicinal herbal oil massages.',
    description:
      'Literally meaning "Smoking Rocks" in Kannada (Hoge = smoke, Kal = rock), Hogenakkal is Dharmapuri’s crown jewel. As the mighty Kaveri enters Tamil Nadu from the Deccan Plateau, it splits into dramatic multi-tiered falls framed by dark, ancient carbonatite rocks—among the oldest rock formations in South Asia. Mist rises constantly from the gorge, creating shimmering rainbows on sunlit mornings.',
    historicalSignificance:
      'Geologists treasure Hogenakkal’s carbonatite rock belt, which dates back hundreds of millions of years. The gorge has long served as a natural border and spiritual crossing between Tamil and Kannada lands along the sacred Kaveri.',
    audioScript:
      'Welcome to Hogenakkal Falls, fondly known as the Niagara of India. Located 46 kilometers from Dharmapuri town, the mighty Kaveri River plunges through dark carbonatite canyons—some of the oldest rocks in South Asia. Plan three to four hours here. Start early to catch golden mist on the hanging bridge, take a circular bamboo coracle ride with a life jacket, and sample crisp Kaveri river fish fry right by the bank.',
    highlights: [
      'Traditional circular bamboo coracle (parisal) rides through the misty gorge',
      'Ancient dark carbonatite rock canyons and panoramic hanging bridge views',
      'Renowned riverside herbal oil massage by traditional village masseurs',
      'Freshly caught Kaveri river fish fry served right by the bank',
    ],
    activities: ['Coracle Boating', 'Hanging Bridge Walk', 'Photography', 'Herbal Oil Massage', 'Fresh Fish Fry'],
    travelTips: [
      'Visit early morning on weekdays to avoid weekend crowds and catch golden mist light.',
      'Confirm official ticket rates for coracle rides at the counter and always wear a life jacket.',
      'During peak monsoon surges, boating is suspended for safety—check local flow advisories before traveling.',
    ],
    rating: '4.7',
    accentColor: 'kaveri',
  },
  {
    id: 'theerthamalai',
    name: 'Theerthamalai Temple & Hills',
    tamilName: 'தீர்த்தமலை கோவில்',
    subtitle: 'Sacred hilltop Shiva shrine & healing springs',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    distanceKm: '58 km from Dharmapuri (near Harur)',
    driveMinutesFromTown: 85,
    visitDuration: '2 – 3 hrs',
    visitHoursNumeric: 2.5,
    crowdLevel: 'Moderate',
    bestTime: 'September to March',
    timing: '6:00 AM – 1:00 PM, 3:30 PM – 8:00 PM',
    entryFee: 'Free entry',
    coordinates: [12.0942, 78.6042],
    images: [
      wiki('Theerthamalai_Temple_Drone_Pic_10.jpg'),
      wiki('View_of_Theerthamalai_from_Harur.jpg'),
      wiki('Ramar_Solution_10.jpg'),
    ],
    fallbackImage: '/images/placeholder-temple.svg',
    shortDescription:
      'An ancient Chola-era temple perched atop a sacred granite hill near Harur, celebrated for its five natural mineral springs (Theerthams) and sweeping valley panoramas.',
    description:
      'Rising dramatically above the plains near Harur, Theerthamalai (literally "Hill of Sacred Waters") is crowned by the serene Theerthagirishwarar Temple dedicated to Lord Shiva. Pilgrims and trekkers climb a well-laid stone stairway winding past cool rock overhangs and sacred mountain springs that flow with crisp, mineral-rich water even in dry seasons.',
    historicalSignificance:
      'Legend connects Theerthamalai to the Ramayana: Lord Rama is believed to have worshipped Shiva here after defeating Ravana, creating the famous Rama Theertham spring with his arrow. Inscriptions reveal patronage by the Cholas and Vijayanagara rulers.',
    audioScript:
      'You are listening to the guide for Theerthamalai Temple and Hills, near Harur. Meaning Hill of Sacred Waters, this Chola-era Shiva shrine sits high atop a granite ridge blessed with natural mineral springs including Rama Theertham. Legend says Lord Rama himself worshipped here. Begin the stone stairway climb before 7:30 AM for cool breezes and sweeping 360-degree valley views.',
    highlights: [
      'Sacred Rama Theertham, Agni Theertham, and Vasishta Theertham hilltop springs',
      'Sweeping 360° views of Harur valleys, farms, and distant Eastern Ghats ridges',
      'Ancient stone mandapams and peaceful cliffside ambience',
    ],
    activities: ['Hilltop Pilgrimage', 'Morning Trek', 'Spring Bathing', 'Sunrise Photography'],
    travelTips: [
      'Start the climb before 7:30 AM for pleasant weather and gentle sunlight on the temple towers.',
      'Carry drinking water and comfortable walking footwear; keep snacks secured from playful monkeys.',
    ],
    rating: '4.6',
    accentColor: 'saffron',
  },
  {
    id: 'adhiyamankottai',
    name: 'Adhiyamankottai',
    tamilName: 'அதியமான் கோட்டை',
    subtitle: 'Capital of Sangam King Adhiyaman & Avvaiyar',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    distanceKm: '7 km from Dharmapuri town',
    driveMinutesFromTown: 15,
    visitDuration: '1 – 1.5 hrs',
    visitHoursNumeric: 1.25,
    crowdLevel: 'Moderate',
    bestTime: 'October to March',
    timing: '6:00 AM – 12:30 PM, 4:00 PM – 8:00 PM',
    entryFee: 'Free entry',
    coordinates: [12.0679, 78.1008],
    images: [
      wiki('Chennarayaperumaltemple.jpg'),
      wiki('Adhiyaman_avvaikku_nellikani_vazhanguthal.jpg'),
      wiki('Adhiyaman_arasavai_oviyam.jpg'),
    ],
    fallbackImage: '/images/placeholder-temple.svg',
    shortDescription:
      'Once the fortified Sangam-era seat of legendary King Adhiyaman Neduman Anji, home to the richly sculpted Chennaraya Perumal Temple and Kala Bhairavar shrine.',
    description:
      'Just minutes south of Dharmapuri town lies Adhiyamankottai, steeped in two millennia of Tamil pride. Remnants of its oval mud-and-stone fortress walls evoke the golden age when Tagadur was ruled by the generous chieftain Adhiyaman Neduman Anji. Today, the village anchors a vibrant temple cluster including the celebrated Chennaraya Perumal Temple and the widely visited Kala Bhairavar shrine.',
    historicalSignificance:
      'This is the storied homeland of the immortal Nellikkai (golden gooseberry) legend, where King Adhiyaman chose to gift a life-prolonging fruit to the great Tamil poetess Avvaiyar rather than eat it himself—immortalized forever in Sangam Purananuru poetry.',
    audioScript:
      'Welcome to Adhiyamankottai, just 15 minutes from Dharmapuri town. Over two thousand years ago, this oval fort was the capital of the generous Sangam King Adhiyaman Neduman Anji—famous for gifting the immortalizing golden gooseberry, Nellikkai, to poetess Avvaiyar. Be sure to look up inside the Chennaraya Perumal Temple to admire its rare Vijayanagara-era ceiling frescoes.',
    highlights: [
      'Chennaraya Perumal Temple with rare Vijayanagara-era ceiling frescoes and sculptures',
      'Historic remnants of the Sangam-era Tagadur fort perimeter',
      'Revered Kala Bhairavar Temple attracting devotees across Tamil Nadu on Theipirai Ashtami',
    ],
    activities: ['Heritage Walk', 'Temple Architecture Viewing', 'Cultural Storytelling', 'Photography'],
    travelTips: [
      'Easily reachable along the Dharmapuri–Salem NH-44 corridor—ideal as a first morning stop.',
      'Pause inside the Chennaraya Perumal mandapam to appreciate its finely carved pillars and murals.',
    ],
    rating: '4.6',
    accentColor: 'saffron',
  },
  {
    id: 'vathalmalai',
    name: 'Vathalmalai (Vathal Hills)',
    tamilName: 'வத்தல்மலை',
    subtitle: 'Dharmapuri’s tranquil coffee-scented hill station',
    category: 'hills',
    categoryLabel: 'Hills & Viewpoints',
    distanceKm: '28 km from Dharmapuri town',
    driveMinutesFromTown: 55,
    visitDuration: '2.5 – 3.5 hrs',
    visitHoursNumeric: 3,
    crowdLevel: 'Low',
    bestTime: 'September to February (Misty mornings)',
    timing: 'Open all day (Daylight travel recommended: 6:00 AM – 6:00 PM)',
    entryFee: 'Free entry',
    coordinates: [12.1636, 78.2683],
    images: [
      wiki('Vathalmalai_in_dharmapuri.jpg'),
      wiki('Indien_Tamil_Nadu_Krishnagiri_Blick_vom_Fort.JPG'),
    ],
    fallbackImage: '/images/placeholder-hills.svg',
    shortDescription:
      'An unspoilt Eastern Ghats plateau rising over 3,000 feet, draped in coffee plantations, jackfruit groves, and 24 exhilarating hairpin bends.',
    description:
      'Often called Dharmapuri’s hidden gem, Vathalmalai offers cool mountain breezes, winding mist-kissed roads, and quiet village charm far from commercialized hill stations. The scenic climb features 24 dramatic hairpin bends opening onto panoramic views of the Dharmapuri plains below, leading up to verdant coffee estates, silver oaks, and serene forest viewpoints.',
    historicalSignificance:
      'Part of the Eastern Ghats biodiversity belt, Vathalmalai has long been home to indigenous hill communities practicing terrace farming of millets, coffee, pepper, and seasonal fruits.',
    audioScript:
      'Welcome to Vathalmalai, Dharmapuri’s quiet coffee-scented hill station rising over three thousand feet in the Eastern Ghats. The drive climbs 24 thrilling hairpin bends with wide valley viewpoints. Crowds here are blissfully low. Fuel up before ascending, drive carefully in morning fog, and pause to enjoy fresh mountain breeze among silver oaks and coffee groves.',
    highlights: [
      'Thrilling 24-hairpin-bend ghat drive with valley pull-offs',
      'Fragrant coffee plantations, orange groves, and cool highland microclimate',
      'Peaceful sunrise and sunset viewpoints above drifting cloud banks',
    ],
    activities: ['Scenic Ghat Drive', 'Bike Touring', 'Nature Walks', 'Sunrise Viewing', 'Estate Photography'],
    travelTips: [
      'Fuel up in Dharmapuri town before ascending; limited fuel stations and eateries on top.',
      'Use lower gears when descending the hairpin bends and avoid night driving in heavy fog.',
    ],
    rating: '4.5',
    accentColor: 'emerald',
  },
  {
    id: 'kottai-kovil',
    name: 'Kottai Kovil (Mallikarjuneswarar)',
    tamilName: 'கோட்டை கோவில்',
    subtitle: 'Architectural jewel of old Dharmapuri Fort',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    distanceKm: '2 km from Dharmapuri bus stand',
    driveMinutesFromTown: 10,
    visitDuration: '45 – 60 mins',
    visitHoursNumeric: 1,
    crowdLevel: 'Moderate',
    bestTime: 'Year-round (Morning or dusk aarti)',
    timing: '6:00 AM – 12:00 PM, 4:00 PM – 8:30 PM',
    entryFee: 'Free entry',
    coordinates: [12.1297, 78.1616],
    images: [
      wiki('Ramar_Solution_10.jpg'),
      wiki('Chennarayaperumaltemple.jpg'),
      wiki('Theerthamalai_Temple_Drone_Pic_10.jpg'),
    ],
    fallbackImage: '/images/placeholder-temple.svg',
    shortDescription:
      'A revered centuries-old Shiva shrine in the heart of Dharmapuri’s old fort quarter, admired for intricate stone pillars, Chola foundations, and Vijayanagara artistry.',
    description:
      'Known affectionately as Kottai Kovil ("Fort Temple"), the Mallikarjuneswarar Temple anchors the historic nucleus of Dharmapuri town. Walk beneath its intricately sculpted stone corridors to discover lotus medallions, lion-crested yali pillars, and a timeless sanctum radiating calm despite the lively town outside.',
    historicalSignificance:
      'Built over successive eras, the temple blends Nolamba, Chola, and Vijayanagara architectural idioms. Historical inscriptions inside the complex chronicle ancient Tagadur’s vibrant religious, trade, and civic life.',
    audioScript:
      'Kottai Kovil, officially the Mallikarjuneswarar Temple, stands right in the historic fort heart of Dharmapuri town. Blending Nolamba, Chola, and Vijayanagara stonework, the temple is treasured for its finely carved yali pillars and peaceful dusk lamp lighting. It is a relaxing 45 to 60 minute heritage stop just 2 kilometers from the bus stand.',
    highlights: [
      'Intricately carved stone pillars and classical Dravidian mandapams',
      'Sacred temple tank and peaceful evening lamp-lighting rituals',
      'Rich epigraphic heritage linking directly to Dharmapuri’s royal past',
    ],
    activities: ['Temple Architecture Tour', 'Evening Darshan', 'Heritage Photography'],
    travelTips: [
      'Dress modestly as expected in traditional Tamil Nadu temples.',
      'Combine with a stroll through Dharmapuri’s local flower and sweet markets nearby.',
    ],
    rating: '4.6',
    accentColor: 'saffron',
  },
  {
    id: 'chinnar-dam-thoppur',
    name: 'Chinnar Dam & Thoppur Ghat',
    tamilName: 'சின்னார் அணை & தொப்பூர் மலை',
    subtitle: 'Tranquil reservoir waters & sweeping valley drives',
    category: 'hills',
    categoryLabel: 'Hills & Viewpoints',
    distanceKm: '22–32 km from Dharmapuri town',
    driveMinutesFromTown: 35,
    visitDuration: '1 – 1.5 hrs',
    visitHoursNumeric: 1.5,
    crowdLevel: 'Low',
    bestTime: 'August to February (Lush post-monsoon greenery)',
    timing: 'Open daily; best between 6:30 AM and 6:00 PM',
    entryFee: 'Free entry',
    coordinates: [12.0114, 78.0815],
    images: [
      wiki('KRP_Dam.jpg'),
      wiki('Krishnagiri_Fort_Hill.jpg'),
    ],
    fallbackImage: '/images/placeholder-hills.svg',
    shortDescription:
      'Lush mountain corridors along NH-44 framed by the misty Thoppur Ghat curves and calm reservoir vistas ideal for golden-hour photography.',
    description:
      'South of Dharmapuri, the landscape swells into rolling forested hills where the celebrated Thoppur Ghat threads through emerald valleys. Paired with serene nearby reservoir landscapes around Chinnar Dam, this stretch is a favorite escape for travelers seeking wide horizons, breezy evenings, and dramatic monsoon clouds.',
    historicalSignificance:
      'Thoppur Pass has historically acted as a vital gateway linking the Mysuru/Bengaluru plateau with Kongu Nadu and the central plains of Tamil Nadu, shaping centuries of commerce and travel.',
    audioScript:
      'South of Dharmapuri along NH-44 lies the emerald corridor of Chinnar Dam and Thoppur Ghat. Historically a vital mountain pass connecting the Deccan plateau to Tamil Nadu’s central plains, it shines brightest right after the monsoon. Stop only at safe wide lay-bys during late afternoon for golden-hour views across the valley.',
    highlights: [
      'Sweeping green valley vistas along the Thoppur Ghat mountain highway',
      'Calm lakeside sunrise & sunset reflections around the Chinnar reservoir zone',
      'Rich birdlife and cool post-monsoon hillside flora',
    ],
    activities: ['Scenic Road Trip', 'Sunset Spotting', 'Bird Watching', 'Picnic'],
    travelTips: [
      'Stop only at designated wide lay-bys when photographing along the Thoppur Ghat.',
      'Late afternoon offers crisp golden light across the western ridges.',
    ],
    rating: '4.4',
    accentColor: 'emerald',
  },
  {
    id: 'muthur-harur',
    name: 'Muthur & Harur Surroundings',
    tamilName: 'முத்தூர் & அரூர்',
    subtitle: 'Emerald foothills, farmland & serene village trails',
    category: 'nature',
    categoryLabel: 'Waterfalls & Nature',
    distanceKm: '45 km east of Dharmapuri town',
    driveMinutesFromTown: 65,
    visitDuration: '1.5 – 2 hrs',
    visitHoursNumeric: 1.75,
    crowdLevel: 'Low',
    bestTime: 'October to February',
    timing: 'Open all day',
    entryFee: 'Free entry',
    coordinates: [12.0528, 78.4812],
    images: [
      wiki('View_of_Theerthamalai_from_Harur.jpg'),
      wiki('Vathalmalai_in_dharmapuri.jpg'),
    ],
    fallbackImage: '/images/placeholder-nature.svg',
    shortDescription:
      'Picturesque countryside around Harur and Muthur where mango orchards, sugarcane fields, and quiet villages sit nestled beneath the Eastern Ghats.',
    description:
      'Heading east toward Harur and the Muthur belt reveals the pastoral soul of Dharmapuri district. Here, the pace slows to the rustle of coconut palms, sprawling mango groves, and vibrant morning farm markets framed against the dramatic backdrop of Theerthamalai and Kalrayan foothills.',
    historicalSignificance:
      'Harur and surrounding hamlets sit along ancient agrarian routes sustained by seasonal hill streams and tank-irrigation systems dating back centuries.',
    audioScript:
      'Discover the pastoral heart of Dharmapuri around Harur and Muthur, 45 kilometers east of town. Framed by the Eastern Ghats foothills, this peaceful belt blooms with mango orchards, tamarind groves, and welcoming tiffin shops serving piping hot idli and frothy filter coffee. Pair it smoothly with your ascent to Theerthamalai.',
    highlights: [
      'Authentic rural Tamil Nadu scenery with orchards, paddy belts, and hill silhouettes',
      'Gateway town for Theerthamalai Hills and forest trail excursions',
      'Welcoming local eateries serving piping hot idli, pongal, and filter coffee',
    ],
    activities: ['Countryside Cycling', 'Farm Visits', 'Village Photography', 'Local Food Stops'],
    travelTips: [
      'Pair Harur with your Theerthamalai trip for a full scenic eastern-district day itinerary.',
      'Peak mango season (April–June) is the best time to sample sun-ripened orchard varieties.',
    ],
    rating: '4.3',
    accentColor: 'emerald',
  },
  {
    id: 'subramanya-siva-memorial',
    name: 'Subramanya Siva Memorial',
    tamilName: 'சுப்பிரமணிய சிவா நினைவிடம்',
    subtitle: 'Homage to a fearless Tamil freedom fighter',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    distanceKm: '16 km from Dharmapuri (Papparapatti)',
    driveMinutesFromTown: 28,
    visitDuration: '45 – 60 mins',
    visitHoursNumeric: 1,
    crowdLevel: 'Low',
    bestTime: 'Year-round',
    timing: '9:00 AM – 5:30 PM',
    entryFee: 'Free entry',
    coordinates: [12.1892, 78.0598],
    images: [
      wiki('Subramanya_Siva.jpg'),
      wiki('SubramaniyaSiva.jpg'),
    ],
    fallbackImage: '/images/placeholder-temple.svg',
    shortDescription:
      'A dignified memorial complex in Papparapatti honoring the fiery writer, orator, and freedom fighter Subramanya Siva, who spent his final years here.',
    description:
      'Located in the serene town of Papparapatti west of Dharmapuri, the Subramanya Siva Memorial (Manimandapam) commemorates one of Tamil Nadu’s most courageous independence-era patriots. Surrounded by calm landscaped gardens, the memorial features a bronze statue, historical exhibits, and quiet spaces reflecting his lifelong devotion to liberty and social harmony.',
    historicalSignificance:
      'A close comrade of Mahakavi Subramania Bharati and V.O. Chidambaram Pillai, Subramanya Siva endured severe imprisonment for his fierce speeches against colonial rule. He moved to Papparapatti in his final years, hoping to build the Bharathamatha Ashram and temple here.',
    audioScript:
      'You are visiting the Subramanya Siva Memorial in Papparapatti, 16 kilometers west of Dharmapuri. A fearless freedom fighter and close comrade of Subramania Bharati and V. O. Chidambaram Pillai, Subramanya Siva spent his final years here dreaming of a Bharathamatha Ashram. Take a quiet hour to explore the archival letters and landscaped courtyard.',
    highlights: [
      'Dignified Manimandapam memorial hall and statue in Papparapatti',
      'Historical archives, letters, and story panels on the Tamil freedom struggle',
      'Peaceful landscaped courtyard ideal for reflective visits and student tours',
    ],
    activities: ['Historical Learning', 'Quiet Reflection', 'Photography', 'Educational Visits'],
    travelTips: [
      'Combine Papparapatti with your drive toward Hogenakkal Falls via Pennagaram.',
      'Check out the rare historical letters displayed in the memorial gallery.',
    ],
    rating: '4.5',
    accentColor: 'saffron',
  },
];

export const CULTURE_STORIES: CultureStory[] = [
  {
    id: 'adhiyaman-avvaiyar',
    title: 'King Adhiyaman & Avvaiyar',
    tamilSubtitle: 'அதியமானும் ஔவையாரும் — நெல்லிக்கனி வரலாறு',
    tag: 'Sangam Legacy',
    description:
      'Over 2,000 years ago, Tagadur (ancient Dharmapuri) was ruled by the noble Sangam chieftain Adhiyaman Neduman Anji, celebrated among the Seven Great Patrons (Kadai Ezhu Vallalgal).',
    detail:
      'When presented with a rare, magical gooseberry (Nellikkai) said to grant extraordinary longevity, the king did not keep it for himself. Instead, he offered it to the wise Tamil poetess Avvaiyar—believing her timeless poetry would enrich Tamil humanity far longer than any monarch’s reign. This act of humility remains Dharmapuri’s proudest emblem.',
    image: wiki('Adhiyaman_avvaikku_nellikani_vazhanguthal.jpg'),
    fallback: '/images/placeholder-temple.svg',
    accent: 'saffron',
  },
  {
    id: 'nellikkai-court',
    title: 'Tagadur’s Literary Court',
    tamilSubtitle: 'தகடூர் தமிழ்ச்சங்க மரபு',
    tag: 'Poetry & Valor',
    description:
      'Sangam classics like Purananuru and Paditruppattu praise Tagadur’s fertile valleys, fearless warriors, and poetic generosity across ancient South India.',
    detail:
      'Walking through Adhiyamankottai today connects visitors directly to classical Tamil literary geography—where rulers valued wisdom, hospitality, and artistic patronage alongside courage.',
    image: wiki('Adhiyaman_arasavai_oviyam.jpg'),
    fallback: '/images/placeholder-temple.svg',
    accent: 'kaveri',
  },
  {
    id: 'festivals-pongal',
    title: 'Festivals, Kolams & Folk Arts',
    tamilSubtitle: 'பொங்கல், மாரியம்மன் திருவிழா & கிராமியக் கலைகள்',
    tag: 'Living Traditions',
    description:
      'From harvest-time Thai Pongal and intricate dawn kolams to vibrant Mariamman temple car festivals, Dharmapuri pulses with warmth and rhythm all year.',
    detail:
      'Traditional Tamil folk arts—Karagattam, Oyilattam, and rhythmic Thappattam drums—light up village squares during temple utsava nights, uniting generations in joyful celebration.',
    image: wiki('PONGAL_FESTIVAL.jpg'),
    fallback: '/images/placeholder-hills.svg',
    accent: 'emerald',
  },
];

export const ECONOMY_STATS: EconomyStat[] = [
  {
    label: 'Mango Orchards',
    tamil: 'மாம்பழம்',
    description:
      'Part of the famous Krishnagiri–Dharmapuri mango belt producing prized Malgova, Alphonso, Bangalora, and Sendhura harvests shipped worldwide.',
    icon: 'mango',
  },
  {
    label: 'Tamarind Heritage',
    tamil: 'புளி',
    description:
      'Dharmapuri is renowned across Tamil Nadu for tangy, sun-cured tamarind groves that anchor vibrant rural trade and authentic South Indian kitchens.',
    icon: 'tamarind',
  },
  {
    label: 'Resilient Millets',
    tamil: 'சிறுதானியங்கள்',
    description:
      'Ragi, kambu (pearl millet), and samai thrive in the district’s red-soil highlands—powering sustainable agriculture and nutritious traditional meals.',
    icon: 'millet',
  },
  {
    label: 'Granite Craft',
    tamil: 'கருங்கல் / கிரானைட்',
    description:
      'Ancient geological formations supply striking dark granite prized in temple sculpting, monumental architecture, and global construction.',
    icon: 'granite',
  },
];

export const FESTIVALS: Festival[] = [
  {
    name: 'Thai Pongal & Mattu Pongal',
    month: 'January',
    description:
      'Four-day harvest celebration honoring nature, farmers, and cattle with sweet sakkarai pongal, sugarcane, and bright morning kolams.',
  },
  {
    name: 'Theerthamalai Panguni Uthiram',
    month: 'March – April',
    description:
      'Thousands ascend the sacred hill to carry offerings, bathe in the mountain theerthams, and witness radiant temple processions.',
  },
  {
    name: 'Kottai Mariamman Festival',
    month: 'April – May',
    description:
      'Iconic annual town festival alive with folk drumming, decorated chariots, devotional lamps, and bustling night fairs.',
  },
  {
    name: 'Adhiyaman Heritage Celebrations',
    month: 'Seasonal',
    description:
      'Cultural gatherings and school showcases honoring King Adhiyaman, Avvaiyar, and Dharmapuri’s classical Tamil literary heritage.',
  },
];

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'hogenakkal-fish-fry',
    name: 'Hogenakkal River Fish Fry',
    spot: 'Kaveri Riverside Stalls, Hogenakkal',
    description:
      'Freshly caught freshwater fish marinated in fiery village-ground red chili, turmeric, ginger-garlic, and curry leaf masala, seared crisp right on the riverbanks.',
    image: wiki('Riverside_fish_stalls_in_Hogenakkal.jpg'),
    fallback: '/images/placeholder-nature.svg',
    tag: 'Signature Dish',
  },
  {
    id: 'filter-coffee',
    name: 'Degree Filter Kaapi',
    spot: 'Heritage Tiffin Houses, Dharmapuri Town & Harur',
    description:
      'Velvety decoction brewed slowly in brass filters, whipped high into a frothy stainless steel dabarah & tumbler—especially magical after a misty Vathalmalai drive.',
    image: wiki('South_Indian_Filter_Coffee.jpg'),
    fallback: '/images/placeholder-temple.svg',
    tag: 'Local Classic',
  },
  {
    id: 'banana-leaf-meals',
    name: 'Traditional Banana-Leaf Meals',
    spot: 'Local Messes & Annadhanam Eateries',
    description:
      'Steaming ponni rice paired with tangy Dharmapuri tamarind kulambu, paruppu, rasam, seasonal kootu, poriyal, crisp appalam, and cool buttermilk.',
    image: wiki('South_indian_meals_24.jpg'),
    fallback: '/images/placeholder-hills.svg',
    tag: 'Wholesome Feast',
  },
  {
    id: 'ragi-kali-sweets',
    name: 'Ragi Kali & Traditional Sweets',
    spot: 'Village Homes & Town Sweet Stalls',
    description:
      'Earthy millet staples like ragi mudde served with spicy kuzhambu, alongside festive palm-jaggery adhirasam, ellu urundai, and seasonal ripe mango treats.',
    image: wiki('2019_kolam_decoration_for_Pongal_festival,_South_India.jpg'),
    fallback: '/images/placeholder-hills.svg',
    tag: 'Heritage Flavor',
  },
];

export const REACH_OPTIONS: ReachOption[] = [
  {
    mode: 'Road',
    title: 'By Road (NH-44 Hub)',
    subtitle: 'Seamless four-lane expressway connectivity',
    badge: 'Most Popular',
    details: [
      'From Bengaluru: ~128 km (2.5–3 hrs) via Hosur & Krishnagiri on NH-44.',
      'From Salem: ~68 km (1.5 hrs) through the scenic Thoppur Ghat section.',
      'From Coimbatore: ~230 km (4.5 hrs) via Erode & Salem.',
      'From Chennai: ~300 km (5.5–6 hrs) via Vellore & Krishnagiri.',
    ],
  },
  {
    mode: 'Rail',
    title: 'By Rail (Major Junctions)',
    subtitle: 'Direct trains linking North & South India',
    badge: 'Comfortable',
    details: [
      'Dharmapuri Junction (DPJ): Centrally located with daily trains to Bengaluru, Salem, Madurai, Tirunelveli, and Mumbai.',
      'Morappur Junction (MAP): Major broad-gauge station ~27 km east connecting Chennai Central, Coimbatore, and Kerala.',
      'Frequent state buses, autos, and cabs wait outside both stations for easy town transfers.',
    ],
  },
  {
    mode: 'Air',
    title: 'By Air (Nearest Airports)',
    subtitle: 'Domestic & international gateways nearby',
    badge: 'Quickest Long-Haul',
    details: [
      'Salem Airport (SXV): ~65 km south (~1.5 hrs drive via NH-44) for select regional flights.',
      'Kempegowda International Airport, Bengaluru (BLR): ~160 km north (~3–3.5 hrs drive) with full global connectivity.',
    ],
  },
];
