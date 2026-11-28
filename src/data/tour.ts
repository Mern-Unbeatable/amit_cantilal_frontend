export interface TourPhoto {
  originalUrl: string
  alternateText: string | null
  description: string
}

export interface TourLocation {
  geo: {
    longitude: string
    latitude: string
  }
  address: {
    streetAddress: string | null
  }
  address_geolocation: string | null
}

export interface TourData {
  id: number
  title: string
  description: string
  excerpt: string
  durationText: string
  difficultyLevel: string
  activityType: string
  activityAttributes: Array<{ value: string }>
  activityCategories: Array<{ value: string }>
  defaultPrice: string
  meetingType: string
  bookingCutoffText: string
  supplier: string
  productCode: string
  keyPhoto: string
  keyPhotoSmall: string
  keyPhotoMedium: string
  keyPhotoAltText: string
  otherPhotos: Array<TourPhoto>
  guidedLanguage: Array<{ value: string }>
  guidedLanguageReadingMaterial: Array<{ value: string }>
  guidedLanguageHeadphones: Array<{ value: string }>
  inclusions: Array<{ value: string }>
  exclusions: Array<{ value: string }>
  knowBeforeYouGoItems: Array<{ value: string }>
  knowBeforeYouGo: string
  included: string
  excluded: string
  requirements: string
  minAge: string
  keyVideo: string | null
  pickupBeforeMinutesText: string
  tripadvisorRating: string
  tripadvisorNumReviews: string
  productLists: Array<unknown>
  subLists: string
  location: TourLocation
}

export interface Tour {
  data: TourData
  page_item_url: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const tours: Array<Tour> = [
  {
    data: {
      id: 825279,
      title: 'Algarve Private Day Trip from Lisbon - Benagil Cave & Lagos',
      description:
        "Escape Lisbon for a full day and discover the Algarve on a private, fully customizable day trip. Travel in comfort to the Algarve's most iconic coastline, including the famous Benagil Cave viewpoints, dramatic cliffs, and the charming town of Lagos, all with a professional driver-guide and a premium vehicle.",
      excerpt: '',
      durationText: '12 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Bus / minivan tour' },
        { value: 'Shore excursions' },
        { value: 'Cultural and theme tours' },
        { value: 'Luxury and special occasions' },
      ],
      defaultPrice: 'EUR 1440.00',
      meetingType: 'Pick-up only',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P16',
      keyPhoto:
        'https://imgcdn.bokun.tools/e06bdc7e-6971-4a34-bb7b-5c1be489f767.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/e06bdc7e-6971-4a34-bb7b-5c1be489f767.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/e06bdc7e-6971-4a34-bb7b-5c1be489f767.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/e06bdc7e-6971-4a34-bb7b-5c1be489f767.jpg',
          alternateText: null,
          description: 'Algarve coastline near Benagil Cave',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/060a1c05-58f7-4560-9d7d-dc31a9cc9866.jpg',
          alternateText: null,
          description: 'Scenic coastal viewpoints near Benagil Cave',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/bd2f3d46-d14e-4f1c-9399-1c3f6cc0dd29.jpg',
          alternateText: null,
          description:
            "Praia da Marinha, one of the Algarve's most beautiful beaches",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/cb8ce18f-b6ce-4df3-9ccb-1fa1f9b3fa30.jpg',
          alternateText: null,
          description: "Benagil Sea Cave, one of the Algarve's natural wonders",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c7c88d30-527f-4415-bd41-8b63f0f7e321.jpg',
          alternateText: null,
          description: 'Scenic coastal rock formation along the Algarve coast',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/82d09bb6-89bc-4d7a-9893-139c0f333887.jpg',
          alternateText: null,
          description: 'Free time to explore Lagos city center',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b6caf66f-7d2f-4d6a-bf9d-34d4dfa246c2.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/0dc8e1ec-941c-47d9-9ae5-0fae4ef2a7ed.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f2763f51-e7ad-4af3-bc46-9d5cf6778b42.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/8363b0c2-598b-4e5e-a89a-beccb964e10b.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not stroller accessible</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration</li><li>This is a private tour and the itinerary can be adjusted to your interests, pace, and weather conditions.</li><li>The supplier will contact you as soon as arrives to the requested pick-up location</li></ul>',
      included:
        'Driver<br />Hotel pick-up and drop-off<br />Air-conditioned vehicle<br />Bottled water<br />Private transportation<br />WiFi on board<br />Benagil boat tour',
      excluded: 'Meals<br />Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'algarve-private-day-trip-from-lisbon-benagil-cave-lagos',
  },
  {
    data: {
      id: 1168048,
      title: 'Algarve to Lisbon Private Chauffeur Transfer',
      description:
        'Enjoy a smooth and comfortable journey from the Algarve to Lisbon with this Private Mercedes Transfer. Your English-speaking chauffeur will pick you up directly from your hotel, airport, or preferred address in the Algarve and drive you safely to your destination anywhere in Lisbon. Travel in a modern Mercedes-Benz vehicle (E-Class or V-Class), offering spacious seating, air-conditioning, Wi-Fi, and complimentary bottled water for a relaxed and premium experience. This private door-to-door service is ideal for couples, families, and business travelers looking for a stress-free alternative to trains, flights, or rental cars. Sit back and enjoy the ride to vibrant Lisbon, arriving comfortably and ready to explore the city with ease.',
      excerpt: '',
      durationText: '3 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 930.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P70',
      keyPhoto:
        'https://imgcdn.bokun.tools/65bb3482-7f4b-4853-b606-7660103c3a91.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/65bb3482-7f4b-4853-b606-7660103c3a91.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/65bb3482-7f4b-4853-b606-7660103c3a91.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/65bb3482-7f4b-4853-b606-7660103c3a91.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/bae4568c-9482-48cc-a431-43f86983d62c.jpg',
          alternateText: null,
          description:
            'Comfortable long-distance private transfer between Algarve and Lisbon',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c3f36c18-25d9-4e6e-9214-7c0204c19ddc.jpg',
          alternateText: null,
          description: 'Luxury private transfer in a Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/3966de93-7900-4a87-a93c-d94c80cd0c01.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/676ca264-ff6f-4ac2-a1fb-9b9fcfe4cb5e.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a03d9a42-42e6-4d46-8543-4d8f39aedb5f.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/cee1d3db-5c23-4541-a4ae-25997aa0509b.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/0497df8e-783a-4943-89b4-f92768b0d671.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off included',
        },
      ],
      guidedLanguage: [],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
        { value: 'Wheelchair accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Wheelchair accessible</li><li>We offer door-to-door pickup from any hotel, villa, resort, or private address in the Algarve region (Albufeira, Lagos, Vilamoura, Portimão, Faro and surrounding areas). Your chauffeur will arrive at the agreed time and assist with luggage before departure.</li></ul>',
      included: 'Professional driver<br />Bottled water<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-8.439984', latitude: '37.18848' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'algarve-to-lisbon-private-chauffeur-transfer',
  },
  {
    data: {
      id: 786863,
      title: 'Arrábida Private Day Trip from Lisbon with Winery Visit',
      description:
        'Escape Lisbon for a day and explore the stunning Arrábida Natural Park on a private, fully customizable tour. Enjoy breathtaking coastal views, visit a local winery for wine tastings, and travel in comfort with a professional driver-guide.',
      excerpt: '',
      durationText: '8 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Shore excursions' },
        { value: 'Luxury and special occasions' },
        { value: 'Bus / minivan tour' },
        { value: 'Cultural and theme tours' },
      ],
      defaultPrice: 'EUR 520.00',
      meetingType: 'Pick-up only',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P13',
      keyPhoto:
        'https://imgcdn.bokun.tools/6b21c2b0-3b1d-4aa6-99ee-032a33547562.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/6b21c2b0-3b1d-4aa6-99ee-032a33547562.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/6b21c2b0-3b1d-4aa6-99ee-032a33547562.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/6b21c2b0-3b1d-4aa6-99ee-032a33547562.jpg',
          alternateText: null,
          description: 'Scenic views of Arrábida Natural Park',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/da42632e-3762-49d5-96b8-c18dd31ec9f1.jpg',
          alternateText: null,
          description: 'Visit to a local winery with wine',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2ab33a72-95aa-4b70-b176-0a61e76674b1.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes V-Class van',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/dbef0df9-0fc8-42b3-8d93-c1a7230e1c32.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/12bb2278-0cce-415b-b064-dc672f39e67b.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/e36ba9e9-cd8d-4621-8819-197c5cd1a547.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2d53750f-955c-4fec-a51a-6d874a75dbfd.jpg',
          alternateText: null,
          description: 'Arrábida coastline and crystal-clear waters',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/e9ed0dbe-46b6-4265-8d45-69e76f0e56a1.jpg',
          alternateText: null,
          description: 'Time to explore a charming local town',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration.</li><li>This is a private tour and the itinerary can be adapted to your interests and pace.</li><li>The supplier will contact you as soon as arrives to the requested pick-up location</li></ul>',
      included:
        'Driver<br />Hotel pick-up and drop-off<br />Air-conditioned vehicle<br />Bottled water<br />Private transportation<br />WiFi on board<br />Winery visit and wine tasting',
      excluded:
        'Monuments and Museums entrance fees (€15,00 / per person aprox.)<br />Meals<br />Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'arrabida-private-day-trip-from-lisbon-with-winery-visit',
  },
  {
    data: {
      id: 785384,
      title: 'Fátima Private Half-Day Tour from Lisbon',
      description:
        'Visit the sacred Sanctuary of Fátima on a private half-day tour from Lisbon, with comfortable transportation and free time for prayer and reflection.<br/><br/>Experience the spiritual heart of Portugal on a private half-day tour to Fátima from Lisbon. Travel comfortably in a premium Mercedes vehicle with a professional driver-guide and enjoy a calm, respectful journey.<br/><br/>Upon arrival at the Sanctuary of Fátima, enjoy free time to visit the Basilica of Our Lady of the Rosary, the Basilica of the Holy Trinity, and the Chapel of the Apparitions. This tour is designed to allow time for prayer, reflection, and personal exploration, without rushing.<br/><br/>Ideal for travelers seeking a peaceful and meaningful experience, this private tour offers flexibility, comfort, and dedicated service, making it suitable for all ages.',
      excerpt: '',
      durationText: '5 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Cultural and theme tours' },
        { value: 'Shore excursions' },
        { value: 'Bus / minivan tour' },
        { value: 'Luxury and special occasions' },
      ],
      defaultPrice: 'EUR 630.00',
      meetingType: 'Pick-up only',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P11',
      keyPhoto:
        'https://imgcdn.bokun.tools/7d682525-77ab-4aa1-8c44-2a6342f918c2.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/7d682525-77ab-4aa1-8c44-2a6342f918c2.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/7d682525-77ab-4aa1-8c44-2a6342f918c2.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/7d682525-77ab-4aa1-8c44-2a6342f918c2.jpg',
          alternateText: null,
          description:
            "Sanctuary of Fátima - one of the world's most important pilgrimage sites",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/1b7704df-18bc-43a2-af7b-b008e8d097da.jpg',
          alternateText: null,
          description:
            'Chapel of the Apparitions - the spiritual heart of the Sanctuary of Fátima',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/d67ff6ee-a877-4a9b-b377-19687b0b1762.jpg',
          alternateText: null,
          description:
            'Interior of the Sanctuary of Fátima, a place of prayer and reflection',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/34518278-45fc-4c2f-9b73-33119d706e02.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ded6b31a-44b4-4d69-85d4-23d5719a5e4c.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/194749b9-00fe-452f-9a64-461c693a1412.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/57b32c35-4893-4714-9beb-d8211f101746.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration.</li><li>This is a private tour and the itinerary can be adjusted to your pace and preferences.</li><li>The supplier will contact you as soon as arrives to the requested pick-up location</li></ul>',
      included:
        'Driver<br />Hotel pick-up and drop-off<br />Air-conditioned vehicle<br />Bottled water<br />Private transportation<br />WiFi on board',
      excluded: 'Meals<br />Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '0.0',
      tripadvisorNumReviews: '1 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'fatima-private-half-day-tour-from-lisbon',
  },
  {
    data: {
      id: 767364,
      title: 'Fátima, Nazaré & Óbidos Private Full-Day Tour from Lisbon',
      description:
        "Visit Fátima, Nazaré, and Óbidos on a private full-day tour from Lisbon, combining spirituality, coastal views, and medieval charm in one relaxed experience.<br/><br/>Experience a full-day private tour from Lisbon visiting three of Portugal's most iconic destinations. Travel in comfort in a premium Mercedes vehicle with a professional driver-guide and enjoy a flexible, unhurried journey.<br/><br/>Begin with Fátima, one of the world's most important pilgrimage sites, where you'll have free time for prayer, reflection, and visits to the Sanctuary, including the Basilica of Our Lady of the Rosary and the Chapel of the Apparitions.<br/><br/>Continue to Nazaré, a traditional fishing town overlooking the Atlantic Ocean, famous for its dramatic cliffs, ocean views, and character.<br/><br/>End the day in Óbidos, a beautifully preserved medieval village, where you can stroll through cobbled streets and enjoy its historic atmosphere. This private tour offers a balanced mix of spirituality, scenery, and culture.",
      excerpt: '',
      durationText: '8 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Cultural and theme tours' },
        { value: 'Luxury and special occasions' },
        { value: 'Bus / minivan tour' },
        { value: 'Shore excursions' },
      ],
      defaultPrice: 'EUR 670.00',
      meetingType: 'Pick-up only',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P8',
      keyPhoto:
        'https://imgcdn.bokun.tools/7c6dcad4-582c-4f6e-8931-7d1cf83ce93b.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/7c6dcad4-582c-4f6e-8931-7d1cf83ce93b.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/7c6dcad4-582c-4f6e-8931-7d1cf83ce93b.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/7c6dcad4-582c-4f6e-8931-7d1cf83ce93b.jpg',
          alternateText: null,
          description:
            "Sanctuary of Fátima - one of the world's most important pilgrimage sites",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/bc2b090a-70f9-4171-8c3f-1f03c2f4ddda.jpg',
          alternateText: null,
          description:
            'Chapel of the Apparitions - the spiritual heart of the Sanctuary of Fátima',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/03bbd112-0472-4d90-b842-19bbb97ad9ad.jpg',
          alternateText: null,
          description: 'Panoramic view of Nazaré Beach and coastline',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f9be0e46-f88f-46e6-bc7d-fdeb41090753.jpg',
          alternateText: null,
          description: 'Iconic lighthouse of the Nazaré coast',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/23d3820c-04f8-4615-a582-f30f1bf95497.jpg',
          alternateText: null,
          description: "Nazaré, famous for the world's biggest waves",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/6d72b473-b3e4-44f6-93d4-eadd8845b7fd.jpg',
          alternateText: null,
          description: 'Óbidos mediaval village and castle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/737aca9c-da3b-4ce4-b94e-18620048f692.jpg',
          alternateText: null,
          description: 'Charming streets of Óbidos old town',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/bc616556-9dc6-4c8e-893f-73128462e300.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/43deeb40-a38f-428e-88b9-d0a74a9dd3b6.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/15c3f1be-15e0-41d5-b713-969b0bfd3d79.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c68c9d7a-66e3-4ede-b818-500e5fff8f84.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration.</li><li>This is a private tour and the itinerary can be adjusted to your pace and preferences.</li><li>The supplier will contact you as soon as arrives to the requested pick-up location</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking driver-guide<br />Hotel pickup & drop-off in Lisbon<br />Premium Mercedes vehicle (V-Class or E-Class)<br />All taxes and fees',
      excluded: 'Meals<br />Gratuities<br />Nazaré lighthouse',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'fatima-nazare-obidos-private-full-day-tour-from-lisbon',
  },
  {
    data: {
      id: 1159841,
      title: 'Lisbon Airport Private Transfer Mercedes Vehicle',
      description:
        'Skip the taxi lines and travel in comfort with a private luxury transfer from Lisbon Airport to your hotel or accommodation.<br/><br/>We provide a premium private airport transfer experience with luxury Mercedes vehicles and professional English-speaking chauffeurs. Enjoy personalized meet and greet service, 60 minutes complimentary airport waiting time, and 15 minutes for hotel pickups. We monitor all flights to ensure timely arrivals, even in case of delays. Our service is fully private, door-to-door, discreet, and designed for travelers who value comfort, reliability, and high service standards.',
      excerpt: '',
      durationText: '33 minutes',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 120.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P21',
      keyPhoto:
        'https://imgcdn.bokun.tools/ce696d83-76dc-4ccc-ae31-3e07ecfed13f.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/ce696d83-76dc-4ccc-ae31-3e07ecfed13f.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/ce696d83-76dc-4ccc-ae31-3e07ecfed13f.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ce696d83-76dc-4ccc-ae31-3e07ecfed13f.jpg',
          alternateText: null,
          description: 'Private luxury airport transfer in Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2d4605f6-2e18-401b-9f1d-4f5acd960cb1.jpg',
          alternateText: null,
          description: 'Luxury private airport transfer in Mercedes E-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/02baf3c3-81d3-4b07-8a95-02d69eb1c1e1.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/45abbf1b-9c5a-49cd-936d-ef46809a549f.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b3be03bd-bed1-4bf3-8ff9-7ab3ed233cf0.jpg',
          alternateText: null,
          description: 'Personalized meet & greet service at Lisbon Airport',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ac529761-78ce-40a3-82f0-75f8f241e92e.jpg',
          alternateText: null,
          description: 'Welcome to Lisbon - your journey begins here',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/4152fd37-fb38-4c74-85ce-793a2e24bde5.jpg',
          alternateText: null,
          description: 'Discover Lisbon with a seamless luxury transfer',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b14b578c-5c0a-464e-9128-9513480f56cf.jpg',
          alternateText: null,
          description: 'Arrive in the heart of Lisbon in comfort and style',
        },
      ],
      guidedLanguage: [],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }],
      exclusions: [],
      knowBeforeYouGoItems: [
        { value: 'Wheelchair accessible' },
        { value: 'Stroller / pram accessible' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        "<ul><li>Not suitable for pets</li><li>No public transportation nearby</li><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Wheelchair accessible</li><li>For arrivals at Lisbon Airport, your professional chauffeur will meet you inside the arrivals hall holding a sign with the lead passenger's name. We monitor all flights to adjust pickup time in case of delays. For hotel or accomodation pickups, your driver will meet you in the lobby at the scheduled time. Please provide your flight number and contact details at the time of booking.</li></ul>",
      included:
        'Private one-way transfer<br />Professional English-speaking chauffeur<br />Meet and greet service (airport arrivals)<br />Flight monitoring (for arrivals)<br />Hotel lobby pickup (for departures)<br />Luxury Mercedes E-Class or V-Class vehicle<br />Bottled water<br />Luggage assistance<br />All taxes, tolls, and fuel<br />60 minutes complimentary waiting time for airport arrivals<br />15 minutes complimentary waiting time for hotel pickups',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-airport-private-transfer-mercedes-vehicle',
  },
  {
    data: {
      id: 765623,
      title: 'Lisbon Private Full-Day City Tour with Local Driver-Guide',
      description:
        "Discover the highlights of Lisbon on a private full-day city tour with a local driver-guide, enjoying a flexible itinerary, comfort, and personalized service.<br/><br/>Explore Lisbon on a private full-day city tour designed to showcase the capital's most iconic neighborhoods, viewpoints, and landmarks at a relaxed pace. Travel comfortably in a premium Mercedes vehicle with a professional local driver-guide.<br/><br/>Discover areas such as Belém, Alfama, Baixa, and Bairro Alto, admire historic monuments from the outside, and stop at panoramic viewpoints overlooking the Tagus River. Enjoy free time to walk, take photos, and experience Lisbon's atmosphere without rushing. Monument entrance fees are not included, allowing you full flexibility throughout the day.<br/><br/>This private tour is ideal for first-time visitors and travelers seeking an authentic, comfortable, and fully customizable Lisbon experience.",
      excerpt:
        'Explore Lisbon in comfort with a private full-day tour, visiting iconic landmarks, hidden gems, and panoramic viewpoints with your professional local driver-guide.',
      durationText: '8 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Bus / minivan tour' },
        { value: 'Cultural and theme tours' },
        { value: 'Luxury and special occasions' },
        { value: 'Shore excursions' },
        { value: 'Day trips and excursions' },
      ],
      defaultPrice: 'EUR 440.00',
      meetingType: 'Meet on location or pick-up',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P7',
      keyPhoto:
        'https://imgcdn.bokun.tools/1756417c-7809-423e-8da1-0594dd326f4f.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/1756417c-7809-423e-8da1-0594dd326f4f.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/1756417c-7809-423e-8da1-0594dd326f4f.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/1756417c-7809-423e-8da1-0594dd326f4f.jpg',
          alternateText: null,
          description: 'Belém Tower overlooking the Tagus River',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/78ddf8cb-c7b4-4be9-a0e6-3e8e91483c58.jpg',
          alternateText: null,
          description: 'Panoramic view over Lisbon and the Tagus River',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/dcf297fa-ae98-4270-b7e2-f8d0220399fd.jpg',
          alternateText: null,
          description: "Charming streets of Lisbon's historic neighbourhoods",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/d5f0e4fa-ddab-4f2f-a026-86edb74129d0.jpg',
          alternateText: null,
          description:
            'Jerónimos Monastery, a masterpiece of Manueline architecture',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/4e27fd05-6889-45f7-bb2e-09f6c288a3f5.jpg',
          alternateText: null,
          description:
            'Pastéis de Belém - traditional Portuguese custard tarts',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c972e867-f3ca-4528-89f7-b559cfc973aa.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f2c87766-55a2-41c0-b53b-2d8a6d224ef4.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c08bc8db-5ba3-4cef-8b7e-705ab809e0ff.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b00cadf1-b8e3-441d-b77a-d12ad4ca62dc.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration.</li><li>This is a private tour and the itinerary can be adjusted to your interests and pace.</li><li>Contact supplier when arriving to the meeting point</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking local driver-guide<br />Hotel pickup & drop-off in Lisbon<br />Premium Mercedes vehicle (V-Class or E-Class)<br />All taxes and fees',
      excluded:
        'Entrance Fees: Mosteiro dos Jeronimos (€15.00 Per Head)<br />Entrance Fees: Padrao dos Descobrimentos (€15.00 Per Head)<br />Entrance Fees: Torre de Belem (€15.00 Per Head)<br />Meals<br />Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '5.0',
      tripadvisorNumReviews: '5 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-private-full-day-city-tour-with-local-driver-guide',
  },
  {
    data: {
      id: 765230,
      title: 'Lisbon Private Half-Day City Tour with Local Driver-Guide',
      description:
        'Discover the highlights of Lisbon on a private half-day city tour with a local driver-guide, enjoying a flexible itinerary and comfortable transportation.<br/><br/>Explore Lisbon on a private half-day city tour designed to give you a clear and enjoyable overview of the capital in limited time. Travel comfortably in a premium Mercedes vehicle with a professional local driver-guide.<br/><br/>Discover key neighborhoods such as Alfama, Baixa, Belém, and historic viewpoints overlooking the Tagus River. Stop for photos, short walks, and local insights while enjoying a relaxed pace without rushing. Monument entrance fees are not included, allowing flexibility to focus on what interests you most.<br/><br/>This tour is ideal for first-time visitors, cruise passengers, or travelers with limited time who want a personalized and comfortable introduction to Lisbon.',
      excerpt:
        "Discover Lisbon with a private chauffeur in a luxury Mercedes vehicle, enjoying a refined and fully tailored experience through the city's most iconic landmarks and scenic viewpoints.",
      durationText: '4 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Bus / minivan tour' },
        { value: 'Shore excursions' },
        { value: 'Luxury and special occasions' },
        { value: 'Cultural and theme tours' },
      ],
      defaultPrice: 'EUR 310.00',
      meetingType: 'Pick-up only',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P6',
      keyPhoto:
        'https://imgcdn.bokun.tools/1d77fc4c-0226-4520-8540-6774286a741b.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/1d77fc4c-0226-4520-8540-6774286a741b.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/1d77fc4c-0226-4520-8540-6774286a741b.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/1d77fc4c-0226-4520-8540-6774286a741b.jpg',
          alternateText: null,
          description: 'Belém Tower overlooking the Tagus River',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/037f7bff-02b0-4ab9-b764-7e944e6e90bd.jpg',
          alternateText: null,
          description: 'Panoramic view over Lisbon and the Tagus River',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/8db752e7-6243-47fe-9e7f-078248669a56.jpg',
          alternateText: null,
          description: "Charming streets of Lisbon's historic neighbourhoods",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c1fa9fc9-8ef5-4647-a1ca-fc88776ecabe.jpg',
          alternateText: null,
          description:
            'Jerónimos Monastery, a masterpiece of Manueline architecture',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/89d831cb-011b-4d46-9d62-40f0393a59c6.jpg',
          alternateText: null,
          description:
            'Pastéis de Belém - traditional Portuguese custard tarts',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/20c32ada-6668-4860-82a4-90f5ba28af57.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a20d5625-bbf9-404c-9032-23a76a44086e.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c68c5e60-9ec7-4134-9152-f89f97624740.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/e06f026a-bfaa-42a7-948f-9478035e0856.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Stroller / pram accessible' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        '<ul><li>Not wheelchair accessible</li><li>Infants must not sit on laps</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking local driver-guide<br />Hotel or cruise pickup & drop-off in Lisbon<br />Premium Mercedes vehicle (V-Class or E-Class)<br />All taxes and fees',
      excluded:
        'Meals<br />Gratuities<br />Padrao dos Descobrimentos<br />Torre de Belem<br />Mosteiro dos Jeronimos',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '5.0',
      tripadvisorNumReviews: '7 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-private-half-day-city-tour-with-local-driver-guide',
  },
  {
    data: {
      id: 790262,
      title: 'Lisbon to Algarve Private Chauffeur Transfer',
      description:
        "Enjoy a smooth and comfortable journey from Lisbon to the Algarve with this Private Mercedes Transfer. Your English-speaking chauffeur will pick you up directly from your hotel, airport, or preferred address in Lisbon and drive you safely to your destination anywhere in the Algarve. Travel in a modern Mercedes-Benz vehicle (E-Class or V-Class), offering spacious seating, air-conditioning, Wi-Fi, and complimentary bottled water for a relaxed and premium experience. This private door-to-door service is ideal for couples, families, and business travelers looking for a stress-free alternative to trains, flights, or rental cars. Sit back and enjoy the ride to Portugal's sun-soaked southern coast, arriving comfortably and ready to enjoy the Algarve.",
      excerpt: '',
      durationText: '3 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 930.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P14',
      keyPhoto:
        'https://imgcdn.bokun.tools/67e0ff21-8dcc-4248-acc6-81cc89433a89.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/67e0ff21-8dcc-4248-acc6-81cc89433a89.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/67e0ff21-8dcc-4248-acc6-81cc89433a89.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/67e0ff21-8dcc-4248-acc6-81cc89433a89.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/666f3885-02ce-4ec8-b321-d8d5f6a6470d.jpg',
          alternateText: null,
          description:
            'Comfortable long-distance private transfer between Lisbon and Algarve',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/d7bd9003-02d9-4478-b0dd-a01a1a3b9d95.jpg',
          alternateText: null,
          description: 'Luxury private transfer in a Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/7724d311-7022-4263-8987-8c585d26bdac.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/94f4402b-adfa-4a02-a43d-dcbb4cee7625.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ab390e57-07e1-4bbd-984e-4c89b2bb96e7.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c8bb287c-228f-49bb-a30b-e9b0d7bcca75.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b31b3c93-9b40-4dd5-a134-e760d8ccfaea.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off included',
        },
      ],
      guidedLanguage: [],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
        { value: 'Wheelchair accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Wheelchair accessible</li></ul>',
      included: 'Professional driver<br />Bottled water<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-to-algarve-private-chauffeur-transfer',
  },
  {
    data: {
      id: 1159842,
      title: 'Lisbon to Douro Valley Private Chauffeur Transfer',
      description:
        'We provide more than transportation — we deliver a refined private travel experience. Your fleet of premium Mercedes E-Class and V-Class vehicles ensures maximum comfort, space, and elegance throughout your journey. Every transfer is operated by a professional, English-speaking chauffeur with over 10 years of experience serving international and U.S. travelers.<br/><br/>We offer true door-to-door service, collecting you directly from your hotel, airport, or residence and delivering you safely to your destination in the Douro Valley. Complimentary bottled water, air conditioning, and a quiet private environment allow you to relax from the very beginning of your trip.<br/><br/>We prioritize punctuality, discretion, and flexibility. Scenic stops can be arranged upon request, ensuring your journey is not just a transfer — but a smooth, comfortable start to your Portuguese experience.',
      excerpt: '',
      durationText: '4 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 940.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P20',
      keyPhoto:
        'https://imgcdn.bokun.tools/a2c82286-0c31-4b86-a427-cfdf0c816f96.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/a2c82286-0c31-4b86-a427-cfdf0c816f96.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/a2c82286-0c31-4b86-a427-cfdf0c816f96.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a2c82286-0c31-4b86-a427-cfdf0c816f96.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2434a4d3-8b58-42e9-aa6f-c6520d4b2886.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2192d84a-1fe8-439e-bdde-4e4b3b30705d.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b815bd16-fe05-4bb5-ba3a-75480dba0c4e.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/17674df4-e655-4f7b-a250-6c83d73de82e.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/35e33363-5b90-4041-9b11-e36a865e5ce9.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off available',
        },
      ],
      guidedLanguage: [],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [],
      knowBeforeYouGoItems: [
        { value: 'Wheelchair accessible' },
        { value: 'Stroller / pram accessible' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        "<ul><li>Not suitable for pets</li><li>No public transportation nearby</li><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Wheelchair accessible</li><li>For hotel pickups, your chauffeur will meet you in the hotel lobby at the scheduled time. For airport, train station, or cruise terminal pickups, your driver will be waiting in the arrivals area holding a sign with the lead passenger's name. Please ensure your contact details are correct at the time of booking.</li></ul>",
      included: 'Professional driver<br />Bottled water<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-to-douro-valley-private-chauffeur-transfer',
  },
  {
    data: {
      id: 833943,
      title: 'Lisbon to Madrid Private Chauffeur Transfer',
      description:
        'Upgrade your travel experience with this Private Mercedes Transfer from Lisbon to Madrid.<br/>Skip the stress of airports or car rentals — sit back, relax, and enjoy a first-class journey across the Iberian countryside.<br/><br/>Your English-speaking chauffeur will pick you up directly from your hotel, airport, or any preferred location in Lisbon and drive you comfortably to your destination in Madrid.<br/>Our modern Mercedes-Benz vehicles (E-Class or V-Class) offer spacious interiors, full air-conditioning, Wi-Fi, and bottled water for a relaxing, premium ride.<br/><br/>This door-to-door service offers you the flexibility to travel at your own pace, ensuring a smooth and comfortable journey from start to finish.',
      excerpt: '',
      durationText: '7 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 1730.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P18',
      keyPhoto:
        'https://imgcdn.bokun.tools/e782367d-9db3-40b8-8762-f9b1d68895db.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/e782367d-9db3-40b8-8762-f9b1d68895db.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/e782367d-9db3-40b8-8762-f9b1d68895db.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/e782367d-9db3-40b8-8762-f9b1d68895db.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2d6344b5-ac7b-4f5d-a213-e9889966912d.jpg',
          alternateText: null,
          description: 'Luxury private transfer in a Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/caaac67c-e456-48ba-bea5-b31dcb3d7122.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/58617ca8-5bc3-4b17-be5b-49b822d71613.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/dad1f151-c158-431d-a9ce-6ffa6586c16c.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a8aac5f6-0044-454c-9f6f-c4c64d4ed15e.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f0be6bf6-fdce-4d92-a6cb-a38743dbb6b6.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off included',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
        { value: 'Wheelchair accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Wheelchair accessible</li></ul>',
      included: 'Professional driver<br />Bottled water<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-to-madrid-private-chauffeur-transfer',
  },
  {
    data: {
      id: 769149,
      title: 'Lisbon to Porto Private Chauffeur Transfer',
      description:
        'Enjoy a smooth and comfortable journey from Lisbon to Porto with this Private Mercedes Transfer. Your English-speaking chauffeur will pick you up directly from your hotel, airport, or preferred address in Lisbon and drive you safely to your destination in Porto. Travel in a modern Mercedes-Benz vehicle (E-Class or V-Class) featuring spacious seating, air-conditioning, Wi-Fi, and bottled water for a premium experience. This private door-to-door service is perfect for families, couples, and business travelers seeking a stress-free alternative to trains, flights, or rental cars. Avoid queues, delays, and luggage handling—simply relax and enjoy a reliable and comfortable transfer through central Portugal, arriving refreshed and ready to explore Porto.',
      excerpt: '',
      durationText: '3 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 890.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P10',
      keyPhoto:
        'https://imgcdn.bokun.tools/876996d5-01b6-49a2-8bd2-c011e6c251d8.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/876996d5-01b6-49a2-8bd2-c011e6c251d8.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/876996d5-01b6-49a2-8bd2-c011e6c251d8.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/876996d5-01b6-49a2-8bd2-c011e6c251d8.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a9917143-cac5-4895-a800-69e992f76ed9.jpg',
          alternateText: null,
          description: 'Luxury private transfer in a Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/97e3c5e2-bbce-4038-8d2a-6ed073e70947.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/54461f66-c612-4a24-b888-bded29ccee9c.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/12a4f031-98e4-4fae-8ad0-ab663c1a3118.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/2d9a4eb9-5ff8-4267-a1e3-ac434f131a51.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/68e45870-045c-413a-9455-e343dab89b89.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off available',
        },
      ],
      guidedLanguage: [],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Wheelchair accessible' },
        { value: 'Stroller / pram accessible' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Wheelchair accessible</li><li>Not wheelchair accessible</li></ul>',
      included: 'Bottled water<br />Professional driver<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '5.0',
      tripadvisorNumReviews: '3 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-to-porto-private-chauffeur-transfer',
  },
  {
    data: {
      id: 831084,
      title: 'Lisbon to Seville Private Chauffeur Transfer',
      description:
        'Enjoy a smooth and comfortable journey from Lisbon to Seville with this Private Mercedes Transfer. Your English-speaking chauffeur will pick you up directly from your hotel, airport, or preferred address in Lisbon and drive you safely to your destination in Seville. Relax in a modern Mercedes-Benz vehicle (E-Class or V-Class) featuring spacious seating, air-conditioning, Wi-Fi, and bottled water for a premium travel experience. This private service offers a fast, direct, and stress-free alternative to flights or rental cars, ideal for couples, families, and business travelers. Avoid queues, connections, and luggage hassles—simply enjoy a reliable door-to-door transfer across southern Portugal and into Andalusia, arriving refreshed and ready to explore Seville.',
      excerpt: '',
      durationText: '5 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 1250.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P17',
      keyPhoto:
        'https://imgcdn.bokun.tools/7b87df7a-0df5-4be2-a841-69d980824721.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/7b87df7a-0df5-4be2-a841-69d980824721.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/7b87df7a-0df5-4be2-a841-69d980824721.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/7b87df7a-0df5-4be2-a841-69d980824721.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a29a137b-127a-43ee-850b-2f3536abd7f6.jpg',
          alternateText: null,
          description: 'Luxury private transfer in a Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a9383c8a-8cd9-41bb-a9af-b2626c9032c9.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/57afb448-ab96-4993-9ae1-6cf234eed7a2.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f86fcb07-c47e-4cf1-9f4d-b476153c5dee.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/0277f097-aa7f-4e28-9606-fe0fb7a0c759.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/1a3fcc81-1c80-4212-8395-63779c646b63.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off available',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
        { value: 'Wheelchair accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Wheelchair accessible</li></ul>',
      included: 'Professional driver<br />Bottled water<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '0.0',
      tripadvisorNumReviews: '0 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'lisbon-to-seville-private-chauffeur-transfer',
  },
  {
    data: {
      id: 767365,
      title: 'Porto Private Day Trip from Lisbon by Mercedes',
      description:
        "Discover the highlights of Porto on a full-day private day trip from Lisbon, traveling in comfort by premium Mercedes vehicle and enjoying a relaxed, flexible experience.<br/><br/>Explore Porto on a full-day private tour from Lisbon, traveling in comfort with a professional driver-guide. This experience is designed to showcase the city's most iconic areas while allowing time to enjoy Porto at a relaxed pace.<br/><br/>In Porto, admire landmarks such as the historic Ribeira district, Dom Luís I Bridge, Clerigos Tower, and the Douro River waterfront from the outside, with free time to explore, walk, and enjoy lunch at your leisure. Monument entrance fees are not included, allowing you to choose what best suits your interests.<br/><br/>Ideal for travelers who wish to experience Porto in one day without rushing, this private tour offers flexibility, comfort, and personalized service.",
      excerpt: '',
      durationText: '12 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Private experience' },
        { value: 'Luxury' },
      ],
      activityCategories: [
        { value: 'Luxury and special occasions' },
        { value: 'Bus / minivan tour' },
        { value: 'Cultural and theme tours' },
        { value: 'Shore excursions' },
      ],
      defaultPrice: 'EUR 1355.00',
      meetingType: 'Pick-up only',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P9',
      keyPhoto:
        'https://imgcdn.bokun.tools/40213a6a-013a-41b4-b18f-d30a60fb5cee.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/40213a6a-013a-41b4-b18f-d30a60fb5cee.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/40213a6a-013a-41b4-b18f-d30a60fb5cee.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/40213a6a-013a-41b4-b18f-d30a60fb5cee.jpg',
          alternateText: null,
          description: 'Porto skyline and Douro River at sunset',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ae6239a3-d0e5-493c-b9ea-65ecd8175e15.jpg',
          alternateText: null,
          description: 'Panoramic view of Porto and the Douro River',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/8f2083e1-2882-4bcf-bb4e-518df6bf7791.jpg',
          alternateText: null,
          description:
            "Livraria Lello, one of the world's most beautiful bookstores",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/00344e88-626e-460a-a007-dc181e9d97cb.jpg',
          alternateText: null,
          description: 'Wine barrels aging in a tradicional Portuguese cellar',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f456e6a4-9595-4550-bbc3-5b7a1f679ad2.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/c4f14523-f899-4122-a4f0-6bcba179049f.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/65c08120-1033-41ed-9f25-5028a212695c.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/360f52e3-c727-474a-9baa-a4d116809280.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration.</li><li>This is a private tour and the itinerary can be adjusted to your pace and preferences.</li><li>The supplier will contact you as soon as arrives to the requested pick-up location</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking driver-guide<br />Hotel pickup & drop-off in Lisbon<br />Premium Mercedes vehicle (V-Class or E-Class)<br />Entrance ticket to Livraria Lello (Bookstore)<br />All taxes and fees',
      excluded:
        "Meals<br />Gratuities<br />Taylor's Porto<br />Sé Catedral do Porto<br />Torre dos Clérigos",
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'porto-private-day-trip-from-lisbon-by-mercedes',
  },
  {
    data: {
      id: 1119034,
      title: 'Porto to Lisbon Private Chauffeur Transfer',
      description:
        'Enjoy a smooth and comfortable journey from Porto to Lisbon with this Private Mercedes Transfer. Your English-speaking chauffeur will pick you up directly from your hotel, airport, or preferred address in Porto and drive you safely to your destination in Lisbon. Travel in a modern Mercedes-Benz vehicle (E-Class or V-Class), offering spacious seating, air-conditioning, Wi-Fi, and bottled water for a relaxed and premium experience. This private door-to-door service is perfect for families, couples, and business travelers seeking a stress-free alternative to trains, flights, or rental cars. Sit back and enjoy a safe and comfortable ride through Portugal as you arrive in Lisbon refreshed and ready to explore.',
      excerpt: '',
      durationText: '3 hours',
      difficultyLevel: 'Easy',
      activityType: 'Transportation',
      activityAttributes: [{ value: 'Private experience' }],
      activityCategories: [{ value: 'Transfers and ground transport' }],
      defaultPrice: 'EUR 890.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before opening time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P19',
      keyPhoto:
        'https://imgcdn.bokun.tools/8bc396d7-068e-49d6-a88b-94b360c18036.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/8bc396d7-068e-49d6-a88b-94b360c18036.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/8bc396d7-068e-49d6-a88b-94b360c18036.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/8bc396d7-068e-49d6-a88b-94b360c18036.jpg',
          alternateText: null,
          description:
            'Private door-to-door transfer in a premium Mercedes vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/97704b09-1eaf-454d-8b06-a4afaf3df965.jpg',
          alternateText: null,
          description: 'Luxury private transfer in a Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/355600b7-d600-4882-bcfe-bdc46969bbd0.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/cb063848-5479-4e11-a000-39822be82741.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/690c1dd2-ba50-4f73-8fec-6ceb082caa9d.jpg',
          alternateText: null,
          description:
            'Professional chauffeur service with personalized assistance',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ee2de34a-8afe-47a4-b0ad-c64e42b5389f.jpg',
          alternateText: null,
          description: 'Airport pick-up and drop-off included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f5a6b2f6-c531-49fb-89d2-81144a7c33a3.jpg',
          alternateText: null,
          description: 'Cruise Terminal pick-up and drop-off available',
        },
      ],
      guidedLanguage: [],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Wheelchair accessible' },
        { value: 'Stroller / pram accessible' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Wheelchair accessible</li><li>Not wheelchair accessible</li></ul>',
      included: 'Bottled water<br />Professional driver<br />WiFi on board',
      excluded: 'Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-8.61031', latitude: '41.14946' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'porto-to-lisbon-private-chauffeur-transfer',
  },
  {
    data: {
      id: 736508,
      title: 'Sintra & Cascais Full-Day Private Experience',
      description:
        "Discover the highlights of Sintra and Cascais on a full-day private tour from Lisbon, combining history, scenery, and coastal beauty.<br/><br/>Begin in Sintra, a UNESCO World Heritage town, where you'll enjoy panoramic views over its romantic palaces, lush hills, and historic center. Your driver-guide will share local insights while focusing on exterior views and flexible photo stops. Interior visits to monuments are optional and not included.<br/><br/>Continue along the Atlantic coast to Cabo da Roca, the westernmost point of mainland Europe, before heading to Cascais, a charming seaside town known for its marina, beaches, and relaxed atmosphere. Enjoy free time to explore the waterfront and historic center.<br/><br/>Travel comfortably in a premium Mercedes vehicle with a private driver-guide, enjoying a flexible itinerary tailored to your pace. This tour is ideal for travelers seeking a relaxed yet comprehensive overview of Sintra and Cascais in one day.",
      excerpt:
        'Visit Sintra, a town where you will fall in love with every detail, and every monument of its magnificent natural setting.',
      durationText: '8 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Luxury and special occasions' },
        { value: 'Bus / minivan tour' },
        { value: 'Shore excursions' },
      ],
      defaultPrice: 'EUR 470.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before start time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P4',
      keyPhoto:
        'https://imgcdn.bokun.tools/9271bb8a-1f47-48de-a98b-eb32c6e48b60.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/9271bb8a-1f47-48de-a98b-eb32c6e48b60.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/9271bb8a-1f47-48de-a98b-eb32c6e48b60.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/9271bb8a-1f47-48de-a98b-eb32c6e48b60.jpg',
          alternateText: null,
          description: "Pena Palace, one of Sintra's most iconic landmarks",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/4c00625c-24f6-4e30-a29a-9f3a01d03436.jpg',
          alternateText: null,
          description: 'Cabo da Roca lighthouse and Atlantic cliffs',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/440358db-c83f-42a3-9cc7-42d9bfa9630b.jpg',
          alternateText: null,
          description: 'Guincho Beach and Atlantic coastline',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b20b8b5c-8988-4b1d-b764-9ba3d41dc42a.jpg',
          alternateText: null,
          description: 'Cascais bay and seaside promenade',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/530ddf30-4e67-40f5-a0ac-0edc7c55e435.jpg',
          alternateText: null,
          description:
            'Travel in comfort in a premium Mercedes V-Class vehicle',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/646e0427-6c73-492c-859d-c4c30d698dc4.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/4542739d-7ecd-442d-a52d-18e999d55087.jpg',
          alternateText: null,
          description:
            'Spacious and comfortable interior of our Mercedes V-Class',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b8e09c36-bd08-4a23-aa79-7e50d4825258.jpg',
          alternateText: null,
          description: 'Modern and air-conditioned Mercedes interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Stroller / pram accessible' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        '<ul><li>Not wheelchair accessible</li><li>Not suitable for pets</li><li>No public transportation nearby</li><li>Infants must not sit on laps</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking local driver-guide<br />Hotel or cruise pickup & drop-off in Lisbon<br />Premium Mercedes vehicle (V-Class or E-Class)<br />All taxes and fees',
      excluded: 'Meals<br />Gratuities<br />Pena Palace',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '5.0',
      tripadvisorNumReviews: '24 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'sintra-cascais-full-day-private-experience',
  },
  {
    data: {
      id: 823613,
      title: 'Sintra & Cascais Half-Day Panoramic Experience',
      description:
        'Discover Sintra and Cascais on a private panoramic half-day tour from Lisbon, focusing on scenic viewpoints, coastal roads, and iconic locations—without palace interiors or long lines.<br/><br/>Discover Sintra and Cascais on a private panoramic half-day tour from Lisbon, ideal for travelers with limited time who want to enjoy iconic scenery in comfort. Travel in a premium Mercedes vehicle with a professional driver-guide and a flexible itinerary.<br/><br/>In Sintra, enjoy panoramic viewpoints over the historic town and surrounding hills, focusing on exterior views and photo stops without visiting palace interiors or waiting in lines.<br/><br/>Continue along the Atlantic coast to Cabo da Roca, the westernmost point of mainland Europe, and finish in Cascais, a charming seaside town with time to explore the waterfront before returning to Lisbon.<br/><br/>This private tour offers a relaxed and scenic overview of Sintra and Cascais in just half a day.',
      excerpt: '',
      durationText: '4 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Shore excursions' },
        { value: 'Luxury and special occasions' },
        { value: 'Bus / minivan tour' },
        { value: 'Cultural and theme tours' },
      ],
      defaultPrice: 'EUR 340.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before start time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P15',
      keyPhoto:
        'https://imgcdn.bokun.tools/ae034c76-e1d5-4740-a9dc-61af5b2a4c6e.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/ae034c76-e1d5-4740-a9dc-61af5b2a4c6e.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/ae034c76-e1d5-4740-a9dc-61af5b2a4c6e.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/ae034c76-e1d5-4740-a9dc-61af5b2a4c6e.jpg',
          alternateText: null,
          description:
            'Sintra historic center surrounded by lush hills and palaces',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a5adaa53-6c32-4344-b703-7cba4f3800e7.jpg',
          alternateText: null,
          description: 'Cabo da Roca, the westernmost point of mainland Europe',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a7a9a3d6-7767-43c4-88f9-d4fadc9b7e8a.jpg',
          alternateText: null,
          description: 'Guincho Beach and Atlantic coastline',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/9d15540e-dfa2-4c6c-8e82-d41ecf5e0af9.jpg',
          alternateText: null,
          description: 'Cascais coastline and Atlantic Ocean',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/1aa851cd-6ef3-4496-9d95-1ddc6a266f15.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes V-Class van',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/7dc7b8db-7cef-43a0-859c-b8dd1275b750.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/d6574e6c-6df0-4cdf-8272-eb463db66e3c.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/b7480b89-70a1-4f6f-a96e-25058e1e5fc4.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not suitable for pets</li><li>No public transportation nearby</li><li>Not wheelchair accessible</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking driver-guide<br />Hotel pickup & drop-off in Lisbon<br />Premium Mercedes vehicle (V-Class or E-Class)<br />All taxes and fees',
      excluded: 'Meals<br />Gratuities',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'sintra-cascais-half-day-panoramic-experience',
  },
  {
    data: {
      id: 737285,
      title: 'Sintra Half-Day Private Experience',
      description:
        "Explore the enchanting town of Sintra on a private half-day tour from Lisbon, ideal for travelers who want to experience its highlights in comfort and at their own pace.<br/><br/>Travel in a premium Mercedes vehicle with a professional driver-guide and enjoy panoramic views over Sintra's romantic hills, historic center, and iconic palaces. Admire famous landmarks such as Pena Palace and Quinta da Regaleira from the outside, with photo stops and local insights along the way.<br/><br/>This tour focuses on scenic viewpoints and exterior visits, avoiding long lines and crowded interiors. Entrance tickets to monuments are optional and not included, allowing full flexibility depending on your interests.<br/><br/>Perfect for first-time visitors or those with limited time, this private experience offers a relaxed introduction to Sintra's unique atmosphere before returning to Lisbon.",
      excerpt:
        'Visit Sintra, a town where you will fall in love with every detail, and every monument of its magnificent natural setting.',
      durationText: '4 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Private experience' },
        { value: 'Luxury' },
      ],
      activityCategories: [
        { value: 'Luxury and special occasions' },
        { value: 'Bus / minivan tour' },
        { value: 'Cultural and theme tours' },
      ],
      defaultPrice: 'EUR 340.00',
      meetingType: 'Pick-up only',
      bookingCutoffText:
        'Can be booked no later than 12 hour(s) before start time',
      supplier: 'Off We Go Portugal',
      productCode: '219327P3',
      keyPhoto:
        'https://imgcdn.bokun.tools/a08bffa0-c63e-4470-a453-94decb3accb6.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/a08bffa0-c63e-4470-a453-94decb3accb6.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/a08bffa0-c63e-4470-a453-94decb3accb6.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a08bffa0-c63e-4470-a453-94decb3accb6.jpg',
          alternateText: null,
          description: "Pena Palace, one of Sintra's most iconic landmarks",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/0d86ef3c-5522-443e-9911-d4c1949d9e48.jpg',
          alternateText: null,
          description:
            'Sintra historic center surrounded by lush hills and palaces',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/efd26a6f-e3a9-4fb5-98bf-a0303a89e8f9.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes V-Class van',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/201a8135-bf04-41bd-9567-47221a344577.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes E-Class sedan',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/789805d7-a963-4a28-8199-d4978a8a979a.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/698fcb9e-c12a-4188-a76b-3941737262f0.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Stroller / pram accessible' },
        { value: 'Animals or pets allowed' },
        { value: 'Infant seats available' },
      ],
      knowBeforeYouGo:
        '<ul><li>Not wheelchair accessible</li><li>No public transportation nearby</li><li>Infants must not sit on laps</li></ul>',
      included:
        'Private transportation<br />Professional English-speaking driver-guide<br />Hotel pickup & drop-off in Lisbon<br />Premium air-conditioned Mercedes vehicle<br />All taxes and fees',
      excluded: 'Meals<br />Gratuities<br />Park and National Palace of Pena',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '5.0',
      tripadvisorNumReviews: '24 reviews',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'sintra-half-day-private-experience',
  },
  {
    data: {
      id: 785383,
      title: 'Évora Private Day Trip from Lisbon with Winery Visit',
      description:
        "Discover the UNESCO-listed city of Évora on a full-day private tour from Lisbon, combining history, culture, and wine in the heart of the Alentejo region. Travel comfortably in a premium Mercedes vehicle with a professional driver-guide and enjoy a relaxed, customizable experience.<br/><br/>Stroll through Évora's historic center and admire iconic landmarks such as the Roman Temple, Évora Cathedral, and the Church of São Francisco from the outside, with free time to explore at your own pace. Monument entrance fees are not included, allowing you the flexibility to choose what you wish to visit.<br/><br/>The tour includes a visit to a local winery, where you will learn about regional winemaking traditions and enjoy a guided wine tasting. Ideal for travelers seeking a balanced day of history, wine, and authentic Portuguese charm, without rushing.",
      excerpt: '',
      durationText: '8 hours',
      difficultyLevel: 'Easy',
      activityType: 'Day tour / activity',
      activityAttributes: [
        { value: 'Luxury' },
        { value: 'Private experience' },
      ],
      activityCategories: [
        { value: 'Bus / minivan tour' },
        { value: 'Shore excursions' },
        { value: 'Luxury and special occasions' },
        { value: 'Cultural and theme tours' },
        { value: 'Day trips and excursions' },
      ],
      defaultPrice: 'EUR 880.00',
      meetingType: 'Meet on location or pick-up',
      bookingCutoffText: 'Can be booked no later than 1 day(s) before 00:00',
      supplier: 'Off We Go Portugal',
      productCode: '219327P12',
      keyPhoto:
        'https://imgcdn.bokun.tools/f44dbdfe-ca4c-496f-a45f-b7d53a76b3c8.jpg?w=1500&h=1500&mode=crop',
      keyPhotoSmall:
        'https://imgcdn.bokun.tools/f44dbdfe-ca4c-496f-a45f-b7d53a76b3c8.jpg?w=300&h=300&mode=crop',
      keyPhotoMedium:
        'https://imgcdn.bokun.tools/f44dbdfe-ca4c-496f-a45f-b7d53a76b3c8.jpg?w=600&h=600&mode=crop',
      keyPhotoAltText: '',
      otherPhotos: [
        {
          originalUrl:
            'https://imgcdn.bokun.tools/f44dbdfe-ca4c-496f-a45f-b7d53a76b3c8.jpg',
          alternateText: null,
          description: "Panoramic view of Évora's historic center",
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/284b29dd-d065-4806-8089-f081a070f0b0.jpg',
          alternateText: null,
          description:
            'Walk through the UNESCO-listed historic center of Évora',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/53a8ff19-53d3-40f3-ac80-028645bb5b5f.jpg',
          alternateText: null,
          description: 'Praça do Giraldo, the main square of Évora',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/4ad1e38b-ca7e-4c28-99b6-e246bf6d1baa.jpg',
          alternateText: null,
          description: 'Wine cellar visit with guided tasting included',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/e2511d0e-dd56-4572-b00e-a709d19e361a.jpg',
          alternateText: null,
          description: 'Travel in comfort in a premium Mercedes V-Class van',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/a39266c2-0123-4b49-a504-40fc53a0afc3.jpg',
          alternateText: null,
          description: 'Luxury Mercedes E-Class sedan for a unique experience',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/03ff9ea4-bbf6-4f8f-8659-fdafc05ee4c7.jpg',
          alternateText: null,
          description: 'Spacious and comfortable seating for a relaxed journey',
        },
        {
          originalUrl:
            'https://imgcdn.bokun.tools/eebf3840-b6ad-45f0-9222-bff6f1475c68.jpg',
          alternateText: null,
          description: 'Modern, air-conditioned vehicle interior',
        },
      ],
      guidedLanguage: [
        { value: 'Portuguese' },
        { value: 'English' },
        { value: 'Spanish' },
      ],
      guidedLanguageReadingMaterial: [],
      guidedLanguageHeadphones: [],
      inclusions: [{ value: 'Food & drinks' }, { value: 'WiFi' }],
      exclusions: [{ value: 'Tip or gratuity' }],
      knowBeforeYouGoItems: [
        { value: 'Infant seats available' },
        { value: 'Animals or pets allowed' },
        { value: 'Public transportation nearby' },
        { value: 'Stroller / pram accessible' },
      ],
      knowBeforeYouGo:
        '<ul><li>Infants must not sit on laps</li><li>Not wheelchair accessible</li><li>Travel time is included on the total tour duration.</li><li>This is a private tour and the itinerary can be adapted to your interests and pace.</li><li>The supplier will contact you as soon as arrives to the requested pick-up location</li></ul>',
      included:
        'Driver<br />Hotel pick-up and drop-off<br />Air-conditioned vehicle<br />Bottled water<br />Private transportation<br />WiFi on board<br />Winery visit and wine tasting',
      excluded:
        'Meals<br />Gratuities<br />Monuments and Museums entrance fees',
      requirements: '',
      minAge: '',
      keyVideo: null,
      pickupBeforeMinutesText:
        '<strong>Note:</strong> Pick-up starts 0 minute(s) before departure.',
      tripadvisorRating: '',
      tripadvisorNumReviews: '',
      productLists: [],
      subLists: '',
      location: {
        geo: { longitude: '-9.138085', latitude: '38.71211' },
        address: { streetAddress: null },
        address_geolocation: null,
      },
    },
    page_item_url: 'evora-private-day-trip-from-lisbon-with-winery-visit',
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Find a single tour by its URL slug.
 * Usage: getTourBySlug('sintra-half-day-private-experience')
 */
export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.page_item_url === slug)
}

/**
 * Filter tours by activityType.
 * Common values: 'Day tour / activity' | 'Transportation'
 */
export function getToursByType(type: string): Array<Tour> {
  return tours.filter((t) => t.data.activityType === type)
}

/**
 * Filter tours by a category value.
 * e.g. getToursByCategory('Cultural and theme tours')
 */
export function getToursByCategory(category: string): Array<Tour> {
  return tours.filter((t) =>
    t.data.activityCategories.some((c) => c.value === category),
  )
}

/**
 * Parse the defaultPrice string to a numeric value.
 * e.g. parseTourPrice('EUR 470.00') => 470
 */
export function parseTourPrice(price: string): number {
  return parseFloat(price.replace(/[^0-9.]/g, ''))
}
