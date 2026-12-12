/* Around the World Holidays — tour packages with day-by-day itineraries.
 * Edit, add or remove packages here. Each package:
 *   id, cat ('dom' or 'int'), region (for international), name, title, dur, route, img,
 *   best (best time to go), days: [{ t: 'Day heading', d: 'What happens that day' }],
 *   extras (optional list of things paid on the spot), group (true = also shown under Group Tours).
 * Packages with no "days" list show "Itinerary on request".
 */
var PACKAGES = [
  /* ================= DOMESTIC ================= */
  {
    id: 'kerala', cat: 'dom', name: 'Kerala', title: "God's Own Country", dur: '8 Days / 7 Nights',
    route: 'Cochin · Munnar · Thekkady · Alleppey · Kovalam', img: 'img/dom_kerala.webp', best: 'September – March', group: true,
    days: [
      { t: 'Arrive in Cochin', d: 'Airport pick-up and hotel check-in. See the Chinese fishing nets, Dutch Palace and Jewish Synagogue, then spend the evening on Marine Drive.' },
      { t: 'Cochin → Munnar (130 km)', d: 'Drive up into the tea hills with a stop at Cheeyappara Waterfalls. Rest of the day at leisure in Munnar.' },
      { t: 'Munnar sightseeing', d: 'Mattupetty Dam, boating at Kundala Dam and Echo Point, then Rajamalai (Eravikulam) in the afternoon.' },
      { t: 'Munnar → Thekkady (90 km)', d: 'Visit a spice plantation and take an evening boat ride on Periyar Lake.' },
      { t: 'Thekkady → Alleppey (140 km)', d: 'Board your private houseboat and cruise the backwaters past villages and paddy fields. Night on the houseboat.' },
      { t: 'Alleppey → Kovalam (180 km)', d: 'Check out of the houseboat and drive south. Watch the sunset on Kovalam beach.' },
      { t: 'Kovalam', d: 'A free beach day. Optional trip to Trivandrum for Padmanabhaswamy Temple and Napier Museum.' },
      { t: 'Depart from Trivandrum', d: 'Check out and transfer to Trivandrum airport (about 30 minutes).' }
    ]
  },
  {
    id: 'himachal', cat: 'dom', name: 'Haseen Himachal', title: 'Honeymoon Special', dur: '7 Days / 6 Nights',
    route: 'Delhi · Shimla · Manali · Chandigarh · Delhi', img: 'img/dom_himachal-sm.webp', best: 'March – June, Dec – Feb for snow', group: true,
    days: [
      { t: 'Delhi → Shimla (350 km)', d: 'Drive into the hills. Evening walk on The Mall and The Ridge, past Christ Church.' },
      { t: 'Shimla & Kufri', d: 'Jakhu Temple, Kufri (photos in local dress) and Naldehra.' },
      { t: 'Shimla → Manali (300 km)', d: 'Stops at Kullu shawl factories and the Beas river for optional rafting. Evening on Manali Mall Road.' },
      { t: 'Manali sightseeing', d: 'Hadimba Devi Temple, Club House, Vashisht hot springs and the Tibetan Monastery.' },
      { t: 'Snow day', d: 'Rohtang Pass / Snow Point (as far as vehicles are permitted) and Solang Valley adventure activities.' },
      { t: 'Manali → Chandigarh (320 km)', d: 'Rock Garden, Rose Garden and Sukhna Lake.' },
      { t: 'Chandigarh → Delhi (280 km)', d: 'Drop at Delhi airport or railway station.' }
    ],
    extras: ['Pony / yak rides at Kufri', 'River rafting at Kullu', 'Rohtang permit and Solang activities']
  },
  {
    id: 'karnataka', cat: 'dom', name: 'Karnataka', title: 'One State, Many Worlds', dur: '7 Days / 6 Nights',
    route: 'Bangalore · Mysore · Ooty · Kodaikanal', img: 'img/dom_karnataka.jpg', best: 'October – March', group: true,
    days: [
      { t: 'Arrive in Bangalore', d: 'Afternoon city tour: Lalbagh, Cubbon Park, Vidhana Soudha, Bangalore Palace, Tipu Sultan’s Summer Palace and Bull Temple.' },
      { t: 'Bangalore → Mysore (140 km)', d: 'Chamundi Hills, Mysore Zoo and the lit-up Brindavan Gardens.' },
      { t: 'Mysore → Ooty (180 km)', d: 'Scenic drive through the Nilgiris. Evening free in Ooty.' },
      { t: 'Ooty sightseeing', d: 'Botanical Gardens, Ooty Lake, Doddabetta Peak, Lamb’s Rock and Kodanad viewpoint.' },
      { t: 'Ooty → Kodaikanal (260 km)', d: 'Drive to the "Princess of Hill Stations". Evening at leisure.' },
      { t: 'Kodaikanal sightseeing', d: 'Kodai Lake, Coaker’s Walk, Bryant Park, Green Valley View, Pillar Rocks and Kurinji Andavar Temple.' },
      { t: 'Kodaikanal → Bangalore', d: 'Long drive back to Bangalore airport for your flight home.' }
    ]
  },
  {
    id: 'kashmir', cat: 'dom', name: 'Kashmir', title: 'Paradise on Earth', dur: '8 Days / 7 Nights',
    route: 'Jammu · Katra · Srinagar · Gulmarg · Pahalgam', img: 'img/dom_kashmir-sm.webp', best: 'March – October', group: true,
    days: [
      { t: 'Jammu → Katra (55 km)', d: 'Pick-up in Jammu and transfer to Katra.' },
      { t: 'Vaishno Devi darshan', d: 'Trek or take the helicopter to Mata Vaishno Devi. Return to Katra late in the evening.' },
      { t: 'Katra → Srinagar (265 km)', d: 'Mountain drive to Srinagar. Stay in a hotel or a traditional houseboat.' },
      { t: 'Srinagar', d: 'Mughal Gardens: Chashme Shahi, Nishat Bagh and Shalimar Bagh. Optional shikara ride on Dal Lake.' },
      { t: 'Srinagar → Gulmarg (56 km)', d: 'Meadows of flowers and the famous Gondola ride towards Khilanmarg.' },
      { t: 'Gulmarg → Pahalgam (146 km)', d: 'Check in by the Lidder river. Afternoon free.' },
      { t: 'Pahalgam', d: 'Walks or pony rides to Chandanwari, Betaab Valley and Aru Valley.' },
      { t: 'Pahalgam → Srinagar', d: 'Drop at Srinagar airport.' }
    ],
    extras: ['Shikara ride on Dal Lake', 'Gulmarg Gondola and pony rides', 'Aru Valley visit']
  },
  {
    id: 'rajasthan', cat: 'dom', name: 'Rajasthan', title: 'Royal Kingdom', dur: '10 Days / 9 Nights',
    route: 'Jaipur · Bikaner · Jaisalmer · Jodhpur · Udaipur · Pushkar', img: 'img/dom_rajasthan.webp', best: 'October – March', group: true,
    days: [
      { t: 'Arrive in Jaipur', d: 'Pick-up and hotel check-in. Optional evening at Birla Mandir and Chokhi Dhani.' },
      { t: 'Jaipur sightseeing', d: 'Amber Fort, Jal Mahal, City Palace, Jantar Mantar and Hawa Mahal.' },
      { t: 'Jaipur → Bikaner (330 km)', d: 'Visit the camel breeding farm on arrival.' },
      { t: 'Bikaner → Jaisalmer (333 km)', d: 'Junagarh Fort and Lalgarh Palace, then drive to the Golden City.' },
      { t: 'Jaisalmer', d: 'Jaisalmer Fort, Patwon-ki-Haveli, Salim Singh-ki-Haveli and Gadisar Lake. Sunset camel ride on the Sam sand dunes.' },
      { t: 'Jaisalmer → Jodhpur (285 km)', d: 'Drive to the Blue City and check in.' },
      { t: 'Jodhpur → Udaipur (260 km)', d: 'Mehrangarh Fort, Umaid Bhawan Palace and Jaswant Thada, then on to Udaipur.' },
      { t: 'Udaipur sightseeing', d: 'City Palace, Jagdish Temple, Fateh Sagar, Saheliyon-ki-Bari and Bhartiya Lok Kala Museum. Optional boat ride on Lake Pichola.' },
      { t: 'Udaipur → Ajmer & Pushkar', d: 'Ajmer Sharif Dargah and Ana Sagar Lake, then Pushkar Lake, the ghats and Brahma Temple.' },
      { t: 'Pushkar → Jaipur (145 km)', d: 'Drop at Jaipur airport or railway station.' }
    ]
  },
  {
    id: 'sikkim', cat: 'dom', name: 'Sikkim & Darjeeling', title: 'Himalayan 3 Jewels', dur: '8 Days / 7 Nights',
    route: 'Darjeeling · Pelling · Gangtok', img: 'img/dom_sikkim.jpg', best: 'March – May, Oct – Dec', group: true,
    days: [
      { t: 'NJP / Bagdogra → Darjeeling', d: 'Pick-up at New Jalpaiguri station or Bagdogra airport and drive up to Darjeeling (about 3 hours).' },
      { t: 'Darjeeling sightseeing', d: 'Sunrise over Kanchenjunga from Tiger Hill, Ghoom Monastery, Batasia Loop, Himalayan Mountaineering Institute, tea gardens and the ropeway.' },
      { t: 'Darjeeling → Pelling', d: 'Drive into West Sikkim with views of the snow peaks.' },
      { t: 'Pelling sightseeing', d: 'Rimbi Falls, Khecheopalri Lake, Kanchenjunga Falls, Pemayangtse Monastery and Rabdentse Ruins.' },
      { t: 'Pelling → Gangtok via Namchi', d: 'Temi Tea Garden, Samdruptse and Siddheshwar Dham on the way.' },
      { t: 'Gangtok city tour', d: 'Tashi View Point, Ganesh Tok, Hanuman Tok, Institute of Tibetology, Do-Drul Chorten, Enchey Monastery and Banjhakri Falls.' },
      { t: 'Tsomgo Lake & Baba Mandir', d: 'Excursion to the high-altitude lake (alternate sightseeing if the road is closed).' },
      { t: 'Gangtok → NJP / Bagdogra', d: 'Drop for your onward journey (about 4 hours).' }
    ]
  },
  { id: 'goa', cat: 'dom', name: 'Goa', title: 'Beaches & sunsets', dur: 'Flexible', route: 'North & South Goa', img: 'img/dom_goa.webp', best: 'November – February' },
  { id: 'andaman', cat: 'dom', name: 'Andaman', title: 'Islands & clear water', dur: 'Flexible', route: 'Port Blair · Havelock · Neil', img: 'img/dom_andaman.webp', best: 'October – May' },

  /* ================= INTERNATIONAL ================= */
  {
    id: 'hongkong', cat: 'int', region: 'Asia', name: 'Macau & Hong Kong', title: 'Colourful life in style', dur: '6 Days / 5 Nights',
    route: 'Macau · Hong Kong', img: 'img/intl_hongkong.jpg', best: 'October – April', group: true,
    days: [
      { t: 'Arrive Hong Kong → Macau', d: 'Ferry across to Macau and check in at The Venetian.' },
      { t: 'Macau city tour', d: 'Ruins of St. Paul’s, A-Ma Temple, Kun Iam Temple, Fisherman’s Wharf, Golden Lotus Square and Macau Tower, with an Indian lunch. Evening at the casinos.' },
      { t: 'Macau → Hong Kong', d: 'Ferry to Kowloon. Evening tour: Victoria Peak by tram, harbour cruise, Symphony of Lights and Madame Tussauds.' },
      { t: 'Ocean Park', d: 'Full day at Ocean Park with entry included.' },
      { t: 'Hong Kong Disneyland', d: 'Full day at Disneyland with entry included.' },
      { t: 'Depart Hong Kong', d: 'Check out and transfer to the airport.' }
    ]
  },
  {
    id: 'sgcruise', cat: 'int', region: 'Asia', name: 'Singapore with Cruise', title: 'Sizzling Singapore', dur: '7 Days / 6 Nights',
    route: 'Singapore · Sentosa · Star Cruise', img: 'img/intl_cruise.jpg', best: 'Year-round', group: true,
    days: [
      { t: 'Arrive Singapore · Sentosa', d: 'Hotel check-in, then Sentosa Island: S.E.A. Aquarium, dolphin show and the evening light-and-laser show.' },
      { t: 'Universal Studios', d: 'Full day at Universal Studios, Resorts World Sentosa, or a free day.' },
      { t: 'Marina Bay Sands', d: 'SkyPark observation deck, infinity views and shopping at The Shoppes.' },
      { t: 'City tour · board the cruise', d: 'Civic district, Chinatown and Little India, then embark on the cruise at HarbourFront.' },
      { t: 'At sea', d: 'Enjoy the ship: pools, shows and dining.' },
      { t: 'At sea', d: 'A second relaxed day on board.' },
      { t: 'Disembark · fly home', d: 'Breakfast on board, then transfer to the airport.' }
    ]
  },
  {
    id: 'bali', cat: 'int', region: 'Asia', name: 'Bali', title: 'Island of the Gods', dur: '5 Days / 4 Nights',
    route: 'Kuta · Ubud · Uluwatu', img: 'img/intl_bali-sm.webp', best: 'April – October', group: true,
    days: [
      { t: 'Arrive · sunset dinner cruise', d: 'Hotel check-in, then an evening dinner cruise from Benoa Harbour with Indian food and entertainment.' },
      { t: 'Rafting & Ubud', d: 'White-water rafting on the Ayung River, then Ubud’s art market and village streets.' },
      { t: 'Bali Safari & Marine Park', d: 'Animal and elephant shows, aquarium, safari ride and water park.' },
      { t: 'Watersports · Uluwatu · Kecak', d: 'Banana boat and glass-bottom boat to Turtle Island at Tanjung Benoa, cliff-top Uluwatu Temple and the Kecak fire dance at sunset.' },
      { t: 'Depart Bali', d: 'Check out after breakfast and fly home.' }
    ],
    extras: ['Parasailing, jet ski, sea walker and other optional watersports']
  },
  {
    id: 'europe', cat: 'int', region: 'Europe', name: 'Best of Europe', title: 'Austria · Switzerland · France · Benelux', dur: '13 Days / 12 Nights',
    route: 'Innsbruck · Engelberg · Interlaken · Paris · Brussels · Amsterdam', img: 'img/intl_europe-sm.webp', best: 'April – June, Sept – Oct', group: true,
    days: [
      { t: 'Mumbai → Munich → Innsbruck', d: 'Fly to Munich and drive to Innsbruck for an orientation tour.' },
      { t: 'Swarovski & Salzburg', d: 'Swarovski Crystal Worlds at Wattens, then Salzburg’s Mirabell Gardens and old town.' },
      { t: 'Innsbruck → Engelberg', d: 'Via Vaduz (Liechtenstein) and the Rhine Falls.' },
      { t: 'Mt. Titlis', d: 'Rotair revolving cable car, glacier cave and snow fun.' },
      { t: 'Lucerne → Interlaken', d: 'Lion Monument and Chapel Bridge in Lucerne.' },
      { t: 'Jungfraujoch', d: 'Cogwheel train to the "Top of Europe".' },
      { t: 'Interlaken at leisure', d: 'Free day, with optional Zermatt or paragliding.' },
      { t: 'Geneva → Paris by TGV', d: 'Geneva orientation, high-speed train to Paris and a Paris-by-night tour.' },
      { t: 'Paris', d: 'City tour, Eiffel Tower (3rd level) and a Seine river cruise.' },
      { t: 'Disneyland Paris', d: 'A full day at the park.' },
      { t: 'Paris → Brussels → Amsterdam', d: 'Atomium, Grand Place and Manneken Pis, then a cheese and clog farm.' },
      { t: 'Amsterdam', d: 'City tour, canal cruise and Madurodam miniature park (Keukenhof on spring dates).' },
      { t: 'Fly home', d: 'Morning flight back to India.' }
    ]
  },
  {
    id: 'europesummer', cat: 'int', region: 'Europe', name: 'Europe Summer Special', title: 'France · Switzerland · Austria', dur: '15 Days / 14 Nights', tag: 'Summer Special',
    route: 'Paris · Engelberg · Interlaken · Zurich · Innsbruck · Salzburg · Vienna', img: 'img/intl_alps.jpg', best: 'May – June', group: true,
    days: [
      { t: 'Raipur → Mumbai', d: 'Group meets and connects to the overnight flight to Europe.' },
      { t: 'Paris', d: 'Arrival, city tour, Eiffel Tower and a Seine cruise.' },
      { t: 'Disneyland Paris', d: 'Disneyland Park or Walt Disney Studios.' },
      { t: 'Paris', d: 'Champs-Élysées and more of the city.' },
      { t: 'Paris → Basel → Engelberg', d: 'TGV to Basel, then drive into the Swiss Alps.' },
      { t: 'Mt. Titlis & Lucerne', d: 'Glacier and cable cars, then Lion Monument and Chapel Bridge.' },
      { t: 'Bern → Interlaken', d: 'Swiss capital and its Bear Park on the way.' },
      { t: 'Jungfrau & Lake Brienz', d: 'Top of Europe excursion and the turquoise lake.' },
      { t: 'Rhine Falls → Zurich', d: 'Europe’s largest waterfall at Schaffhausen.' },
      { t: 'Zurich → Innsbruck', d: 'Swarovski Crystal Worlds and the Golden Roof.' },
      { t: 'Innsbruck → Salzburg', d: 'Mirabell Palace and Mozart’s birthplace.' },
      { t: 'Salzburg → Vienna', d: 'Scenic drive to the Austrian capital.' },
      { t: 'Vienna', d: 'City tour and Schönbrunn Palace.' },
      { t: 'Vienna Woods · fly home', d: 'Vienna Woods tour, then the flight back.' },
      { t: 'Arrive Raipur', d: 'Back home with memories.' }
    ]
  },
  {
    id: 'bhutan', cat: 'int', region: 'Asia', name: 'Bhutan', title: 'Breathtaking Bhutan', dur: '7 Days / 6 Nights',
    route: 'Phuentsholing · Thimphu · Punakha · Paro', img: 'img/intl_bhutan.jpg', best: 'March – May, Sept – Nov', group: true,
    days: [
      { t: 'NJP / Bagdogra → Phuentsholing', d: 'Pick-up and drive to the border town (about 5 hours).' },
      { t: 'Phuentsholing → Thimphu', d: 'Permit formalities, drive to the capital and evening at Tashichho Dzong.' },
      { t: 'Thimphu → Punakha', d: 'Buddha Dordenma, Memorial Chorten and Folk Heritage Museum, then over Dochu La pass.' },
      { t: 'Gangtey (Phobjikha) Valley', d: 'Gangtey Gompa and the black-necked crane valley.' },
      { t: 'Punakha → Paro', d: 'Punakha Dzong and Chimi Lhakhang, then drive to Paro.' },
      { t: 'Paro sightseeing', d: 'National Museum (Ta Dzong), Rinpung Dzong, Drukgyel Dzong and Kyichu Lhakhang.' },
      { t: 'Depart Paro', d: 'Transfer to Paro airport.' }
    ]
  },
  {
    id: 'dubai', cat: 'int', region: 'Middle East', name: 'Dubai Delight', title: 'Skylines, souks & safaris', dur: '5 Days / 4 Nights',
    route: 'Dubai · Abu Dhabi', img: 'img/intl_dubai-sm.webp', best: 'November – March', group: true,
    days: [
      { t: 'Arrive Dubai · dhow cruise', d: 'Hotel check-in, then a Dubai Creek dhow cruise with Indian buffet dinner.' },
      { t: 'City tour & Burj Khalifa', d: 'Bastakiya, Al Fahidi Fort, Gold and Spice Souks, Jumeirah Mosque, Burj Al Arab photo stop and the Burj Khalifa observation deck.' },
      { t: 'Desert safari', d: 'Free morning. Dune bashing, sunset photos and a desert camp with henna, shows and barbecue dinner.' },
      { t: 'Abu Dhabi & Ferrari World', d: 'Sheikh Zayed Grand Mosque, then Ferrari World.' },
      { t: 'Shopping · fly home', d: 'Free time for shopping before your flight.' }
    ]
  },
  {
    id: 'malaysia', cat: 'int', region: 'Asia', name: 'Malaysia', title: 'Truly Asia', dur: '4 Days / 3 Nights',
    route: 'Genting Highlands · Kuala Lumpur', img: 'img/intl_malaysia.jpg', best: 'December – April', group: true,
    days: [
      { t: 'Arrive KL → Genting Highlands', d: 'Cable car up to the hill resort, rides and lake boating. Optional shows and casino at night.' },
      { t: 'Genting → Kuala Lumpur', d: 'Stop at Batu Caves on the way.' },
      { t: 'KL city tour', d: 'Petronas Towers photo stop, Masjid Jamek, National Monument, KL Tower, Chinatown and Thean Hou Temple. Afternoon shopping.' },
      { t: 'Fly home', d: 'Transfer to Kuala Lumpur airport.' }
    ]
  },
  {
    id: 'mauritius', cat: 'int', region: 'Africa & Islands', name: 'Mauritius', title: 'Simply Mauritius', dur: '7 Days / 6 Nights',
    route: 'Ile aux Cerfs · Port Louis · South Island', img: 'img/intl_mauritius.jpg', best: 'May – December', group: true,
    days: [
      { t: 'Arrive Mauritius', d: 'Meet and greet at the airport and transfer to your beach resort. Dinner at the hotel.' },
      { t: 'Ile aux Cerfs', d: 'Speedboat to the island for white beaches and lagoon fun.' },
      { t: 'Port Louis', d: 'Citadel, Champ de Mars, local market and Caudan Waterfront.' },
      { t: 'South island tour', d: 'Curepipe, Trou aux Cerfs crater, Grand Bassin (Ganga Talao), Black River Gorges and the Seven Coloured Earth at Chamarel.' },
      { t: 'Free day', d: 'Relax at the resort or add optional activities.' },
      { t: 'Free day', d: 'Beach, spa and shopping.' },
      { t: 'Depart', d: 'Breakfast, check out and transfer to the airport.' }
    ]
  },
  {
    id: 'singapore', cat: 'int', region: 'Asia', name: 'Singapore Fusion', title: 'Fun for the whole family', dur: '4 Days / 3 Nights',
    route: 'Singapore · Sentosa', img: 'img/intl_singapore.webp', best: 'Year-round', group: true,
    days: [
      { t: 'Arrive · Night Safari', d: 'Hotel check-in, then the Night Safari tram ride and walking trail.' },
      { t: 'Universal Studios', d: 'A full day of rides and shows at Universal Studios Singapore.' },
      { t: 'Sentosa & Mount Faber', d: 'Half-day Sentosa tour and the cable car to Mount Faber.' },
      { t: 'City tour · fly home', d: 'Merlion Park, Civic District, Thian Hock Keng Temple, Orchid Garden and Little India, then the airport.' }
    ]
  },
  {
    id: 'thaiholi', cat: 'int', region: 'Asia', name: 'Thailand Holi Special', title: 'Pattaya & Bangkok', dur: '5 Days / 4 Nights', tag: 'Holi Special',
    route: 'Pattaya · Coral Island · Bangkok', img: 'img/intl_thailand.webp', best: 'November – March', group: true,
    days: [
      { t: 'Bangkok → Pattaya', d: 'Tower visit and an evening Alcazar show, with Indian meals.' },
      { t: 'Coral Island', d: 'Speedboat to Coral Island for the beach and watersports.' },
      { t: 'Nong Nooch Village', d: 'Gems Gallery, then Thai cultural and elephant shows at Nong Nooch.' },
      { t: 'Pattaya → Bangkok', d: 'Dream World or Safari World on the way, with lunch in the park.' },
      { t: 'Shopping · fly home', d: 'Bangkok markets and malls, dinner, then the airport.' }
    ]
  },
  {
    id: 'thaifamily', cat: 'int', region: 'Asia', name: 'Thailand Family Special', title: 'Group departure from Raipur', dur: '8 Days / 7 Nights', tag: 'Summer Special',
    route: 'Raipur · Pattaya · Bangkok · Raipur', img: 'img/hero_world-sm.webp', best: 'Summer holidays', group: true,
    days: [
      { t: 'Raipur → Kolkata → Bangkok', d: 'Group meets at Raipur and flies via Kolkata.' },
      { t: 'Bangkok → Pattaya', d: 'Arrival formalities, transfer to Pattaya, tower visit and an evening Alcazar / Tiffany show.' },
      { t: 'Coral Island', d: 'Speedboat trip with lunch, then Pattaya Hill Temple.' },
      { t: 'Nong Nooch Village', d: 'Gems Gallery, Thai cultural show and elephant show, plus Art in Paradise.' },
      { t: 'Pattaya → Bangkok', d: 'Dream World rides and Snow Town on the way.' },
      { t: 'Safari World · river cruise', d: 'Safari World and Marine Park, then a dinner cruise on the Chao Phraya.' },
      { t: 'Shopping · night flight', d: 'Free time in Bangkok’s markets and malls before the flight.' },
      { t: 'Arrive Raipur', d: 'Via Kolkata, home by morning.' }
    ]
  },
  {
    id: 'southafrica', cat: 'int', region: 'Africa & Islands', name: 'Spectacular South Africa', title: 'Cape Town to Sun City', dur: '10 Days / 9 Nights', tag: 'Summer Special',
    route: 'Cape Town · Oudtshoorn · Knysna · Johannesburg · Sun City', img: 'img/intl_southafrica.jpg', best: 'May – September', group: true,
    days: [
      { t: 'Arrive Cape Town', d: 'Airport transfer and a free day.' },
      { t: 'Cape Town & Table Mountain', d: 'Atlantic coast, Bo-Kaap, Parliament and the Castle, plus the Table Mountain cable car (weather permitting).' },
      { t: 'Cape Peninsula', d: 'Cape of Good Hope, Cape Point funicular and the Boulders Beach penguins.' },
      { t: 'Garden Route → Oudtshoorn', d: 'Scenic drive to the ostrich capital.' },
      { t: 'Cango Caves → George', d: 'Cango Caves, an ostrich farm and Cango Wildlife Ranch.' },
      { t: 'Knysna', d: 'Afternoon cruise on the Knysna lagoon.' },
      { t: 'Fly to Johannesburg', d: 'Lion & Safari Park.' },
      { t: 'Gold Reef City → Sun City', d: 'Theme park stop, then the resort at Sun City.' },
      { t: 'Big 5 game drive', d: 'Morning safari in Pilanesberg, afternoon at Valley of the Waves.' },
      { t: 'Fly home', d: 'Transfer to Johannesburg airport.' }
    ]
  },
  { id: 'greece', cat: 'int', region: 'Europe', name: 'Greece', title: 'Islands & Aegean blues', dur: 'Flexible', route: 'Athens · Santorini · Mykonos', img: 'img/intl_greece.webp', best: 'May – October' },
  { id: 'japan', cat: 'int', region: 'Asia', name: 'Japan', title: 'Mt Fuji, temples & blossoms', dur: 'Flexible', route: 'Tokyo · Mt Fuji · Kyoto', img: 'img/intl_japan.webp', best: 'March – May, Oct – Nov' }
];
