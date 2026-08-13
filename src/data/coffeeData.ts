import { Product, BrewGuide, CafeLocation } from '../types';

export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida/AP1WRLunVuRUZOlIP_GEPdK6_pYNtpMhst7UBh7GHfA0Yb5x2KK8tJw1_ZHe_d_FnCpRzzrElPJhxF3HJ2UyoGlG7_mXrJjnKZcZyNngJOrF7GY0H3lzEJLcLQ0kf2asZnEsq6gYh3vCib0SMWoXREvqBGLh-TvHGTlytkW7Rga4DJzeOveKQ-bdXaVaA1C_dLsABRY-yCUZL47nieYjsBWH9UHmfsxE6NknnJ1UuRHGRKtE-_hsQD0UFrMCtRk';

export const ROASTERY_IMAGE = 'https://lh3.googleusercontent.com/aida/AP1WRLs0n1yq-ua45hzw_yRYTKc_KJYzgPFMlYchZpZpOTW4c9B4pl_tCx6-NKrvPRyQ51_kZ2a9uDzgH3UoidXxwERbrXYIbb4mNRmWEWGbJyukaxUSj61NcOX-17k_tr1sTU0MsCFSc_YRW54PK3yErZ5CWd2Jbe-bvH4_OUAZlFQjyLwY_gIYNLRU0mzUXdOt5jzYTSSp-Mg8kaFEVSoVsJ_rVz1VNZbiSkJUTKZ-5lMyAd-clAhv5Q9bG8M';

export const PRODUCTS: Product[] = [
  {
    id: 'guatemala-geisha',
    name: 'Guatemala Geisha',
    origin: 'Huehuetenango, Guatemala',
    process: 'Washed / Sun Dried',
    altitude: '1,950m',
    tastingNotes: ['Jasmine', 'Peach', 'Honey'],
    price: 32.0,
    weight: '250g',
    description: 'An extraordinary lot showcasing delicate floral aromas of white jasmine, silky honeysuckle sweetness, and clean peach acidity. Exceptionally sweet and elegant.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLt07ngriDE_mwoPBh5bRPDgL4uXwsiZ7YIFaqiY08NCyvJj1G2WCZJpCIwR419is-4jKC3g8ap8d6MsxSVuYlxhJJFN286QvJyWLCicpYjMCvjjrdukBBmIaO8I9gtrOfEqrbztDQbYqrF3NAU5kgp6kUyPNunDOc_EH2eRhzq8GALAwxUWOsZCjQeGE0O1AX3x7DQKY71rZfr2WhdWJQKaoH1hRWhQWf0x6e8QJ2LZ-bjJn_ut_s-k8w',
    roastLevel: 'Light',
    bestFor: ['Filter', 'Omni'],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 'ethiopia-yirgacheffe',
    name: 'Ethiopia Yirgacheffe',
    origin: 'Gedeo Zone, Yirgacheffe',
    process: 'Washed',
    altitude: '2,050m',
    tastingNotes: ['Bergamot', 'Lemon', 'Floral'],
    price: 24.0,
    weight: '250g',
    description: 'Classic heirloom Ethiopian profile with vibrant bergamot citrus notes, lemon verbena sparkle, and an aromatic tea-like jasmine finish.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvfm6sXKUa3NwPf1Z0Y1Bma7sb4g3mNctPc7lGQVoZmh4fzPqgEkY99T-DRTnerCtvwcMj-8hUYqFTog8WpbMfoF8aUtGGXE7YvuWxhYyLyZh1cPxI3zRdoFihJStGM2CCxFrbSiUougPNMxXtwDpPFXdEmFA0dSRXhDeyzejXu48jBqTqaj1aOcLp2S8V1n-vEr1JOoCPhizBhJQTAymkQ6YX1NEZ4qIDbjSnsApF0qhJu0xCmF54BHvs',
    roastLevel: 'Light',
    bestFor: ['Filter'],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 'kenya-mungaria',
    name: 'Kenya Mungaria',
    origin: 'Nyeri County, Kenya',
    process: 'Double Washed',
    altitude: '1,800m',
    tastingNotes: ['Blackcurrant', 'Tomato', 'Savory'],
    price: 28.0,
    weight: '250g',
    description: 'A bold, punchy Kenyan single origin brimming with juicy blackcurrant, dark plum, crisp tomato vine freshness, and a complex savory undertone.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLuO2o14eOPieqq3jjNY0QAajD3TuskdjC-TJV7ir3m0o--_Y0bAEfUrFX7uuqqmdt9Yfxn7h3DHA3vib2eV9qboJInZh-B21YQSZ6Q0XKJM_e-62jvdnGK_4aLQpKNLcm0y3Z1EQ1xUSFBx9-9hacIUONcHwtDVbkwOBBX_VGyxph3gfa4cajDwW4GkbhqgJ7LuXwh6OP2jBaraRCkbdQ2il4gK3zDfSG7cb0vrXU_9Q_W8NBc3CV1pHjI',
    roastLevel: 'Medium-Light',
    bestFor: ['Filter', 'Omni'],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 'house-blend',
    name: 'House Blend',
    origin: 'Colombia & Brazil Seasonal',
    process: 'Washed / Natural Blend',
    altitude: '1,400m - 1,750m',
    tastingNotes: ['Chocolate', 'Caramel', 'Nuts'],
    price: 18.0,
    weight: '250g',
    description: 'Our signature espresso anchor. Smooth milk chocolate body with sweet toasted almond and warm caramel finish that cuts beautifully through milk or excels straight.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtph0EYjvaoxl2IM2atHEZjFs9lH2aT8xaTqfdN53T0wXuIMV4iOANr1WVr8nBsqccgYD428GSM-sJweGWDPWPp8Qj9NIBMk52cwN3_awfFxqZFeaNeSpyDCwqCeNT5oh-f2vZctUmxdtBJTz-gpYxKOCp55IHnYLV_YwKtIc1DMz_u3urSM_7Tx9Vq65VbzulSkS5n9gvNjRAGR6SFcMbI58AL_8BQZvv2oD7CdRESjKBQvMrtWLpkJQ',
    roastLevel: 'Medium',
    bestFor: ['Espresso', 'Omni'],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 'colombia-pink-bourbon',
    name: 'Colombia Pink Bourbon',
    origin: 'Huila, Colombia',
    process: 'Anaerobic Natural',
    altitude: '1,850m',
    tastingNotes: ['Pink Guava', 'Blood Orange', 'Cacao'],
    price: 29.0,
    weight: '250g',
    description: 'Rare Pink Bourbon variety fermented for 48 hours anaerobically. Explodes with exotic tropical guava, tart blood orange zest, and rich cacao nib finish.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
    roastLevel: 'Light',
    bestFor: ['Filter'],
    inStock: true,
    isFeatured: false,
  },
  {
    id: 'decaf-sugarcane-colombia',
    name: 'Colombia Sugarcane Decaf',
    origin: 'Popayán, Cauca',
    process: 'EA Sugarcane Decaf',
    altitude: '1,700m',
    tastingNotes: ['Brown Sugar', 'Red Apple', 'Toffee'],
    price: 21.0,
    weight: '250g',
    description: 'Naturally decaffeinated using sugarcane ethyl acetate derived from local fermentations. Retains full body, sweet brown sugar depth, and crisp red apple acidity.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    roastLevel: 'Medium',
    bestFor: ['Espresso', 'Filter', 'Omni'],
    inStock: true,
    isFeatured: false,
  }
];

export const BREW_GUIDES: BrewGuide[] = [
  {
    id: 'v60-pour-over',
    title: 'Hario V60 Pour Over',
    method: 'V60 Pour Over',
    icon: 'local_cafe',
    ratio: '1:15',
    defaultCoffeeGrams: 18,
    grindSize: 'Medium (like table salt)',
    waterTemp: '93°C / 200°F',
    totalTime: '3:00 min',
    description: 'The golden standard for highlighting single origin clarity, acidity, and delicate floral top notes.',
    proTip: 'Pre-wet your paper filter thoroughly with hot water and discard it to eliminate papery taste.',
    steps: [
      { step: 1, title: 'Rinse Filter & Warm Vessel', description: 'Place V60 paper filter in the cone. Pour 100ml hot water through to rinse paper taste and preheat server. Discard rinse water.', timeSeconds: 15, waterGrams: 0 },
      { step: 2, title: 'The Bloom Phase', description: 'Add 18g freshly ground coffee. Tare scale. Pour 50g water in steady spirals. Swirl cone gently 3 times. Let bloom for 45s.', timeSeconds: 45, waterGrams: 50 },
      { step: 3, title: 'First Main Pour', description: 'Pour steadily in concentric circles up to 150g total water by 1:15 min. Keep stream continuous without touching filter walls.', timeSeconds: 30, waterGrams: 150 },
      { step: 4, title: 'Second Main Pour', description: 'Pour up to 270g total water by 2:00 min. Give the cone a gentle swirl to settle coffee bed flat.', timeSeconds: 45, waterGrams: 270 },
      { step: 5, title: 'Drawdown & Serve', description: 'Allow all water to draw down completely into vessel. Total brew time should land at ~3:00 min. Swirl server to aerate and enjoy!', timeSeconds: 45, waterGrams: 270 }
    ]
  },
  {
    id: 'aeropress-inverted',
    title: 'AeroPress Inverted Method',
    method: 'AeroPress',
    icon: 'coffee_maker',
    ratio: '1:13',
    defaultCoffeeGrams: 18,
    grindSize: 'Medium-Fine',
    waterTemp: '90°C / 194°F',
    totalTime: '2:15 min',
    description: 'Immersion brewing that extracts rich body, intense sweetness, and low bitterness in under two minutes.',
    proTip: 'Invert the plunger carefully on a sturdy surface before pouring water.',
    steps: [
      { step: 1, title: 'Set Up Inverted', description: 'Set plunger into body up to mark #4. Place inverted assembly on counter top.', timeSeconds: 15, waterGrams: 0 },
      { step: 2, title: 'Add Coffee & Water', description: 'Add 18g coffee. Pour 230g water rapidly to submerge all grounds.', timeSeconds: 30, waterGrams: 230 },
      { step: 3, title: 'Stir & Steep', description: 'Stir vigorously 10 times with paddle. Fasten paper filter cap tightly.', timeSeconds: 60, waterGrams: 230 },
      { step: 4, title: 'Flip & Press', description: 'At 1:30 min, flip AeroPress onto your mug. Press down gently over 30 seconds until a soft hiss sounds.', timeSeconds: 30, waterGrams: 230 }
    ]
  },
  {
    id: 'french-press',
    title: 'Immersion French Press',
    method: 'French Press',
    icon: 'coffee',
    ratio: '1:16',
    defaultCoffeeGrams: 30,
    grindSize: 'Coarse (like sea salt)',
    waterTemp: '95°C / 203°F',
    totalTime: '4:00 min',
    description: 'Full-bodied, velvety brew that lets natural coffee oils shine without paper filtration.',
    proTip: 'Skim off foam and floating grounds at 4 minutes before inserting plunger for ultra-clean cup.',
    steps: [
      { step: 1, title: 'Preheat & Add Grounds', description: 'Rinse press pot with hot water. Add 30g coarse ground coffee.', timeSeconds: 15, waterGrams: 0 },
      { step: 2, title: 'Pour All Water', description: 'Pour 480g hot water saturating all grounds evenly. Place lid on top to retain heat.', timeSeconds: 30, waterGrams: 480 },
      { step: 3, title: 'Four Minute Steep', description: 'Let coffee steep quietly without disturbing for 4 minutes.', timeSeconds: 210, waterGrams: 480 },
      { step: 4, title: 'Plunge & Serve', description: 'Gently press filter mesh straight down. Pour immediately to stop extraction.', timeSeconds: 15, waterGrams: 480 }
    ]
  }
];

export const CAFES: CafeLocation[] = [
  {
    id: 'roastery',
    name: 'The Roastery',
    address: '123 Bean Street',
    city: 'Singapore',
    postalCode: '123456',
    hours: 'Open Daily 8am – 5pm',
    phone: '+65 6789 0123',
    features: ['Live Coffee Roasting', 'Cupping Lab', 'Outdoor Seating', 'Brew Bar', 'Pet Friendly'],
    mapEmbedUrl: 'https://maps.google.com/maps?q=Singapore&t=&z=13&ie=UTF8&iwloc=&output=embed'
  },
  {
    id: 'city-cafe',
    name: 'City Cafe',
    address: '456 Orchard Road',
    city: 'Singapore',
    postalCode: '654321',
    hours: 'Open Mon–Sat 7am – 7pm',
    phone: '+65 6123 4567',
    features: ['Espresso & Filter Bar', 'Fresh Pastries', 'High-Speed Wi-Fi', 'Power Outlets'],
    mapEmbedUrl: 'https://maps.google.com/maps?q=Orchard+Road+Singapore&t=&z=14&ie=UTF8&iwloc=&output=embed'
  }
];
