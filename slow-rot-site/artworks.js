/* THE ONLY FILE YOU NEED TO EDIT WHEN ARTWORKS ARRIVE.

   1. Put the photo, video or audio file in the "artworks" folder.
   2. Fill in that person's entry below. Keep the quotes and commas.
   3. The page shows works in the same order as this list
      (alphabetical by surname).

   Leave a line out if it doesn't apply. Each entry can have:

     creator      "Full name"
     title        "Artwork title"
     size         "229 mm x 305 mm"
     medium       "Gouache on Paper"
     description  "About the work. Use \n\n to start a new paragraph."
     subject      "The system or structure it is about" (optional)
     stages       one or more photos. With two or more, a slider appears.
                  [{ src: "artworks/name-1.jpg", label: "Day 1", alt: "What the photo shows" }]
     details      close-up photos, shown in a row under the artwork.
                  [{ src: "artworks/name-2.jpg", alt: "What the photo shows" }]
     video        { src: "artworks/name.mp4", captions: "artworks/name.vtt" }
     youtube      "the ID after watch?v= in the link"
     audio        "artworks/name.mp3"
     text         "A poem or lyrics. Use \n for a new line."
     transcript   "Words spoken or sung in the video or audio."
*/

// Change to false before submitting, so unfinished entries are hidden.
const SHOW_UNFINISHED = true;

const ARTWORKS = [
  {
    creator: "Nicole Angeline Ang",
    title: "Patchwork Progress",
    size: "250 mm x 380 mm",
    medium: "Paper Mâché, Gouache, and Eggshells on Illustration Board",
    description: "In Patchwork Progress, the daily frustration of commuting in a car-centric Philippines is depicted as a tangled landscape of looping highways and ticking clocks. The work confronts the current state of Philippine society where roads are built for private vehicles rather than people, leading to hours of Filipinos’ lives wasted in traffic and decades of national stagnation.\n\nBuilt from paper mâché scraps of financial accounting spreadsheets that swell in the humid, flood-prone climate and layered with mold-prone gouache and brittle eggshells, the piece features overlapping lanes, circular routes, and unfinished roads held together by temporary tapal. The paper trail of finances is the foundation, exposing substandard roads, shortsighted urban planning, and public transit funds hollowed out by corruption, which altogether show the illusion of development through subpar Department of Transportation projects. Only those with the money or means for private transportation, as symbolized by the Porsche GT3 in the foreground, can travel comfortably in the Philippine transportation system.\n\nThrough this form, Patchwork Progress forces viewers to confront the reality of the country’s systemic neglect of public transit and recognize their differing experiences during daily commute as a consequence of whose comfort the faulty system chooses to accommodate.",
    stages: [{
      src: "artworks/ang-patchwork-progress.jpg",
      label: "Artwork",
      alt: "Overlapping highways made from strips of printed spreadsheets loop around green ground and round islands with clock hands. Small cars fill the lanes. A strip of broken white eggshells runs beside a large silver sports car in the foreground."
    }]
  },
  {
    unfinished: true, // delete this line once the entry is complete
    creator: "Princess Chezka Asaldo",
    title: "Title to come",
    subject: "Religious institutions (unconfirmed)",
    description: "Description to come.",
    stages: [{ label: "Artwork" }]
  },
  {
    creator: "Alex Clyde Badayos",
    title: "It’s More Fun Beneath the Surface",
    size: "254 mm x 381 mm",
    medium: "Mixed Media",
    description: "The famous tagline, “It’s More Fun in the Philippines!” welcomes every individual who sets foot in the country. Deep blue waters, a near-perfect cone-shaped volcano, and islands within lakes are just a few of the Philippines’ notable attractions. However, many would argue that the country’s greatest treasure is its people, often recognized for their signature “Filipino smile.” More than just a facial expression, it reflects a deep-rooted cultural expectation of unwavering resilience despite the continuous challenges faced by the population.\n\nThis artwork features two layers: the first is a simple collage of tourist attractions and taglines assembled on bond paper, while the second depicts the issues Filipinos face, including poor public transportation, flooding, and corruption. These are revealed through holes in the first layer and supported by an illustration board. Exposing these realities challenges portrayed idealities and serves as a reminder that despite the beauty of the Philippines, there is much beneath the surface to endure and hope to change.",
    stages: [{
      src: "artworks/badayos-more-fun-1.jpg",
      label: "Artwork",
      alt: "Collage of Philippine tourist photos and slogans, including Mayon Volcano, a tarsier, beaches, and a jeepney. Five torn holes in the collage reveal black and white photographs underneath."
    }],
    details: [
      { src: "artworks/badayos-more-fun-2.jpg", alt: "Detail: a hole torn through a photo of Mayon Volcano, showing a black and white image of a person in a flooded, debris-filled street." },
      { src: "artworks/badayos-more-fun-3.jpg", alt: "Detail: a hole torn beside rice terraces, showing a black and white image of a protest crowd holding signs." },
      { src: "artworks/badayos-more-fun-4.jpg", alt: "Detail: a hole torn through a photo of a beach, showing a black and white image of people crowded at the door of a vehicle." }
    ]
  },
  {
    unfinished: true, // delete this line once the entry is complete
    creator: "Alexis Eve Brigino",
    title: "Title to come",
    subject: "Labor culture (unconfirmed)",
    description: "Description to come.",
    stages: [{
      src: "artworks/brigino-labor-culture.jpg",
      label: "Artwork",
      alt: "Digital collage on torn, stained paper headed After Five, Pinoy Daily Life. A to-do list reads 06:00 clock in, 09:00 make money, 17:00 clock out, with clock out crossed off. A red alert reads 17:01, unpaid hours. Photographs show a child holding a sleeping baby, children playing on a mat, and commuters crowding around a jeepney."
    }]
  },
  {
    creator: "Lance Andrei Campano",
    title: "Noche Buena 500",
    size: "229 mm x 305 mm",
    medium: "Gouache on Paper",
    description: "What can ₱500 get you? In December 2025, the Department of Trade and Industry (DTI), with support from Malacañang Palace, claimed that ₱500 is enough for a Noche Buena. Various motifs that appear on the ₱500 bill are found in the artwork, including parents who resemble Corazon and Benigno Aquino, the blue-naped parrot, and the explicit number. A naive art style was employed to create an approachable and candid social commentary on the Philippines' declining economy during Christmas, one of the country’s most special occasions. This gouache on paper depicts a bare Christmas feast of ham, spaghetti, and bread juxtaposed with a smiling family. The family is an immediate image of resilience in the face of economic struggles. As the years go by, the purchasing power of a ₱500 bill decreases, as represented by the downward arrow. Yet family income remains stagnant, as implied by the small number of meals on the table. Thus, this raises the question of whether the DTI considered the Filipino family’s dignity in its appraisal of this once-a-year dinner.",
    stages: [{
      src: "artworks/campano-noche-buena-500.jpg",
      label: "Artwork",
      alt: "Painting of a smiling couple in glasses behind a table with three small plates of food, with two children looking on. A parol hangs in the night sky behind them. A green arrow drops from a yellow star to a blue-green parrot, and the number 500 appears twice in gold."
    }]
  },
  {
    creator: "Karil Andrei Cueto",
    title: "Load-Bearing",
    size: "210 mm x 297 mm",
    medium: "Digital Drawing",
    description: "What happens when the parts meant to hold everything up are the ones failing? In construction, a load-bearing structure carries the weight of everything above it, so its damage is never only its own. This digital drawing imagines the moment that hidden damage in public infrastructure reaches the surface. Layered stains, from pale beige to deep reddish brown, recall the rust that seeps through concrete when the steel inside corrodes. The stains are darkest along the central cracks and fade as they spread outward, suggesting that what the public sees is only the faint edge of a deeper problem. Thin black lines branch in every direction, much like roots or veins, as if the decay were alive and still growing. Near the center, short hatched strokes run along the cracks, their meaning left open for the viewer to interpret. An abstract style was employed so that the work points to no single bridge, road, or building, but to a system that allows them all to deteriorate. Thus, this raises the question of who truly bears the load when public structures fail: the concrete, or the people who depend on it.",
    stages: [{
      src: "artworks/cueto-load-bearing.jpg",
      label: "Artwork",
      alt: "Abstract digital drawing on white. Thin black cracks branch outward from a blank, broken center, over layered stains in beige, rust, and dark reddish brown that drip downward."
    }]
  }
];
