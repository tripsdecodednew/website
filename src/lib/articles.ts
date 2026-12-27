import ammanCover from '@/assets/article-amman.jpg';
import dakarCover from '@/assets/article-dakar.jpg';
import dakarCorniche from '@/assets/article-dakar-corniche.jpg';
import dakarThieb from '@/assets/article-dakar-thieb.jpg';

export type ArticleBlock =
  | { type: 'h2' | 'h3' | 'p' | 'strong'; text: string }
  | { type: 'img'; src: string; alt: string; caption?: string }
  | { type: 'facts'; items: [string, string][] };

export type Article = {
  slug: string;
  title: string;
  dek: string;
  publication: string;
  date: string;
  authors: string;
  cover: string;
  originalUrl?: string;
  body: ArticleBlock[];
};

const WP = 'https://beandlifemagazine.com/wp-content/uploads/2026/04/';

export const articles: Article[] = [
  {
    slug: 'dakar-the-surf-city-that-had-to-clean-its-own-waves',
    title: 'Dakar: the surf city that had to clean its own waves',
    dek: 'I went to Dakar for the first Olympic event ever held in Africa. I came back talking about plastic, pollution sensors and the air that runners breathe, and about some of the friendliest waves on the Atlantic.',
    publication: 'Trips Decoded',
    date: 'November 2026',
    authors: 'Pablo',
    cover: dakarCover,
    body: [
      { type: 'p', text: 'I didn’t plan on writing about air.' },
      { type: 'p', text: 'I was in Dakar for the Youth Olympic Games, which ran from 31 October to 13 November across Dakar, Diamniadio and Saly. I was there for three days of sessions with the Global Shapers Community and the Equal Air Collaborative, held across Games venues around the city. It was a work trip. I expected stadiums, flags and a city in celebration mode. That was all there.' },
      { type: 'p', text: 'But the thing that stayed with me was something you can’t see.' },
      { type: 'h3', text: 'A city at the edge of the continent' },
      { type: 'p', text: 'Dakar sits on the Cap-Vert peninsula, the westernmost point of mainland Africa. The Atlantic wraps around it, catching swell from the north and the south.' },
      { type: 'p', text: 'That’s why surfing here makes so much sense. In 1964, Dakar was the very first stop in The Endless Summer, the film that sent surfers around the world looking for the perfect wave. Sixty years later, Yoff, Ngor and Ouakam are still full of boards, surf schools and kids who learned to stand up on a wave before they learned to ride a bike.' },
      { type: 'strong', text: 'And Dakar doesn’t just surf. It runs.' },
      { type: 'img', src: dakarCorniche, alt: 'Runners along the Corniche in Dakar at dawn' },
      { type: 'h3', text: 'The part the travel guides leave out' },
      { type: 'p', text: 'Early in the morning, running clubs train along the coast, but also beneath highway overpasses and along busy roads where exhaust hangs in the air.' },
      { type: 'p', text: 'Here’s the number that changed how I saw those runners. Researcher Mamadou Sow, of the African Population and Health Research Center, presented a ten-year study mapping fine-particle pollution (PM2.5) across the Dakar region. The average? Around 57 µg/m³. The World Health Organization’s annual guideline is 5.' },
      { type: 'strong', text: 'More than eleven times the limit. In a city where sport is everywhere.' },
      { type: 'p', text: 'When you exercise hard, you breathe faster and deeper. Those particles go further into your lungs. For Dakar’s young athletes, staying fit currently comes with a cost nobody signed up for.' },
      { type: 'h3', text: 'The surfer who cleaned his own waves' },
      { type: 'p', text: 'This is where Babacar Thiaw comes in.' },
      { type: 'p', text: 'Thiaw grew up surfing in Yoff. He told us that, years ago, poor water quality led to surfing being dropped in Dakar. Plastic in the waves. A sport that defines the city, pushed out of its own coastline.' },
      { type: 'p', text: 'So he started small. In August 2019, he opened what he described as Senegal’s first zero-waste restaurant: no plastic bottles, no straws, no coffee capsules. In October 2020, he founded Surfrider Foundation Senegal, at first to clear plastic from the ocean and the beaches. While that work grew, local surf clubs kept the sport alive with their own trick exhibitions and tag-team contests.' },
      { type: 'p', text: 'According to Thiaw, the movement caught the government’s attention, and institutional clean-up efforts followed. The water improved. Surfing took off again. At these Games, it was part of the engagement programme.' },
      { type: 'p', text: 'And the restaurant? He said a certification scheme now counts more than 80 zero-waste restaurants across Dakar.' },
      { type: 'strong', text: 'One restaurant. Then a coastline.' },
      { type: 'h3', text: 'Runners as data collectors' },
      { type: 'p', text: 'The next fix is the air, and it starts with knowing where the problem is.' },
      { type: 'p', text: 'Dakar’s monitoring stations are few and far between, which means pollution hotspots can go unnoticed. So researchers working with youth citizen-science campaigns such as UrbanBetter are handing young runners wearable sensors. Their training routes become maps. Their lungs become arguments for change.' },
      { type: 'p', text: 'The city is moving too. Idrissa Diene of C40 Cities explained how Dakar is installing sensor networks around the Mbeubeuss landfill, where open waste burning is a major source of pollution, to give decision-makers real-time data.' },
      { type: 'h3', text: 'Not just a Dakar story' },
      { type: 'p', text: 'The same conversation is happening in other places. Timothy Origumisiriza, from the Global Shapers Kampala Hub, described how plastic blocking drains in Uganda’s capital ends up as road dust in the air.' },
      { type: 'p', text: 'Back home in Madrid, our hub is building a blueprint to help other Shaper hubs work with their local authorities on clean air. Hubs in Dakar, Kampala, Abidjan, Ottawa, Peshawar, Rosario and Istanbul have already joined.' },
      { type: 'h3', text: 'Teranga, and a reason to come back' },
      { type: 'p', text: 'Most of my days were sessions and venues. But Dakar found its way into the gaps.' },
      { type: 'p', text: 'I finally tried thiéboudienne, or simply thieb (say it “chep”), Senegal’s national dish: rice cooked in a rich tomato broth, served with fish and vegetables. It’s a meal made for sharing.' },
      { type: 'img', src: dakarThieb, alt: 'Thiéboudienne served on a shared platter' },
      { type: 'p', text: 'I walked the Corniche, the coastal road that runs along the Atlantic, with the ocean on one side and the city on the other. Getting around everywhere else was just as easy. I used Yango, a ride-hailing app, and moved between venues and neighbourhoods without a second thought.' },
      { type: 'p', text: 'But what I’ll remember most is teranga. It’s the Wolof word for hospitality, and Senegal wears it as a national motto. It didn’t feel like a slogan. It came through in every interaction I had.' },
      { type: 'p', text: 'And as a complete outsider, I felt safe.' },
      { type: 'strong', text: 'I came for work. I left wanting to come back.' },
      { type: 'h3', text: 'What you can do as a visitor' },
      { type: 'p', text: 'You won’t fix Dakar’s air on a week-long trip. But you can avoid adding to the problem:' },
      { type: 'facts', items: [
        ['Carry a refillable bottle', 'Single-use plastic is part of how this whole story started.'],
        ['Eat zero-waste', 'Ask locally which restaurants are certified, and choose them.'],
        ['Run by the sea, early', 'Coastal routes and early mornings beat traffic corridors at rush hour.'],
        ['Check the air quality', 'Look at an air-quality app before a long run, especially in harmattan season, when Saharan dust blows in.'],
        ['Give the beach an hour', 'See whether Surfrider Senegal has an activity on while you’re in town.'],
      ] },
      { type: 'p', text: 'Dakar’s waves came back because people refused to accept dirty water as normal.' },
      { type: 'strong', text: 'The air could be next.' },
      { type: 'h3', text: 'Practical guide' },
      { type: 'facts', items: [
        ['Getting there', 'You’ll land at Blaise Diagne International Airport (DSS), about 60 km from the city. Since 28 September 2026, the TER regional train runs from the airport into Dakar in about 55 minutes.'],
        ['Documents', 'EU, UK, US and Canadian passport holders have generally been able to visit visa-free for up to 90 days. Rules can change, so check before you book, and make sure your passport has plenty of validity left.'],
        ['Money and language', 'The currency is the West African CFA franc (XOF). French is the official language, and Wolof is spoken everywhere.'],
        ['Getting around', 'Ride-hailing apps such as Yango make it easy to move around the city.'],
        ['Eat', 'Don’t leave without trying thiéboudienne (thieb), Senegal’s national dish of rice, fish and vegetables.'],
        ['Surfing', 'The main season runs from roughly November to April. Yoff and Le Virage are sandy beach breaks that suit beginners. Ngor Right is a reef break, reached by a short pirogue ride from Ngor beach.'],
        ['Recommendation', 'Book a surf lesson in Yoff, have lunch at a zero-waste restaurant, and spend the evening on the beach watching the local surfers. That’s Dakar in one day.'],
      ] },
    ],
  },
  {
    slug: 'shenzhen-the-city-of-the-future-that-learned-to-slow-down',
    title: 'Shenzhen: the city of the future that learned to slow down',
    dek: 'Thirty minutes from Hong Kong, but in another world. A city that feels like the year 2100, and a spa that teaches you how to stop.',
    publication: 'Be&Life Magazine',
    date: '30 April 2026',
    authors: 'Augusto Santos González and Pablo',
    cover: `${WP}Modern-Shenzhen-Nanshan-CBD-skyline-reflecting-evening-city-lights-and-sunset-sky.webp`,
    originalUrl: 'https://beandlifemagazine.com/shenzhen-la-ciudad-del-futuro-que-aprendio-a-parar/',
    body: [
      { type: 'img', src: `${WP}Commercial_area_of_futian_to_east2020.jpg`, alt: 'The Shenzhen skyline', caption: 'The Shenzhen skyline' },
      { type: 'h2', text: '30 minutes from Hong Kong, but in another world' },
      { type: 'p', text: 'For many European travelers, Shenzhen is still largely unknown. And yet it is only 30 minutes from Hong Kong.' },
      { type: 'p', text: 'Crossing the border is simple and can be done in several ways. The fastest is the High-Speed Rail from West Kowloon Station to Shenzhen North or Futian, with journeys of just 15 to 20 minutes. Another popular option is the metro: from areas like Central or Tsim Sha Tsui, you can take the East Rail Line to the Lo Wu or Lok Ma Chau border crossings and walk across into Shenzhen.' },
      { type: 'p', text: 'Either way, the process involves exit checks from Hong Kong and entry into mainland China, with passport verification and facial recognition systems.' },
      { type: 'img', src: `${WP}17.jpg`, alt: 'Street scene in Shenzhen' },
      { type: 'h3', text: 'The change is immediate' },
      { type: 'p', text: 'You go from an international, familiar city to a place where English practically disappears and where everything, from border checks to payments, runs on a different logic.' },
      { type: 'p', text: 'For years, mainland China was off the radar for the average traveler because of how complex it was to get in. That is changing. Today, Spanish and other European citizens can enter more easily, which opens the door to destinations like Shenzhen.' },
      { type: 'p', text: 'What is now a metropolis of more than 18 million people was, in the 1970s, a small fishing village.' },
      { type: 'h3', text: 'A city in the year 2100' },
      { type: 'p', text: 'Shenzhen does not feel like a city of the present. It feels like a city in the year 2100.' },
      { type: 'p', text: 'Known as China’s Silicon Valley, technology here is not a promise: it is an invisible infrastructure that holds everything up. You do not pay by card: everything runs through Alipay or WeChat. No queues, no friction, no unnecessary pauses.' },
      { type: 'p', text: 'Everything is instant.' },
      { type: 'p', text: 'From self-driving taxis roaming the city to drone deliveries that can bring a coffee straight to where you are. Restaurants where robots are part of the service.' },
      { type: 'p', text: 'The feeling is constant: the future is not coming, it is already here.' },
      { type: 'strong', text: 'And the most interesting part is that it stops surprising you. Because it works.' },
      { type: 'img', src: `${WP}Tenz-Spa-Shenzhen-1024x1024-1.png`, alt: 'Tenz Spa in Futian, Shenzhen' },
      { type: 'h3', text: 'The other luxury: stopping (and doing it well)' },
      { type: 'p', text: 'In the middle of all that hyper-efficiency, something appears that does not fit the usual Shenzhen narrative: rest.' },
      { type: 'p', text: 'A good example is Tenz SPA in Futian.' },
      { type: 'p', text: 'The concept here is radically different from a European spa. It is not about going in for a treatment. It is about going in, and staying.' },
      { type: 'p', text: 'It includes thermal baths, dry and wet saunas, water areas and treatments, but also services that elevate the experience: Dyson hair dryers and premium products from brands like Shiseido, Estée Lauder and NARS.' },
      { type: 'p', text: 'Inside, there is unlimited fresh fruit, drinks and Häagen-Dazs ice cream available all day.' },
      { type: 'p', text: 'The spa is full of areas designed for different rhythms: rest zones, private capsules, cinema rooms, an arcade, board games and manga corners.' },
      { type: 'h3', text: 'The attention to detail is constant' },
      { type: 'p', text: 'By the pools, someone is there to offer you water. Someone else lines up the flip-flops in a perfect row. As you leave the sauna, a damp eucalyptus-scented towel appears without you having to ask.' },
      { type: 'h3', text: 'Time disappears' },
      { type: 'p', text: 'The soft lighting and constant activity make you lose track of time. There are always people arriving, resting or starting a treatment. What in a city like Madrid might cost the same as a one-hour treatment here becomes full 24-hour access with services, food and entertainment included.' },
      { type: 'strong', text: 'You come to Shenzhen looking to understand the tech city, and you discover something more valuable: an efficient way to stop.' },
      { type: 'img', src: `${WP}Shenzhen_14.webp`, alt: 'Shenzhen at night', caption: 'Photo by jo.sau, CC BY 2.0' },
      { type: 'h3', text: 'Practical guide' },
      { type: 'facts', items: [
        ['Getting there', 'Train from West Kowloon Station (15 to 20 min) or metro to Lo Wu / Lok Ma Chau.'],
        ['Documents', 'Passport valid for at least six months. Depending on your nationality, check visa requirements before you go.'],
        ['Payments', 'Alipay or WeChat, linked to an international card.'],
        ['Language', 'Mandarin and Cantonese Chinese, very limited English.'],
        ['Recommendation', 'Two days: one to explore the city and a full day for the spa.'],
      ] },
    ],
  },
  {
    slug: '17-hours-in-jordan',
    title: '17 Hours in Jordan: a layover that became a destination',
    dek: 'A long stop in Amman on the way to Dubai, no Petra, no Wadi Rum, no Dead Sea. And still enough time to fall for Jordan.',
    publication: 'Trips Decoded',
    date: 'October 2026',
    authors: 'Pablo',
    cover: ammanCover,
    body: [
      { type: 'p', text: 'I didn’t think much of it at first. I had booked a Royal Jordanian flight from Madrid to Dubai to attend a World Economic Forum summit. The schedule was perfect, with an arrival time that couldn’t have been more convenient. It was only after purchasing my ticket that I realised I had a 17-hour layover in Amman.' },
      { type: 'p', text: 'Initially hesitant about travelling through the region amid geopolitical tensions, I reached out to a local friend and asked if I could crash at her place. I felt almost guilty visiting Jordan without seeing Petra, Wadi Rum or the Dead Sea. Could I really say I had been to Jordan if I hadn’t visited its most iconic landmarks? That question disappeared the moment I landed.' },
      { type: 'p', text: 'From airport staff to highway toll attendants, delivery drivers to pharmacists, I encountered a warmth that no travel guide could have prepared me for. Jordanian hospitality isn’t something reserved for tourists visiting its famous attractions. It’s woven into everyday life. Jordanians themselves might admit that their seemingly stern expressions can be intimidating at first. But behind those faces lie extraordinarily welcoming hearts, and discovering them is part of the experience.' },
      { type: 'p', text: 'Amman, with its rolling hills and white limestone buildings, has a way of embracing you, regardless of how briefly you stay. And in just twelve hours, I was fortunate enough to experience a side of the city that felt wonderfully authentic. Yes, I visited the Roman Theatre, but my fondest memories came from the city’s culinary treasures: falafel at Hashem, knafeh at Habibah, shawarma at Al Dayaa, and an unforgettable introduction to Levantine cuisine at Daimeh. Each stop offered something beyond delicious food: a glimpse into the rhythms, traditions and generosity of Jordanian life.' },
      { type: 'p', text: 'I arrived believing that a proper visit to Jordan required days of sightseeing. I left understanding that sometimes the most meaningful travel experiences aren’t measured in kilometres covered or landmarks visited, but in the people you meet and the moments you share.' },
      { type: 'strong', text: 'Seventeen hours weren’t enough to see Jordan. But they were enough to fall for it.' },
      { type: 'p', text: 'And perhaps that’s the beauty of a layover: sometimes, a place you never intended to visit becomes one you can’t wait to return to.' },
    ],
  },
];

export const getArticle = (slug: string) => articles.find(a => a.slug === slug);
