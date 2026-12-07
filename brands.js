// CoMatch Brands & Teams Database
// Curated with high-definition, ad-blocker-safe logo assets from Wikipedia and Simple Icons.

const BRANDS_DATA = [
  {
    "id": "logitech-g",
    "name": "Logitech G",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "mediarelations@logitech.com",
    "contactForm": "https://www.logitechg.com/en-us/partnerships.html",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=logitechg.com",
    "dna": {
      "requirements": "High-quality camera/webcam setup, consistent weekly streaming or content schedule, clean brand-friendly community guidelines.",
      "dealStructure": "Initial setup hardware package (headset, mouse, keyboard) + 10% affiliate link/code. Performance-based flat-fee upgrades.",
      "pitchHelper": "Hi Logitech G Partnerships Team,\n\nMy name is [Name], and I create content focused on [Game/Topic] on [Platform/Channel Link]. I have been using Logitech G peripherals for years and love their reliability. I would love to explore a partnership through your Creator Program. I've attached my channel analytics below.\n\nBest regards,\n[Name]\n[Channel Link]"
    }
  },
  {
    "id": "razer",
    "name": "Razer",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "press.us@razer.com",
    "contactForm": "https://www.razer.com/creator",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=razer.com",
    "dna": {
      "requirements": "Active YouTube or Twitch channel, hardware/peripheral reviews, esports tournament participation, or active streaming profile.",
      "dealStructure": "Official entry to the Team Razer program. Free peripheral kits, early access to new releases, and affiliate commissions up to 10%.",
      "pitchHelper": "Hi Team Razer,\n\nI am [Name], a content creator at [Channel Link] specializing in [Game/Tech]. I am a long-time fan of Razer hardware and would love to collaborate under your Creator Program. I'd love to showcase Razer products to my active audience of [Subscriber Count] gamers.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "corsair",
    "name": "Corsair",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorships@corsair.com",
    "contactForm": "https://www.corsair.com/sponsorship",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=corsair.com",
    "dna": {
      "requirements": "Professional streaming stream overlays and lighting setup, active gaming social media presence, and technology/PC hardware knowledge.",
      "dealStructure": "Corsair sponsorship peripheral bundles (keyboard, mouse, case components) and access to the Corsair Explorer Ambassador community.",
      "pitchHelper": "Hi Corsair Team,\n\nI hope this email finds you well. I am [Name], a gaming creator with an audience of [Size] on [Platform/Channel]. I am reaching out to apply for your creator sponsorship program to feature Corsair's legendary gear in my setup. Please find my portfolio attached.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "steelseries",
    "name": "SteelSeries",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorships@steelseries.com",
    "contactForm": "https://steelseries.com/sponsorship",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=steelseries.com",
    "dna": {
      "requirements": "Regular competitive gaming gameplay (CS2, Valorant, League of Legends, etc.), high community interaction rates.",
      "dealStructure": "SteelSeries Arctis headset, Apex keyboard, and Prime mouse gear support + affiliate commission structures.",
      "pitchHelper": "Hi SteelSeries Team,\n\nI am a competitive gamer and content creator at [Channel Link]. I focus mainly on competitive FPS titles. I would love to display and review SteelSeries gear on my stream. I am looking forward to joining your creator program.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "hyperx",
    "name": "HyperX",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hyperx_sponsorship@hp.com",
    "contactForm": "https://hyperx.com/pages/creator-program",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=hyperx.com",
    "dna": {
      "requirements": "High audio/video production values. Strong listener engagement and regular streaming schedule.",
      "dealStructure": "HyperX Creator program peripheral bundles, early access to new releases, and influencer campaigns.",
      "pitchHelper": "Hi HyperX Team,\n\nI'm [Name], creating gaming and stream highlights at [Link]. I admire the quality of HyperX headsets and microphones. I would love to discuss a partnership where I can use and feature your gear on my daily streams.\n\nThank you,\n[Name]"
    }
  },
  {
    "id": "elgato",
    "name": "Elgato",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@elgato.com",
    "contactForm": "https://www.elgato.com/en/partnership",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=elgato.com",
    "dna": {
      "requirements": "Regular stream broadcasts, need/use for capture cards, stream controllers (Stream Deck), or studio gear (Key Lights).",
      "dealStructure": "Elgato professional studio hardware kits, early software integrations, and creator feature spotlights.",
      "pitchHelper": "Hello Elgato Partnerships,\n\nI am [Name], a live streamer on [Platform]. I'm currently upgrading my stream quality and setup. I would be thrilled to integrate Elgato's professional streaming solutions into my broadcasts and review them for my community of [Size].\n\nKind regards,\n[Name]"
    }
  },
  {
    "id": "secretlab",
    "name": "Secretlab",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@secretlab.co",
    "contactForm": "https://secretlab.co/pages/collaborate",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=secretlab.co",
    "dna": {
      "requirements": "High-quality room/setup visuals, ergonomic focus, comfortable showing your face or setup, active community following.",
      "dealStructure": "Secretlab Titan EVO gaming chair gifting + 5% affiliate links with custom landing page setup.",
      "pitchHelper": "Hi Secretlab Team,\n\nI am [Name], a gaming creator at [Link]. I am currently upgrading my gaming room and setup aesthetics. I've always admired the design of Secretlab chairs and would love to review and feature one on my daily broadcasts. I've attached my setup photos and channel stats.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "msi",
    "name": "MSI",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "us-marketing@msi.com",
    "contactForm": "https://www.msi.com/landing/creator-program",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=msi.com",
    "dna": {
      "requirements": "PC tech reviewers, 3D artists, game developers, or macro-level streamers using hardware intensives.",
      "dealStructure": "Gaming laptop/desktop review kits, motherboard/GPU upgrades, global creator spotlight campaigns.",
      "pitchHelper": "Hi MSI Marketing Team,\n\nI am [Name], a hardware reviewer and content creator at [Link]. I am planning a comprehensive PC build guide for my audience of [Subscribers]. I would love to explore a partnership to feature MSI hardware (GPU/Motherboard) in this build. Let me know if you'd like to check my media kit.\n\nKind regards,\n[Name]"
    }
  },
  {
    "id": "asus-rog",
    "name": "ASUS ROG",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "rog_partnerships@asus.com",
    "contactForm": "https://rog.asus.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=asus.com",
    "dna": {
      "requirements": "Competitive tier gameplay, tech-savvy content creator, top-notch video production quality.",
      "dealStructure": "ASUS Republic of Gamers (ROG) monitors, components, or gaming laptops + access to joint offline esports event activations.",
      "pitchHelper": "Hello ASUS ROG Team,\n\nI am [Name], hosting a tech/gaming channel at [Link]. I am planning an upcoming content series about high-refresh-rate competitive gaming, and would love to feature an ASUS ROG gaming monitor. I'd love to share my project deck with you.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "nordvpn",
    "name": "NordVPN",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "affiliate@nordvpnmedia.com",
    "contactForm": "https://nordvpn.com/influencers/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=nordvpn.com",
    "dna": {
      "requirements": "Focus on tech, security, education, gaming, or general entertainment content. Minimum average of 10,000 video views.",
      "dealStructure": "Flat-fee payment per video integration (30-60s) + high-percentage commissions on successful sign-ups.",
      "pitchHelper": "Hello NordVPN Partnerships Team,\n\nI am [Name], hosting the channel [Channel Link]. My audience focuses deeply on cybersecurity, tech tips, and gaming. I would like to propose a 60-second video integration for NordVPN in my upcoming videos. My average views per video are [Views]. Let me know if we can discuss rates.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "squarespace",
    "name": "Squarespace",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@squarespace.com",
    "contactForm": "https://www.squarespace.com/affiliates",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=squarespace.com",
    "dna": {
      "requirements": "Designers, photographers, developers, educators, or general lifestyle creators with a highly professional viewer profile.",
      "dealStructure": "Dedicated flat-fee video sponsorships starting at $500 to $5000+ depending on average channel view metrics.",
      "pitchHelper": "Hi Squarespace Partnerships Team,\n\nI am [Name], a creative developer posting on [Link]. My channel averages [Views] per video and focuses on helping creators build their portfolio sites. I'd love to pitch Squarespace as a sponsor for my next video series. Let me know if we can discuss details.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "skillshare",
    "name": "Skillshare",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "affiliates@skillshare.com",
    "contactForm": "https://www.skillshare.com/en/affiliates",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=skillshare.com",
    "dna": {
      "requirements": "Focus on skill development, design, software, productivity, entrepreneurship, or art. Positive educational tone.",
      "dealStructure": "Flat-fee integration rate + customized free trial links for your community (with affiliate commission per signup).",
      "pitchHelper": "Hi Skillshare Partnerships Team,\n\nI am [Name], an online educator and creator at [Link] focusing on [Topic]. Skillshare has been an invaluable learning tool for me, and I would love to introduce it to my audience in my next video integration. Attached is my channel media kit.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "adobe",
    "name": "Adobe",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "adobe_creators@adobe.com",
    "contactForm": "https://www.adobe.com/affiliates.html",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=adobe.com",
    "dna": {
      "requirements": "Designers, video editors, photographers, digital artists who actively use and teach Premiere Pro, Photoshop, or Illustrator.",
      "dealStructure": "1-year free Creative Cloud membership ($600+ value) + affiliate sales commissions and opportunities to be featured on Adobe Live.",
      "pitchHelper": "Hello Adobe Creator Team,\n\nI am [Name], a digital artist teaching Photoshop tutorials at [Link]. I would love to apply for the Adobe Creator program. I've been using your creative apps for [X years] and would love to represent Adobe and share my workflows with my audience of [Subscribers].\n\nBest,\n[Name]"
    }
  },
  {
    "id": "canva",
    "name": "Canva",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Affiliate / Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@canva.com",
    "contactForm": "https://www.canva.com/affiliates/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=canva.com",
    "dna": {
      "requirements": "Graphic design creators, bloggers, marketing teachers, social media managers. Promoting templates and visual branding.",
      "dealStructure": "Free Canva Pro membership + recurring affiliate commissions (up to $36 per Pro sign-up via your link).",
      "pitchHelper": "Hi Canva Affiliate Team,\n\nI am [Name], a social media strategist at [Link]. I frequently teach my audience how to design graphics using Canva. I'd love to join your official Affiliate Program to share a custom promo link with my audience of [Size].\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "redbull",
    "name": "Red Bull",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Flat Fee / Event",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@redbull.com",
    "contactForm": "https://www.redbull.com/us-en/energydrink/contact-red-bull",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=redbull.com",
    "dna": {
      "requirements": "Participation in competitive esports, extreme sports, or high-engagement gaming entertainment. High energy brand fit.",
      "dealStructure": "Event sponsorships, product/cooler inventory support, special projects and flat-fee branding partnerships.",
      "pitchHelper": "Dear Red Bull Sports & Partnerships Team,\n\nMy name is [Name/Esports Team], actively competing in [Game] in the [Region/Country] scene. We closely follow Red Bull's major initiatives in esports and sports. We would love to collaborate with Red Bull for our upcoming [Event/Tournament]. We'd love to share our project proposal with you.\n\nThank you,\n[Name]"
    }
  },
  {
    "id": "gfuel",
    "name": "G FUEL",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Affiliate / Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorships@gfuel.com",
    "contactForm": "https://gfuel.com/pages/sponsorships",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=gfuel.com",
    "dna": {
      "requirements": "Gaming streams, active audience engagement, chat commands configured, showing shaker cups on-stream regularly.",
      "dealStructure": "G FUEL product supply kits (tubs, shakers), custom 10-30% discount code, commission earnings on checkouts.",
      "pitchHelper": "Hi G FUEL Team,\n\nI am [Name], streaming daily gameplay at [Link]. I am a huge fan of G FUEL and drink it on my broadcasts. I'd love to apply for an official sponsorship to share custom discounts with my active community of [Subscribers].\n\nFuel up,\n[Name]"
    }
  },
  {
    "id": "monster-energy",
    "name": "Monster Energy",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Event / Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@monsterenergy.com",
    "contactForm": "https://www.monsterenergy.com/en-us/about-us/contact-us/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=monsterenergy.com",
    "dna": {
      "requirements": "Esports teams, extreme sport athletes, pro motorsport, high-impact gaming events, or top-tier streamers.",
      "dealStructure": "Large event branding sponsorships, customized merch apparel, flat-fee ambassador retainers.",
      "pitchHelper": "Dear Monster Energy Team,\n\nI am [Name], organizer of the [Esports Event / Tournament Name] at [Link]. We are planning our next event and expect [Attendance] competitive gamers. We would love to discuss a branding sponsorship package with Monster Energy. Please find our event deck attached.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "epic-games",
    "name": "Epic Games",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "creator-program@epicgames.com",
    "contactForm": "https://sac.epicgames.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=epicgames.com",
    "dna": {
      "requirements": "Publishing content on Fortnite, Rocket League, or Fall Guys. Active social media channel with 1000+ followers.",
      "dealStructure": "Epic Games Support-A-Creator affiliate code. Earn 5% on in-game spend and Epic Games Store transactions.",
      "pitchHelper": "Hi Epic Games Support-A-Creator Team,\n\nI am [Name], a content creator focusing on Fortnite gameplay at [Link]. I would love to apply for the Support-A-Creator program. I have an active community of [Size] who support me, and I want to offer them a code to support my channel. Let me know if you need any verification.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "playstation",
    "name": "Sony PlayStation",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "playstation_creators@sony.com",
    "contactForm": "https://www.playstation.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=playstation.com",
    "dna": {
      "requirements": "Console gaming reviewers, high-quality video walkthroughs, or popular gameplay streams focused on PlayStation exclusives.",
      "dealStructure": "Game review keys, console/VR peripheral gifting kits, early review embargo access for console releases.",
      "pitchHelper": "Dear PlayStation Creator Relations,\n\nI am a game reviewer and content developer at [Link]. With the upcoming release of [Game Name], I would love to request a review code for the PS5 console to write an in-depth review for my audience of [Subscribers]. Please find my statistics attached.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "xbox",
    "name": "Xbox",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "xbox_pr@microsoft.com",
    "contactForm": "https://www.xbox.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=xbox.com",
    "dna": {
      "requirements": "Active YouTube or Twitch channel focusing on Game Pass reviews, indie games, or multiplayer console titles.",
      "dealStructure": "Xbox Game Pass ultimate membership codes (for giveaways), game preview codes, and occasional controller customization collaborations.",
      "pitchHelper": "Hi Xbox Partnerships Team,\n\nI am [Name], streaming console co-op titles on [Link]. We are big fans of Xbox Game Pass and would love to collaborate to host a Game Pass giveaway code event for my community. I've attached my engagement rates and stream times.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "acer",
    "name": "Acer Predator",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "predator.gaming@acer.com",
    "contactForm": "https://www.acer.com/us-en/predator",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=acer.com",
    "dna": {
      "requirements": "High-quality video production, tech/hardware benchmark capability, active gaming social streams.",
      "dealStructure": "Acer Predator series desktop/laptop gifting, early review opportunities, co-marketing campaign budgets.",
      "pitchHelper": "Hi Acer Predator Partnerships,\n\nI am [Name], a competitive streamer at [Link]. I am planning an in-depth review and setup showcase featuring high-performance gaming hardware. I would love to explore a partnership to feature a Predator gaming rig on my stream. Attached is my channel kit.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "lenovo",
    "name": "Lenovo Legion",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "legion_sponsorship@lenovo.com",
    "contactForm": "https://www.lenovo.com/us/en/legion/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=lenovo.com",
    "dna": {
      "requirements": "Consistent streaming schedule, tech-savvy reviews, positive community focus, active YouTube or Twitch channel.",
      "dealStructure": "Lenovo Legion laptop/desktop gear gifting, affiliate link setups with 8% commission payouts, priority early review access.",
      "pitchHelper": "Dear Lenovo Legion Team,\n\nMy name is [Name], and I host a gaming channel at [Link] with [Size] subscribers. I'm writing to express my interest in partnering with Lenovo Legion. I love the performance of your gaming notebooks and would love to review one for my audience. Attached is my deck.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "monster-notebook",
    "name": "Monster Notebook",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorluk@monsternotebook.com.tr",
    "contactForm": "https://www.monsternotebook.com.tr/iletisim.html",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=monsternotebook.com.tr",
    "dna": {
      "requirements": "Gaming/tech stream coverage, Turkish language video uploads, gaming hardware testing/benchmarking focus.",
      "dealStructure": "Abra/Tulpar gaming laptop gifting, influencer discount codes for Turkey audience, and joint local esports events.",
      "pitchHelper": "Monster Notebook Sponsorluk Ekibine Merhaba,\n\nBen [İsim], [Kanal Linki] adresinde oyun ve teknoloji içerikleri üretiyorum. Monster Notebook'un yerel espor ve oyun sektörüne katkılarını yakından takip ediyorum. Oynadığım oyunları ve incelemelerimi canavarla taçlandırmak adına bir iş birliği gerçekleştirmek isterim. Sunum dosyam ekte yer almaktadır.\n\nSaygılarımla,\n[İsim]"
    }
  },
  {
    "id": "hp-omen",
    "name": "HP Omen",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "omen_sponsorship@hp.com",
    "contactForm": "https://www.omen.com/",
    "logo": "",
    "dna": {
      "requirements": "High esports tournament visibility, competitive FPS gaming, tech review channel profiles with professional overlays.",
      "dealStructure": "HP Omen high-refresh rate displays and gaming desktop sponsorship packages, influencer campaign fees.",
      "pitchHelper": "Dear HP Omen Partnerships,\n\nI am [Name], hosting gaming broadcasts at [Link]. I would love to explore featuring HP Omen competitive gear in my daily streaming setup. I've attached my channel analytics and audience metrics.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "alienware",
    "name": "Alienware (Dell)",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@alienware.com",
    "contactForm": "https://www.alienwarearena.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=alienware.com",
    "dna": {
      "requirements": "Premium stream setup aesthetic, high audience interaction rates, gaming lifestyle content creator focus.",
      "dealStructure": "Alienware high-end gaming laptops, custom-built desktop towers, early alpha testing keys, and flat-fee campaigns.",
      "pitchHelper": "Hello Alienware Team,\n\nI am [Name], hosting my gaming streams at [Link]. I am planning a comprehensive stream room makeover and would love to partner with Alienware to feature your desktop hardware. I have attached my media kit.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "gigabyte-aorus",
    "name": "Gigabyte AORUS",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "aorus_marketing@gigabyte.com",
    "contactForm": "https://www.aorus.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=aorus.com",
    "dna": {
      "requirements": "PC assembly/building tutorials, motherboard and graphic card reviews, competitive esports streaming.",
      "dealStructure": "Gigabyte Aorus components (graphic cards, motherboards, coolers) for custom PC build streams, promotional bundles.",
      "pitchHelper": "Hello Gigabyte Aorus Team,\n\nI am [Name], a hardware reviewer and PC building enthusiast at [Link]. I am planning an upcoming custom liquid-cooled PC build project. I would love to feature Gigabyte Aorus components in this video. Please let me know if we can discuss details.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "rode",
    "name": "Rode",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorships@rode.com",
    "contactForm": "https://rode.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=rode.com",
    "dna": {
      "requirements": "Podcasting, livestreaming, or high-fidelity audio reviews. Clean and engaging voice presentation.",
      "dealStructure": "Rodecaster Pro, PodMic, or wireless microphone kits gifting.",
      "pitchHelper": "Hi Rode Partnerships Team,\n\nI am [Name], a podcast and video creator at [Link]. I am looking to upgrade my recording gear to provide professional-grade audio for my audience. I would love to explore a partnership to feature Rode equipment in my stream setup. Attached is my media kit.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "shure",
    "name": "Shure",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "influencer@shure.com",
    "contactForm": "https://www.shure.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=shure.com",
    "dna": {
      "requirements": "Professional streaming setups, high-fidelity vocal output, large audience reach (50k+).",
      "dealStructure": "Shure SM7B or MV7 microphone setups gifting + ambassador status.",
      "pitchHelper": "Hi Shure Creator Relations,\n\nI am [Name], hosting my gaming streams and recordings at [Link]. I am planning a setup refresh and want to feature the Shure SM7B as my primary audio source. I would love to discuss an ambassador partnership. Attached is my media deck.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "nzxt",
    "name": "NZXT",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorship@nzxt.com",
    "contactForm": "https://nzxt.com/page/creator-program",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=nzxt.com",
    "dna": {
      "requirements": "Active gaming streamer, tech-savvy configuration videos, high production values.",
      "dealStructure": "Custom gaming PC builds, peripheral gifting, affiliate commissions.",
      "pitchHelper": "Hello NZXT Team,\n\nI am [Name], a competitive streamer at [Link]. I love NZXT's minimalist case designs and prebuilt systems. I would love to join your Creator Program to showcase NZXT setups to my community. Please find my stats attached.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "cooler-master",
    "name": "Cooler Master",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "marketing@coolermaster.com",
    "contactForm": "https://www.coolermaster.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=coolermaster.com",
    "dna": {
      "requirements": "Custom system builds, tech logs, regular hardware reviews.",
      "dealStructure": "Chassis, coolers, power supplies supply kits.",
      "pitchHelper": "Hi Cooler Master Team,\n\nI am [Name], a hardware reviewer at [Link]. I am planning an upcoming custom PC build video for my community and would love to feature a Cooler Master chassis and cooling setup. Attached are my channel details.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "zowie",
    "name": "BenQ ZOWIE",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorship.us@benq.com",
    "contactForm": "https://zowie.benq.com/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=benq.com",
    "dna": {
      "requirements": "Competitive Valorant/CS2 streamers, pro players, high gaming refresh-rate setups.",
      "dealStructure": "ZOWIE high-refresh rate monitors, espor gaming mice gifting.",
      "pitchHelper": "Dear ZOWIE Partnerships Team,\n\nMy name is [Name], and I stream competitive tactical shooters at [Link]. I would love to review and feature ZOWIE's high-refresh-rate monitors on my stream. Attached is my gaming history and channel details.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "logitech",
    "name": "Logitech",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "creator-relations@logitech.com",
    "contactForm": "https://www.logitech.com/en-us/influencers-creators-program.html",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=logitech.com",
    "dna": {
      "requirements": "Office setups, productivity tips, general lifestyle vlogging, or business tutorials.",
      "dealStructure": "Brio webcams, MX Master series office peripherals, Blue Yeti microphones gifting.",
      "pitchHelper": "Hi Logitech Creator Relations,\n\nI am [Name], producing tech and productivity tutorials at [Link]. I am a regular user of your MX series peripherals. I would love to explore a partnership to feature Logitech office gear in my next workspace setup video. Attached is my media kit.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "opera-gx",
    "name": "Opera GX",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Sponsor",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partner.gx@opera.com",
    "contactForm": "https://www.opera.com/gx",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=opera.com",
    "dna": {
      "requirements": "Gaming videos, streamers, humor-heavy gaming reviews, high view averages.",
      "dealStructure": "Integrated 60-second video slots, sponsorships, custom GX browser mods.",
      "pitchHelper": "Hi Opera GX Marketing Team,\n\nI am a gaming creator broadcasting at [Link]. I love GX's gaming-centric browser features and active social media humor. I would love to pitch an integration idea for my next video series. Let me know if you would like to see my view metrics.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "expressvpn",
    "name": "ExpressVPN",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorships@expressvpn.com",
    "contactForm": "https://www.expressvpn.com/affiliates",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=expressvpn.com",
    "dna": {
      "requirements": "General tech reviews, educational channels, pop culture commentaries, minimum 20k views.",
      "dealStructure": "Flat-fee payments starting at $1000 per integration depending on views.",
      "pitchHelper": "Dear ExpressVPN Partnerships,\n\nI am [Name], hosting a tech and security review channel at [Link]. I would love to secure an integration partnership for ExpressVPN. My average video view count is [Views] and my audience is highly tech-centric. Attached is my rate card.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "surfshark",
    "name": "Surfshark",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "affiliates@surfshark.com",
    "contactForm": "https://surfshark.com/influencers",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=surfshark.com",
    "dna": {
      "requirements": "Broad general entertainment, tech tutorials, gaming channels.",
      "dealStructure": "Fixed integration payments + high-percentage commissions.",
      "pitchHelper": "Hi Surfshark Influencer Team,\n\nI am a content developer at [Link]. I would love to integrate Surfshark as a sponsor in my upcoming video series. I average [Views] views and believe Surfshark fits perfectly with my audience's digital needs. Let's discuss details.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "hostinger",
    "name": "Hostinger",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorship@hostinger.com",
    "contactForm": "https://www.hostinger.com/affiliate",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=hostinger.com",
    "dna": {
      "requirements": "Web development tutorials, design courses, software guide vlogs.",
      "dealStructure": "Free hosting resources, flat fee video rates, high affiliate conversions.",
      "pitchHelper": "Hi Hostinger Partnerships,\n\nMy name is [Name], creating web development tutorial content at [Link]. I would love to explore featuring Hostinger's hosting services in my next build-a-website video. Please see my channel stats and audience details attached.\n\nKind regards,\n[Name]"
    }
  },
  {
    "id": "notion",
    "name": "Notion",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@makenotion.com",
    "contactForm": "https://www.notion.so/affiliates",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=notion.so",
    "dna": {
      "requirements": "Productivity tips, educational workflows, tech tutorials, students/professional targets.",
      "dealStructure": "Dedicated video integrations, premium subscription resources, commissions.",
      "pitchHelper": "Hi Notion Affiliate Team,\n\nI am a tech and productivity creator broadcasting at [Link]. I use Notion daily to organize my workspace and content planning. I would love to review and showcase my Notion templates to my audience. Attached is my media kit.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "audible",
    "name": "Audible",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "audiblepartnerships@audible.com",
    "contactForm": "https://www.audible.com/ep/creator-program",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=audible.com",
    "dna": {
      "requirements": "Book reviews, history channels, educational summaries, storytelling channels.",
      "dealStructure": "Integrated 60-second video slots with free audiobook download sign-up integrations.",
      "pitchHelper": "Dear Audible Partnerships Team,\n\nI am [Name], hosting an educational/book review channel at [Link]. I would love to secure a video integration sponsorship for Audible's creator campaign. Please find my demographics and rates attached.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "raid-shadow-legends",
    "name": "Raid: Shadow Legends",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Flat Fee / Sponsor",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorships@plarium.com",
    "contactForm": "https://plarium.com/en/about/sponsorship/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=plarium.com",
    "dna": {
      "requirements": "Large entertainment channels, gaming vlogs, pop culture, comedy. Average 15,000 views.",
      "dealStructure": "High flat-fee campaigns per 60-second video integrations (starting from $1500 to $10,000+).",
      "pitchHelper": "Hi Plarium Sponsorship Team,\n\nI am [Name], hosting video content at [Link]. I am reaching out to propose a 60-second video sponsorship integration for Raid: Shadow Legends in my upcoming video schedule. Attached are my channel statistics.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "brave",
    "name": "Brave Browser",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "creators@brave.com",
    "contactForm": "https://publishers.basicattentiontoken.org/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=brave.com",
    "dna": {
      "requirements": "Crypto tips, tech guides, privacy topics, general coding content creators.",
      "dealStructure": "Earn BAT tokens based on user downloads, tipping integration on your verified channels.",
      "pitchHelper": "Hi Brave Creator Support,\n\nI am a tech and web development blogger at [Link]. I would love to sign up for Brave Creator program to verify my channel and promote privacy-centric browsing to my audience. Let me know if you need verification.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "soylent",
    "name": "Soylent",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@soylent.com",
    "contactForm": "https://soylent.com/pages/ambassador",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=soylent.com",
    "dna": {
      "requirements": "Lifestyle streamers, gaming streams, students, busy coding tutorials, healthy living vlogs.",
      "dealStructure": "Monthly supplies of Soylent drinks, affiliate codes, brand merch kit.",
      "pitchHelper": "Hello Soylent Team,\n\nI am [Name], a live streamer and developer broadcasting at [Link]. I love the convenience of Soylent meals during my long coding streams. I would love to partner as an ambassador. Attached is my channel profile.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "sneak-energy",
    "name": "Sneak Energy",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@sneakenergy.com",
    "contactForm": "https://sneakenergy.com/pages/creators",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=sneakenergy.com",
    "dna": {
      "requirements": "Gaming streams, custom overlays, displaying Sneak shaker cups during live streams.",
      "dealStructure": "Sneak energy starter tubs, branded shaker cups, custom checkout referral links.",
      "pitchHelper": "Hi Sneak Energy Team,\n\nI am [Name], a live streamer on [Link]. I am a huge supporter of Sneak Energy's zero-sugar formulas and would love to represent Sneak on my stream and share discounts with my viewers. Attached is my media card.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "nvidia",
    "name": "NVIDIA",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "geforce_community@nvidia.com",
    "contactForm": "https://www.nvidia.com/en-us/geforce/community/",
    "logo": "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
    "dna": {
      "requirements": "High-quality video production, detailed hardware/graphics benchmark tutorials, active GeForce community engagement.",
      "dealStructure": "GeForce RTX graphics cards gifting, developer beta testing access, global social feature support.",
      "pitchHelper": "Dear NVIDIA GeForce Community Team,\n\nI am [Name], producing hardware guides and gaming reviews at [Link]. I am planning a comprehensive setup benchmarking series and would love to feature NVIDIA's GeForce RTX graphics hardware. Attached is my channel media deck.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "amd",
    "name": "AMD",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "redteam@amd.com",
    "contactForm": "https://www.amd.com/en/gaming/community.html",
    "logo": "https://www.google.com/s2/favicons?domain=amd.com&sz=128",
    "dna": {
      "requirements": "PC builder videos, gaming performance benchmarks, active AMD Red Team community participation.",
      "dealStructure": "Ryzen CPUs, Radeon GPUs gifting, affiliate setups, AMD creator merch packages.",
      "pitchHelper": "Hello AMD Red Team Partnerships,\n\nI am [Name], a hardware and gaming creator posting tutorials at [Link]. I am planning an upcoming custom AMD PC build project. I would love to explore a partnership to feature AMD hardware. Attached is my channel deck.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "intel",
    "name": "Intel",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "intelgaming@intel.com",
    "contactForm": "https://www.intel.com/",
    "logo": "https://www.google.com/s2/favicons?domain=intel.com&sz=128",
    "dna": {
      "requirements": "Hardware review channels, high-production gaming events, professional setup walkthroughs.",
      "dealStructure": "Intel Core processor upgrade kits, custom developer preview hardware, event sponsorship opportunities.",
      "pitchHelper": "Dear Intel Gaming Team,\n\nMy name is [Name], producing tech and gaming content at [Link]. I would love to discuss a partnership to feature Intel's processor lineup in my upcoming PC build reviews. Please see my metrics attached.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "eneba",
    "name": "Eneba",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@eneba.com",
    "contactForm": "https://www.eneba.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=eneba.com&sz=128",
    "dna": {
      "requirements": "Active gaming streams, config chat command for Eneba links, sharing store deals regularly.",
      "dealStructure": "Custom affiliate portal, up to 10% cash commission per key checkout, regular code giveaways.",
      "pitchHelper": "Hi Eneba Partnerships Team,\n\nI am a gaming creator broadcasting daily at [Link]. I am a regular customer of Eneba for game keys and would love to join your partner program to promote your store to my active audience of [Size].\n\nBest,\n[Name]"
    }
  },
  {
    "id": "humble-bundle",
    "name": "Humble Bundle",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@humblebundle.com",
    "contactForm": "https://www.humblebundle.com/partner",
    "logo": "https://www.google.com/s2/favicons?domain=humblebundle.com&sz=128",
    "dna": {
      "requirements": "Charity-friendly creator profile, regular game list reviews, placing custom affiliate link in descriptions.",
      "dealStructure": "Humble Partner dashboard, earn up to 15% commission per bundle sold, supporting your chosen charity.",
      "pitchHelper": "Dear Humble Partner Team,\n\nI am a gaming and charity streamer at [Link]. I love Humble Bundle's mission of supporting charities through gaming. I'd love to join the Humble Partner Program to share bundles with my community. Attached is my profile.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "dxracer",
    "name": "DXRacer",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorship@dxracer.com",
    "contactForm": "https://www.dxracer.com/sponsorship",
    "logo": "https://www.google.com/s2/favicons?domain=dxracer.com&sz=128",
    "dna": {
      "requirements": "Showing your face on camera, daily streaming schedule, clean ergonomic room setup layout.",
      "dealStructure": "DXRacer ergonomic gaming chair gifting + customized affiliate checkout codes.",
      "pitchHelper": "Hi DXRacer Team,\n\nMy name is [Name], and I stream gaming content at [Link]. I am upgrading my gaming setup and would love to review and feature DXRacer's ergonomic gaming chairs. Please find my setup photos and stats attached.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "andaseat",
    "name": "AndaSeat",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "cooperation@andaseat.com",
    "contactForm": "https://www.andaseat.com/cooperation",
    "logo": "https://www.google.com/s2/favicons?domain=andaseat.com&sz=128",
    "dna": {
      "requirements": "Consistent livestreaming hours, premium gaming room aesthetic, showing setup layout on stream.",
      "dealStructure": "AndaSeat premium gaming chair gifting, custom 8% affiliate code, brand co-marketing posts.",
      "pitchHelper": "Hello AndaSeat Team,\n\nI am a gaming creator broadcasting at [Link]. I would love to explore a partnership under your cooperation program to review and feature an AndaSeat gaming chair. Please find my channel details attached.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "fifine",
    "name": "Fifine Microphones",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorship@fifinemic.com",
    "contactForm": "https://fifinemic.com/pages/sponsorship",
    "logo": "https://www.google.com/s2/favicons?domain=fifinemic.com&sz=128",
    "dna": {
      "requirements": "Unboxing or audio quality review videos, microphone testing segments, active YouTube or Twitch channel.",
      "dealStructure": "Fifine AmpliGame series microphones or audio gear gifting, priority reviews of new products.",
      "pitchHelper": "Hi Fifine Team,\n\nI am [Name], creating gaming and tech content at [Link]. I am planning a comparative audio review of USB creator microphones and would love to feature a Fifine microphone. Attached is my channel info.\n\nKind regards,\n[Name]"
    }
  },
  {
    "id": "maono",
    "name": "Maono",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "collab@maono.com",
    "contactForm": "https://www.maono.com/pages/collab",
    "logo": "https://www.google.com/s2/favicons?domain=maono.com&sz=128",
    "dna": {
      "requirements": "Streaming setup showcase, podcast style content, regular audio setup reviews.",
      "dealStructure": "Maonocaster audio mixers, XLR microphones gifting, affiliate sales commission slots.",
      "pitchHelper": "Dear Maono Team,\n\nI am [Name], hosting a podcast and stream channel at [Link]. I'm looking to upgrade my audio routing and would love to review and feature a Maonocaster mixer setup. Attached is my media kit.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "protonvpn",
    "name": "ProtonVPN",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partners@proton.me",
    "contactForm": "https://proton.me/partners",
    "logo": "https://www.google.com/s2/favicons?domain=proton.me&sz=128",
    "dna": {
      "requirements": "Privacy-focused topics, tech reviews, open-source programming guides, clean community guidelines.",
      "dealStructure": "Flat-fee integrated video spots + high recurring affiliate commission payouts.",
      "pitchHelper": "Dear Proton Partnerships Team,\n\nI am [Name], hosting a privacy and tech channel at [Link]. I admire Proton's dedication to secure, open-source internet tools. I'd love to secure a video integration sponsorship. Attached is my media card.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "grammarly",
    "name": "Grammarly",
    "type": "brand",
    "category": "Technology",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "affiliates@grammarly.com",
    "contactForm": "https://www.grammarly.com/affiliates",
    "logo": "https://www.google.com/s2/favicons?domain=grammarly.com&sz=128",
    "dna": {
      "requirements": "Educational channels, study hacks, writing tips, lifestyle vlogs, minimum 20k views per video.",
      "dealStructure": "High flat-fee payment integrations per 30-60 second dedicated video ad slots.",
      "pitchHelper": "Dear Grammarly Partnerships Team,\n\nI am an online educator and creator at [Link] averaging [Views] per video. I frequently recommend Grammarly to my students and would love to secure an integration partnership. Attached is my rate card.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "levlup",
    "name": "LevlUp",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorship@levlup.de",
    "contactForm": "https://levlup.com/pages/sponsorships",
    "logo": "https://www.google.com/s2/favicons?domain=levlup.com&sz=128",
    "dna": {
      "requirements": "Gaming streams, chat command setup, regular display of LevlUp shaker cups during broadcasts.",
      "dealStructure": "LevlUp gaming energy booster tubs gifting, custom 10% affiliate link setups.",
      "pitchHelper": "Hi LevlUp Team,\n\nI am a gaming streamer broadcasting daily at [Link]. I drink LevlUp during my competitive sessions and would love to apply for an official creator sponsorship to represent LevlUp. Attached is my media kit.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "madmonq",
    "name": "Madmonq",
    "type": "brand",
    "category": "Energy Drinks",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@madmonq.gg",
    "contactForm": "https://www.madmonq.gg/affiliates/",
    "logo": "https://www.google.com/s2/favicons?domain=madmonq.gg&sz=128",
    "dna": {
      "requirements": "Health-conscious streamer, clean community chat moderation, active gameplay clips.",
      "dealStructure": "Madmonq supplement supply kits, ambassador community entry, affiliate commissions.",
      "pitchHelper": "Dear Madmonq Team,\n\nI am [Name], a live streamer focusing on competitive tactics at [Link]. I admire Madmonq's focus on healthy gaming habits. I would love to join your ambassador program. Attached are my channel metrics.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "riot-games",
    "name": "Riot Games",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting / Affiliate",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "creator-relations@riotgames.com",
    "contactForm": "https://www.riotgames.com/",
    "logo": "https://www.google.com/s2/favicons?domain=riotgames.com&sz=128",
    "dna": {
      "requirements": "Good standing in Riot titles (LoL, Valorant, TFT), positive behavior, regular streaming or educational guides.",
      "dealStructure": "League Partner Program (LPP) entry, free skin giveaways codes, developer co-marketing campaigns.",
      "pitchHelper": "Dear Riot Games Creator Relations,\n\nI am [Name], hosting competitive guides and streams for [Valorant/League of Legends] at [Link]. I would love to apply for the Riot partner initiatives to share custom content and giveaways with my community. Attached is my gaming portfolio.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "electronic-arts",
    "name": "Electronic Arts",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "ea_creatornetwork@ea.com",
    "contactForm": "https://www.ea.com/creator-network",
    "logo": "https://www.google.com/s2/favicons?domain=ea.com&sz=128",
    "dna": {
      "requirements": "Active posting about EA titles (EA FC, Apex Legends, The Sims, Battlefield), high production values.",
      "dealStructure": "EA Creator Network membership, early access playtest codes, exclusive creator events invite.",
      "pitchHelper": "Hello EA Creator Network Team,\n\nI am [Name], producing gaming reviews and guides for [Apex Legends / EA FC] at [Link]. I'm writing to apply for the EA Creator Network to cover upcoming game launches. Please see my metrics and setup attached.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "ubisoft",
    "name": "Ubisoft",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "ubisoftcreators@ubisoft.com",
    "contactForm": "https://www.ubisoft.com/",
    "logo": "https://www.google.com/s2/favicons?domain=ubisoft.com&sz=128",
    "dna": {
      "requirements": "Publishing content around Ubisoft titles (Rainbow Six Siege, Assassin's Creed), creative storytelling.",
      "dealStructure": "Ubisoft Creators Club entry, game review keys, promotional merchandising packages.",
      "pitchHelper": "Dear Ubisoft Creators Relations Team,\n\nI am [Name], hosting a gaming channel at [Link] focusing on Rainbow Six Siege. I would love to explore a partnership to secure review codes and promotions for Ubisoft's upcoming titles. Please see my media kit attached.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "wargaming",
    "name": "Wargaming",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Affiliate / Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@wargaming.net",
    "contactForm": "https://wargaming.com/en/news/wg-partner-program/",
    "logo": "https://www.google.com/s2/favicons?domain=wargaming.net&sz=128",
    "dna": {
      "requirements": "Active World of Tanks or World of Warships streams, placing invite codes in video descriptions.",
      "dealStructure": "Wargaming Partner Program benefits, custom player referral bonuses, free in-game premium time codes.",
      "pitchHelper": "Hi Wargaming Partnerships Team,\n\nMy name is [Name], streaming World of Tanks daily at [Link]. I would love to join the official Wargaming Partner Program to offer special invite links and gold bonuses to my community. Attached is my profile.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "sega",
    "name": "Sega",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sega_creators@sega.com",
    "contactForm": "https://www.sega.com/",
    "logo": "https://www.google.com/s2/favicons?domain=sega.com&sz=128",
    "dna": {
      "requirements": "Sonic the Hedgehog, Persona, or Total War gameplay reviews, high-engagement viewer communities.",
      "dealStructure": "Early game codes, review keys, and exclusive promotional merch kits.",
      "pitchHelper": "Dear Sega Creator Relations,\n\nI am [Name], a dedicated gaming YouTuber reviewing competitive and retro titles at [Link]. I would love to secure early review codes for Sega's upcoming launches. Attached is my channel media deck.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "bandai-namco",
    "name": "Bandai Namco",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Product Gifting",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "influencers@bandainamcoent.com",
    "contactForm": "https://www.bandainamcoent.com/",
    "logo": "https://www.google.com/s2/favicons?domain=bandainamcoent.com&sz=128",
    "dna": {
      "requirements": "Fighting games reviews (Tekken), anime gaming vlogs, or RPG (Elden Ring) guides.",
      "dealStructure": "Early access review codes, special gaming setup merchandise gifting, and event promotions.",
      "pitchHelper": "Dear Bandai Namco Partnerships,\n\nI am [Name], hosting Elden Ring and Tekken guides at [Link] with [Size] subscribers. I would love to apply for your creator program to cover upcoming anime and action title releases. Attached is my media kit.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "shopify",
    "name": "Shopify",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partners@shopify.com",
    "contactForm": "https://www.shopify.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=shopify.com&sz=128",
    "dna": {
      "requirements": "E-commerce developers, marketing agencies, content channels teaching business creation, or startups seeking setup tools.",
      "dealStructure": "E-commerce affiliate program (revenue split on store setup checkouts) + enterprise co-marketing budgets.",
      "pitchHelper": "Dear Shopify Partner Relations,\n\nI am [Name], hosting business guides and startup tutorials at [Link]. I would love to explore a B2B collaboration to feature Shopify as the default e-commerce backend in our upcoming store creation series. Attached is our audience demographics.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "figma",
    "name": "Figma",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "design-partners@figma.com",
    "contactForm": "https://www.figma.com/",
    "logo": "https://www.google.com/s2/favicons?domain=figma.com&sz=128",
    "dna": {
      "requirements": "UI/UX design agencies, product development hubs, coding bootcamps, or tech education events.",
      "dealStructure": "Free team licenses provisions, collaborative design template highlights, community education event sponsorships.",
      "pitchHelper": "Dear Figma Partner Relations,\n\nI run [Agency Name] ([Link]), a UI/UX design studio. We use Figma daily for all client deliverables and would love to explore a co-marketing collaboration or agency sponsor program. Let us know if we can share our project stats.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "mailchimp",
    "name": "Mailchimp",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "newsletter-sponsors@mailchimp.com",
    "contactForm": "https://mailchimp.com/",
    "logo": "https://www.google.com/s2/favicons?domain=mailchimp.com&sz=128",
    "dna": {
      "requirements": "B2B podcasts, business newsletter lists, tech startups blogs, or high-production marketing channels.",
      "dealStructure": "High flat-fee integrations per newsletter sponsor spot or dedicated video advertisement.",
      "pitchHelper": "Dear Mailchimp Sponsorship Team,\n\nMy name is [Name], and I publish [Newsletter/Podcast Name] ([Link]) reaching [Size] active B2B readers weekly. I would love to pitch a dedicated sponsor spot to feature Mailchimp's email marketing automations. Attached is our sponsor kit.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "vercel",
    "name": "Vercel",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partnerships@vercel.com",
    "contactForm": "https://vercel.com/contact/sales",
    "logo": "https://www.google.com/s2/favicons?domain=vercel.com&sz=128",
    "dna": {
      "requirements": "Next.js developers, coding bootcamps, frontend agencies, hackathon organizers, or tech startup accelerators.",
      "dealStructure": "Pro team hosting allocations, hackathon prizes sponsorship, Next.js template integrations.",
      "pitchHelper": "Dear Vercel Partnerships Team,\n\nI am organizing [Event/Hackathon Name] ([Link]) for developers. We would love to secure Vercel as a frontend hosting partner to provide free Pro tier access to our [Number] participants. Attached is our event pitch.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "printify",
    "name": "Printify",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partners@printify.com",
    "contactForm": "https://printify.com/",
    "logo": "https://www.google.com/s2/favicons?domain=printify.com&sz=128",
    "dna": {
      "requirements": "Clothing brands, merch creators, design influencers, or e-commerce education blogs.",
      "dealStructure": "Printify partner benefits, custom sample merchandise credits, revenue sharing affiliate payouts.",
      "pitchHelper": "Hi Printify Partnerships Team,\n\nI am [Name], running the design and apparel channel at [Link]. I am launching a custom apparel collection and would love to partner with Printify to feature your print-on-demand platform. Attached are my channel statistics.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "wix",
    "name": "Wix",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "affiliates@wix.com",
    "contactForm": "https://www.wix.com/about/affiliates",
    "logo": "https://www.google.com/s2/favicons?domain=wix.com&sz=128",
    "dna": {
      "requirements": "Design agencies, web developers, tech reviewers, lifestyle vlogs, or high-volume business guides.",
      "dealStructure": "High flat-fee sponsorships per video integration + up to $100 payout per premium user checkout.",
      "pitchHelper": "Dear Wix Partnerships,\n\nI run a web development review channel at [Link] with over [Size] views monthly. I would love to explore a video integration partnership to feature Wix Studio in our upcoming web agency comparison guide. Attached is my media kit.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "digitalocean",
    "name": "DigitalOcean",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@digitalocean.com",
    "contactForm": "https://www.digitalocean.com/community",
    "logo": "https://www.google.com/s2/favicons?domain=digitalocean.com&sz=128",
    "dna": {
      "requirements": "Software developers, cloud hosting tutorials, Linux/Server administration guides, or startup accelerators.",
      "dealStructure": "DigitalOcean cloud hosting credits (up to $500/month), community tutorial writer grants, Hacktoberfest event partnerships.",
      "pitchHelper": "Dear DigitalOcean Community Team,\n\nI am [Name], hosting a software deployment channel at [Link]. I am creating a multi-part server administration series and would love to secure cloud credits from DigitalOcean to host our testing environments. Attached is my profile.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "clickup",
    "name": "ClickUp",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@clickup.com",
    "contactForm": "https://clickup.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=clickup.com&sz=128",
    "dna": {
      "requirements": "Productivity consulting agencies, business software reviewers, startup project guides, or workspace decorators.",
      "dealStructure": "Flat-fee video integration sponsorships, clickup consultant certifications, custom referral payouts.",
      "pitchHelper": "Hello ClickUp Partnerships Team,\n\nI am a productivity consultant creating setup walkthroughs at [Link]. I recommend ClickUp to all our B2B clients for task management. I'd love to secure a sponsored integration for our upcoming tool comparison video. Attached is my kit.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "hubspot",
    "name": "HubSpot",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partners@hubspot.com",
    "contactForm": "https://www.hubspot.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=hubspot.com&sz=128",
    "dna": {
      "requirements": "Sales training programs, B2B digital marketing agencies, business consulting firms, or CRM review blogs.",
      "dealStructure": "HubSpot Solutions Partner certification, co-marketing campaign budgets, high recurring commission shares.",
      "pitchHelper": "Dear HubSpot Partner Relations,\n\nI run [Company Name] ([Link]), a digital marketing consultancy. We want to join the HubSpot Solutions Partner program to implement HubSpot's CRM solutions for our [Number] business clients. Let's discuss a collaboration. Attached is our overview.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "slack",
    "name": "Slack",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partnerships@slack.com",
    "contactForm": "https://slack.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=slack.com&sz=128",
    "dna": {
      "requirements": "Developer ecosystems, B2B collaboration blogs, remote work consultants, or hackathon event organizers.",
      "dealStructure": "Slack developer API feature spots, Slack Pro/Enterprise upgrades for events, community channel promo codes.",
      "pitchHelper": "Dear Slack Partnerships,\n\nI run a developer platform community at [Link]. We use Slack daily to coordinate our [Size] programmers. We'd love to explore an official partnership to highlight our API integrations on Slack's ecosystem. Attached is our project overview.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "printful",
    "name": "Printful",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partnerships@printful.com",
    "contactForm": "https://www.printful.com/",
    "logo": "https://www.google.com/s2/favicons?domain=printful.com&sz=128",
    "dna": {
      "requirements": "E-commerce platform builders, apparel design influencers, clothing store launch guides, or branding agencies.",
      "dealStructure": "Custom print-on-demand sample discounts, co-branded apparel drops, affiliate revenue commission dashboard.",
      "pitchHelper": "Dear Printful Team,\n\nI am [Name], a branding designer posting shop building tutorials at [Link]. I am launching a new e-commerce series and want to review and feature Printful as our direct print-on-demand backend. Attached is my media deck.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "savvy-games-group",
    "name": "Savvy Games Group",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@savvygamesgroup.com.sa",
    "contactForm": "https://savvygamesgroup.com.sa/",
    "logo": "",
    "dna": {
      "requirements": "Global gaming ecosystem developers, international esports events licensing, strategic B2B studio investments.",
      "dealStructure": "Sovereign wealth funding programs, B2B investment collaborations, infrastructure grants.",
      "pitchHelper": "Dear Savvy Games Group Partnerships,\n\nI am [Name], representing [Company/Project Name] ([Link]). We are developing a comprehensive gaming infrastructure platform and would love to pitch our project for B2B collaboration or investment under your gaming initiatives. Attached is our overview deck.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "stc",
    "name": "STC",
    "type": "brand",
    "category": "Tech",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@stc.com.sa",
    "contactForm": "https://www.stc.com.sa/",
    "logo": "https://www.google.com/s2/favicons?domain=stc.com.sa&sz=128",
    "dna": {
      "requirements": "Middle Eastern competitive events, local tech start-ups seeking cloud/connectivity support, regional tournaments.",
      "dealStructure": "Corporate sponsorship packages, high-speed telecom service barter provisions, digital gaming platform integrations.",
      "pitchHelper": "Dear STC Partnerships Team,\n\nI am [Name], organizing a regional gaming event in the GCC region ([Link]). We would love to secure STC as our official connectivity and telecom sponsor to support our [Number] participants. Attached is our event sponsorship proposal.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "etisalat",
    "name": "e& (Etisalat Group)",
    "type": "brand",
    "category": "Tech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@eand.com",
    "contactForm": "https://eand.com/",
    "logo": "https://www.google.com/s2/favicons?domain=eand.com&sz=128",
    "dna": {
      "requirements": "Tech incubation startups, Middle Eastern streaming networks, innovative mobile software apps.",
      "dealStructure": "B2B technology sponsorships, startup accelerator integrations, regional marketing placements.",
      "pitchHelper": "Dear e& Partnerships Team,\n\nI run [Startup Name] ([Link]), a mobile app focusing on gaming tools in the MENA region. We are looking to explore a B2B partnership to integrate with e&'s ecosystem and reach your massive customer base. Please see our overview deck attached.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "neom",
    "name": "NEOM",
    "type": "brand",
    "category": "Tech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partners@neom.com",
    "contactForm": "https://www.neom.com/",
    "logo": "https://www.google.com/s2/favicons?domain=neom.com&sz=128",
    "dna": {
      "requirements": "Innovative tech solutions, smart-city startup programs, high-end media production groups.",
      "dealStructure": "Sovereign project funding, NEOM media/gaming hub residency slots, collaborative pilot project budgets.",
      "pitchHelper": "Dear NEOM Partnerships Team,\n\nWe are [Company Name] ([Link]), developing clean smart-city gaming software solutions. We would love to explore piloting our project in NEOM's digital media ecosystem. Attached is our technical pitch and team resume.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "vox-cinemas",
    "name": "VOX Cinemas",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "voxpartnerships@maf.ae",
    "contactForm": "https://www.majidalfuttaim.com/",
    "logo": "https://www.google.com/s2/favicons?domain=majidalfuttaim.com&sz=128",
    "dna": {
      "requirements": "Middle Eastern gaming influencers, cinema-gaming tournament organizers, local entertainment vlogs.",
      "dealStructure": "Cinema gaming zone sponsorships, event hosting venue provisions, and local marketing support.",
      "pitchHelper": "Dear Majid Al Futtaim/VOX Cinemas Partnerships,\n\nI am [Name], a gaming event organizer at [Link] in Dubai. We want to host a local esports tournament and would love to partner with VOX Cinemas for event hosting and theater screen gameplay setups. Attached are our plans.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "adq",
    "name": "ADQ",
    "type": "brand",
    "category": "Tech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partners@adq.ae",
    "contactForm": "https://www.adq.ae/",
    "logo": "https://www.google.com/s2/favicons?domain=adq.ae&sz=128",
    "dna": {
      "requirements": "Abu Dhabi based or expanding startups, logistics tech innovations, corporate sustainability projects.",
      "dealStructure": "Corporate investment funding, startup co-development grants, government ecosystem onboarding.",
      "pitchHelper": "Dear ADQ Partnerships Team,\n\nI run [Company Name] ([Link]), a technology startup expanding into the GCC area. We want to explore a strategic B2B partnership to deploy our digital tracking solutions. Please find our business overview attached.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "miral",
    "name": "Miral",
    "type": "brand",
    "category": "Gaming",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@miral.ae",
    "contactForm": "https://miral.ae/",
    "logo": "https://www.google.com/s2/favicons?domain=miral.ae&sz=128",
    "dna": {
      "requirements": "Yas Island leisure promotion creators, major gaming festival planners, family-friendly B2B events.",
      "dealStructure": "Yas Island resort venue sponsorships, flat-fee promo campaign integrations.",
      "pitchHelper": "Dear Miral Partnerships,\n\nWe are [Event Name] ([Link]), planning an upcoming B2B tech and entertainment festival in Abu Dhabi. We'd love to partner with Miral to coordinate on-island activations and marketing support. Attached is our festival deck.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "aramco",
    "name": "Aramco",
    "type": "brand",
    "category": "Tech",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorships@aramco.com",
    "contactForm": "https://www.aramco.com/",
    "logo": "https://www.google.com/s2/favicons?domain=aramco.com&sz=128",
    "dna": {
      "requirements": "Formula 1 content creators, massive global esports organizations (EWC/Gamers8), STEM startup programs.",
      "dealStructure": "Premium global sponsorship contracts, STEM research funding slots, major event main partner listings.",
      "pitchHelper": "Dear Aramco Sponsorship Team,\n\nI represent [Organization Name] ([Link]), hosting competitive coding hackathons and engineering events. We would love to discuss a STEM sponsorship to secure Aramco as our main event partner. Attached is our program outline.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "snoonu",
    "name": "Snoonu",
    "type": "brand",
    "category": "Software/SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@snoonu.com",
    "contactForm": "https://snoonu.com/",
    "logo": "https://www.google.com/s2/favicons?domain=snoonu.com&sz=128",
    "dna": {
      "requirements": "Qatari digital startups, local delivery integrations, regional sports and gaming influencers.",
      "dealStructure": "Co-branded B2B marketing campaigns, local event sponsor packages, delivery integration referral slots.",
      "pitchHelper": "Hi Snoonu Partnerships Team,\n\nI run a Qatar-based gaming events channel at [Link]. We are hosting a local tournament and would love to secure Snoonu as our official delivery/food partner to feed our [Number] players. Attached are event details.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "red-sea-global",
    "name": "Red Sea Global",
    "type": "brand",
    "category": "Tech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@redseaglobal.com",
    "contactForm": "https://www.redseaglobal.com/",
    "logo": "https://www.google.com/s2/favicons?domain=redseaglobal.com&sz=128",
    "dna": {
      "requirements": "Sustainable tech startups, high-end travel filmmakers, cultural preservation projects.",
      "dealStructure": "Ecotourism project collaborations, tech research funding, premium brand video sponsorships.",
      "pitchHelper": "Dear Red Sea Global Partnerships,\n\nWe are [Creative Production Group] ([Link]), specializing in sustainability documentaries. We would love to pitch a video project highlighting the digital preservation of Red Sea marine life. Attached is our proposal.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "nike",
    "name": "Nike",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "media.relations@nike.com",
    "contactForm": "https://www.nike.com/",
    "logo": "https://www.google.com/s2/favicons?domain=nike.com&sz=128",
    "dna": {
      "requirements": "Athletes, sports teams, active lifestyle vloggers, and design partners who focus on high-performance athletic apparel.",
      "dealStructure": "Large flat-fee event sponsorships, custom apparel design drops, global athlete brand allocations.",
      "pitchHelper": "Dear Nike Partnership Relations,\n\nI am [Name] ([Link]), creating high-energy fitness and athletic design content. We want to pitch a custom collaborative apparel series representing our active community of [Size] members. Attached is our branding proposal.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "adidas",
    "name": "Adidas",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "adidaspartners@adidas-group.com",
    "contactForm": "https://www.adidas-group.com/",
    "logo": "https://www.google.com/s2/favicons?domain=adidas.com&sz=128",
    "dna": {
      "requirements": "International esports teams, high-profile music artists, competitive sports groups, or street-culture channels.",
      "dealStructure": "Esports jersey co-branding sponsorships, exclusive product drops, flat-fee brand placements.",
      "pitchHelper": "Dear Adidas Partnerships Team,\n\nI represent [Organization Name] ([Link]). We are looking to secure Adidas as our main apparel sponsor for the upcoming competitive season. We want to feature your logo on our official jerseys. Attached is our media kit.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "puma",
    "name": "Puma",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "pumapartner@puma.com",
    "contactForm": "https://about.puma.com/",
    "logo": "https://www.google.com/s2/favicons?domain=puma.com&sz=128",
    "dna": {
      "requirements": "Lifestyle creators, gaming lifestyle channels, local competitive leagues, or high-energy streetwear designers.",
      "dealStructure": "Co-branded streetwear allocations, flat-fee local event sponsorships, customized apparel items.",
      "pitchHelper": "Hi Puma Partnerships,\n\nI am [Name] ([Link]), running a lifestyle design channel. I would love to explore a B2B collaboration to design custom gaming sneakers or coordinate a product activation with Puma. Attached are my audience statistics.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "zara",
    "name": "Zara",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "press@inditex.com",
    "contactForm": "https://www.zara.com/",
    "logo": "https://www.google.com/s2/favicons?domain=zara.com&sz=128",
    "dna": {
      "requirements": "Eco-friendly design initiatives, high-profile fashion models, creative media agencies, or design platforms.",
      "dealStructure": "Custom capsule collection B2B sponsorships, sustainable fashion grants, and global PR packaging.",
      "pitchHelper": "Dear Zara PR Team,\n\nI run [Agency Name] ([Link]). We are designing a sustainable B2B fashion collection and would love to pitch Zara on a collaborative showcase partnership. Attached is our catalog and project scope.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "hm",
    "name": "H&M",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "mediarelations.us@hm.com",
    "contactForm": "https://hmgroup.com/",
    "logo": "https://www.google.com/s2/favicons?domain=hm.com&sz=128",
    "dna": {
      "requirements": "College campus micro-influencers, fashion vloggers, youth-culture digital groups, and startup design contests.",
      "dealStructure": "Monthly apparel shopping gift vouchers, local design challenge sponsorship, and affiliate campaign slots.",
      "pitchHelper": "Dear H&M Partnerships Team,\n\nI am [Name], hosting fashion styling guides at [Link]. I would love to join your college creator network or partner on an apparel review series. Attached are my channel analytics.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "patagonia",
    "name": "Patagonia",
    "type": "brand",
    "category": "Apparel",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "environmental.grants@patagonia.com",
    "contactForm": "https://www.patagonia.com/",
    "logo": "https://www.google.com/s2/favicons?domain=patagonia.com&sz=128",
    "dna": {
      "requirements": "Environmental startup organizations, outdoor filmmakers, travel guides, and green-business blogs.",
      "dealStructure": "Co-branded corporate apparel allocations, environmental preservation grants, and co-marketing campaigns.",
      "pitchHelper": "Dear Patagonia Environmental Team,\n\nI represent [Organization] ([Link]), coordinating local reforestation and eco-education projects. We want to pitch a partnership for co-branded volunteer outerwear or green-initiative funding. Attached are our plans.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "tesla",
    "name": "Tesla",
    "type": "brand",
    "category": "Automotive",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "press@tesla.com",
    "contactForm": "https://www.tesla.com/",
    "logo": "https://www.google.com/s2/favicons?domain=tesla.com&sz=128",
    "dna": {
      "requirements": "Tech-focused developers, smart-city engineers, hardware reviewers, and renewable energy startups.",
      "dealStructure": "Developer API pilot programs, collaborative research energy grants, high-end tech video placements.",
      "pitchHelper": "Dear Tesla Engineering Relations,\n\nI am [Name] ([Link]), hosting a smart-grid software development platform. We want to pitch a B2B integration to test Tesla API battery telemetry in our upcoming open-source pilot project. Attached is our technical proposal.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "bmw",
    "name": "BMW",
    "type": "brand",
    "category": "Automotive",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "esports-partnerships@bmw.com",
    "contactForm": "https://www.bmw.com/",
    "logo": "https://www.google.com/s2/favicons?domain=bmw.com&sz=128",
    "dna": {
      "requirements": "Tier-1 esports organizations, luxury lifestyle content networks, smart mobility research groups.",
      "dealStructure": "Long-term team sponsor contracts, co-branded marketing activations, luxury test-vehicle provisions.",
      "pitchHelper": "Dear BMW Sponsorship Team,\n\nI represent [Organization/Team] ([Link]). We are pitch-ready for a B2B collaboration with BMW to highlight automotive-gaming lifestyle synergy. Attached is our media kit detailing our [Size] active followers.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "mercedes-benz",
    "name": "Mercedes-Benz",
    "type": "brand",
    "category": "Automotive",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorships@mercedes-benz.com",
    "contactForm": "https://www.mercedes-benz.com/",
    "logo": "https://www.google.com/s2/favicons?domain=mercedes-benz.com&sz=128",
    "dna": {
      "requirements": "Global esports leagues, tech innovation conventions, high-end business networks.",
      "dealStructure": "Riot Games league main partner sponsorships, exclusive tech startup funding, flat-fee branding spots.",
      "pitchHelper": "Dear Mercedes-Benz Sponsorship Team,\n\nI am [Name], organizing the upcoming [Technology Convention/Event Name] ([Link]). We would love to secure Mercedes-Benz as our official premium automotive partner for on-site VIP transportation. Attached is our event proposal.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "toyota",
    "name": "Toyota",
    "type": "brand",
    "category": "Automotive",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "toyota.sponsorships@toyota.com",
    "contactForm": "https://www.toyota.com/",
    "logo": "https://www.google.com/s2/favicons?domain=toyota.com&sz=128",
    "dna": {
      "requirements": "Sports leagues, smart mobility innovators, hydrogen fuel-cell research hubs, local community builders.",
      "dealStructure": "Olympic/Paralympic community sponsorships, green energy research grants, and local dealer marketing funds.",
      "pitchHelper": "Dear Toyota Sponsorship Team,\n\nI am organizing a regional eco-mobility summit ([Link]) and would love to explore a B2B partnership to showcase Toyota's hydrogen fuel vehicle solutions. Attached is our project overview.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "ford",
    "name": "Ford",
    "type": "brand",
    "category": "Automotive",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "fordsponsorships@ford.com",
    "contactForm": "https://www.ford.com/",
    "logo": "https://www.google.com/s2/favicons?domain=ford.com&sz=128",
    "dna": {
      "requirements": "Engineering challenges, off-road and outdoor adventure projects, custom vehicle modifiers, or local sports.",
      "dealStructure": "Flat-fee video campaign integrations, promotional custom gear slots, and local event sponsorships.",
      "pitchHelper": "Dear Ford Sponsorship Team,\n\nI run an outdoor exploration channel at [Link] with over [Size] views. I would love to explore a B2B collaboration to feature the Ford Bronco in our upcoming wilderness expedition series. Attached is our proposal.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "red-bull",
    "name": "Red Bull",
    "type": "brand",
    "category": "Beverages",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "creator.partnerships@redbull.com",
    "contactForm": "https://www.redbull.com/",
    "logo": "https://www.google.com/s2/favicons?domain=redbull.com&sz=128",
    "dna": {
      "requirements": "Extreme athletes, global esports teams, energetic streamers, music producers, or high-octane creators.",
      "dealStructure": "Official Red Bull athlete sponsorship, premium event prize funding, flat-fee sponsorships.",
      "pitchHelper": "Dear Red Bull Sponsorship Team,\n\nI am [Name], a competitive [Sport/Game] player and streamer at [Link]. I would love to pitch a dedicated sponsorship to feature Red Bull on my streams and participate in your global events. Attached is my performance kit.\n\nKeep pushing limits,\n[Name]"
    }
  },
  {
    "id": "stripe",
    "name": "Stripe",
    "type": "brand",
    "category": "FinTech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partnerships@stripe.com",
    "contactForm": "https://stripe.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=stripe.com&sz=128",
    "dna": {
      "requirements": "E-commerce developers, SaaS builders, tech startup accelerators, or billing software platforms.",
      "dealStructure": "Stripe Partner Program integration badges, co-marketing campaign budgets, transaction volume discount codes.",
      "pitchHelper": "Dear Stripe Partner Relations,\n\nI run [Company Name] ([Link]), developing custom B2B billing software. We want to join the Stripe Partner Program to natively integrate Stripe Checkouts for our client base. Attached is our integration document.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "revolut",
    "name": "Revolut",
    "type": "brand",
    "category": "FinTech",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorships@revolut.com",
    "contactForm": "https://www.revolut.com/",
    "logo": "https://www.google.com/s2/favicons?domain=revolut.com&sz=128",
    "dna": {
      "requirements": "FinTech reviewers, digital lifestyle creators, business podcast hosts, or startup guide sites.",
      "dealStructure": "Flat-fee podcast integrations, custom user referral payouts (up to $50/sign-up), and lifestyle events.",
      "pitchHelper": "Dear Revolut Partnerships Team,\n\nMy name is [Name] ([Link]), hosting a podcast on digital banking and finance. I'd love to pitch a dedicated sponsor slot to feature Revolut Business accounts to our B2B audience of [Size] professionals. Attached is our rate sheet.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "wise",
    "name": "Wise",
    "type": "brand",
    "category": "FinTech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Any Size",
    "contactEmail": "partners@wise.com",
    "contactForm": "https://wise.com/partners",
    "logo": "https://www.google.com/s2/favicons?domain=wise.com&sz=128",
    "dna": {
      "requirements": "Freelance platform builders, international business tools, digital nomad blogs, or SaaS payroll systems.",
      "dealStructure": "Wise Platform API integration support, co-marketing campaign funding, custom cross-border transaction rates.",
      "pitchHelper": "Dear Wise Platform Team,\n\nI run a freelance marketplace platform ([Link]). We want to integrate the Wise Platform API to allow our global freelancers to withdraw funds securely. Attached is our API integration proposal.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "papara",
    "name": "Papara",
    "type": "brand",
    "category": "FinTech",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sponsorluk@papara.com",
    "contactForm": "https://www.papara.com/",
    "logo": "https://www.google.com/s2/favicons?domain=papara.com&sz=128",
    "dna": {
      "requirements": "Turkish esports organizations, competitive gaming influencers, digital lifestyle content creators, or tech review portals.",
      "dealStructure": "Turkish esports league sponsorships, flat-fee livestream integrations, co-branded Papara Card promotions.",
      "pitchHelper": "Papara Sponsorluk Departmanı Dikkatine,\n\nBen [İsim], [Yayın Linki] üzerinde gaming içerikleri üretiyorum. Papara'nın espor ve gençlik kültürünü destekleyen yapısına uyumlu ortak bir sponsorluk veya turnuva projesi gerçekleştirmek isterim. Sunum dosyamız ekte yer almaktadır.\n\nSaygılarımla,\n[İsim]"
    }
  },
  {
    "id": "coca-cola",
    "name": "Coca-Cola",
    "type": "brand",
    "category": "Beverages",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "global.sponsorships@coca-cola.com",
    "contactForm": "https://www.coca-cola.com/",
    "logo": "https://www.google.com/s2/favicons?domain=coca-cola.com&sz=128",
    "dna": {
      "requirements": "Global sports leagues, massive esports tournament broadcasters, international entertainment festivals.",
      "dealStructure": "Official beverage partner licenses, flat-fee festival sponsorships, global campaign placements.",
      "pitchHelper": "Dear Coca-Cola Partnerships,\n\nI represent [Organization Name] ([Link]), planning a major regional esports tournament in Europe. We'd love to secure Coca-Cola as our official beverage partner. Attached is our tournament prospectus.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "doritos",
    "name": "Doritos (PepsiCo)",
    "type": "brand",
    "category": "Beverages",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "pepsicosponsorships@pepsico.com",
    "contactForm": "https://www.pepsico.com/",
    "logo": "https://www.google.com/s2/favicons?domain=doritos.com&sz=128",
    "dna": {
      "requirements": "Competitive gaming streams, community tournament organizers, active lifestyle and snack content creators.",
      "dealStructure": "Livestream overlay sponsorships, custom gaming tournament prize pool backing, flat-fee campaigns.",
      "pitchHelper": "Dear PepsiCo/Doritos Sponsorship Team,\n\nI run an online competitive gaming league at [Link]. We are organizing our next season and want to pitch Doritos on a sponsored tournament series. Attached is our viewer demographic sheet.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "pepsico",
    "name": "PepsiCo",
    "type": "brand",
    "category": "Beverages",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "pepsicosponsorships@pepsico.com",
    "contactForm": "https://www.pepsico.com/",
    "logo": "https://www.google.com/s2/favicons?domain=pepsico.com&sz=128",
    "dna": {
      "requirements": "Global entertainment creators, stadium sports clubs, massive digital media festivals.",
      "dealStructure": "Flat-fee stadium partnerships, global marketing campaign integrations, direct event funding.",
      "pitchHelper": "Dear PepsiCo Partnership Team,\n\nI represent [Event Name] ([Link]), a digital media and tech festival reaching [Size] attendees. We would love to discuss a B2B branding partnership to feature PepsiCo's refreshments. Attached is our deck.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "getir",
    "name": "Getir",
    "type": "brand",
    "category": "Beverages",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorluk@getir.com",
    "contactForm": "https://getir.com/",
    "logo": "https://www.google.com/s2/favicons?domain=getir.com&sz=128",
    "dna": {
      "requirements": "Turkish sports clubs, local esports leagues, high-profile content creators, or delivery app integrations.",
      "dealStructure": "Esports league naming sponsorships, flat-fee digital media campaigns, user promo code deals.",
      "pitchHelper": "Getir Sponsorluk Ekibine Merhaba,\n\nBen [İsim], [Kanal Linki] üzerinde teknoloji ve yaşam tarzı içerikleri üretiyorum. Getir'in espor ve teknoloji alanındaki yenilikçi yapısını destekleyecek ortak bir video serisi veya sponsorluk planı teklif etmek isterim. Dosyamız ekte yer almaktadır.\n\nSaygılarımla,\n[İsim]"
    }
  },
  {
    "id": "turkish-airlines",
    "name": "Turkish Airlines",
    "type": "brand",
    "category": "Travel",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorship@thy.com",
    "contactForm": "https://www.turkishairlines.com/",
    "logo": "https://www.google.com/s2/favicons?domain=turkishairlines.com&sz=128",
    "dna": {
      "requirements": "Global sports federations, international tech conferences, travel documentary filmmakers, or B2B business summits.",
      "dealStructure": "Flight ticket barter provisions for event speakers, global sports team title sponsors, flat-fee brand spots.",
      "pitchHelper": "Dear Turkish Airlines Sponsorship Team,\n\nWe are organizing the [Conference Name] ([Link]), an international B2B tech summit in Istanbul. We would love to discuss a travel partnership to secure Turkish Airlines as our official carrier. Attached is our event proposal.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "airbnb",
    "name": "Airbnb",
    "type": "brand",
    "category": "Travel",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@airbnb.com",
    "contactForm": "https://www.airbnb.com/",
    "logo": "https://www.google.com/s2/favicons?domain=airbnb.com&sz=128",
    "dna": {
      "requirements": "Digital nomad blogs, travel lifestyle creators, local tourism startups, or environmental preservation initiatives.",
      "dealStructure": "Accommodation travel credits provisions, custom co-marketing branding drops, and local tourism grants.",
      "pitchHelper": "Dear Airbnb Partnerships Team,\n\nI run the travel and digital nomad guides channel at [Link] with over [Size] active viewers. I'm launching a new cross-country co-working series and would love to partner with Airbnb for accommodation hosting. Attached is my kit.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "booking",
    "name": "Booking.com",
    "type": "brand",
    "category": "Travel",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "sponsorships@booking.com",
    "contactForm": "https://www.booking.com/",
    "logo": "https://www.google.com/s2/favicons?domain=booking.com&sz=128",
    "dna": {
      "requirements": "International sports events, high-end travel review networks, global startup conventions.",
      "dealStructure": "Official hotel booking partner spots, global campaign flat-fee integrations, and travel affiliate commissions.",
      "pitchHelper": "Dear Booking.com Sponsorships,\n\nI represent [Organization Name] ([Link]), planning an upcoming international tech hackathon. We would love to explore a B2B sponsorship to feature Booking.com as our official accommodation partner. Attached is our event outline.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "sony",
    "name": "Sony",
    "type": "brand",
    "category": "Hardware",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "camera-partners@sony.com",
    "contactForm": "https://www.sony.com/",
    "logo": "https://www.google.com/s2/favicons?domain=sony.com&sz=128",
    "dna": {
      "requirements": "Photographers, filmmakers, tech reviewers, and digital media startup labs using Alpha camera systems.",
      "dealStructure": "Premium camera gear gifting, local camera exhibition sponsorships, and technical review collaborations.",
      "pitchHelper": "Dear Sony Alpha Partnerships,\n\nI run a filmmaking channel at [Link], producing technical tutorials. I would love to explore a B2B gear partnership to review and use the latest Sony Alpha series in our upcoming cinematography course. Attached is my channel media deck.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "cursor",
    "name": "Cursor",
    "type": "brand",
    "category": "AI",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@cursor.sh",
    "contactForm": "https://cursor.sh",
    "logo": "https://www.google.com/s2/favicons?domain=cursor.sh&sz=128",
    "dna": {
      "requirements": "Software engineers, tech influencers, and computer science creators publishing coding tutorials or AI development content.",
      "dealStructure": "Free team licenses for creators + performance-based affiliate commissions + flat-fee sponsorship for popular YouTube developer channels.",
      "pitchHelper": "Hi Cursor Partnerships Team,\n\nI run a developer channel at [Link] teaching software engineering. I have been using Cursor AI editor and love the DX. I would love to explore a partnership or affiliate campaign to introduce Cursor to my audience.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Focus on DX: Cursor values developer experience. Show a real coding flow or feature demo in your pitch.",
        "Highlight your developer audience: Give clear demographics of your viewers (e.g. % of professional developers vs students).",
        "Offer custom demos: Pitch a video concept showing Cursor's multi-file editing features on your project."
      ]
    }
  },
  {
    "id": "linear",
    "name": "Linear",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@linear.app",
    "contactForm": "https://linear.app",
    "logo": "https://www.google.com/s2/favicons?domain=linear.app&sz=128",
    "dna": {
      "requirements": "Tech startups, project managers, and product design creators sharing productivity and software cycle optimization tips.",
      "dealStructure": "Affiliate revenue share program + custom startup sponsor deals + workspace credits.",
      "pitchHelper": "Hi Linear Team,\n\nI am [Name] from [Startup Link]. We have been building our tool with Linear and want to feature your clean PM workflow in our upcoming founder journey series. We are looking for a B2B collaboration.\n\nBest,\n[Name]",
      "pitchTips": [
        "Emphasize design: Linear is obsessed with clean design and UI. Keep your outreach email structure pristine and elegant.",
        "Share developer workflow: Explain how you use Linear's issues and cycles in your actual day-to-day operations.",
        "Focus on productivity: Address how your partnership can help other startups optimize their product delivery speed."
      ]
    }
  },
  {
    "id": "supabase",
    "name": "Supabase",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@supabase.io",
    "contactForm": "https://supabase.com",
    "logo": "https://www.google.com/s2/favicons?domain=supabase.com&sz=128",
    "dna": {
      "requirements": "Full-stack developers, coding instructors, open-source maintainers, and tech hackathon organizers.",
      "dealStructure": "Free developer tier upgrades + sponsored hackathon prize pools + dedicated sponsorship for dev video tutorials.",
      "pitchHelper": "Hi Supabase Partnerships,\n\nI am organizing a hackathon at [Link] for [X] developers. We love open-source and would love to have Supabase as an official database sponsor. Attached are our partnership packages.\n\nBest,\n[Name]",
      "pitchTips": [
        "Highlight Open-Source: Supabase is the open-source Firebase alternative. Showcase your commitment to open-source.",
        "Target Hackathons: They love sponsoring local and global dev hackathons. Make your event parameters clear.",
        "Demo DB capabilities: If pitching content creation, propose a video focused on Postgres databases or real-time listeners."
      ]
    }
  },
  {
    "id": "vellum",
    "name": "Vellum",
    "type": "brand",
    "category": "AI",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@vellum.ai",
    "contactForm": "https://vellum.ai",
    "logo": "https://www.google.com/s2/favicons?domain=vellum.ai&sz=128",
    "dna": {
      "requirements": "LLM developers, AI engineers, product managers, and enterprise creators focusing on prompt engineering and model evaluations.",
      "dealStructure": "Enterprise sandbox access + high-value referral commissions + co-marketing integrations.",
      "pitchHelper": "Hi Vellum Team,\n\nI run an AI consulting firm/channel at [Link] and teach prompt engineering. We want to demonstrate Vellum's evaluation system to our clients/viewers. Let's discuss a partnership.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on LLM Ops: Show your expertise in LLM operations, prompt deployment, and evaluations.",
        "Pitch to AI Builders: Vellum caters to builders scaling AI in production. Your audience metrics should align with developers.",
        "Suggest a case study: Offer to write an article or video outlining how Vellum saved you testing hours."
      ]
    }
  },
  {
    "id": "replicate",
    "name": "Replicate",
    "type": "brand",
    "category": "AI",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "pricing@replicate.com",
    "contactForm": "https://replicate.com",
    "logo": "https://www.google.com/s2/favicons?domain=replicate.com&sz=128",
    "dna": {
      "requirements": "AI developers, generative art creators, hackers, and open-source contributors using machine learning models.",
      "dealStructure": "GPU credits for active creators + sponsorships for open-source model deployment demonstrations.",
      "pitchHelper": "Hi Replicate Team,\n\nI am building an open-source AI project at [Link] and want to utilize your serverless GPU API to host [Model Name]. We are seeking developer credits to run our public beta.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Mention specific models: State which open-source models (like Llama, Stable Diffusion) you plan to host on Replicate.",
        "Provide open-source link: Always include your GitHub repository link to prove it's a real developer project.",
        "Keep it highly technical: Replicate is run by and for engineers; bypass marketing fluff and focus on technical architecture."
      ]
    }
  },
  {
    "id": "huggingface",
    "name": "Hugging Face",
    "type": "brand",
    "category": "AI",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@huggingface.co",
    "contactForm": "https://huggingface.co",
    "logo": "https://www.google.com/s2/favicons?domain=huggingface.co&sz=128",
    "dna": {
      "requirements": "Machine learning researchers, AI application developers, and data science community leaders.",
      "dealStructure": "Hugging Face Spaces hosting credits + sponsored dataset creation partnerships + community event backing.",
      "pitchHelper": "Dear Hugging Face Community Team,\n\nWe are launching a data science hackathon at [Link] and would love to host our models on Hugging Face Spaces. We want to explore an official platform partnership.\n\nSincerely,\n[Name]",
      "pitchTips": [
        "Highlight community: Hugging Face prioritizes open community science. Emphasize how your project helps the developer community.",
        "Showcase your Space: Share a link to a demo Space you've already created on Hugging Face.",
        "Propose a dataset: They value high-quality open-source datasets; mention if you are releasing one."
      ]
    }
  },
  {
    "id": "sentry",
    "name": "Sentry",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@sentry.io",
    "contactForm": "https://sentry.io",
    "logo": "https://www.google.com/s2/favicons?domain=sentry.io&sz=128",
    "dna": {
      "requirements": "Software engineering creators, DevOps influencers, and tech podcast hosts discussing error tracking and application performance monitoring (APM).",
      "dealStructure": "Monthly flat-fee sponsorships + free developer enterprise credits + developer merchandise gifting.",
      "pitchHelper": "Hi Sentry Partnerships,\n\nI host the tech podcast [Podcast Link] focusing on backend engineering. I would love to explore a sponsorship to feature Sentry's error tracking during our segment. Our podcast receives [X] downloads per episode.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on debug stories: Sentry likes humor and practical debugging stories. Propose a fun way to showcase fixing a bug using Sentry.",
        "Provide audience tech stack: Mention what frameworks (e.g. React, Next.js, Django) your audience uses most.",
        "Target podcasts: They are highly active in developer podcast sponsorships."
      ]
    }
  },
  {
    "id": "posthog",
    "name": "PostHog",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@posthog.com",
    "contactForm": "https://posthog.com",
    "logo": "https://www.google.com/s2/favicons?domain=posthog.com&sz=128",
    "dna": {
      "requirements": "Product-led growth (PLG) advocates, SaaS founders, product managers, and analytics content creators.",
      "dealStructure": "PostHog scale tier credits + product analytics integration sponsorships + affiliate revenue share.",
      "pitchHelper": "Hi PostHog Team,\n\nI am [Name] from [Company Link]. We are publishing our product-led growth metrics and want to feature PostHog as our main analytics tool. We'd love to discuss a B2B collaboration.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Match their tone: PostHog has a very humorous, informal, developer-friendly brand voice (hedgehogs, memes). Keep your pitch casual.",
        "Focus on PLG: Show how you use feature flags, session recordings, or product funnels.",
        "Ask for credits: They have generous startup programs; pitching for credits is highly converting."
      ]
    }
  },
  {
    "id": "loom",
    "name": "Loom",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Affiliate / Referral",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "press@loom.com",
    "contactForm": "https://www.loom.com",
    "logo": "https://www.google.com/s2/favicons?domain=loom.com&sz=128",
    "dna": {
      "requirements": "Remote work advocates, productivity vloggers, design agencies, and sales coaches.",
      "dealStructure": "Affiliate commission link + free Loom Business licenses for creators + occasional co-marketing features.",
      "pitchHelper": "Hi Loom Team,\n\nI am [Name], and I publish remote productivity tutorials at [Link]. I use Loom to record all my design feedbacks. I would love to explore a partnership to recommend Loom to my audience.\n\nBest,\n[Name]",
      "pitchTips": [
        "Pitch with a Loom: Send your pitch email accompanied by a 1-minute Loom video link instead of just text!",
        "Show remote workflows: Emphasize how your project uses asynchronous video communication.",
        "Highlight onboarding: Propose showing Loom as a tool for team onboarding or sales pitches."
      ]
    }
  },
  {
    "id": "slack",
    "name": "Slack",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partner@slack.com",
    "contactForm": "https://slack.com",
    "logo": "https://www.google.com/s2/favicons?domain=slack.com&sz=128",
    "dna": {
      "requirements": "Enterprise productivity consultants, workspace optimization creators, and developer community managers.",
      "dealStructure": "Co-marketing campaigns + integration launch support + corporate ecosystem partnerships.",
      "pitchHelper": "Dear Slack Partnerships,\n\nWe have built a Slack integration [Link] that improves remote team standups. We would love to discuss a B2B co-marketing partnership to launch on the Slack App Directory.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Build an integration: Slack prioritizes partners that expand their App Directory ecosystem.",
        "Focus on security: If you are B2B, highlight how your integration keeps corporate data secure.",
        "Showcase community scale: Mention how many active workspaces already use your Slack application."
      ]
    }
  },
  {
    "id": "figma",
    "name": "Figma",
    "type": "brand",
    "category": "Design",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@figma.com",
    "contactForm": "https://figma.com",
    "logo": "https://www.google.com/s2/favicons?domain=figma.com&sz=128",
    "dna": {
      "requirements": "UI/UX designers, product managers, front-end developers, and design community organizers.",
      "dealStructure": "Figma Community plugin sponsorships + design hackathon prizes + educational license sponsorships.",
      "pitchHelper": "Hi Figma Community Team,\n\nI run a UI/UX education channel at [Link] and have built a new design plugin for Figma. I would love to explore a community partnership to feature it on Figma Community.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Figma Community presence: Make sure you have public design files or plugins uploaded to Figma Community.",
        "Target education: Figma loves supporting design bootcamps, university clubs, and student hackathons.",
        "Design quality: Ensure your pitch deck, website, and portfolio are visually stunning."
      ]
    }
  },
  {
    "id": "miro",
    "name": "Miro",
    "type": "brand",
    "category": "Design",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@miro.com",
    "contactForm": "https://miro.com",
    "logo": "https://www.google.com/s2/favicons?domain=miro.com&sz=128",
    "dna": {
      "requirements": "Agile coaches, product managers, workshop hosts, and diagram/system architects.",
      "dealStructure": "Miroverse template sponsorships + enterprise tool licensing + integration marketing support.",
      "pitchHelper": "Hi Miro Team,\n\nI have developed an agile sprint template in Miro called [Name] and want to list it on Miroverse. We'd love to explore a partnership to highlight this to your users.\n\nBest,\n[Name]",
      "pitchTips": [
        "Pitch for Miroverse: Submit a high-quality whiteboard template to Miroverse before pitching partnerships.",
        "Focus on collaboration: Emphasize how your project uses Miro to align cross-functional teams.",
        "Suggest a workshop: Propose hosting a joint webinar demonstrating Miro for B2B planning."
      ]
    }
  },
  {
    "id": "brex",
    "name": "Brex",
    "type": "brand",
    "category": "Fintech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@brex.com",
    "contactForm": "https://brex.com",
    "logo": "https://www.google.com/s2/favicons?domain=brex.com&sz=128",
    "dna": {
      "requirements": "Startup founders, accelerators, incubators, venture capital portfolios, and tech event organizers.",
      "dealStructure": "High-value referral commissions ($250+ per startup sign-up) + co-branded startup events + portfolio discount perks.",
      "pitchHelper": "Hi Brex Partnerships,\n\nI run an accelerator program for startups at [Link]. We want to add Brex corporate cards as a core financial perk for our cohort startups. Let's discuss a B2B partnership.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on VC/Accelerators: Brex loves partnering with communities that host high-growth founders.",
        "Show startup volume: Mention the exact number of startups in your current cohort or portfolio.",
        "Position as a financial tool: Highlight how you help startups structure their corporate card expenses."
      ]
    }
  },
  {
    "id": "ramp",
    "name": "Ramp",
    "type": "brand",
    "category": "Fintech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@ramp.com",
    "contactForm": "https://ramp.com",
    "logo": "https://www.google.com/s2/favicons?domain=ramp.com&sz=128",
    "dna": {
      "requirements": "Finance operations creators, corporate accountants, startup coaches, and SMB advisors.",
      "dealStructure": "High-ticket referral program + co-marketing blog integrations + startup credit programs.",
      "pitchHelper": "Hi Ramp Team,\n\nI run a financial advisory community for SMB founders at [Link]. We want to introduce Ramp's automated expense card software to our network. Let's discuss a B2B partner deal.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Focus on cost-saving: Ramp's primary marketing angle is saving companies money. Pitch how you help startups cut burn rates.",
        "Audience validation: Validate that your audience consists of SMB owners or CFOs.",
        "Mention accounting software: Show familiarity with QuickBooks, NetSuite, or Xero integrations."
      ]
    }
  },
  {
    "id": "mercury",
    "name": "Mercury",
    "type": "brand",
    "category": "Fintech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@mercury.com",
    "contactForm": "https://mercury.com",
    "logo": "https://www.google.com/s2/favicons?domain=mercury.com&sz=128",
    "dna": {
      "requirements": "Tech startups seeking corporate banking, VC-backed companies, incubators, and founder communities.",
      "dealStructure": "Mercury startup credit perks + community event sponsorships + customized banking integration deals.",
      "pitchHelper": "Hi Mercury Team,\n\nI run [Startup Community Link], connecting 500+ tech founders. We want to partner with Mercury to offer corporate banking setups to our community members. Let's discuss a partnership.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on Delaware C-Corps: Mercury prioritizes Delaware C-Corp startups raising VC capital. Emphasize if your network fits this.",
        "Highlight startup ecosystem: Show your role in the startup ecosystem (e.g. demo days, angel networks).",
        "Keep it highly professional: Financial banking requires strict compliance; ensure your pitch presents a verified business structure."
      ]
    }
  },
  {
    "id": "deel",
    "name": "Deel",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@deel.com",
    "contactForm": "https://deel.com",
    "logo": "https://www.google.com/s2/favicons?domain=deel.com&sz=128",
    "dna": {
      "requirements": "Remote recruitment creators, global hiring advisors, legal compliance podcasts, and startup HR managers.",
      "dealStructure": "Affiliate commissions + sponsored international expansion articles + global HR consulting partnerships.",
      "pitchHelper": "Hi Deel Partnerships,\n\nI host a weekly remote business vlog at [Link]. We are running a series on hiring developers in Emerging Europe and want to feature Deel as our legal compliance partner. Let's discuss a deal.\n\nBest,\n[Name]",
      "pitchTips": [
        "Highlight global payroll: Deel is focused on international EOR (Employer of Record) and contractor setups.",
        "Target HR managers: Verify that your readers/viewers are decision-makers or hiring managers.",
        "Suggest remote compliance topic: Pitch a content topic around avoiding compliance risks in global contracting."
      ]
    }
  },
  {
    "id": "gusto",
    "name": "Gusto",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@gusto.com",
    "contactForm": "https://gusto.com",
    "logo": "https://www.google.com/s2/favicons?domain=gusto.com&sz=128",
    "dna": {
      "requirements": "SMB leaders, payroll managers, accountants, and HR software comparison channels.",
      "dealStructure": "Revenue sharing on payroll onboarding + co-branded payroll guides + referral incentives.",
      "pitchHelper": "Hi Gusto Partnerships,\n\nI manage an SMB business consultation site at [Link]. We are writing a comparison guide on U.S. payroll software and want to feature Gusto. Let's discuss a partnership.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on US SMBs: Gusto's primary market is small-to-medium businesses in the United States.",
        "Highlight benefits setup: Mention if your audience is looking to set up health insurance, 401(k), or HR perks.",
        "Suggest comparison: They convert well on payroll software comparison reviews."
      ]
    }
  },
  {
    "id": "webflow",
    "name": "Webflow",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@webflow.com",
    "contactForm": "https://webflow.com",
    "logo": "https://www.google.com/s2/favicons?domain=webflow.com&sz=128",
    "dna": {
      "requirements": "No-code developers, design agencies, web design educators, and startup product teams.",
      "dealStructure": "Webflow Affiliate program (50% commission for 1 year) + certified partner program + design contest sponsorships.",
      "pitchHelper": "Hi Webflow Team,\n\nI run a web design agency at [Link] and teach no-code on YouTube. I would love to explore a partnership to run a sponsored design hackathon for my community.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Show your Webflow sites: Link to visually complex Webflow sites you have personally designed or launched.",
        "Target no-code: Focus your pitch around no-code development speed and the Webflow CMS capabilities.",
        "Propose video tutorials: Webflow values high-quality CSS/HTML tutorials built inside their designer interface."
      ]
    }
  },
  {
    "id": "framer",
    "name": "Framer",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@framer.com",
    "contactForm": "https://framer.com",
    "logo": "https://www.google.com/s2/favicons?domain=framer.com&sz=128",
    "dna": {
      "requirements": "UI designers, product managers, Figma creators, and interactive web designers.",
      "dealStructure": "Framer Partner commissions (50% affiliate share) + plugin launch support + designer community sponsorships.",
      "pitchHelper": "Hi Framer Team,\n\nI run a Figma-to-web design channel at [Link] and have created a series showing how to build interactive portfolios in Framer. I would love to explore a creator partnership.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on speed: Framer's killer feature is rapid site publishing. Propose tutorials showing how to publish Framer sites in minutes.",
        "Demonstrate Figma import: Highlight Figma-to-Framer importer capabilities in your pitch.",
        "Share template listings: Create Framer templates to list on their official template marketplace."
      ]
    }
  },
  {
    "id": "fly-io",
    "name": "Fly.io",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "support@fly.io",
    "contactForm": "https://fly.io",
    "logo": "https://www.google.com/s2/favicons?domain=fly.io&sz=128",
    "dna": {
      "requirements": "Systems developers, Elixir/Phoenix advocates, Docker deployments, and serverless hosting creators.",
      "dealStructure": "Fly.io infrastructure hosting credits + developer meetup sponsorship + technical documentation partnerships.",
      "pitchHelper": "Hi Fly.io Team,\n\nI run an open-source development community at [Link]. We are hosting a dev bootcamp and want to use Fly.io for deploying our containerized database apps. We are seeking hosting credits.\n\nBest,\n[Name]",
      "pitchTips": [
        "Show database focus: Fly.io has a strong focus on distributed PostgreSQL. Suggest a postgres-related project deployment.",
        "Elixir / Phoenix match: They love the Elixir community; mention if your app uses Phoenix framework.",
        "Highlight Docker: Fly.io deploys via Docker containers; mention container deployment in your pitch."
      ]
    }
  },
  {
    "id": "railway",
    "name": "Railway",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@railway.app",
    "contactForm": "https://railway.app",
    "logo": "https://www.google.com/s2/favicons?domain=railway.app&sz=128",
    "dna": {
      "requirements": "Full-stack indie hackers, Next.js/Node developers, dev vloggers, and open-source project managers.",
      "dealStructure": "Railway developer credits + template creation sponsorships + co-branded template repository support.",
      "pitchHelper": "Hi Railway Team,\n\nI build developer templates at [Link] and want to create a one-click deployment template for Railway. I would love to explore a partnership to highlight this to your users.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Build a template: Create a one-click Railway deploy template before pitching partnerships.",
        "Focus on indie hackers: Railway is highly popular among solo developers and indie hackers. Match this audience description.",
        "Suggest a quick-start guide: Propose a video or blog showing a zero-config setup."
      ]
    }
  },
  {
    "id": "render",
    "name": "Render",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@render.com",
    "contactForm": "https://render.com",
    "logo": "https://www.google.com/s2/favicons?domain=render.com&sz=128",
    "dna": {
      "requirements": "Web app developers, hosting reviewers, static site builders, and web service operators.",
      "dealStructure": "Render infrastructure credits + technical dev blog sponsorships + event backing.",
      "pitchHelper": "Hi Render Team,\n\nI operate a web hosting review site at [Link]. We are writing a detailed guide on deploying Node.js apps and want to showcase Render as the top choice. Let's discuss hosting credit sponsorships.\n\nBest,\n[Name]",
      "pitchTips": [
        "Show Heroku migration: Render is highly focused on Heroku-to-Render migrations. Propose a tutorial showing this migration.",
        "Focus on Web Services: Emphasize Web Services, Cron Jobs, and background workers hosting capabilities.",
        "State technical stack: State the database and backend tech stack of your project."
      ]
    }
  },
  {
    "id": "retool",
    "name": "Retool",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@retool.com",
    "contactForm": "https://retool.com",
    "logo": "https://www.google.com/s2/favicons?domain=retool.com&sz=128",
    "dna": {
      "requirements": "Internal tool developers, data engineers, operations managers, and database administrators.",
      "dealStructure": "Retool Startup credits ($25k in free credits) + co-marketing partner case studies + referral bonuses.",
      "pitchHelper": "Hi Retool Startup Team,\n\nI represent [Startup Name] at [Link]. We are building our internal admin dashboards and database control panels using Retool. We would love to join your startup discount program.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on internal tooling: Retool is used for admin panels. Describe the specific database (SQL, MongoDB) you are connecting.",
        "VC portfolio match: If you are VC-backed, mention your investor to unlock high-value Retool credits.",
        "Offer to write a case study: Retool loves customer success stories outlining operational efficiency gains."
      ]
    }
  },
  {
    "id": "zapier",
    "name": "Zapier",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@zapier.com",
    "contactForm": "https://zapier.com",
    "logo": "https://www.google.com/s2/favicons?domain=zapier.com&sz=128",
    "dna": {
      "requirements": "No-code experts, workflow automation consultants, SaaS integration builders, and productivity creators.",
      "dealStructure": "Integration partner listing + Zapier Developer platform support + co-marketing blog integrations.",
      "pitchHelper": "Hi Zapier Developer Team,\n\nWe have built a B2B SaaS tool at [Link] and want to integrate it with Zapier to support 5000+ app integrations. Let's discuss an official partner integration.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Integrate first: Build and publish a public Zapier integration for your app before pitching B2B deals.",
        "Focus on automation: Emphasize how many manual hours your integration saves for users.",
        "Suggest automation tutorial: Propose a video showing a multi-step Zapier integration workflow."
      ]
    }
  },
  {
    "id": "make",
    "name": "Make.com",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@make.com",
    "contactForm": "https://make.com",
    "logo": "https://www.google.com/s2/favicons?domain=make.com&sz=128",
    "dna": {
      "requirements": "Visual workflow designers, advanced automation creators, and integration developers.",
      "dealStructure": "Make.com Partner commissions + template marketplace placements + co-marketing webinars.",
      "pitchHelper": "Hi Make Partnerships Team,\n\nI run an automation consultancy at [Link]. We build complex visual workflows for enterprise clients. We'd love to discuss joining your partner program.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on visual flow: Make's key USP is visual drag-and-drop scenarios. Propose showing complex visual pipelines.",
        "Build templates: Showcase custom Make templates you've built.",
        "Mention API integrations: Show technical understanding of Webhooks, JSON parsing, and REST APIs."
      ]
    }
  },
  {
    "id": "hubspot",
    "name": "HubSpot",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@hubspot.com",
    "contactForm": "https://hubspot.com",
    "logo": "https://www.google.com/s2/favicons?domain=hubspot.com&sz=128",
    "dna": {
      "requirements": "Sales coaches, marketing agencies, CRM consultants, and SaaS software reviewers.",
      "dealStructure": "HubSpot for Startups discounts + agency partner program commission + co-branded marketing integrations.",
      "pitchHelper": "Hi HubSpot Team,\n\nI run a digital marketing consultancy at [Link] and want to guide our startup clients on using HubSpot CRM for inbound marketing. Let's discuss a partner deal.\n\nBest,\n[Name]",
      "pitchTips": [
        "Target startups: HubSpot has a massive focus on 'HubSpot for Startups' programs.",
        "Highlight sales pipeline: Focus your pitch on sales pipeline tracking, inbound marketing, or customer service ticketing.",
        "Show agency certification: HubSpot values certified HubSpot Academy developers and agencies."
      ]
    }
  },
  {
    "id": "intercom",
    "name": "Intercom",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@intercom.io",
    "contactForm": "https://intercom.com",
    "logo": "https://www.google.com/s2/favicons?domain=intercom.com&sz=128",
    "dna": {
      "requirements": "Customer support creators, SaaS founders, AI support agents advocates, and help desk consultants.",
      "dealStructure": "Intercom for Startups program credits (90% off for 1 year) + app store listing support + co-marketing features.",
      "pitchHelper": "Hi Intercom Startup Team,\n\nWe are building a new SaaS platform [Link] and want to use Intercom's Fin AI Agent for automated customer chat. We are seeking startup program credits.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Focus on Fin AI: Intercom is heavily promoting their Fin AI support agent. Pitching how you implement AI chat will get attention.",
        "Startup validation: Validate that you are an early-stage startup under $1M in funding.",
        "App Store listing: Propose building an app for the Intercom App Store to integrate your service."
      ]
    }
  },
  {
    "id": "clerk",
    "name": "Clerk",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@clerk.dev",
    "contactForm": "https://clerk.com",
    "logo": "https://www.google.com/s2/favicons?domain=clerk.com&sz=128",
    "dna": {
      "requirements": "Authentication developers, Next.js/React tutorials creators, and full-stack software engineers.",
      "dealStructure": "Free Clerk Pro tier credits for developer portfolios + sponsored Next.js hackathons + tech blog partnerships.",
      "pitchHelper": "Hi Clerk Team,\n\nI build React/Next.js developer tutorials at [Link] and want to create a video showing Clerk authentication integration. We are seeking developer tier sponsorships.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on Next.js: Clerk is the developer favorite for React and Next.js authentication. Propose Next.js tutorials.",
        "Show auth setup: Highlight user management, webhooks, or multi-tenant (organizations) auth features.",
        "State developer metrics: Mention your audience size and how many are active react/next developers."
      ]
    }
  },
  {
    "id": "resend",
    "name": "Resend",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@resend.com",
    "contactForm": "https://resend.com",
    "logo": "https://www.google.com/s2/favicons?domain=resend.com&sz=128",
    "dna": {
      "requirements": "Developers building SaaS products, transactional email tutorial creators, React Email users, and serverless logs advocates.",
      "dealStructure": "Resend API email sending credits + sponsored React Email projects + dev newsletter ad slots.",
      "pitchHelper": "Hi Resend Team,\n\nI run a SaaS product at [Link]. We are implementing transactional onboarding emails using React Email and want to use Resend API. Let's discuss developer credits.\n\nBest,\n[Name]",
      "pitchTips": [
        "Mention React Email: Resend is the creator of React Email. Propose showing React Email component design.",
        "Focus on email dev: Highlight transactional emails (receipts, logins, notifications) rather than bulk marketing mail.",
        "Clean coding style: Resend values minimalist design and code. Keep your pitch email incredibly clean and text-focused."
      ]
    }
  },
  {
    "id": "loops",
    "name": "Loops",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@loops.so",
    "contactForm": "https://loops.so",
    "logo": "https://www.google.com/s2/favicons?domain=loops.so&sz=128",
    "dna": {
      "requirements": "SaaS builders, marketing automation creators, indie developers, and newsletter writers.",
      "dealStructure": "Loops campaign credits + SaaS marketing guide collaborations + referral perks.",
      "pitchHelper": "Hi Loops Team,\n\nWe have launched our SaaS beta at [Link] and want to design our product trigger emails in Loops. We would love to explore a developer credit deal.\n\nBest regards,\n[Name]",
      "pitchTips": [
        "Focus on SaaS: Loops is strictly built for SaaS (software-as-a-service) companies. Bypass other niches.",
        "Show email triggers: Pitch how you trigger emails based on user signup or app activity.",
        "Highlight ease-of-use: Talk about how Loops replaces complex legacy email marketing tools."
      ]
    }
  },
  {
    "id": "dub-co",
    "name": "Dub.co",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@dub.co",
    "contactForm": "https://dub.co",
    "logo": "https://www.google.com/s2/favicons?domain=dub.co&sz=128",
    "dna": {
      "requirements": "Link sharing advocates, social media marketers, analytics creators, and developer tools review channels.",
      "dealStructure": "Dub Pro credits + custom domain redirect sponsorships + link analytics co-marketing.",
      "pitchHelper": "Hi Dub Team,\n\nI run a tech community at [Link]. We share hundreds of resource links monthly and want to manage our redirects using Dub Pro for deep analytics. Let's discuss a partner deal.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on analytics: Dub values detailed redirection analytics, geo-targeting, and link QR code creation. Propose showing these analytics.",
        "Mention open-source: Dub is open-source; highlight your open-source community focus.",
        "Showcase link volume: Mention how many links you share and average monthly link click metrics."
      ]
    }
  },
  {
    "id": "axiom",
    "name": "Axiom",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Product Gifting",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@axiom.co",
    "contactForm": "https://axiom.co",
    "logo": "https://www.google.com/s2/favicons?domain=axiom.co&sz=128",
    "dna": {
      "requirements": "Systems architects, serverless cloud hosting logs reviewers, Vercel integration builders, and security engineers.",
      "dealStructure": "Axiom logging database credits + serverless log dashboard tutorials sponsorships + dev event backing.",
      "pitchHelper": "Hi Axiom Team,\n\nI write backend development tutorials at [Link]. We are publishing a guide on Vercel serverless functions error logging and want to feature Axiom as the best choice. Let's discuss logging credits.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on Serverless logging: Axiom is highly popular for serverless logging. Propose a tutorial with Vercel or NetSuite logging integrations.",
        "Show query syntax: Mention showing Axiom's APL (Axiom Processing Language) logs querying capabilities.",
        "Highlight data scale: If pitching database credits, state the volume of logs/events your project generates daily."
      ]
    }
  },
  {
    "id": "esl-gaming",
    "name": "ESL Gaming",
    "type": "brand",
    "category": "Events & Tournaments",
    "sponsorType": "Flat Fee / Brand Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@eslgaming.com",
    "contactForm": "https://www.eslgaming.com/",
    "logo": "https://www.google.com/s2/favicons?domain=eslgaming.com&sz=128",
    "dna": {
      "requirements": "Professional CS2/Dota2 casting, community tournament organizing, or esports analyst profiles.",
      "dealStructure": "Official community caster license, server hosting allocations, flat-fee sponsorships.",
      "pitchHelper": "Dear ESL Partnerships Team,\n\nI am [Name], an esports broadcaster and community organizer at [Link]. I would love to collaborate under your community casting licenses for upcoming CS2 events. Please find my broadcast statistics attached.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "blast",
    "name": "BLAST",
    "type": "brand",
    "category": "Events & Tournaments",
    "sponsorType": "Flat Fee / Brand Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@blast.tv",
    "contactForm": "https://blast.tv/",
    "logo": "https://www.google.com/s2/favicons?domain=blast.tv&sz=128",
    "dna": {
      "requirements": "High-quality FPS casting (CS2, Rainbow Six), professional stream layout overlays, esports commentary.",
      "dealStructure": "BLAST Premier co-streaming rights, official broadcast feature sponsorships.",
      "pitchHelper": "Dear BLAST Partnerships,\n\nMy name is [Name], broadcasting competitive shooter matches at [Link]. I am a huge follower of BLAST Premier tournaments and would love to request official co-streaming licensing. Attached are my channel demographics.\n\nBest regards,\n[Name]"
    }
  },
  {
    "id": "faceit",
    "name": "FACEIT",
    "type": "brand",
    "category": "Events & Tournaments",
    "sponsorType": "Affiliate / Brand Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "organizers@faceit.com",
    "contactForm": "https://www.faceit.com/",
    "logo": "https://www.google.com/s2/favicons?domain=faceit.com&sz=128",
    "dna": {
      "requirements": "Organizing local hubs/leagues, hosting regular competitive lobbies, active community following.",
      "dealStructure": "FACEIT Points allocation (for user rewards), custom organizer subscription splits, server provisions.",
      "pitchHelper": "Hi FACEIT Organizers Team,\n\nI am [Name], hosting a competitive CS2/Valorant community at [Link]. We would love to set up an official FACEIT Hub to run weekly tournaments. Please find our community player stats attached.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "qiddiya",
    "name": "Qiddiya",
    "type": "brand",
    "category": "Events & Tournaments",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@qiddiya.com",
    "contactForm": "https://qiddiya.com/",
    "logo": "https://www.google.com/s2/favicons?domain=qiddiya.com&sz=128",
    "dna": {
      "requirements": "Tier-1 gaming event organizers, global gaming broadcast networks, premium lifestyle branding partnerships.",
      "dealStructure": "Multi-million dollar event sponsorships, long-term team partnership funding, city-activation campaigns.",
      "pitchHelper": "Dear Qiddiya Partnerships Team,\n\nI am representing [Organization/Project] ([Link]). We admire Qiddiya's vision to build the world's premier gaming and entertainment capital. We would love to explore a B2B partnership for event coverage or sponsorships. Attached is our portfolio.\n\nWarm regards,\n[Name]"
    }
  },
  {
    "id": "riyadh-season",
    "name": "Riyadh Season",
    "type": "brand",
    "category": "Events & Tournaments",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@riyadhseason.com",
    "contactForm": "https://riyadhseason.com/",
    "logo": "https://www.google.com/s2/favicons?domain=riyadhseason.com&sz=128",
    "dna": {
      "requirements": "International sports cast networks, global gaming event organizers, major entertainment collaborations.",
      "dealStructure": "Official festival partner licenses, event space provisions, large flat-fee sponsor spots.",
      "pitchHelper": "Dear Riyadh Season Management,\n\nI represent [Organization Name] ([Link]), a global gaming festival caster. We would love to explore a B2B partnership to cast and cover key events during the upcoming Riyadh Season. Attached is our event history and viewer metrics.\n\nSincerely,\n[Name]"
    }
  },
  {
    "id": "cloudflare",
    "name": "Cloudflare",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@cloudflare.com",
    "contactForm": "https://www.cloudflare.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cloudflare.com",
    "dna": {
      "requirements": "Focus on technical content (security, performance, network, serverless), audience interested in web infrastructure/development/operations, clear alignment with Cloudflare's mission (building a better internet).",
      "dealStructure": "Flat fee for podcast/newsletter spots, sponsored video content, event sponsorship packages (booth, speaking slot, branding). Could include product credits for technical content.",
      "pitchHelper": "Subject: Collaboration Opportunity: [Your Channel/Podcast Name] x Cloudflare\n\nDear Cloudflare Partnerships Team,\n\nMy name is [Your Name] and I run [Your Channel/Podcast Name], a [brief description of your content, e.g., weekly podcast on web development and infrastructure]. My audience of [X] developers and tech enthusiasts is keenly interested in topics like web performance, security, and scalable infrastructure – all areas where Cloudflare excels.\n\nI've personally been a long-time user of Cloudflare's services, appreciating [mention a specific Cloudflare product/feature you like]. I believe my platform offers a unique opportunity to connect Cloudflare with a highly engaged audience looking for cutting-edge solutions.\n\nI propose a [mention type of collaboration, e.g., sponsored segment, dedicated video, newsletter feature] where we can highlight Cloudflare's value proposition, particularly [mention a specific Cloudflare product or initiative]. I'm confident this partnership would drive significant awareness and engagement within the developer community.\n\nYou can find more about my work here: [Link to your channel/podcast/portfolio]\nAnd my media kit here: [Link to your media kit, if available]\n\nLooking forward to discussing how we can create impactful content together.\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Use a subject line that immediately signals relevance to their developer/tech focus, e.g., 'DevOps Podcast x Cloudflare: CDN & Security Deep Dive.'",
        "Emphasize how your content directly relates to Cloudflare's core offerings (security, performance, edge computing) and target audience, rather than just general tech.",
        "If you've worked with other dev tools or infrastructure companies, briefly mention it to demonstrate your experience and audience's receptiveness to such products."
      ]
    }
  },
  {
    "id": "monday-com",
    "name": "monday.com",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@monday.com",
    "contactForm": "https://monday.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=monday.com",
    "dna": {
      "requirements": "Content focused on productivity, project management, team collaboration, business growth, remote work. Audience typically small to medium businesses, startups, entrepreneurs, or teams within larger organizations. Content should be professional and solution-oriented.",
      "dealStructure": "Flat fee for sponsored video integrations, podcast ad reads, dedicated reviews, or placements in business-focused newsletters. Could involve a free premium account for content creation.",
      "pitchHelper": "Subject: Empowering Productivity: [Your Platform Name] x monday.com Sponsorship\n\nDear monday.com Partnership Team,\n\nMy name is [Your Name], and I create content focused on [Your Niche, e.g., boosting small business productivity, optimizing remote work, project management best practices] for an engaged audience of [X] [Audience Type, e.g., entrepreneurs, team leads, freelancers].\n\nI've been impressed by monday.com's versatile Work OS and its ability to transform how teams manage projects and collaborate. Many in my community consistently seek robust solutions for [mention a specific pain point monday.com solves, e.g., streamlining workflows, tracking progress, improving communication].\n\nI believe a sponsored integration on [Your Platform, e.g., my YouTube channel, podcast, newsletter] would be a perfect fit to showcase monday.com's features, particularly [mention a specific feature, e.g., custom dashboards, automations, integrations], to an audience actively looking for tools to enhance their work.\n\nHere's a link to my work and media kit for your review: [Link to your portfolio/media kit]\n\nI'm excited about the possibility of collaborating to help more teams become efficient with monday.com.\n\nSincerely,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Frame your pitch around how monday.com helps businesses and teams, not just individuals. Emphasize ROI or efficiency gains.",
        "Mention specific monday.com features or use cases (e.g., CRM, marketing planning, software development) that resonate with your content and audience.",
        "Ensure your email is highly professional, concise, and error-free, reflecting the corporate nature of monday.com's target market."
      ]
    }
  },
  {
    "id": "algolia",
    "name": "Algolia",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@algolia.com",
    "contactForm": "https://www.algolia.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=algolia.com",
    "dna": {
      "requirements": "Highly technical audience (developers, engineers), content focused on search, discovery, e-commerce, front-end development, API integration, data, and user experience. Authentic enthusiasm for Algolia's technology.",
      "dealStructure": "Flat fee for sponsored technical tutorials, code-along videos, podcast segments discussing search architecture, newsletter features, hackathon sponsorships (API credits, prizes).",
      "pitchHelper": "Subject: Dev Content Collaboration: [Your Dev Platform] x Algolia Search & Discovery\n\nDear Algolia Community Team,\n\nMy name is [Your Name], and I run [Your Dev Platform Name], a [brief description, e.g., YouTube channel focused on front-end development and API integration, or a popular dev newsletter]. My audience of [X] active developers and engineers is always looking for robust, scalable solutions to enhance user experience.\n\nI've been a keen admirer of Algolia's powerful search and discovery API, particularly its speed and flexibility, which truly elevates user experience. I recently [mention how you've used or admired Algolia, e.g., experimented with building a search feature, saw it implemented on a favorite site].\n\nI see a fantastic opportunity to create highly engaging technical content around Algolia's capabilities, such as [propose specific content, e.g., a tutorial on integrating Algolia with a modern web framework, a deep dive into its instant search features]. This would directly resonate with my audience's interests in building high-performance applications.\n\nYou can view my recent work and audience demographics here: [Link to your channel/newsletter/portfolio]\n\nI'm excited to explore how we can bring Algolia's innovative solutions to more developers through [Your Platform].\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Show, don't just tell, that you understand their product. Mention specific Algolia features or use cases in your pitch.",
        "Emphasize how your content will provide tangible value (e.g., code examples, best practices, performance tips) to developers using or considering Algolia.",
        "Instead of a vague sponsorship, suggest specific tutorial ideas, code reviews, or architectural discussions involving Algolia."
      ]
    }
  },
  {
    "id": "cockroach-labs",
    "name": "Cockroach Labs",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@cockroachlabs.com",
    "contactForm": "https://www.cockroachlabs.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cockroachlabs.com",
    "dna": {
      "requirements": "Deeply technical audience (database administrators, software engineers, DevOps), content focused on distributed databases, SQL, cloud-native architecture, data scalability, resilience. Content should be informative, problem-solving, and demonstrate practical application.",
      "dealStructure": "Flat fee for sponsored technical articles, video tutorials (e.g., setting up a cluster, migration guides), podcast interviews with their engineers, hackathon sponsorships (free credits for CockroachDB Cloud, prizes).",
      "pitchHelper": "Subject: Distributed Database Content: [Your Channel Name] x CockroachDB Collaboration\n\nDear Cockroach Labs Community Team,\n\nMy name is [Your Name], and I run [Your Channel/Platform Name], a [description, e.g., blog and YouTube channel dedicated to cloud-native development and database architecture]. My audience of [X] engineers and database professionals regularly seeks insights into scalable, resilient data solutions.\n\nI've been particularly impressed by CockroachDB's geo-distributed capabilities and its strong focus on consistency and resilience, which addresses critical challenges many developers face today. I've personally [mention specific interaction, e.g., followed your releases, experimented with a local cluster].\n\nI believe a sponsored collaboration would be highly valuable, allowing me to create in-depth content around topics like [suggest specific content ideas, e.g., \"building a globally distributed application with CockroachDB,\" \"comparing SQL features in CockroachDB vs. traditional databases,\" \"operationalizing CockroachDB in Kubernetes\"]. This would directly engage my audience with a powerful, modern database solution.\n\nYou can find examples of my technical content and audience data here: [Link to your portfolio/media kit]\n\nI'm eager to discuss how we can partner to educate and empower more developers with CockroachDB.\n\nSincerely,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Open by demonstrating genuine familiarity and appreciation for CockroachDB's unique value proposition (e.g., 'SQL compatibility with global scale' or 'ACID transactions for distributed systems').",
        "Instead of a generic 'review,' suggest a concrete technical project, tutorial, or deep dive that showcases a particular CockroachDB feature relevant to a developer's workflow.",
        "Clearly state that your audience consists of active developers, engineers, or DBAs who are directly involved in technical decision-making and implementation."
      ]
    }
  },
  {
    "id": "hashicorp",
    "name": "HashiCorp",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "community@hashicorp.com",
    "contactForm": "https://www.hashicorp.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=hashicorp.com",
    "dna": {
      "requirements": "Highly technical audience (DevOps, SRE, infrastructure engineers, developers), content focused on infrastructure as code (Terraform), secrets management (Vault), service mesh (Consul), etc. Strong focus on practical application and best practices in enterprise environments.",
      "dealStructure": "Flat fee for sponsored technical deep-dives, whitepapers (if a blog), video tutorials, podcast interviews with their engineers or product leads, event sponsorships.",
      "pitchHelper": "Subject: Infrastructure Automation Content: [Your Platform] x HashiCorp Collaboration\n\nDear HashiCorp Community Team,\n\nMy name is [Your Name], and I manage [Your Platform Name], a [description, e.g., leading blog/podcast focused on DevOps practices and cloud infrastructure automation]. My audience of [X] DevOps engineers, SREs, and architects regularly seeks expert insights and practical guides on managing modern infrastructure.\n\nHashiCorp's tools, particularly [mention a specific tool like Terraform, Vault, or Consul], are foundational to the modern infrastructure landscape, and I've been a long-time admirer and user of their innovative approach to infrastructure as code and security.\n\nI see a significant opportunity to collaborate on creating high-value content that educates my audience on [propose specific content, e.g., \"advanced Terraform patterns for multi-cloud deployments,\" \"integrating Vault for secrets management in CI/CD pipelines,\" \"implementing service mesh with Consul\"]. This would resonate deeply with professionals looking to optimize their cloud operations.\n\nYou can review my audience demographics and previous technical content here: [Link to your portfolio/media kit]\n\nI'm excited by the prospect of bringing HashiCorp's powerful solutions to a broader technical audience through a meaningful partnership.\n\nSincerely,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "HashiCorp's tools are often used in enterprise environments. Highlight how your content caters to or can inform professionals in such settings.",
        "Demonstrate deep product knowledge by mentioning specific tools (Terraform, Vault, Consul, Nomad) and their relevance to your content idea.",
        "Frame your proposed content around solving common infrastructure challenges (e.g., 'solving multi-cloud complexity with Terraform,' 'enhancing security with Vault') rather than just product reviews."
      ]
    }
  },
  {
    "id": "datadog",
    "name": "Datadog",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "press@datadoghq.com",
    "contactForm": "https://www.datadoghq.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=datadoghq.com",
    "dna": {
      "requirements": "Reach to developers, DevOps, SREs; high-quality, technical content; alignment with monitoring, security, observability topics; strong engagement metrics.",
      "dealStructure": "Flat payout for podcast ads, newsletter sponsorships, conference booths; potential for co-marketing and content collaboration.",
      "pitchHelper": "Subject: Collaboration Opportunity: [Your Podcast/Newsletter Name] x Datadog\n\nDear Datadog Team,\n\nMy name is [Your Name] and I host/publish [Your Podcast/Newsletter Name], reaching [Your Audience Size] engaged [developers/DevOps engineers/SREs] who are deeply invested in [relevant tech topics like observability, cloud infrastructure, performance monitoring].\n\nI've been a long-time admirer of Datadog's comprehensive monitoring and analytics platform, and I believe my audience would greatly benefit from understanding how Datadog can enhance their workflows and system reliability.\n\nI'd like to explore a potential sponsorship where we could feature Datadog through [e.g., dedicated ad reads, sponsored segments, a deep-dive article]. We consistently see strong engagement with [mention a metric, e.g., 5-star reviews, high open rates, specific episode downloads].\n\nWould you be open to a brief chat to discuss how we could introduce Datadog to our highly relevant audience? I've attached our media kit for your review.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Frame the subject line to highlight the value to Datadog's specific target (developers, SREs), e.g., 'Reach 50k DevOps Professionals: [Your Brand] x Datadog.'",
        "Clearly state your technical audience alignment and how your content directly relates to observability, monitoring, or cloud infrastructure in the first two sentences to pass relevance filters.",
        "Include a concise, direct link to your media kit or a prominent piece of content relevant to their audience early in the email, proving expertise and audience quality without clutter."
      ]
    }
  },
  {
    "id": "netlify",
    "name": "Netlify",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@netlify.com",
    "contactForm": "https://www.netlify.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=netlify.com",
    "dna": {
      "requirements": "Focus on front-end development, Jamstack, modern web technologies; active developer community engagement; high-quality tutorials, demos, or technical discussions.",
      "dealStructure": "Flat payout for podcast/newsletter ads, free Netlify credits/accounts, co-promotion, event sponsorships, potential for affiliate revenue.",
      "pitchHelper": "Subject: Empowering Web Devs: Partnership with [Your Name/Brand] & Netlify\n\nHi Netlify Team,\n\nI'm [Your Name], a [developer/content creator/podcast host] focused on [front-end development/Jamstack/modern web technologies]. My platform, [Your Website/Podcast/Newsletter Name], reaches [Your Audience Size] active web developers and designers who are always looking for efficient ways to build and deploy.\n\nNetlify's platform is a cornerstone for modern web development, and I frequently recommend it to my audience. I believe a partnership could be incredibly valuable, allowing us to showcase Netlify's benefits through [e.g., a dedicated tutorial, a sponsored segment on the podcast, a featured spot in my newsletter].\n\nWe have a strong track record of engaging our audience with relevant tools and technologies, as seen by [mention a specific metric like subscriber growth, engagement rate, or project success stories].\n\nWould you be interested in exploring how we can collaborate to reach more developers passionate about building on the modern web? I’ve attached our audience demographics and collaboration options.\n\nBest regards,\n[Your Name]\n[Your Link]",
      "pitchTips": [
        "Emphasize keywords like 'Jamstack,' 'front-end,' 'modern web dev' in your subject line and opening to align with Netlify's core messaging.",
        "Provide a clear example of existing content where you've organically discussed or used Netlify (or similar tools) to demonstrate genuine audience fit.",
        "Suggest a specific, low-commitment initial collaboration idea (e.g., a single newsletter mention or a quick review) rather than a large, complex campaign, making it easier for them to say 'yes' to a test."
      ]
    }
  },
  {
    "id": "calendly",
    "name": "Calendly",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Affiliate / Referral",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@calendly.com",
    "contactForm": "https://calendly.com/affiliates",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=calendly.com",
    "dna": {
      "requirements": "Audience of professionals, entrepreneurs, sales teams, small businesses; focus on productivity, business growth, remote work; clear demonstration of Calendly's value proposition.",
      "dealStructure": "Affiliate commissions on sign-ups/subscriptions, flat fee for sponsored content (podcasts, videos, newsletters), co-marketing opportunities.",
      "pitchHelper": "Subject: Boost Productivity for [Your Audience Niche] with Calendly x [Your Brand]\n\nHello Calendly Team,\n\nMy name is [Your Name], and I create content for [Your Audience Niche, e.g., entrepreneurs, remote teams, sales professionals] through my [Podcast/Newsletter/Blog Name] which reaches [Your Audience Size] engaged subscribers/listeners. My focus is on [mention relevant topics like productivity, business efficiency, streamlined workflows].\n\nI've personally found Calendly indispensable for managing my scheduling, and I believe my audience would greatly benefit from its simplicity and power. I'd love to explore a partnership to highlight how Calendly can transform their scheduling process.\n\nWe could collaborate on [e.g., a sponsored review, an integrated ad segment, a dedicated article on efficient meeting booking]. Our audience consistently responds well to tools that offer clear ROI for their business.\n\nAre you currently seeking new content creators to partner with, especially those reaching [Your Audience Niche]? I've attached our media kit with audience insights and engagement statistics for your review.\n\nLooking forward to hearing from you.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Directly mention 'productivity,' 'scheduling,' or 'time management' in the subject line to immediately signal relevance to Calendly's core offering.",
        "Briefly share a personal anecdote about how you use Calendly and how it solves a problem for you, making the pitch more authentic and less like generic spam.",
        "Suggest focusing on a specific use case that resonates with their target market (e.g., 'streamlining sales calls,' 'easy client bookings') rather than a general product promotion."
      ]
    }
  },
  {
    "id": "twilio",
    "name": "Twilio",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "pr@twilio.com",
    "contactForm": "https://www.twilio.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=twilio.com",
    "dna": {
      "requirements": "Highly technical audience (developers, engineers), focus on communications APIs, cloud infrastructure, specific use cases (SMS, voice, video, email); high-quality technical content (tutorials, code examples, project builds).",
      "dealStructure": "Flat payout for technical podcast ads, blog sponsorships, hackathon prizes/sponsorships, free API credits for community projects.",
      "pitchHelper": "Subject: Integrating Twilio into [Your Platform/Content Focus] for [Your Audience]\n\nDear Twilio Developer Relations Team,\n\nMy name is [Your Name], and I'm a [developer/educator/content creator] specializing in [relevant tech stack/area, e.g., web development with Python, building scalable applications]. My platform, [Your Blog/YouTube Channel/Podcast], reaches [Your Audience Size] engaged developers who are actively building and integrating powerful APIs into their projects.\n\nTwilio's APIs are fundamental to modern communication infrastructure, and I frequently see my audience seeking robust solutions for [mention specific Twilio use case, e.g., SMS notifications, in-app chat, programmable voice]. I believe a collaboration would be highly valuable, allowing us to demonstrate Twilio's capabilities through [e.g., a practical coding tutorial, a series on building communication features, a sponsored discussion on its impact].\n\nWe have a proven ability to deliver high-quality, technical content that resonates deeply with our developer audience, resulting in [mention a metric, e.g., high tutorial completion rates, active community discussions].\n\nWould you be interested in exploring a partnership to showcase Twilio to our dedicated developer community? I've attached a link to our past work and audience demographics.\n\nBest regards,\n[Your Name]\n[Your Website/GitHub/Social Link]",
      "pitchTips": [
        "Use technical jargon (e.g., 'programmable APIs,' 'communications infrastructure,' 'event-driven architectures') in the subject and opening to signal you're speaking the language of their developer audience.",
        "Pitch a specific, technical project idea involving Twilio (e.g., 'building a serverless SMS bot,' 'integrating Twilio Video into a React app') to show you understand their product deeply.",
        "Include a link to your GitHub profile or a relevant technical article you've written, establishing your credibility as a developer/technical creator."
      ]
    }
  },
  {
    "id": "plaid",
    "name": "Plaid",
    "type": "brand",
    "category": "Fintech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "press@plaid.com",
    "contactForm": "https://plaid.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=plaid.com",
    "dna": {
      "requirements": "Audience interested in fintech, financial APIs, personal finance apps, banking technology; high-quality content that educates or demonstrates practical applications of financial data/APIs; strong ethical and professional standards.",
      "dealStructure": "Flat payout for sponsored articles/podcasts, event sponsorships, co-marketing efforts, potential for API access for specific developer projects.",
      "pitchHelper": "Subject: Exploring Fintech Innovation: Plaid x [Your Podcast/Newsletter Name]\n\nDear Plaid Partnerships Team,\n\nMy name is [Your Name], and I host/publish [Your Podcast/Newsletter Name], a platform dedicated to [fintech innovation/developer insights into financial APIs/personal finance technology]. We reach [Your Audience Size] highly engaged [developers, fintech founders, financial professionals] who are keenly interested in the future of finance and the tools powering it.\n\nPlaid's role in democratizing financial data access is truly transformative, and I believe my audience would greatly benefit from understanding how your APIs are enabling new financial products and services.\n\nI'd like to propose a potential collaboration where we could feature Plaid through [e.g., a deep-dive interview with a Plaid expert, a sponsored segment discussing API integration, an article on building a fintech product with Plaid]. Our content consistently achieves [mention a relevant metric, e.g., high retention rates, strong engagement on financial topics].\n\nWould you be open to a brief discussion to explore how we could educate and inspire our audience about Plaid's impact? Our media kit, including audience demographics, is available for your review.\n\nSincerely,\n[Your Name]\n[Your Website/LinkedIn Profile]",
      "pitchTips": [
        "Use 'Fintech,' 'financial APIs,' or 'open banking' in the subject line to immediately categorize your pitch for a company like Plaid.",
        "Clearly articulate your understanding of Plaid's specific value proposition (e.g., 'securely connecting bank accounts,' 'powering financial apps') early in the email to demonstrate domain knowledge.",
        "Suggest interviewing one of their engineers or product managers rather than just a flat ad, as this indicates a deeper content play that aligns with their thought leadership goals."
      ]
    }
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@mongodb.com",
    "contactForm": "https://www.mongodb.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=mongodb.com",
    "dna": {
      "requirements": "Focus on active developers; content related to data, databases, backend development, cloud-native apps; engagement with developer communities; workshops, tutorials, code-focused content; authenticity.",
      "dealStructure": "Flat fee for content/event sponsorship, free MongoDB Atlas credits for hackathons/workshops, access to MongoDB experts for content collaboration, co-marketing opportunities.",
      "pitchHelper": "Subject: Partnership Opportunity: Engaging Your Developer Community with [Your Name/Brand] & MongoDB\n\nDear MongoDB Developer Relations Team,\n\nMy name is [Your Name] and I'm a [Your Role/Creator Type, e.g., developer advocate, content creator, podcast host] focused on [Your Niche, e.g., backend development, cloud infrastructure, data-driven applications]. I've been a long-time admirer and user of MongoDB, particularly [mention a specific MongoDB product/feature, e.g., Atlas, Realm, Aggregation Framework].\n\nI'm reaching out because I believe there's a strong synergy between [Your Brand/Platform]'s engaged audience of [Audience Size, e.g., X thousand developers, X thousand podcast listeners] and MongoDB's mission to empower developers. I specialize in creating [Content Type, e.g., in-depth tutorials, practical workshops, engaging podcast discussions] that resonate with [describe your audience, e.g., developers looking to build scalable applications, data engineers exploring modern database solutions].\n\nI envision a collaboration where we could [Propose a specific idea, e.g., develop a series of video tutorials on building a serverless app with MongoDB Atlas, host a live coding workshop on MongoDB fundamentals, dedicate a podcast episode to a MongoDB expert discussing a relevant topic]. My content consistently drives [mention metrics, e.g., high engagement rates, significant organic reach, positive feedback on practical application].\n\nWould you be open to a brief call next week to discuss how we could bring valuable, practical MongoDB content to my audience? I've attached a media kit/link to my work for your review.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Be specific about MongoDB products: Mentioning specific features like Atlas, Realm, or the aggregation pipeline in your subject or opening shows you're a genuine user and not a generic pitch.",
        "Highlight developer-centric metrics: Instead of just follower count, emphasize engagement rates, workshop attendance, code downloads, or active community participation to resonate with their developer relations team.",
        "Propose a concrete, practical content idea: A vague 'sponsorship' request is less effective than suggesting a specific tutorial series, hackathon challenge, or workshop topic that clearly benefits their developer community."
      ]
    }
  },
  {
    "id": "postman",
    "name": "Postman",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@postman.com",
    "contactForm": "https://www.postman.com/contact-us/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=postman.com",
    "dna": {
      "requirements": "Focus on API development, testing, collaboration, API lifecycle. Content should be practical, educational, and demonstrate Postman's value. Engagement with developers, testers, and engineering teams.",
      "dealStructure": "Flat fee for content sponsorship, free Postman Team licenses for events, speaker slots at Postman events, co-promotion, access to Postman experts.",
      "pitchHelper": "Subject: Elevating API Development: Collaboration Idea with [Your Name/Brand] & Postman\n\nDear Postman Community/Partnerships Team,\n\nMy name is [Your Name] and I'm a [Your Role/Creator Type, e.g., API enthusiast, software engineer, tech educator] with a focus on [Your Niche, e.g., efficient API workflows, microservices testing, backend development]. As an avid user of Postman for [mention specific use case, e.g., streamlining my API testing, documenting my projects, collaborating with my team], I deeply appreciate how your platform empowers developers.\n\nI'm reaching out to propose a collaboration that I believe would greatly benefit Postman's community and my engaged audience of [Audience Size, e.g., X thousand developers, X thousand subscribers]. My content platform, [Your Brand/Platform], specializes in [Content Type, e.g., practical API tutorials, live coding sessions, deep dives into developer tools], which consistently garners [mention metrics, e.g., high viewership, strong interaction, positive feedback on Postman-related content].\n\nI envision creating [Propose a specific idea, e.g., a series on advanced Postman features for API automation, a workshop demonstrating API mocking with Postman, an interview with a Postman expert on industry trends]. My goal is to deliver highly valuable content that showcases Postman's capabilities in a tangible, inspiring way.\n\nWould you be open to a brief discussion to explore how we can collaboratively create impactful content for the API development community? My media kit/portfolio is available at [Link].\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Focus on API use cases: Clearly articulate how your content demonstrates Postman's practical applications for API design, development, testing, or documentation, rather than just a general tech review.",
        "Showcase existing Postman familiarity: Mentioning how you currently use Postman, or linking to previous content where you've featured it, establishes credibility and genuine interest.",
        "Propose specific, actionable content: Instead of asking for general sponsorship, suggest a clear tutorial, project, or event idea that directly aligns with Postman's product features and developer advocacy goals."
      ]
    }
  },
  {
    "id": "gitlab",
    "name": "GitLab",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partners@gitlab.com",
    "contactForm": "https://about.gitlab.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=about.gitlab.com",
    "dna": {
      "requirements": "Focus on DevOps, Git, CI/CD, security, collaboration. Content should appeal to developers and operations professionals. Emphasis on open-source values and community engagement. Practical demonstrations of GitLab features.",
      "dealStructure": "Flat fee for content sponsorship, GitLab Ultimate licenses for open-source projects or events, co-marketing, speaking opportunities at GitLab events.",
      "pitchHelper": "Subject: DevOps & Open Source Collaboration: [Your Brand] x GitLab Partnership Idea\n\nDear GitLab Community/Partnerships Team,\n\nMy name is [Your Name] and I'm a [Your Role/Creator Type, e.g., DevOps advocate, software architect, tech content creator] passionate about [Your Niche, e.g., streamlining CI/CD pipelines, secure software development, open-source contributions]. As a dedicated user of GitLab for [mention specific use case, e.g., managing my projects, automating deployments, fostering team collaboration], I deeply value its comprehensive DevOps platform.\n\nI'm reaching out to propose a partnership that I believe would resonate strongly with GitLab's values and my engaged audience of [Audience Size, e.g., X thousand DevOps engineers, X thousand developers]. My platform, [Your Brand/Platform], focuses on creating [Content Type, e.g., in-depth CI/CD tutorials, practical guides on GitLab features, discussions on modern DevOps practices] that consistently achieve [mention metrics, e.g., high engagement, significant organic reach, positive feedback from practitioners].\n\nI envision a collaboration where we could [Propose a specific idea, e.g., develop a series demonstrating advanced GitLab CI/CD pipelines, host a workshop on GitLab security features, feature a GitLab expert on my podcast to discuss the future of DevOps]. My aim is to deliver high-quality, practical content that highlights GitLab's end-to-end capabilities and empowers the developer community.\n\nWould you be available for a brief call next week to explore this potential collaboration further? You can find examples of my work at [Link to portfolio/media kit].\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize DevOps and Open Source alignment: Clearly state how your content or community aligns with GitLab's core focus on the full DevOps lifecycle and their commitment to open-source principles.",
        "Showcase practical GitLab expertise: Instead of general tech content, demonstrate your ability to create hands-on tutorials or discussions that specifically leverage GitLab features like CI/CD, GitOps, or security scanning.",
        "Reference their 'all-remote' culture (subtly): Mentioning an appreciation for their transparency or community-driven approach can subtly signal you've done your homework and understand their company culture."
      ]
    }
  },
  {
    "id": "airtable",
    "name": "Airtable",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@airtable.com",
    "contactForm": "https://www.airtable.com/partners/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=airtable.com",
    "dna": {
      "requirements": "Focus on productivity, workflow automation, no-code/low-code solutions, data organization. Content should be practical, showing how Airtable solves real-world problems for businesses or individuals. Engagement with diverse audiences (SMBs, non-profits, creative agencies, tech teams).",
      "dealStructure": "Flat fee for sponsored content, affiliate commissions, free Airtable credits/licenses, co-marketing on success stories, speaking opportunities.",
      "pitchHelper": "Subject: Enhancing Productivity: [Your Brand] x Airtable Collaboration Proposal\n\nDear Airtable Partnerships Team,\n\nMy name is [Your Name] and I'm a [Your Role/Creator Type, e.g., productivity expert, no-code builder, business strategist] dedicated to helping [Your Niche, e.g., small businesses, creative professionals, teams] optimize their workflows. As a firm believer in the power of Airtable for [mention specific use case, e.g., managing complex projects, organizing content calendars, building custom CRMs], I've seen firsthand how it transforms efficiency.\n\nI'm reaching out to propose a collaboration that I believe aligns perfectly with Airtable's mission to empower teams to build and organize anything. My platform, [Your Brand/Platform], reaches an engaged audience of [Audience Size, e.g., X thousand entrepreneurs, X thousand project managers] who are actively seeking [Content Type, e.g., practical productivity hacks, no-code solutions, workflow automation strategies]. My content consistently drives [mention metrics, e.g., high engagement, measurable conversions, positive feedback on implementation].\n\nI envision creating [Propose a specific idea, e.g., a series of tutorials on building a dynamic project management system with Airtable, a case study demonstrating Airtable's use for a specific industry, a webinar on advanced Airtable automation with scripting]. My goal is to showcase Airtable's versatility and empower more users to unlock its full potential.\n\nWould you be open to a brief conversation to explore how we could work together to bring valuable Airtable content to my audience? My media kit/portfolio is available at [Link].\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Showcase practical Airtable solutions: Instead of a generic tool review, propose content that solves a specific business problem using Airtable, demonstrating tangible value for their target users.",
        "Highlight 'no-code/low-code' or 'workflow' relevance: Use keywords that resonate with Airtable's marketing focus, indicating your content is relevant to their key messaging and audience.",
        "Reference specific features/templates: Mentioning familiarity with specific Airtable features like automations, extensions, or popular templates shows you're an informed user and can create authentic content."
      ]
    }
  },
  {
    "id": "paddle",
    "name": "Paddle",
    "type": "brand",
    "category": "Fintech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "hello@paddle.com",
    "contactForm": "https://www.paddle.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=paddle.com",
    "dna": {
      "requirements": "Focus on SaaS growth, monetization, global payments, subscriptions, taxes, indie hacking. Content should appeal to SaaS founders, developers launching products, and businesses looking to scale globally. Practical advice on optimizing revenue and operations.",
      "dealStructure": "Flat fee for sponsored content/podcast ads, referral commissions for sign-ups, co-hosted webinars, access to Paddle experts for interviews.",
      "pitchHelper": "Subject: Growing SaaS: Collaboration Idea with [Your Brand] & Paddle for Founders & Indie Hackers\n\nDear Paddle Partnerships Team,\n\nMy name is [Your Name] and I'm a [Your Role/Creator Type, e.g., SaaS advisor, indie hacker, business development expert] focused on helping [Your Niche, e.g., early-stage SaaS founders, developers launching their first product, subscription businesses] navigate the complexities of monetization and global growth. As someone who deeply understands the challenges of selling software, I'm a strong advocate for platforms like Paddle that simplify [mention specific pain point, e.g., global payments, subscription management, sales tax compliance].\n\nI'm reaching out to propose a strategic partnership that I believe aligns perfectly with Paddle's mission to help SaaS companies grow. My platform, [Your Brand/Platform], reaches an engaged audience of [Audience Size, e.g., X thousand SaaS founders, X thousand indie hackers] who are actively seeking [Content Type, e.g., practical advice on pricing strategies, scaling global sales, simplifying tax compliance]. My content consistently generates [mention metrics, e.g., high engagement from founders, demonstrable interest in business tools, positive feedback on monetization strategies].\n\nI envision a collaboration where we could [Propose a specific idea, e.g., create a deep-dive video series on using Paddle for international sales and tax compliance, co-host a webinar on subscription analytics, feature a Paddle expert on my podcast discussing future-proofing SaaS monetization]. My goal is to provide highly practical and actionable insights that showcase how Paddle empowers businesses to focus on product, not payments.\n\nWould you be open to a brief discussion to explore how we can collaboratively support the SaaS community? You can review my work at [Link to portfolio/media kit].\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Frame around 'SaaS growth' or 'indie hacking': Paddle targets SaaS businesses and founders. Tailor your pitch to problems they solve for this audience (payments, taxes, subscriptions) and position yourself as a resource for growth.",
        "Quantify audience relevance: Instead of general tech followers, specify 'SaaS founders,' 'developers launching products,' or 'subscription business owners' to show a precise demographic match.",
        "Propose solution-oriented content: Suggest content that clearly demonstrates how Paddle solves a common pain point for SaaS businesses (e.g., 'demystifying global sales tax with Paddle' or 'scaling subscriptions without payment headaches')."
      ]
    }
  },
  {
    "id": "planetscale",
    "name": "PlanetScale",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@planetscale.com",
    "contactForm": "https://planetscale.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=planetscale.com",
    "dna": {
      "requirements": "Audience of developers, engineers, startups, technical founders. Content relevant to databases, backend development, scalability, developer productivity. High engagement within the dev community.",
      "dealStructure": "Flat fee sponsorships for podcast segments, newsletter mentions, event sponsorships (hackathons, dev conferences). Potential for product credits for hackathon prizes.",
      "pitchHelper": "Subject: Partnership Proposal: PlanetScale & [Your Podcast/Newsletter/Community Name]\n\nHi PlanetScale Team,\n\nMy name is [Your Name] and I run [Your Podcast/Newsletter/Community Name], a [briefly describe your content, e.g., weekly podcast for backend developers / newsletter on modern web development]. Our audience consists of [mention audience demographics, e.g., ~X,XXX active software engineers, database administrators, and startup founders] who are deeply interested in scalable infrastructure and developer-first tools.\n\nI've been following PlanetScale's innovative work in [mention specific PlanetScale feature, e.g., branching for databases / serverless MySQL] and believe there's a strong alignment with our audience's needs and interests. We regularly cover topics like [mention relevant topics you cover, e.g., database architecture, scaling applications, developer productivity], and I'm confident that a partnership would be highly valuable to both our communities.\n\nWe offer sponsorship opportunities such as [mention specific opportunities, e.g., dedicated ad reads, newsletter placements, event co-sponsorships]. Would you be open to a brief chat next week to discuss how PlanetScale could effectively reach and engage our audience?\n\nYou can learn more about our platform and audience here: [Link to your media kit/website]\n\nLooking forward to hearing from you.\n\nBest,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Focus on Developer Value: Clearly articulate how your audience consists of active developers and how PlanetScale's product directly solves their pain points or enhances their workflow.",
        "Showcase Engagement, Not Just Numbers: Highlight audience interaction, specific developer-centric discussions, or successful past technical sponsorships rather than just follower counts.",
        "Personalize with Product Specifics: Mention specific PlanetScale features or recent announcements to demonstrate genuine interest and understanding of their product."
      ]
    }
  },
  {
    "id": "temporal",
    "name": "Temporal",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@temporal.io",
    "contactForm": "https://temporal.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=temporal.io",
    "dna": {
      "requirements": "Highly technical audience (software engineers, architects, SREs) interested in distributed systems, workflow orchestration, reliability, microservices. Content must be high-quality and align with complex backend development challenges.",
      "dealStructure": "Flat fee for sponsored content (podcast reads, newsletter features), event sponsorships (meetups, conferences, hackathons focused on distributed systems).",
      "pitchHelper": "Subject: Exploring Partnership with Temporal for [Your Platform Name] - Focus on Distributed Systems\n\nDear Temporal Team,\n\nMy name is [Your Name], and I manage [Your Platform Name], a [describe your platform, e.g., podcast dedicated to cutting-edge backend engineering / newsletter exploring distributed systems and microservices]. Our community comprises over [X,XXX] highly engaged software architects, senior engineers, and SREs who are actively building and managing complex, mission-critical applications.\n\nGiven Temporal's foundational role in enabling resilient and scalable distributed workflows, I see a significant synergy with the topics we cover and the challenges our audience faces daily. We've recently discussed [mention a relevant topic you've covered, e.g., idempotency in microservices / event-driven architectures] and believe that a collaboration highlighting Temporal's capabilities would resonate deeply.\n\nWe are currently offering [mention specific sponsorship options, e.g., sponsored segments, dedicated newsletter features, co-hosting a webinar/event]. Could we schedule a brief call to discuss how a partnership could effectively introduce Temporal to our highly technical audience?\n\nHere's a link to our media kit and audience demographics: [Link to your media kit/website]\n\nThank you for your time.\n\nSincerely,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize Technical Depth: Temporal's audience is highly technical. Your pitch should reflect a deep understanding of their product's use cases and the technical challenges it addresses.",
        "Showcase Audience Quality: Clearly define your audience as experienced developers, architects, or SREs, emphasizing their relevance to distributed systems and critical infrastructure.",
        "Propose Specific, Technical Integrations: Instead of generic ad reads, suggest technical content ideas like a deep dive, a tutorial, or a discussion around a specific Temporal feature or problem it solves."
      ]
    }
  },
  {
    "id": "auth0",
    "name": "Auth0 (Okta Customer Identity Cloud)",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partner@okta.com",
    "contactForm": "https://auth0.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=auth0.com",
    "dna": {
      "requirements": "Audience of developers, product managers, security professionals, and IT decision-makers who build applications and need identity solutions. Content focused on security, authentication, authorization, user experience, and developer productivity.",
      "dealStructure": "Flat fee for sponsored content, event sponsorships, potential for affiliate programs (less common for developer tools but possible), API credits for hackathons.",
      "pitchHelper": "Subject: Partnership Opportunity: Auth0 & [Your Platform Name] - Focus on Dev Identity & Security\n\nDear Auth0/Okta Team,\n\nMy name is [Your Name], and I run [Your Platform Name], a [describe your platform, e.g., weekly podcast for full-stack developers / popular newsletter on web security and developer tooling]. Our audience of over [X,XXX] engaged [mention audience, e.g., software engineers, CTOs, security architects] consistently seeks robust, developer-friendly solutions for authentication and authorization.\n\nGiven Auth0's reputation as a leading platform for identity management, I see a powerful synergy with our content, which frequently explores topics such as [mention relevant topics, e.g., secure authentication practices, user experience in identity flows, API security]. Our community highly values tools that enhance both security and developer velocity.\n\nWe offer various partnership opportunities, including [mention options, e.g., sponsored segments on our podcast, dedicated features in our newsletter, co-promotion for relevant events]. I'm confident that a collaboration would effectively reach and resonate with developers who are actively integrating identity solutions into their applications.\n\nWould you be open to a brief discussion to explore how Auth0 could benefit from reaching our engaged audience? You can find more details about our platform here: [Link to your media kit/website]\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Highlight Security & Developer Experience: Auth0 values both robust security and seamless developer integration. Frame your content and audience interest around these two pillars.",
        "Demonstrate Application Development Context: Show that your audience are builders who need identity solutions for their projects, not just abstract security enthusiasts.",
        "Connect to Pain Points: Address common developer challenges related to identity (e.g., building custom auth, managing multiple providers, scaling user management) and how Auth0 solves them."
      ]
    }
  },
  {
    "id": "sanity-io",
    "name": "Sanity.io",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@sanity.io",
    "contactForm": "https://www.sanity.io/contact/general",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=sanity.io",
    "dna": {
      "requirements": "Audience of web developers (especially frontend/full-stack), content creators, designers, and agencies interested in headless CMS, modern web development, Jamstack, structured content, and developer experience. Content should align with building digital experiences.",
      "dealStructure": "Flat fee for sponsored content (tutorials, blog posts, video segments, podcast mentions), event sponsorships (meetups, hackathons focused on web development), potential for free product tier or credits for community projects/prizes.",
      "pitchHelper": "Subject: Partnership Inquiry: Sanity.io & [Your Platform Name] - Headless CMS for Developers\n\nDear Sanity.io Team,\n\nMy name is [Your Name], and I manage [Your Platform Name], a [describe your platform, e.g., YouTube channel focused on modern web development / newsletter for frontend developers and designers]. Our growing audience of over [X,XXX] [mention audience, e.g., web developers, content strategists, agencies] is constantly looking for powerful and flexible tools to build dynamic digital experiences.\n\nI've been particularly impressed with Sanity.io's developer-first approach to headless CMS, especially features like [mention a specific feature, e.g., Portable Text / Real-time collaboration / custom studio]. We often cover topics related to [mention relevant topics you cover, e.g., Jamstack architecture, component-based design, content modeling], and I believe there's a strong natural fit for Sanity.io within our content and community.\n\nWe offer opportunities such as [mention specific sponsorship options, e.g., sponsored video tutorials, newsletter features, dedicated content pieces exploring Sanity.io use cases]. I'm confident that a partnership would introduce Sanity.io to a highly relevant and engaged audience actively building the next generation of web applications.\n\nWould you be open to a brief chat to discuss a potential collaboration? You can find more about our audience and content at: [Link to your media kit/website]\n\nLooking forward to connecting.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Focus on Developer/Content Creator Workflow: Highlight how your content helps developers and content creators, aligning with Sanity's goal of streamlining content workflows for builders.",
        "Showcase Modern Web Expertise: Emphasize your understanding of headless CMS, Jamstack, and modern frontend frameworks, as this resonates with Sanity's target users.",
        "Propose Hands-on Content: Suggest content like tutorials, build-alongs, or comparisons that demonstrate Sanity.io in action, which is highly effective for developer audiences."
      ]
    }
  },
  {
    "id": "kinsta",
    "name": "Kinsta",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Affiliate / Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@kinsta.com",
    "contactForm": "https://kinsta.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=kinsta.com",
    "dna": {
      "requirements": "Audience of website owners, WordPress users, web developers, agencies, and small to medium businesses who prioritize high-performance, reliable, and secure hosting. Content should focus on web performance, WordPress optimization, hosting reviews, and online business growth.",
      "dealStructure": "Generous affiliate commissions (often preferred for ongoing referrals), flat fees for sponsored reviews, podcast ads, newsletter mentions, or event sponsorships. Potential for free hosting accounts for review/demo purposes.",
      "pitchHelper": "Subject: Partnership Opportunity: Kinsta & [Your Platform Name] - High-Performance Hosting\n\nDear Kinsta Team,\n\nMy name is [Your Name], and I manage [Your Platform Name], a [describe your platform, e.g., popular blog focused on WordPress development and online business / YouTube channel for web performance and hosting reviews]. Our audience of over [X,XXX] [mention audience, e.g., website owners, WordPress developers, digital agencies] consistently seeks premium hosting solutions that deliver speed, reliability, and excellent support.\n\nI've long admired Kinsta's commitment to high-performance hosting on Google Cloud Platform and its reputation for exceptional managed WordPress services. I believe there's a strong alignment between Kinsta's offerings and our audience's needs, particularly as we frequently cover topics like [mention relevant topics you cover, e.g., website optimization, scaling WordPress sites, choosing the right hosting provider].\n\nWe offer various partnership avenues, including [mention specific options, e.g., sponsored reviews, dedicated tutorial videos, prominent affiliate placements, newsletter features]. I'm confident that we can effectively showcase Kinsta's value proposition and drive quality referrals or direct interest from our engaged audience.\n\nWould you be interested in a brief call to discuss how a collaboration could mutually benefit our communities? You can find more details about our reach and engagement here: [Link to your media kit/website]\n\nThank you for your time and consideration.\n\nSincerely,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize Quality Audience: Kinsta targets users willing to pay for premium. Highlight that your audience values quality, performance, and managed services, not just cheap hosting.",
        "Focus on Performance & Support: These are Kinsta's strong suits. Frame your content's relevance around how you educate users on the importance of speed, uptime, and excellent customer service.",
        "Propose Specific Content Types: Suggest content formats that allow for detailed comparisons or tutorials, showing Kinsta's features in depth (e.g., benchmark comparisons, migration guides, feature deep-dives)."
      ]
    }
  },
  {
    "id": "vultr",
    "name": "Vultr",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@vultr.com",
    "contactForm": "https://www.vultr.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=vultr.com",
    "dna": {
      "requirements": "Audience primarily consists of developers, sysadmins, IT professionals, or startups interested in cloud infrastructure, high-performance computing, and global network deployment. Content should be technically sound, demonstrative of Vultr's platform capabilities, and align with hosting, DevOps, or web development topics. Clean and professional content is essential.",
      "dealStructure": "Typically offers free credits for testing/demonstration, flat fee for dedicated video segments, podcast mentions, or blog posts. Affiliate commission structures are also available for referred sign-ups. Sponsorships for hackathons or events might include credits and branding.",
      "pitchHelper": "Subject: Collaboration Opportunity: [Your Channel/Podcast Name] x Vultr for Developers\n\nDear Vultr Partnerships Team,\n\nMy name is [Your Name] and I run [Your Channel/Podcast/Newsletter Name] ([Link to Channel/Podcast/Newsletter]), where I create content focused on [Your Niche, e.g., cloud infrastructure, DevOps, web development tutorials] for an audience of [Your Audience Size] passionate [developers/engineers/tech enthusiasts].\n\nI've been a long-time admirer of Vultr's high-performance cloud infrastructure and commitment to empowering developers. Many of my viewers/listeners are actively looking for reliable, scalable, and cost-effective hosting solutions, and I believe Vultr aligns perfectly with their needs and my content's mission.\n\nI'm reaching out to explore a potential sponsorship or partnership. I envision [mention specific idea, e.g., a dedicated segment on a new Vultr product, a series of tutorials on deploying apps to Vultr, integration into a hackathon I'm organizing]. I am confident this collaboration would deliver significant value by introducing Vultr to a highly engaged and relevant technical audience.\n\nWould you be open to a brief discussion about how we could collaborate? I've attached my media kit for your review.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize Technical Fit: Clearly state your audience's technical background (developers, sysadmins) and how it directly aligns with Vultr's product offerings. Avoid generic 'tech enthusiast' descriptions.",
        "Propose Specific, Actionable Content: Instead of just asking for sponsorship, suggest concrete content ideas like 'tutorial series on deploying X to Vultr,' 'comparison of Vultr vs. Y for Z use case,' or 'featuring Vultr during a hackathon setup guide.'",
        "Highlight Engagement Metrics: Beyond subscriber count, mention average view duration, comment rates, or audience demographics (e.g., '70% of my audience are professional software engineers aged 25-45') to demonstrate value beyond mere reach."
      ]
    }
  },
  {
    "id": "jetbrains",
    "name": "JetBrains",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "marketing@jetbrains.com",
    "contactForm": "https://www.jetbrains.com/company/contacts/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=jetbrains.com",
    "dna": {
      "requirements": "Highly technical developer audience with a focus on specific programming languages or frameworks (e.g., Java, Python, Kotlin, C#, Web development). Content must be of high quality, educational, and demonstrate a deep understanding of development tools and practices. Emphasis on pedagogical value and professional content is crucial.",
      "dealStructure": "Often provides free licenses for their suite of IDEs and tools for content creation or educational purposes, flat fees for dedicated reviews/integrations, and support for developer conferences, hackathons, or meetups through licenses, swag, and potentially speakers.",
      "pitchHelper": "Subject: Proposal: Partnering with JetBrains to Empower [Language/Framework] Developers on [Your Platform Name]\n\nDear JetBrains Marketing Team,\n\nMy name is [Your Name], and I create highly technical content focused on [Your Specific Niche, e.g., advanced Java development, Python best practices, Kotlin tutorials] for a dedicated audience of [Your Audience Size] developers on [Your Channel/Podcast/Newsletter Name] ([Link to Platform]).\n\nJetBrains IDEs, particularly [Mention a specific IDE, e.g., IntelliJ IDEA, PyCharm], are indispensable tools for my audience and myself. My content often features live coding and in-depth discussions where JetBrains products naturally integrate as the industry standard.\n\nI am reaching out to explore a potential partnership or sponsorship opportunity. I believe a collaboration, such as [propose a specific idea, e.g., a series demonstrating productivity tips with IntelliJ, a sponsored segment discussing a new feature in PyCharm, providing licenses for a coding challenge/hackathon I'm hosting], would be highly valuable. It would authentically showcase JetBrains' value to a highly engaged and relevant segment of the developer community.\n\nCould we schedule a brief call to discuss this further? My media kit is attached for your reference.\n\nThank you for your consideration.\n\nSincerely,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Deep Technical Alignment: Explicitly demonstrate your expertise in the programming languages or development areas that JetBrains tools serve. Mention specific IDEs and how they are already a natural fit for your content.",
        "Focus on Education/Productivity: Frame your pitch around how you can help developers learn more effectively or be more productive using JetBrains products, aligning with their mission to empower developers.",
        "Showcase Quality, Not Just Quantity: For JetBrains, quality and depth of technical content often matter more than sheer subscriber numbers. Highlight engagement, expert audience, and your ability to produce high-quality, in-depth tutorials or discussions."
      ]
    }
  },
  {
    "id": "cloudways",
    "name": "Cloudways",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Affiliate / Referral",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "affiliates@cloudways.com",
    "contactForm": "https://www.cloudways.com/en/contact-us.php",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cloudways.com",
    "dna": {
      "requirements": "Audience interested in web development, WordPress, Magento, Laravel, PHP, e-commerce, cloud hosting, or managed hosting solutions. Content should address topics like site performance, scalability, simplified server management, or running online businesses. Relevant for web agencies, freelancers, and small to medium businesses.",
      "dealStructure": "Offers attractive affiliate commission rates for new sign-ups, flat fees for dedicated content (reviews, comparisons, migration tutorials), and exclusive discount codes for the audience. B2B partnerships often focus on lead generation and brand exposure.",
      "pitchHelper": "Subject: Collaboration with Cloudways: Reaching [Your Audience Type] for Managed Hosting\n\nDear Cloudways Partnerships Team,\n\nMy name is [Your Name], and I produce content for [Your Channel/Podcast/Newsletter Name] ([Link to Platform]), reaching an engaged audience of [Your Audience Size] [Your Audience Type, e.g., WordPress developers, web agencies, small business owners interested in performance]. My focus is on [Your Niche, e.g., optimizing WordPress sites, scalable web infrastructure, e-commerce solutions].\n\nI've seen firsthand the benefits of Cloudways' managed cloud hosting, particularly its ease of use for [mention specific pain point or technology, e.g., deploying WordPress applications, managing multiple client sites]. My audience frequently seeks reliable, high-performance hosting solutions that simplify server management, and Cloudways is an ideal fit.\n\nI am keen to discuss a potential partnership. I propose [mention specific idea, e.g., a dedicated video review highlighting Cloudways' features, a tutorial series on migrating to Cloudways, a sponsored segment discussing the benefits of managed cloud hosting for agencies]. I am confident this would genuinely resonate with my audience and drive significant qualified leads to Cloudways.\n\nAre you available for a brief call to explore this further? I've attached my media kit for your review.\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Target Specific Audience Pain Points: Clearly articulate how your audience struggles with hosting challenges (e.g., slow sites, complex server management, scaling issues) and how Cloudways provides a direct, elegant solution.",
        "Focus on Business Impact/Growth: Cloudways often targets agencies and businesses. Frame your value proposition in terms of helping their customers grow, improve efficiency, or reduce operational overhead by using Cloudways.",
        "Propose a Clear Call-to-Action: Suggest content ideas that naturally lead to a conversion, such as a migration guide, a performance comparison, or a 'how-to' for setting up specific applications on Cloudways, always including a unique tracking link or discount code."
      ]
    }
  },
  {
    "id": "coda",
    "name": "Coda",
    "type": "brand",
    "category": "Productivity",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partnerships@coda.io",
    "contactForm": "https://coda.io/company/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=coda.io",
    "dna": {
      "requirements": "Audience interested in productivity, project management, team collaboration, no-code/low-code solutions, documentation, or knowledge management. Content should be educational, creative, and showcase Coda's unique 'doc as an app' capabilities, its Packs, and how it solves real-world workflow challenges. High-quality visual demonstrations are often preferred.",
      "dealStructure": "Typically offers a flat fee for sponsored content like tutorials, platform reviews, 'build with me' videos, or integration demonstrations. May provide access to Coda product experts and offer exclusive discount codes to the audience. Emphasis is on creative and innovative content.",
      "pitchHelper": "Subject: Unlocking Productivity for [Your Audience Type] with Coda on [Your Platform Name]\n\nDear Coda Partnerships Team,\n\nMy name is [Your Name], and I run [Your Channel/Podcast/Newsletter Name] ([Link to Platform]), where I guide an audience of [Your Audience Size] [Your Audience Type, e.g., productivity enthusiasts, startup founders, project managers] through tools and strategies for enhanced efficiency and organization.\n\nI'm deeply impressed by Coda's unique approach to document collaboration and app-building, transforming static documents into powerful, interactive tools. My audience is constantly seeking innovative solutions to streamline workflows, manage projects, and consolidate information, making Coda an incredibly relevant and valuable platform.\n\nI would love to discuss a potential partnership. I envision creating content such as [propose specific idea, e.g., a tutorial demonstrating Coda's flexibility for project tracking, a review showcasing how Coda Packs integrate with other tools, a sponsored segment on building a custom team dashboard in Coda]. This would offer Coda authentic exposure to a highly engaged audience eager for productivity breakthroughs.\n\nCould we schedule a brief call to explore this further? My media kit is available for your review.\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Focus on Coda's 'Doc as an App' Concept: Highlight specific features that make Coda unique (e.g., Packs, buttons, formulas in docs) and how you can showcase these to solve real-world problems for your audience, rather than just 'another document editor.'",
        "Demonstrate Problem-Solving: Illustrate how you can use Coda to solve a specific pain point relevant to your audience (e.g., 'how to manage a startup's entire operations in Coda,' 'building a CRM for freelancers with Coda').",
        "Visual Appeal is Key: Coda is highly visual. If your platform allows, suggest visually rich content ideas like screen-share tutorials, live builds, or walkthroughs of custom Coda docs you've created."
      ]
    }
  },
  {
    "id": "rollbar",
    "name": "Rollbar",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "marketing@rollbar.com",
    "contactForm": "https://rollbar.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=rollbar.com",
    "dna": {
      "requirements": "Highly technical developer audience (software engineers, DevOps, SREs) with a focus on specific programming languages (e.g., Python, JavaScript, Ruby, PHP, Java, .NET, Go). Content should address error monitoring, debugging, application performance, and improving code quality in production environments. Authenticity and technical depth are highly valued.",
      "dealStructure": "Offers flat fees for dedicated segments in videos/podcasts, sponsored tutorials or blog posts, and integration into coding projects. May provide extended trials or special access to Rollbar features for content creators and their audience. Often supports developer events with swag or licensing.",
      "pitchHelper": "Subject: Partnership Proposal: Enhancing Developer Debugging with Rollbar on [Your Platform Name]\n\nDear Rollbar Marketing Team,\n\nMy name is [Your Name], and I create content for [Your Channel/Podcast/Newsletter Name] ([Link to Platform]), engaging an audience of [Your Audience Size] professional [Your Audience Type, e.g., Python developers, front-end engineers, DevOps practitioners]. My focus is on [Your Niche, e.g., robust software development, error handling best practices, improving application stability].\n\nAs a developer, I understand the critical importance of effective error monitoring, and Rollbar's comprehensive solution for real-time error tracking across multiple languages is an invaluable tool. My audience consistently seeks ways to build more resilient applications and streamline debugging processes, making Rollbar a perfect fit for my content.\n\nI'm reaching out to propose a collaboration. I envision [mention specific idea, e.g., a dedicated tutorial demonstrating Rollbar's integration with a specific framework, a sponsored discussion on proactive error monitoring, a segment showcasing how Rollbar helps identify critical bugs in production]. This would provide Rollbar with authentic exposure to a highly technical and problem-solving-oriented developer audience.\n\nWould you be open to a brief discussion about this opportunity? My media kit is attached for your consideration.\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Demonstrate Real-World Problem/Solution: Frame your content ideas around common developer pain points related to errors (e.g., 'hard-to-reproduce bugs,' 'alert fatigue,' 'slow debugging') and then show how Rollbar specifically solves these problems.",
        "Focus on Specific Integrations/Languages: If your content is language or framework-specific, highlight how you can showcase Rollbar's integration with that particular ecosystem (e.g., 'Rollbar for Django applications,' 'Error tracking in React with Rollbar').",
        "Highlight Production Readiness: Rollbar is a production-grade tool. Emphasize how your content can help developers integrate Rollbar into their production workflows and improve application reliability, appealing to their enterprise-readiness focus."
      ]
    }
  },
  {
    "id": "modal-labs",
    "name": "Modal Labs",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Product Gifting / B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "support@modal.com",
    "contactForm": "https://modal.com",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=modal.com",
    "dna": {
      "requirements": "Python AI/ML engineers, GPU cloud infrastructure builders, serverless container tutorial creators.",
      "dealStructure": "Modal GPU compute credits + technical tutorial sponsorships + AI hackathon sponsorship slots.",
      "pitchHelper": "Hi Modal Team,\n\nI build open-source AI applications and publish Python serverless tutorials at [Link]. We are showcasing serverless GPU deployments and want to feature Modal as the best option. Let's discuss compute credits.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on Python/GPU scale: Highlight the number of GPU inference jobs or serverless functions your tutorials run.",
        "Bypass spam filters: Mention specific Modal primitives like @app.function() or modal.Volume.",
        "Show developer reach: State your GitHub star counts or active developer subscriber metrics."
      ]
    }
  },
  {
    "id": "mistral-ai",
    "name": "Mistral AI",
    "type": "brand",
    "category": "AI",
    "sponsorType": "Flat Fee / B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "contact@mistral.ai",
    "contactForm": "https://mistral.ai",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=mistral.ai",
    "dna": {
      "requirements": "Open-source LLM developers, AI agent builders, enterprise AI tutorial channels.",
      "dealStructure": "Mistral API tokens + flat fee tutorial sponsorships + hackathon prize backing.",
      "pitchHelper": "Hi Mistral Team,\n\nI develop open-source LLM agents and publish AI tutorials at [Link]. We are building a comparison on open-weights vs closed models and want to feature Mistral Large. Let's discuss a partnership.\n\nBest,\n[Name]",
      "pitchTips": [
        "Highlight open-weights tech: Mention Mistral 8x22B, Codestral, or Pixtral integration use cases.",
        "Show real API usage: Include your estimated monthly token consumption in your pitch.",
        "Clear CTA: Propose a specific YouTube video or dev newsletter issue featuring their API."
      ]
    }
  },
  {
    "id": "langchain",
    "name": "LangChain",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Product Gifting / B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@langchain.dev",
    "contactForm": "https://www.langchain.com",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=langchain.com",
    "dna": {
      "requirements": "AI agent builders, RAG architecture creators, LangGraph and LangSmith tutorial authors.",
      "dealStructure": "LangSmith tracing credits + official community showcase features + sponsored dev content.",
      "pitchHelper": "Hi LangChain Team,\n\nI build multi-agent AI systems and write tutorials on LangGraph at [Link]. We'd love to partner to feature LangSmith observability tools in our upcoming guide.\n\nBest,\n[Name]",
      "pitchTips": [
        "Mention LangGraph/LangSmith: Demonstrate familiarity with their enterprise observability products.",
        "Provide GitHub links: Link directly to active repos using LangChain packages.",
        "Focus on AI engineering: Target your pitch to professional software engineers building LLM apps."
      ]
    }
  },
  {
    "id": "pinecone",
    "name": "Pinecone",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Product Gifting / B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@pinecone.io",
    "contactForm": "https://www.pinecone.io",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=pinecone.io",
    "dna": {
      "requirements": "Vector search engineers, RAG system architects, enterprise AI search developers.",
      "dealStructure": "Pinecone serverless vector index credits + sponsored dev tutorials + event sponsorship.",
      "pitchHelper": "Hi Pinecone Team,\n\nI build enterprise RAG applications and vector search tutorials at [Link]. We are publishing a benchmark guide on vector databases and want to showcase Pinecone Serverless.\n\nBest,\n[Name]",
      "pitchTips": [
        "Focus on Vector RAG: Highlight semantic search, hybrid search, and vector embeddings scale.",
        "Bypass spam filters: Mention Pinecone Serverless and cost-per-query optimizations.",
        "Include developer audience stats: Mention your newsletter open rate or developer subscriber count."
      ]
    }
  },
  {
    "id": "neon-db",
    "name": "Neon Database",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Product Gifting / B2B Partnership",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "support@neon.tech",
    "contactForm": "https://neon.tech",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=neon.tech",
    "dna": {
      "requirements": "Fullstack Next.js/React developers, serverless Postgres users, Drizzle/Prisma ORM tutorial creators.",
      "dealStructure": "Neon Postgres scale plan credits + Next.js database tutorial sponsorships + dev conference slots.",
      "pitchHelper": "Hi Neon Team,\n\nI publish fullstack Next.js & Drizzle ORM tutorials at [Link]. We are featuring serverless Postgres branching in our next course and want to partner with Neon.\n\nBest,\n[Name]",
      "pitchTips": [
        "Highlight Database Branching: Neon's signature feature is Instant Database Branching.",
        "Show Vercel/Next.js fit: Neon is the default serverless Postgres choice for Vercel users.",
        "Propose clear ROI: Offer a dedicated tutorial on building serverless apps with Neon."
      ]
    }
  },
  {
    "id": "akamai-cloud",
    "name": "Akamai Cloud",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "cloud-partnerships@akamai.com",
    "contactForm": "https://www.akamai.com/partners/contact-us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=akamai.com",
    "dna": {
      "requirements": "Audience of active developers, DevOps professionals, or tech educators. Content should be highly technical, showcasing Akamai Cloud services (formerly Linode) through tutorials, project builds, deep dives into cloud infrastructure, or performance comparisons. Preference for content related to cloud hosting, Kubernetes, object storage, or global network solutions.",
      "dealStructure": "Cloud credits for content development, flat fee for sponsored videos/articles, potential for affiliate commission on new customer sign-ups. Deal size depends on audience reach and content complexity.",
      "pitchHelper": "Subject: Sponsorship Opportunity: [Your Name/Channel] & Akamai Cloud - [Specific Content Idea]\n\nDear Akamai Cloud Partnerships Team,\n\nMy name is [Your Name] and I run [Your Channel/Platform - e.g., a YouTube channel, tech blog, podcast] focused on [Your Niche, e.g., cloud development, DevOps, open-source projects]. With [X] subscribers/readers and an average [Y]% engagement rate, my audience consists primarily of [Target Audience - e.g., developers, system administrators, startups] who are actively seeking robust and scalable cloud solutions.\n\nI've been impressed by Akamai Cloud's performance and developer-friendly tools, particularly [mention a specific service like Linodes, Kubernetes, Object Storage]. I believe there's a strong alignment between your offerings and my content, and I'd love to propose a sponsored integration featuring [Your Specific Content Idea, e.g., a tutorial on deploying a scalable web app on Akamai Kubernetes Engine, a comparison of Akamai services for a specific use case, a deep dive into Akamai's global network]. This would provide significant value to my audience while effectively showcasing Akamai Cloud's capabilities.\n\nI'm confident we can deliver a high-quality, authentic campaign that resonates with the developer community. You can find my media kit and past collaborations here: [Link to Media Kit/Portfolio].\n\nLooking forward to discussing this further.\n\nBest regards,\n[Your Name]\n[Your Website/Social Links]",
      "pitchTips": [
        "Highlight Technical Alignment: Emphasize how your content specifically relates to cloud infrastructure, DevOps, or specific Akamai Cloud products (e.g., Linode instances, Kubernetes, Object Storage, CDN). Technical depth is key for this audience.",
        "Showcase Developer Audience: Clearly articulate the demographics and interests of your audience, proving they are active developers, engineers, or IT professionals who would benefit from Akamai Cloud services.",
        "Propose a Specific, Actionable Content Idea: Instead of a generic 'I want to promote you,' suggest a concrete video tutorial, blog series, or project build that naturally integrates Akamai Cloud and solves a real problem for developers."
      ]
    }
  },
  {
    "id": "atlassian",
    "name": "Atlassian",
    "type": "brand",
    "category": "Productivity",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "pr@atlassian.com",
    "contactForm": "https://www.atlassian.com/company/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=atlassian.com",
    "dna": {
      "requirements": "Audience of developers, project managers, IT professionals, or teams interested in collaboration and workflow tools. Content should be professional, insightful, and relevant to improving team productivity, agile methodologies, or software development processes using Atlassian products like Jira, Confluence, Trello, or Bitbucket.",
      "dealStructure": "Flat fee for sponsored business content (e.g., tutorials, workflow showcases, expert discussions), potential for event sponsorships, and B2B partnerships for broader reach.",
      "pitchHelper": "Subject: Collaboration Proposal: Enhancing Team Productivity with Atlassian - [Your Channel/Platform]\n\nDear Atlassian Partnerships Team,\n\nMy name is [Your Name], and I manage [Your Channel/Platform - e.g., a blog, YouTube channel, podcast] dedicated to [Your Niche, e.g., software development best practices, agile methodologies, project management]. With a highly engaged audience of [X] professionals, including [Target Audience - e.g., developers, engineering managers, product owners], my goal is to provide valuable insights and tools that streamline workflows and boost team efficiency.\n\nAtlassian products like Jira, Confluence, and Trello are staples in the modern professional landscape, and I've personally seen their impact on [mention personal experience or common pain point your audience faces]. I envision creating [Your Specific Content Idea, e.g., a series on optimizing Jira workflows for remote teams, a guide to leveraging Confluence for documentation, an in-depth review comparing Trello features for startups] that educates my audience on effectively utilizing Atlassian's powerful suite.\n\nThis collaboration would allow us to deliver practical, relevant content to professionals actively seeking solutions for team collaboration and project management, highlighting Atlassian's strengths in a real-world context. My media kit and previous B2B collaborations can be reviewed here: [Link to Media Kit/Portfolio].\n\nI'm keen to explore how we can work together.\n\nSincerely,\n[Your Name]\n[Your Website/Social Links]",
      "pitchTips": [
        "Focus on Business Value: Frame your proposal around how Atlassian products solve real business problems (e.g., efficiency, collaboration, project tracking) for your audience, rather than just product features.",
        "Target the Right Persona: Clearly define if your audience consists of developers, project managers, IT admins, or executives, and tailor your content idea to address their specific needs and pain points related to team productivity.",
        "Showcase Professionalism & Authority: Atlassian targets professionals; ensure your pitch reflects a high level of professionalism, clear communication, and demonstrates your authority in topics like team collaboration or software development."
      ]
    }
  },
  {
    "id": "turso",
    "name": "Turso",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@turso.tech",
    "contactForm": "https://turso.tech/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=turso.tech",
    "dna": {
      "requirements": "Audience of developers interested in databases, serverless architectures, edge computing, or the JavaScript/TypeScript ecosystem. Content should be technical tutorials, project builds, or comparisons demonstrating Turso's benefits as a lightweight, embeddable, and globally distributed SQLite database.",
      "dealStructure": "Turso credits for development/showcasing, flat fee for integration into technical content (videos, blog posts, code examples).",
      "pitchHelper": "Subject: Partnership Idea: Building Edge-Powered Apps with Turso & [Your Channel/Platform]\n\nDear Turso Team,\n\nMy name is [Your Name], and I run [Your Channel/Platform - e.g., a YouTube channel, dev blog, newsletter] focused on [Your Niche, e.g., modern web development, serverless architectures, database technologies]. My audience of [X] developers is constantly looking for innovative tools to build high-performance, scalable applications, and your edge database solution, Turso, has truly captured my interest.\n\nI believe there's a fantastic opportunity to showcase Turso's unique capabilities to my engaged community. I propose creating [Your Specific Content Idea, e.g., a step-by-step tutorial on building a full-stack application with Turso and Next.js, a deep dive into LibSQL's benefits for edge functions, a comparison demonstrating Turso's performance advantages]. This would provide practical value to developers seeking efficient, low-latency data solutions.\n\nMy content consistently generates [Y]% engagement, and I'm confident in delivering an authentic and technically sound integration that highlights Turso's strengths. You can find examples of my work here: [Link to Media Kit/Portfolio].\n\nI'm excited about the possibility of collaborating.\n\nBest regards,\n[Your Name]\n[Your Website/Social Links]",
      "pitchTips": [
        "Emphasize 'Edge' and Performance: Highlight your understanding of Turso's core value proposition (edge database, low latency, SQLite compatibility) and how your content will demonstrate these benefits for real-world applications.",
        "Target Developers Directly: Your pitch should clearly state that your audience is primarily developers interested in technical solutions, and your content will be code-focused, tutorials, or architecture discussions.",
        "Be Specific with Technical Integration: Instead of general praise, suggest a concrete project or tutorial idea that directly involves implementing Turso into a popular framework or use case (e.g., 'building a global leaderboard with Turso and Cloudflare Workers')."
      ]
    }
  },
  {
    "id": "adyen",
    "name": "Adyen",
    "type": "brand",
    "category": "Fintech",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "press@adyen.com",
    "contactForm": "https://www.adyen.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=adyen.com",
    "dna": {
      "requirements": "Audience of businesses, e-commerce merchants, fintech professionals, or startups looking for global payment solutions. Content must be professional, focus on business growth, payment innovation, global commerce, or technical aspects of payment integration for B2B. Thought leadership, industry analysis, or case study style content is preferred.",
      "dealStructure": "Flat fee for sponsored business-oriented content (e.g., industry reports, expert interviews, thought leadership articles), B2B partnerships for events/conferences, or co-marketing initiatives.",
      "pitchHelper": "Subject: Strategic Partnership Opportunity: Adyen & [Your Channel/Platform] - Future of Payments\n\nDear Adyen Partnerships Team,\n\nMy name is [Your Name], and I lead [Your Channel/Platform - e.g., a podcast, business blog, industry newsletter] which provides insights to [Your Niche, e.g., e-commerce leaders, fintech founders, retail strategists]. With an audience of [X] engaged professionals actively seeking solutions for scalable, secure, and global payment processing, I see a significant alignment with Adyen's mission and capabilities.\n\nAdyen's innovative platform for unified commerce and global payments is highly relevant to the challenges my audience faces, particularly concerning [mention a specific industry trend or pain point, e.g., international expansion, fraud prevention, optimizing conversion rates]. I propose a collaboration to create [Your Specific Content Idea, e.g., a thought leadership piece on headless commerce and payments, an interview discussing Adyen's role in omnichannel retail, a guide to selecting the right payment processor for hyper-growth startups].\n\nThis partnership would allow us to deliver authoritative content that educates and empowers businesses, showcasing Adyen's expertise and cutting-edge solutions to a highly targeted, decision-making audience. My media kit and successful B2B collaborations are available here: [Link to Media Kit/Portfolio].\n\nI am eager to explore how we can create impactful content together.\n\nSincerely,\n[Your Name]\n[Your Website/Social Links]",
      "pitchTips": [
        "Focus on Business Impact: Frame your content idea around how Adyen helps businesses achieve tangible results (e.g., increased conversion, reduced fraud, global expansion) rather than just listing features.",
        "Target B2B Decision-Makers: Emphasize that your audience consists of business owners, e-commerce managers, or fintech professionals who make purchasing decisions for payment solutions, and tailor your language accordingly.",
        "Demonstrate Industry Knowledge: Show that you understand the complexities of the payment industry, global commerce, or specific challenges Adyen addresses, positioning yourself as a credible voice for their target market."
      ]
    }
  },
  {
    "id": "mux",
    "name": "Mux",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "hello@mux.com",
    "contactForm": "https://www.mux.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=mux.com",
    "dna": {
      "requirements": "Audience of developers building video-centric applications, or tech educators focused on video streaming, web development, and API integrations. Content should involve technical tutorials, project builds, or deep dives into video APIs, playback, and analytics, showcasing Mux's platform.",
      "dealStructure": "Mux API credits for content development, flat fee for sponsored content (tutorials, project showcases), or co-marketing initiatives.",
      "pitchHelper": "Subject: Collaboration Proposal: Elevating Video Experiences with Mux & [Your Channel/Platform]\n\nDear Mux Team,\n\nMy name is [Your Name], and I run [Your Channel/Platform - e.g., a YouTube channel, developer blog, podcast] focused on [Your Niche, e.g., modern web development, video streaming, API integrations]. With an engaged audience of [X] developers and engineers, my community is always eager to discover powerful tools for building cutting-edge applications, especially in the rapidly evolving video space.\n\nMux's robust video API and data platform are incredibly impressive, offering solutions for [mention a specific Mux feature or benefit, e.g., seamless video streaming, powerful analytics, automatic encoding]. I envision creating [Your Specific Content Idea, e.g., a hands-on tutorial for integrating Mux Video into a live streaming application, a deep dive into Mux Data for optimizing video performance, a project showcasing a custom video player built with Mux]. This would provide immense value to my audience who are actively working on video-intensive projects.\n\nI'm confident in producing high-quality, technically accurate content that highlights Mux's strengths and resonates with the developer community. My media kit and examples of previous API integrations can be found here: [Link to Media Kit/Portfolio].\n\nI'm excited about the potential for a impactful collaboration.\n\nSincerely,\n[Your Name]\n[Your Website/Social Links]",
      "pitchTips": [
        "Demonstrate Technical Proficiency in Video: Showcase your expertise in video development, streaming, or related technologies. Your pitch should reflect an understanding of Mux's place in the video ecosystem.",
        "Highlight Practical Use Cases: Propose content that demonstrates practical applications of Mux for developers, such as building a specific video feature, optimizing performance, or integrating with popular frameworks.",
        "Quantify Audience Relevance: Clearly explain why your audience specifically cares about video APIs and development, demonstrating that they are the target demographic for Mux's solutions."
      ]
    }
  },
  {
    "id": "github",
    "name": "GitHub",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "support@github.com",
    "contactForm": "https://support.github.com/contact/support_ticket",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=github.com",
    "dna": {
      "requirements": "Focus on developer audience, open-source community engagement, educational content, relevant tech stack (Git, CI/CD, DevSecOps). Authenticity and active participation in the developer ecosystem are key.",
      "dealStructure": "Flat fee for events/podcasts, potential product access or features for hackathons, promotion within GitHub channels for strategic partnerships.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating [Your Community/Platform Name] with GitHub\n\nDear GitHub Partnerships Team,\n\nMy name is [Your Name] and I lead [Your Community/Platform Name], a [brief description of your community/platform, e.g., rapidly growing developer community focused on open-source projects / popular podcast for DevOps professionals / hackathon series for aspiring software engineers].\n\nWe deeply admire GitHub's commitment to the developer ecosystem and believe our audience of [mention audience size and demographic, e.g., 75,000 active developers, primarily focused on [specific tech/topic]] aligns perfectly with GitHub's mission to empower developers.\n\nWe are seeking partners to [explain your need, e.g., sponsor our upcoming hackathon, support our weekly podcast, co-host a technical workshop series]. We offer [mention specific opportunities, e.g., dedicated segments, logo placement, speaking slots, featured content, direct engagement with our community members].\n\nCould we schedule a brief call next week to discuss how a partnership could provide significant value to GitHub in reaching a highly engaged developer audience?\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Personalize for Developer Culture: Avoid overly corporate jargon. Use language that resonates with developers, focusing on collaboration, open-source values, and practical impact.",
        "Highlight Community Fit: Clearly articulate how your audience's interests (e.g., specific programming languages, open-source contributions, CI/CD) directly align with GitHub's strategic initiatives or product features.",
        "Include Specific Metrics: Provide concrete data on engagement rates, audience demographics, or past event successes, demonstrating tangible value beyond just follower counts."
      ]
    }
  },
  {
    "id": "aws",
    "name": "AWS (Amazon Web Services)",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "aws-marketing@amazon.com",
    "contactForm": "https://aws.amazon.com/contact-us/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=aws.amazon.com",
    "dna": {
      "requirements": "Focus on cloud development, specific AWS services (e.g., AI/ML, serverless, data analytics), innovation, educating new users on cloud adoption. Audience should be technical and interested in scaling or building on AWS.",
      "dealStructure": "Flat fee sponsorships, AWS credits for participants/winners, co-marketing opportunities, access to AWS experts for content.",
      "pitchHelper": "Subject: Partnership Proposal: Reaching Cloud Developers with [Your Community/Platform Name]\n\nDear AWS Marketing Team,\n\nMy name is [Your Name] and I oversee [Your Community/Platform Name], a [brief description, e.g., prominent online platform for cloud architects / leading podcast for machine learning engineers / large-scale hackathon series focused on serverless technologies].\n\nWe have a highly engaged audience of [mention audience size and demographic, e.g., 100,000+ cloud professionals, primarily using/interested in AWS services for [specific use case, e.g., AI/ML, data analytics, web hosting]]. Given AWS's leadership in cloud innovation, we see a strong synergy with our mission to [explain your mission, e.g., educate and empower developers in the cloud space].\n\nWe are proposing a partnership to [explain your specific opportunity, e.g., sponsor our upcoming [Event Name] / integrate AWS content into our [Podcast/Newsletter] series / provide AWS credits for our developer challenges]. This would offer AWS [mention specific benefits, e.g., direct exposure to skilled cloud developers, lead generation for specific services, brand visibility as a thought leader].\n\nWould you be open to a brief discussion next week to explore how this collaboration could effectively reach and engage the AWS developer community?\n\nThank you for your time.\n\nSincerely,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Be Specific About AWS Services: Mention specific AWS services or solutions your audience uses or would benefit from (e.g., Lambda, EC2, S3, SageMaker) rather than just 'cloud,' demonstrating a clear understanding.",
        "Quantify Technical Impact: Highlight how your content or community drives *technical adoption* or problem-solving using AWS, aligning with their focus on practical application.",
        "Connect to a Larger Trend: Frame your proposal within a current industry trend that AWS is leading (e.g., AI/ML, sustainability in cloud, serverless evolution), showing strategic alignment."
      ]
    }
  },
  {
    "id": "microsoft-azure",
    "name": "Microsoft Azure",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "azureinfo@microsoft.com",
    "contactForm": "https://azure.microsoft.com/en-us/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=azure.microsoft.com",
    "dna": {
      "requirements": "Focus on Microsoft technologies, enterprise solutions, AI/ML, data platforms, hybrid cloud scenarios, developer advocacy. Audience should be technical, potentially focused on .NET, SQL Server, or enterprise migration.",
      "dealStructure": "Flat fee for sponsorships, Azure credits, co-marketing, technical content collaboration, speaking opportunities at Microsoft events.",
      "pitchHelper": "Subject: Partnership: Engaging the Azure Developer Community with [Your Platform]\n\nDear Microsoft Azure Partnerships Team,\n\nMy name is [Your Name] and I lead [Your Community/Platform Name], a [brief description, e.g., thriving community for enterprise developers / leading podcast exploring cloud architecture / highly anticipated hackathon for AI/ML solutions].\n\nWe have built a dedicated audience of [mention audience size and demographic, e.g., 60,000+ technical professionals, many of whom are actively leveraging Azure for [specific technologies, e.g., .NET applications, data warehousing, AI services]]. We believe our platform offers a unique opportunity for Azure to connect directly with this engaged and influential developer base.\n\nWe are reaching out to propose a partnership to [explain your specific opportunity, e.g., sponsor our upcoming [Event Name] / feature Azure solutions in our [content series] / provide Azure credits and mentorship for our participants]. This collaboration would enable Azure to [mention specific benefits, e.g., increase brand awareness among key developer segments, showcase new services, drive adoption of specific Azure features].\n\nWould you be available for a brief call next week to explore how we can align our efforts for mutual success?\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Reference Microsoft's Ecosystem: Specifically mention how your content or audience interacts with the broader Microsoft ecosystem (e.g., Visual Studio, GitHub, .NET), showing integration beyond just Azure itself.",
        "Focus on Enterprise/Business Value: Frame the partnership in terms of driving business outcomes, developer productivity, or specific industry solutions, which resonates well with Microsoft's enterprise focus.",
        "Highlight Technical Depth: Demonstrate a deep understanding of Azure's offerings by mentioning specific services or features relevant to your pitch, indicating a technically informed outreach."
      ]
    }
  },
  {
    "id": "google-cloud-platform",
    "name": "Google Cloud Platform (GCP)",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "cloud-partnerships@google.com",
    "contactForm": "https://cloud.google.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cloud.google.com",
    "dna": {
      "requirements": "Focus on open-source, data analytics, AI/ML, Kubernetes, developer productivity, global scale. Audience should be technical, interested in modern cloud practices, and potentially familiar with other Google technologies.",
      "dealStructure": "Flat fee sponsorships, GCP credits, co-marketing initiatives, access to Google Cloud experts, promotion via Google Cloud channels.",
      "pitchHelper": "Subject: Collaborating with Google Cloud: [Your Platform] for Next-Gen Developers\n\nDear Google Cloud Partnerships Team,\n\nMy name is [Your Name] and I lead [Your Community/Platform Name], a [brief description, e.g., vibrant community for data engineers / influential podcast focusing on AI/ML in the cloud / annual hackathon challenging developers with cutting-edge tech].\n\nOur audience of [mention audience size and demographic, e.g., 80,000+ developers, passionate about open-source, Kubernetes, and leveraging Google Cloud for [specific applications, e.g., data analytics, machine learning, scalable web services]] is a natural fit for Google Cloud's innovative platform. We admire GCP's commitment to cutting-edge technology and developer empowerment.\n\nWe are reaching out to explore a partnership to [explain your specific opportunity, e.g., sponsor our upcoming [Event Name] / create a dedicated content series around [GCP Service] / provide GCP credits for our community projects]. This collaboration would offer Google Cloud [mention specific benefits, e.g., direct engagement with a highly skilled developer base, increased visibility for new services, enhanced brand loyalty among early adopters].\n\nWould you be available for a brief discussion next week to delve deeper into this exciting opportunity?\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Highlight Innovation & Open Source: Emphasize how your content or community aligns with Google Cloud's reputation for innovation, open-source contributions, and next-gen technologies (e.g., Kubernetes, TensorFlow, Go).",
        "Showcase Data & AI/ML Focus: If relevant, specifically mention how your audience or content engages with data analytics, machine learning, or AI services, as these are key pillars for GCP.",
        "Connect to Google's Broader Ecosystem: Mentioning familiarity or integration with other Google products (e.g., Android, Chrome, Firebase) can demonstrate a broader alignment with Google's strategic vision."
      ]
    }
  },
  {
    "id": "databricks",
    "name": "Databricks",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partners@databricks.com",
    "contactForm": "https://www.databricks.com/company/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=databricks.com",
    "dna": {
      "requirements": "Focus on data science, machine learning, data engineering, Apache Spark, Delta Lake, Lakehouse architecture, cloud data platforms. Audience should be data professionals, data scientists, ML engineers, or anyone working with large-scale data.",
      "dealStructure": "Flat fee sponsorships, product access/credits, co-marketing initiatives, guest spots on Databricks content, access to experts.",
      "pitchHelper": "Subject: Partnership Opportunity: Empowering Data Professionals with Databricks on [Your Platform]\n\nDear Databricks Partnerships Team,\n\nMy name is [Your Name] and I lead [Your Community/Platform Name], a [brief description, e.g., highly engaged community for data scientists / popular podcast for machine learning engineers / dedicated newsletter for big data architects].\n\nOur audience of [mention audience size and demographic, e.g., 55,000+ data professionals, keenly interested in topics like Apache Spark, Delta Lake, and building scalable Lakehouse architectures] aligns perfectly with Databricks' mission to unify data, analytics, and AI. We recognize Databricks as a leader in the data intelligence platform space.\n\nWe are proposing a partnership to [explain your specific opportunity, e.g., sponsor our upcoming [Event Name] / create educational content showcasing the Databricks Lakehouse Platform / offer Databricks access for our community challenges]. This collaboration would provide Databricks [mention specific benefits, e.g., direct access to a highly relevant technical audience, increased awareness of new features, thought leadership positioning among data practitioners].\n\nCould we schedule a brief introductory call next week to discuss how a partnership could deliver significant value to Databricks?\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Speak the 'Data Language': Use specific terms like 'Lakehouse,' 'Delta Lake,' 'MLflow,' 'Apache Spark,' 'data bricks notebook' to demonstrate domain expertise and target their specific product offerings.",
        "Quantify Data Professional Reach: Emphasize the quality and professional level of your audience (e.g., 'senior data scientists,' 'ML engineers,' 'data architects') rather than just general 'developers.'",
        "Highlight AI/ML Integration: Databricks is heavily invested in AI/ML. If your content touches on these areas, make it a prominent part of your pitch, demonstrating alignment with their strategic focus."
      ]
    }
  },
  {
    "id": "snyk",
    "name": "Snyk",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@snyk.io",
    "contactForm": "https://snyk.io/contact-us/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=snyk.io",
    "dna": {
      "requirements": "Creators focused on software development, cloud-native technologies, DevOps, open source security, or application security. Audience should consist of active developers, security professionals, or engineers engaged in building secure software. Content must be clean, professional, and align with Snyk's mission of developer-first security.",
      "dealStructure": "Typically offers flat fee sponsorships for podcasts, newsletters, or event appearances. May provide Snyk credits or licenses for product reviews, tutorials, or open-source project integration. Opportunities for co-marketing and potential B2B partnerships with larger communities.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating Developer Security with Snyk & [Your Channel/Platform Name]\n\nDear Snyk Team,\n\nMy name is [Your Name] and I run [Your Channel/Platform Name], a [brief description of your content, e.g., podcast for cloud-native developers, newsletter on secure coding practices] with an engaged audience of [mention audience size and type, e.g., 60,000 active developers and security engineers].\n\nI've been following Snyk's work in [mention something specific you admire, e.g., empowering developers with security tools, their focus on open source] and believe our audiences deeply align. My community is constantly looking for practical solutions to integrate security early in the development lifecycle, and Snyk's developer-first approach is exactly what resonates with them.\n\nI propose a [type of collaboration, e.g., sponsored segment on our upcoming podcast series, dedicated review on our blog, inclusion in our newsletter] to introduce Snyk's capabilities, particularly around [mention a specific Snyk product/feature, e.g., Snyk Open Source, Snyk Code], to my audience. I am confident this partnership would provide valuable insights to my community and drive engagement for Snyk.\n\nWould you be open to a brief chat to discuss how we can collaborate and create impactful content together? I've attached our media kit for your review.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "**Highlight audience demographics**: Clearly articulate that your audience consists of active developers, engineers, or security professionals. Quantify engagement metrics relevant to Snyk's target.",
        "**Demonstrate product familiarity**: Show you understand Snyk's value proposition (e.g., developer-first security, open-source focus) and how it genuinely fits your content, rather than a generic pitch.",
        "**Propose specific, relevant content ideas**: Instead of just asking for sponsorship, suggest concrete ways you can showcase Snyk (e.g., a tutorial on integrating Snyk into a CI/CD pipeline, a discussion on a recent vulnerability mitigated by Snyk)."
      ]
    }
  },
  {
    "id": "fauna",
    "name": "Fauna",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@fauna.com",
    "contactForm": "https://fauna.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=fauna.com",
    "dna": {
      "requirements": "Creators focusing on modern web development, serverless architectures, JAMstack, database technologies, GraphQL, or applications requiring globally distributed data. Audience should include developers, software architects, and tech leads interested in scalable and flexible backend solutions. Content must be high-quality and technically sound.",
      "dealStructure": "Offers flat fee sponsorships for podcasts and newsletters. May provide free Fauna credits or advanced API access for tutorials, coding streams, or open-source projects demonstrating Fauna's capabilities. Opportunities for co-marketing and integration within developer ecosystems.",
      "pitchHelper": "Subject: Collaboration Opportunity: Exploring Serverless Data with Fauna & [Your Channel/Platform Name]\n\nDear Fauna Team,\n\nI'm [Your Name], the creator behind [Your Channel/Platform Name], a [brief description of your content, e.g., YouTube channel for modern web developers, newsletter covering serverless tech]. My audience of [mention audience size and type, e.g., 75,000 developers building with serverless and JAMstack] is always seeking innovative database solutions for their projects.\n\nFauna's unique document-relational model and global consistency have caught my attention, especially its seamless integration with [mention a relevant tech stack, e.g., GraphQL, Next.js]. I believe there's a fantastic opportunity to showcase Fauna's power to my community.\n\nI'd like to propose a [type of collaboration, e.g., dedicated video tutorial on building an app with Fauna and Next.js, a sponsored segment in our next podcast episode discussing distributed databases] that highlights [mention a specific Fauna feature, e.g., its GraphQL API, ACID transactions, serverless nature]. I'm confident this partnership would provide immense value to my audience and drive awareness for Fauna.\n\nWould you be open to a brief discussion about this potential collaboration? I've attached our media kit for your review.\n\nThank you for your time.\n\nSincerely,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "**Show technical understanding**: Demonstrate familiarity with Fauna's unique selling points (e.g., GraphQL API, serverless, global consistency) and explain how you can articulate these to a technical audience.",
        "**Target specific use cases**: Propose content ideas that directly relate to problems Fauna solves for developers (e.g., authentication, real-time data, serverless functions).",
        "**Emphasize developer audience**: Clearly state the technical expertise and active engagement of your audience, making it clear they are potential Fauna users."
      ]
    }
  },
  {
    "id": "superhuman",
    "name": "Superhuman",
    "type": "brand",
    "category": "Productivity",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "hello@superhuman.com",
    "contactForm": "https://superhuman.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=superhuman.com",
    "dna": {
      "requirements": "Creators targeting high-performing professionals, executives, entrepreneurs, or anyone deeply invested in personal productivity, email management, and workflow optimization. Audience should value premium tools and efficiency. Content must be polished, professional, and align with Superhuman's brand image of speed and elegance.",
      "dealStructure": "Primarily offers flat fee sponsorships for newsletters, podcasts, or reviews. May provide complimentary Superhuman subscriptions for creators to authentically review and showcase the product. Potential for referral partnerships for content driving new user sign-ups.",
      "pitchHelper": "Subject: Elevating Productivity: Partnership with Superhuman & [Your Channel/Platform Name]\n\nDear Superhuman Team,\n\nI'm [Your Name], the creator behind [Your Channel/Platform Name], a [brief description of your content, e.g., newsletter for busy founders, podcast on optimizing work performance] reaching [mention audience size and type, e.g., 80,000 professionals focused on maximizing their productivity].\n\nMy audience is always seeking tools that provide a significant edge in efficiency and focus, and Superhuman's reputation for speed, intelligent features, and a superior email experience makes it a perfect fit for our content.\n\nI'd love to explore a partnership that introduces Superhuman to my highly engaged community. I envision a [type of collaboration, e.g., sponsored segment in our weekly newsletter highlighting Superhuman's key features, a dedicated review and tutorial on how Superhuman transformed my email workflow, a discussion on email best practices featuring Superhuman]. I believe this would resonate deeply with my audience who are constantly striving for inbox zero and peak performance.\n\nWould you be open to a quick call to discuss how we can create a compelling story together? You can find more details about our reach in the attached media kit.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "**Focus on 'time saved' and 'efficiency gains'**: Frame your pitch around how Superhuman's product directly translates to quantifiable benefits for a professional audience, aligning with their core value proposition.",
        "**Highlight professionalism and premium audience**: Emphasize that your audience consists of discerning professionals who appreciate high-quality tools and are willing to invest in solutions that truly improve their workflow.",
        "**Demonstrate personal experience**: If you've used Superhuman, mention your positive experience and specific features you love. Authenticity is key for a premium brand like this."
      ]
    }
  },
  {
    "id": "storyblok",
    "name": "Storyblok",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@storyblok.com",
    "contactForm": "https://www.storyblok.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=storyblok.com",
    "dna": {
      "requirements": "Creators focused on modern web development, headless CMS, JAMstack, front-end frameworks (React, Vue, Next.js, Nuxt.js), content management, or digital experiences. Audience should consist of developers, content strategists, agencies, and technical decision-makers. Content must be high-quality, educational, and demonstrate technical expertise.",
      "dealStructure": "Offers flat fee sponsorships for podcasts, newsletters, and event keynotes. May provide free Storyblok licenses or credits for building showcase projects, tutorials, or open-source integrations. Opportunities for affiliate commissions and strategic B2B partnerships with agencies or developer communities.",
      "pitchHelper": "Subject: Headless CMS Partnership: Showcasing Storyblok to [Your Channel/Platform Name] Developers\n\nDear Storyblok Partnerships Team,\n\nI'm [Your Name], creator of [Your Channel/Platform Name], a [brief description of your content, e.g., YouTube channel for modern front-end developers, leading newsletter on JAMstack architecture] with a dedicated audience of [mention audience size and type, e.g., 55,000 developers building next-gen web experiences].\n\nMy community is constantly seeking flexible and powerful content solutions, and Storyblok's visual editor, component-based approach, and developer-friendly API truly stand out in the headless CMS space. I believe it's an ideal tool to introduce to my audience.\n\nI'd like to propose a collaboration to highlight Storyblok's capabilities. This could involve a [type of collaboration, e.g., comprehensive tutorial on building a site with Storyblok and Nuxt.js, a sponsored deep-dive into Storyblok's visual editor for content teams, an integration guide for a popular framework]. My goal would be to demonstrate how Storyblok empowers developers and content creators alike.\n\nWould you be available for a brief call to explore how we can create engaging and educational content together? Our media kit is attached for your convenience.\n\nThank you for your consideration.\n\nWarm regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "**Focus on the 'why' for headless**: Articulate why Storyblok's headless approach specifically benefits your audience of developers or content creators, connecting it to modern development trends.",
        "**Showcase technical project ideas**: Instead of just generic sponsorship, suggest specific, valuable technical content you can create (e.g., building a multi-language site, integrating with specific frameworks, using webhooks).",
        "**Highlight developer-centric metrics**: If applicable, provide metrics like average view duration for technical content, click-through rates on developer resources, or engagement in your dev community."
      ]
    }
  },
  {
    "id": "census",
    "name": "Census",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@getcensus.com",
    "contactForm": "https://www.getcensus.com/partnerships",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=getcensus.com",
    "dna": {
      "requirements": "Creators targeting data professionals (data engineers, data analysts, marketing operations, product managers) involved in the modern data stack, reverse ETL, customer data platforms, or business intelligence. Audience should be actively seeking solutions to operationalize their data. Content must be highly technical, insightful, and relevant to data workflows.",
      "dealStructure": "Typically offers flat fee sponsorships for data-focused podcasts, newsletters, and conference appearances. Opportunities for co-marketing through webinars or joint content creation around data operationalization. May consider affiliate models for relevant referral partners.",
      "pitchHelper": "Subject: Partnership Opportunity: Operationalizing Data with Census & [Your Channel/Platform Name]\n\nDear Census Team,\n\nI'm [Your Name], the host/creator of [Your Channel/Platform Name], a [brief description of your content, e.g., podcast for data engineers, newsletter covering the modern data stack] with an engaged audience of [mention audience size and type, e.g., 65,000 data professionals and analytics leaders].\n\nMy community is deeply invested in leveraging data effectively across their organizations, and I consistently hear about the challenges of getting data *out* of the warehouse and *into* operational tools. Census's leadership in the Reverse ETL space makes it incredibly relevant to their needs.\n\nI propose a collaboration to introduce Census's capabilities to my audience. This could take the form of a [type of collaboration, e.g., sponsored segment discussing the value of Reverse ETL in modern marketing, a dedicated episode interviewing a Census expert on data activation strategies, a tutorial showing a specific Census integration]. I'm confident this partnership would provide tangible value to my audience and drive engagement for Census.\n\nWould you be open to a brief conversation to explore how we can create impactful content together? Our media kit is attached for your review.\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "**Speak their language (data stack)**: Use terminology relevant to the modern data stack (e.g., data warehouse, Reverse ETL, operational analytics, data activation) to demonstrate your understanding of their domain.",
        "**Highlight audience's role**: Clearly state that your audience consists of data engineers, analysts, or marketing ops professionals who directly benefit from solutions like Census.",
        "**Focus on problem-solving**: Frame your pitch around how Census solves a critical problem for your audience (e.g., getting data to CRMs, personalizing customer experiences, improving marketing ROI) rather than just a feature list."
      ]
    }
  },
  {
    "id": "contentful",
    "name": "Contentful",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@contentful.com",
    "contactForm": "https://www.contentful.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=contentful.com",
    "dna": {
      "requirements": "Target audience includes developers, content managers, and digital agencies interested in modern web development, headless architecture, and Jamstack. Requires clean, professional content and a minimum reach for podcasts or newsletters.",
      "dealStructure": "Flat payout for podcast episodes/spots, newsletter inclusions, event booths, and potential speaking opportunities at Contentful-sponsored events.",
      "pitchHelper": "Subject: Sponsorship Opportunity: [Creator Name/Podcast Name] x Contentful - Elevating Developer Content\n\nDear Contentful Partnerships Team,\n\nI'm reaching out from [Your Name/Creator Name], host/owner of [Your Podcast/Newsletter/Channel], where we consistently deliver high-quality content to an engaged audience of [mention audience type, e.g., developers, content strategists, Jamstack enthusiasts]. With [X] subscribers/listeners and an average [Y]% engagement rate, our platform is a trusted resource for those building modern digital experiences.\n\nWe deeply admire Contentful's commitment to empowering developers and content teams with its flexible headless CMS. We believe our audience would greatly benefit from learning more about how Contentful streamlines content delivery and development workflows.\n\nWe are particularly interested in exploring a sponsorship for our [upcoming series/specific segment/newsletter edition] where we plan to discuss [relevant topic, e.g., 'The Future of Headless CMS,' 'Scaling Content with APIs']. This would be an excellent opportunity to introduce Contentful to highly relevant professionals seeking powerful content infrastructure.\n\nCould you share any information regarding your creator or content sponsorship programs? I've attached our media kit for your review.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Link to Content]",
      "pitchTips": [
        "Personalize with specific content context: Reference a recent Contentful blog post, feature, or announcement in your pitch to show you've done your research and understand their current focus.",
        "Highlight technical audience overlap: Clearly articulate how your audience's technical profile (e.g., specific tech stack usage, job roles) directly aligns with Contentful's ideal user base beyond just general 'developers.'",
        "Propose a unique integration idea: Instead of just offering a standard ad read, suggest a creative way to feature Contentful (e.g., a tutorial series, a mini-project demonstrating its use, a themed discussion around headless architecture challenges Contentful solves)."
      ]
    }
  },
  {
    "id": "hasura",
    "name": "Hasura",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@hasura.io",
    "contactForm": "https://hasura.io/community/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=hasura.io",
    "dna": {
      "requirements": "Focus on developers, particularly those interested in GraphQL, databases (Postgres), real-time applications, and backend development. Requires an active, engaged developer audience and technical, relevant content.",
      "dealStructure": "Flat payout for video integrations, podcast reads, workshop support, hackathon prizes, and event booths.",
      "pitchHelper": "Subject: Partnering with Hasura: Elevating GraphQL and Backend Development for [Your Audience]\n\nDear Hasura Community/Partnerships Team,\n\nI'm [Your Name], content creator behind [Your Channel/Blog/Podcast], dedicated to exploring cutting-edge tools and best practices in modern backend and application development for an audience of [X] active developers. Our community is deeply engaged with topics like real-time data, API efficiency, and database management.\n\nI've been a long-time admirer of Hasura's powerful GraphQL engine, particularly its ability to instantly generate GraphQL APIs over new and existing databases. I believe my audience, who are constantly seeking ways to accelerate their development cycles and build scalable applications, would find immense value in learning more about Hasura's capabilities.\n\nI'm proposing a collaboration to create [mention specific content idea, e.g., a tutorial series on building a real-time app with Hasura, a deep-dive podcast episode on GraphQL performance, sponsoring a hackathon focused on backend APIs]. This would be a fantastic opportunity to showcase Hasura to a highly targeted and enthusiastic developer community.\n\nCould you guide me on your sponsorship or community partnership opportunities? My media kit is attached for your review.\n\nThank you for your time.\n\nSincerely,\n[Your Name]\n[Your Website/Content Link]",
      "pitchTips": [
        "Demonstrate GraphQL/Database proficiency: Show concrete examples in your content or portfolio that prove your understanding of GraphQL, database concepts, and developer pain points that Hasura solves.",
        "Focus on specific use cases: Instead of a generic 'Hasura is cool,' propose content around a specific problem (e.g., 'how to build a real-time chat app,' 'integrating with existing REST APIs,' 'optimizing database queries') where Hasura shines.",
        "Highlight community involvement: If you host local meetups, online communities, or speak at events, mention this to demonstrate your reach within the developer ecosystem beyond just your digital channels."
      ]
    }
  },
  {
    "id": "cloudinary",
    "name": "Cloudinary",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "marketing@cloudinary.com",
    "contactForm": "https://cloudinary.com/contact_us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cloudinary.com",
    "dna": {
      "requirements": "Focus on web developers, frontend developers, designers, and content managers dealing with image/video optimization and delivery. Requires quality content and technical relevance.",
      "dealStructure": "Flat payout for sponsored videos/articles, event support, and potential API credits for content creation.",
      "pitchHelper": "Subject: Sponsorship Opportunity: Optimizing Media with Cloudinary on [Your Platform Name]\n\nDear Cloudinary Marketing Team,\n\nI'm [Your Name], creator of [Your Channel/Blog/Podcast], a platform dedicated to [mention content focus, e.g., frontend development best practices, web performance optimization, modern media delivery]. Our audience of [X] developers and designers consistently seeks out tools that enhance user experience and streamline development workflows, particularly concerning media assets.\n\nCloudinary's comprehensive suite for image and video management, optimization, and delivery is a solution I deeply respect and believe our audience would greatly benefit from exploring. Your platform addresses critical challenges in web performance and responsive design that are highly relevant to our content.\n\nI'm proposing a collaboration to showcase Cloudinary's capabilities through [mention specific content idea, e.g., a tutorial series on responsive images, a deep-dive into video transformations, a case study on optimizing a website's media assets]. This would be an ideal opportunity to reach a highly engaged audience eager to improve their media workflows.\n\nCould you please share details on your creator sponsorship programs? My media kit is attached for your review.\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Content Link]",
      "pitchTips": [
        "Demonstrate visual content expertise: Show prior content where you've discussed or worked with images/videos, proving your understanding of media challenges and how Cloudinary fits into the solution.",
        "Highlight performance metrics: If your content focuses on web performance, link this directly to Cloudinary's benefits (e.g., faster load times, reduced bandwidth) and show how you can effectively communicate these advantages.",
        "Propose a creative use case beyond basic delivery: Suggest demonstrating advanced Cloudinary features like AI-based cropping, video manipulation, or dynamic overlays, showcasing a deeper understanding of the product's potential."
      ]
    }
  },
  {
    "id": "fivetran",
    "name": "Fivetran",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@fivetran.com",
    "contactForm": "https://www.fivetran.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=fivetran.com",
    "dna": {
      "requirements": "Focus on data engineers, data analysts, developers working with data pipelines, and business intelligence professionals. Audience must be interested in data integration, ETL/ELT, and cloud data warehouses. Requires professional, business-focused content.",
      "dealStructure": "Flat payout for podcast sponsorships, webinar collaborations, event presence, and featured content opportunities.",
      "pitchHelper": "Subject: Collaboration Opportunity: Data Integration with Fivetran on [Your Platform Name]\n\nDear Fivetran Partnerships/Marketing Team,\n\nI'm [Your Name], host/creator of [Your Podcast/Newsletter/Channel], a platform dedicated to [mention content focus, e.g., data engineering best practices, cloud analytics, modern data stack]. Our audience of [X] data professionals and developers are constantly seeking efficient and reliable solutions for data integration and transformation.\n\nFivetran's reputation as a leader in automated data movement and its extensive connector library make it an invaluable tool for any data-driven organization. I believe our audience, who are actively building and optimizing data pipelines, would greatly benefit from learning more about how Fivetran simplifies complex data challenges.\n\nI'm interested in exploring a potential sponsorship for [mention specific content idea, e.g., an episode discussing the challenges of data replication, a series on building a robust data warehouse, a newsletter feature on simplifying ETL]. This would be an excellent opportunity to showcase Fivetran's capabilities to a highly targeted community of data practitioners.\n\nCould you share details on your content partnership programs? My media kit is available for your review.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Content Link]",
      "pitchTips": [
        "Quantify data-related audience pain points: Frame your content idea around specific, measurable pain points in data integration (e.g., 'manual ETL takes X hours,' 'data latency hinders Y decisions') that Fivetran directly solves, demonstrating market understanding.",
        "Align with their target data stack: If your audience is heavily invested in a specific cloud data warehouse (Snowflake, BigQuery, Redshift) or BI tool, highlight this as Fivetran integrates directly with these, showing a perfect synergy.",
        "Propose a 'before & after' content piece: Offer to create content that contrasts the complexity of manual data integration with the simplicity and efficiency gained by using Fivetran, providing a clear value proposition for viewers."
      ]
    }
  },
  {
    "id": "prisma",
    "name": "Prisma",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Nano (under 10k)",
    "contactEmail": "community@prisma.io",
    "contactForm": "https://www.prisma.io/community/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=prisma.io",
    "dna": {
      "requirements": "Focus on developers, particularly those working with Node.js, TypeScript, databases, ORMs, and backend development. Requires an active, engaged developer audience and technical content with practical examples.",
      "dealStructure": "Flat payout for video integrations, podcast reads, workshop support, hackathon prizes, and API credits.",
      "pitchHelper": "Subject: Elevating Developer Workflows: [Your Platform Name] x Prisma Sponsorship\n\nDear Prisma Community Team,\n\nI'm [Your Name], creator of [Your Channel/Blog/Podcast], a platform dedicated to exploring modern backend development, database solutions, and developer productivity for an engaged audience of [X] developers, primarily focused on Node.js and TypeScript ecosystems.\n\nPrisma's innovative ORM and database toolkit have significantly streamlined data access for countless developers, and I've personally been impressed by its type safety and developer experience. I believe my audience, who are constantly seeking to build robust and efficient backend applications, would greatly benefit from a deeper dive into Prisma.\n\nI'm reaching out to propose a partnership where I can showcase Prisma's power through [mention specific content idea, e.g., a tutorial series on integrating Prisma with Next.js, a deep-dive episode on database migrations with Prisma Migrate, a live-coding session demonstrating Prisma Client]. This would be a fantastic opportunity to reach a highly relevant and active segment of the developer community.\n\nCould you share information about your creator or community sponsorship programs? My media kit is attached for your review.\n\nThank you for your consideration.\n\nSincerely,\n[Your Name]\n[Your Website/Content Link]",
      "pitchTips": [
        "Showcase existing ORM/Database knowledge: Highlight any past content or projects where you've worked with databases, SQL, or other ORMs to establish credibility and demonstrate a solid foundation for discussing Prisma.",
        "Target specific Prisma features: Instead of a generic overview, propose content that focuses on a particularly powerful or often-misunderstood Prisma feature (e.g., Prisma Migrate, data proxies, relations, raw queries) to show a deep product interest.",
        "Suggest a code-focused collaboration: Offer to create a practical, open-source project or snippet that utilizes Prisma in a novel way, providing tangible value and a reusable asset for the community that Prisma can also promote."
      ]
    }
  },
  {
    "id": "aiven-io",
    "name": "Aiven",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "marketing@aiven.io",
    "contactForm": "https://aiven.io/company/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=aiven.io",
    "dna": {
      "requirements": "Expertise in data technologies (Kafka, PostgreSQL, M3, Redis, OpenSearch), active developer/data engineering audience, high-quality technical content (tutorials, deep dives, architecture).",
      "dealStructure": "Flat fee for content (videos, blog posts), speaking slots, co-marketing, potential long-term content series.",
      "pitchHelper": "Subject: Partnership Proposal: Enhancing Developer Education with [Your Name/Brand] & Aiven\n\nHi Aiven Team,\n\nMy name is [Your Name] and I'm a [Your Role/Creator Type] focused on [Your Niche, e.g., data engineering, backend development, open-source databases]. My [Platform, e.g., YouTube channel, podcast, blog] reaches [Audience Size] developers and engineers who are deeply interested in efficient data infrastructure and scalable solutions.\n\nI've been impressed with Aiven's commitment to managed open-source data technologies, especially your offerings for [mention specific Aiven product, e.g., Apache Kafka, PostgreSQL]. I believe my audience would greatly benefit from understanding how Aiven simplifies deployment and management of these critical services.\n\nI propose creating [Specific Content Idea, e.g., a tutorial series on deploying a Kafka cluster with Aiven, a deep-dive into Aiven for PostgreSQL performance] that highlights the value proposition of Aiven to a highly engaged and relevant technical audience.\n\nWould you be open to a brief chat to discuss how we could collaborate? I'm confident we can deliver significant value in educating developers on Aiven's capabilities.\n\nBest regards,\n[Your Name]\n[Link to Your Portfolio/Platform]",
      "pitchTips": [
        "Emphasize Technical Value: Use subject lines and opening sentences that immediately convey technical understanding and value to their developer-focused marketing team (e.g., 'Exploring Kafka on Aiven for X Devs').",
        "Reference Specific Aiven Products: Show you've done your homework by mentioning specific managed services like Apache Kafka, PostgreSQL, or M3 in your pitch, rather than just 'data solutions.'",
        "Highlight Developer Audience: Clearly state your audience size and *type* (e.g., '100k data engineers,' 'active open-source contributors') to demonstrate alignment with their target market."
      ]
    }
  },
  {
    "id": "hetzner",
    "name": "Hetzner",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@hetzner.com",
    "contactForm": "https://www.hetzner.com/support/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=hetzner.com",
    "dna": {
      "requirements": "Audience interested in self-hosting, bare metal, VPS, cloud servers, open-source projects, cost-efficiency. Content demonstrating practical use cases, benchmarks, tutorials.",
      "dealStructure": "Free server resources, flat fee for sponsored content (videos, blog posts), affiliate commission.",
      "pitchHelper": "Subject: Collaboration Idea: Showcasing Hetzner Cloud for [Your Niche] Developers\n\nHello Hetzner Team,\n\nMy name is [Your Name], and I run [Your Platform Name], a [Your Platform Type] focused on [Your Niche, e.g., self-hosting, budget-friendly cloud deployments, open-source projects]. My community of [Audience Size] developers and enthusiasts regularly seeks reliable, performant, and cost-effective hosting solutions.\n\nI've been a long-time admirer and user of Hetzner's services, particularly [mention specific service, e.g., Hetzner Cloud for its NVMe performance, dedicated servers for raw power]. I believe my audience would greatly appreciate content demonstrating how to leverage Hetzner for [Specific Use Case, e.g., deploying a robust web application, setting up a media server, running a dev environment].\n\nI'd love to propose creating [Specific Content Idea, e.g., a video tutorial on setting up a Docker swarm on Hetzner Cloud, a blog post comparing Hetzner's performance for X workload] that highlights the practical advantages of Hetzner for real-world projects.\n\nWould you be interested in exploring a potential sponsorship to bring this valuable content to my engaged audience?\n\nThank you,\n[Your Name]\n[Link to Your Portfolio/Platform]",
      "pitchTips": [
        "Focus on Practicality & Cost-Efficiency: Hetzner users prioritize value. Frame your pitch around how you can demonstrate their services' practical benefits and cost-effectiveness to a relevant audience.",
        "Mention Specific Hetzner Services: Clearly state which Hetzner products (Cloud, Dedicated, Storage Box) you plan to feature to show you understand their offerings and target the right internal team.",
        "Highlight Self-Hosting/DevOps Audience: Explicitly mention that your audience consists of developers, sysadmins, or self-hosters who are making infrastructure decisions, aligning with Hetzner's user base."
      ]
    }
  },
  {
    "id": "strapi",
    "name": "Strapi",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@strapi.io",
    "contactForm": "https://strapi.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=strapi.io",
    "dna": {
      "requirements": "Audience of frontend developers, backend developers, content managers, JAMstack/headless CMS enthusiasts. Content focused on tutorials, integration guides, use cases with popular frameworks (React, Vue, Next.js, Nuxt.js).",
      "dealStructure": "Flat fee for content, access to Strapi Cloud, co-marketing, feature on their community channels.",
      "pitchHelper": "Subject: Collaboration Idea: Bringing Strapi to [Your Niche] Developers\n\nHi Strapi Community Team,\n\nMy name is [Your Name], and I create [Platform Type, e.g., video tutorials, articles] for a community of [Audience Size] developers focused on [Your Niche, e.g., modern web development, headless CMS implementations, JAMstack architectures].\n\nI'm a big advocate for open-source tools that empower developers, and Strapi stands out as an exceptional headless CMS. I've been particularly impressed with [mention specific Strapi feature, e.g., its flexibility, plugin ecosystem, Strapi Cloud's ease of use].\n\nI'd love to propose creating [Specific Content Idea, e.g., a tutorial series on building a Next.js app with Strapi backend, a deep dive into Strapi's custom field capabilities] that would resonate perfectly with my audience who are actively looking for robust content management solutions.\n\nAre you currently exploring partnerships with creators who can educate and inspire the developer community about Strapi's capabilities? I'm confident this collaboration would drive engagement and adoption.\n\nLooking forward to hearing from you.\n\nBest regards,\n[Your Name]\n[Link to Your Portfolio/Platform]",
      "pitchTips": [
        "Emphasize Community & Open Source: Strapi has a strong open-source community ethos. Frame your pitch around contributing to this community and educating developers, rather than just transactional sponsorship.",
        "Reference Frontend Frameworks: Show you understand their ecosystem by mentioning popular frontend frameworks (React, Next.js, Vue, Nuxt.js) that often integrate with Strapi.",
        "Target 'Community' Email: Directing your email to 'community@strapi.io' (or similar) instead of general info shows you've researched their structure and understand their emphasis on community building."
      ]
    }
  },
  {
    "id": "convex",
    "name": "Convex",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Nano (under 10k)",
    "contactEmail": "hello@convex.dev",
    "contactForm": "https://www.convex.dev/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=convex.dev",
    "dna": {
      "requirements": "Audience of full-stack developers, frontend developers, real-time app builders. Content focused on building modern web apps, real-time features, backend-as-a-service, serverless.",
      "dealStructure": "Flat fee for sponsored content (tutorials, project builds), free usage credits, co-marketing opportunities.",
      "pitchHelper": "Subject: Partnership Idea: Building Real-Time Apps with Convex for [Your Audience]\n\nHi Convex Team,\n\nMy name is [Your Name], and I run [Your Platform Name], where I teach [Your Audience, e.g., full-stack developers, React engineers] how to build modern, performant web applications to my [Audience Size] audience.\n\nI've been following Convex's innovative approach to backend development with great interest, particularly its focus on real-time capabilities and ease of use for building dynamic applications. [Mention specific feature, e.g., reactive queries, integrated database, functions].\n\nI believe my audience, who are constantly looking for ways to streamline their development workflow and add powerful features, would greatly benefit from understanding how Convex can empower them.\n\nI'd love to propose creating [Specific Content Idea, e.g., a video tutorial series on building a collaborative app with Convex and React, a blog post exploring Convex's real-time updates for a chat application] to showcase its advantages.\n\nWould you be open to a quick discussion about a potential content partnership?\n\nBest regards,\n[Your Name]\n[Link to Your Portfolio/Platform]",
      "pitchTips": [
        "Focus on 'Real-time' & 'Full-Stack': Convex's core value proposition is real-time, full-stack development. Use these keywords in your subject and opening to immediately signal relevance.",
        "Show Technical Curiosity: Mentioning specific features like 'reactive queries,' 'integrated database,' or 'functions' demonstrates you've engaged with their product beyond surface level.",
        "Highlight Practical Project Builds: Convex is for *building*. Propose concrete project ideas (e.g., 'building a chat app,' 'collaborative whiteboard') that directly showcase their product in action to appeal to their use cases."
      ]
    }
  },
  {
    "id": "circleci",
    "name": "CircleCI",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partnerships@circleci.com",
    "contactForm": "https://circleci.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=circleci.com",
    "dna": {
      "requirements": "Audience of developers, DevOps engineers, software teams, CI/CD practitioners. Content focused on best practices, automation, specific language/framework integrations, cloud deployments, security in CI/CD.",
      "dealStructure": "Flat fee for sponsored content (webinars, blog posts, deep-dive videos), co-marketing, potential speaking engagements.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating CI/CD Practices with CircleCI & [Your Name/Brand]\n\nHi CircleCI Partnerships Team,\n\nMy name is [Your Name], and I specialize in creating [Platform Type, e.g., advanced tutorials, deep-dive videos, articles] for a highly engaged audience of [Audience Size] DevOps engineers and software developers at [Your Platform Name]. My content focuses on [Your Niche, e.g., modern software delivery, CI/CD best practices, cloud-native deployments].\n\nI've long admired CircleCI's robust and flexible CI/CD platform, which is a staple for many of my audience members. I believe there's a significant opportunity to educate and empower developers further by showcasing [mention specific CircleCI feature/advantage, e.g., Orbs, parallelism, enterprise features].\n\nI'd like to propose a content partnership where I create [Specific Content Idea, e.g., a tutorial series on optimizing CI/CD pipelines with CircleCI Orbs, a deep dive into securing pipelines with CircleCI for enterprise teams] that delivers practical value and drives adoption among your target users.\n\nAre you open to discussing how we can collaborate to reach and educate the developer community on advanced CI/CD strategies with CircleCI?\n\nThank you,\n[Your Name]\n[Link to Your Portfolio/Platform]",
      "pitchTips": [
        "Lead with DevOps/CI/CD Expertise: CircleCI's audience is highly technical. Start by showcasing your expertise in DevOps, CI/CD, or software delivery to establish credibility.",
        "Mention Specific Features (Orbs, Parallelism): Referencing distinct CircleCI features like Orbs, parallelism, or specific integrations demonstrates deep product knowledge and relevance.",
        "Target 'Partnerships' or 'Marketing' Department: Clearly directing your email to a partnerships or marketing email (if available) signals that you are seeking a business collaboration, not just support."
      ]
    }
  },
  {
    "id": "datadome",
    "name": "DataDome",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@datadome.co",
    "contactForm": "https://datadome.co/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=datadome.co",
    "dna": {
      "requirements": "Audience of web developers, security professionals, e-commerce managers, IT decision-makers. Content should relate to web security, bot protection, fraud prevention, API security, performance. Clean, professional content aligned with industry best practices.",
      "dealStructure": "Flat fee for sponsored content (podcast reads, newsletter ads, dedicated videos), potential for joint webinars or co-authored technical content, free trial access for audience.",
      "pitchHelper": "Subject: Partnership Proposal: Reaching {Audience Niche} with DataDome's Bot Protection\n\nDear DataDome Team,\n\nI'm [Your Name], creator of [Your Platform Name] ([Link to Platform]), where I reach an engaged audience of [mention audience size and demographic, e.g., '50,000 web developers and e-commerce professionals'].\n\nI've been following DataDome's work in [mention specific area, e.g., 'API security' or 'preventing online fraud'] and believe my audience would greatly benefit from learning about your industry-leading bot and online fraud protection solution. Many in my community are actively seeking ways to [mention a pain point DataDome solves, e.g., 'secure their websites against malicious bots' or 'improve their e-commerce conversion rates by eliminating bad traffic'].\n\nI propose a partnership to [suggest specific content format, e.g., 'feature DataDome in a dedicated podcast segment' or 'include an ad in my upcoming newsletter focused on web security']. We could explore topics such as [suggest relevant topics, e.g., 'the latest trends in bot attacks' or 'how DataDome helps protect user data'].\n\nHere's a link to my media kit/audience demographics: [Link to Media Kit]\n\nWould you be open to discussing how DataDome could reach my audience effectively?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Emphasize Niche Relevance: Clearly state how your audience aligns with DataDome's target (e.g., 'Our podcast reaches 15,000 IT security managers in the SaaS industry...').",
        "Showcase Technical Understanding: Briefly mention specific DataDome features or solutions (e.g., 'I've been impressed by your AI-driven bot detection...') to demonstrate you've done your homework.",
        "Propose Clear Value Metrics: Instead of just 'exposure,' offer specifics like 'average listenership/readership,' 'engagement rates,' or 'potential lead generation for relevant trial sign-ups.'"
      ]
    }
  },
  {
    "id": "kinde",
    "name": "Kinde",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@kinde.com",
    "contactForm": "https://kinde.com/contact-us/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=kinde.com",
    "dna": {
      "requirements": "Audience of developers, SaaS founders, product managers building new applications. Content should focus on developer experience, authentication, user management, identity solutions. Tech-focused and practical content.",
      "dealStructure": "Flat fee for sponsored segments/ads on developer podcasts/newsletters, potential for dedicated tutorials or code-along sessions using Kinde, free access to premium Kinde features for creator and audience giveaways.",
      "pitchHelper": "Subject: Collaboration Idea: Kinde for [Your Platform Name] Developer Audience\n\nHi Kinde Team,\n\nMy name is [Your Name], and I run [Your Platform Name] ([Link to Platform]), a [describe platform, e.g., 'popular YouTube channel for full-stack developers' or 'newsletter for early-stage SaaS founders'] with [X] subscribers/readers.\n\nI'm reaching out because I've been really impressed with Kinde's developer-first approach to authentication and user management – it simplifies a crucial part of building SaaS products. My audience frequently discusses challenges around [mention a pain point Kinde solves, e.g., 'implementing secure login flows' or 'managing user roles efficiently'].\n\nI believe Kinde would be an excellent fit for my content. I'd love to explore opportunities like [suggest content format, e.g., 'a sponsored segment in my upcoming video on building modern APIs' or 'a dedicated deep-dive article on integrating Kinde into a new project']. I'm confident my audience would find immense value in learning how Kinde can streamline their development process.\n\nHere's a link to my audience demographics/previous collaborations: [Link to Media Kit]\n\nWould you be open to a brief chat about this potential partnership?\n\nBest,\n[Your Name]",
      "pitchTips": [
        "Speak their Language: Use developer-centric terms and clearly articulate how Kinde solves real developer problems.",
        "Highlight Niche Dev Audience: Be specific about the type of developers you reach (e.g., 'Node.js developers,' 'React engineers,' 'SaaS founders').",
        "Offer a Technical Content Idea: Suggest a concrete tutorial or code example featuring Kinde to demonstrate immediate value and relevance to their product."
      ]
    }
  },
  {
    "id": "workos",
    "name": "WorkOS",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@workos.com",
    "contactForm": "https://workos.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=workos.com",
    "dna": {
      "requirements": "Audience of SaaS engineers, founders, product managers focused on selling to enterprise. Content should cover enterprise features (SSO, SCIM, Audit Logs), B2B SaaS growth, developer APIs, security. High-quality, professional technical content.",
      "dealStructure": "Flat fee for sponsored podcast segments/newsletter ads, co-marketing opportunities like joint webinars or guest posts, potential for API credits for testing/development.",
      "pitchHelper": "Subject: Exploring Partnership with WorkOS: Reaching Enterprise-Focused SaaS Builders\n\nDear WorkOS Partnerships Team,\n\nI'm [Your Name] from [Your Platform Name] ([Link to Platform]), a [describe platform, e.g., 'leading podcast for SaaS founders' or 'developer community focused on scaling B2B applications']. We consistently reach [mention audience size and type, e.g., 'over 40,000 engineers and product leaders at B2B SaaS companies'].\n\nI've been following WorkOS closely and see immense value in your platform for any SaaS company looking to conquer the enterprise market with essential features like SSO and SCIM. My audience frequently expresses the need for streamlined solutions to implement these complex features without getting bogged down.\n\nI envision a compelling partnership where we could [suggest content format, e.g., 'integrate a WorkOS sponsorship into our upcoming episode discussing enterprise readiness' or 'collaborate on a technical guide showcasing WorkOS implementation']. I'm confident that introducing WorkOS to my highly relevant audience would drive significant interest and awareness.\n\nMy media kit, including audience demographics and engagement rates, is available here: [Link to Media Kit]\n\nAre you available for a quick call to discuss how we can create a impactful campaign together?\n\nSincerely,\n[Your Name]",
      "pitchTips": [
        "Focus on Enterprise Value: Clearly articulate that your audience consists of builders who understand the pain points of selling to enterprise and the value of features like SSO and SCIM.",
        "Highlight SaaS Focus: Emphasize that your content specifically targets SaaS companies or those aspiring to be.",
        "Quantify Audience's Business Relevance: Instead of just 'developers,' specify 'SaaS developers,' 'CTOs of B2B startups,' or 'product managers scaling to enterprise.'"
      ]
    }
  },
  {
    "id": "plausible-analytics",
    "name": "Plausible Analytics",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Nano (under 10k)",
    "contactEmail": "hello@plausible.io",
    "contactForm": "https://plausible.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=plausible.io",
    "dna": {
      "requirements": "Audience interested in privacy, ethical tech, open-source software, web development, analytics, marketing. Content should align with their values (simplicity, transparency, privacy-first).",
      "dealStructure": "Flat fee for sponsored mentions or dedicated ad slots in newsletters/podcasts, free premium accounts for giveaways or personal use, affiliate link opportunities.",
      "pitchHelper": "Subject: Partnership Proposal: Plausible Analytics for my Privacy-Conscious Audience\n\nHello Plausible Team,\n\nMy name is [Your Name], and I run [Your Platform Name] ([Link to Platform]), a [describe platform, e.g., 'newsletter focused on ethical web development' or 'podcast exploring open-source alternatives'] with [X] highly engaged readers/listeners.\n\nI'm a big admirer of Plausible Analytics' commitment to privacy and simplicity – it's a breath of fresh air in the analytics space. My audience is constantly looking for tools that respect user data and offer transparent solutions, making Plausible a perfect fit for them.\n\nI'd love to explore a partnership where I could [suggest content format, e.g., 'feature Plausible in my next newsletter issue on privacy-friendly tools' or 'do a sponsored segment discussing the importance of ethical analytics on my podcast']. I believe this would resonate strongly with my community, who value both privacy and powerful, straightforward tools.\n\nYou can view my audience insights: [Link to Media Kit]\n\nWould you be interested in discussing a potential collaboration?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Emphasize Shared Values: Start by expressing genuine admiration for their privacy-first and open-source approach, demonstrating alignment.",
        "Target Specific Audience Niche: Mention if your audience is focused on open-source, privacy advocacy, indie hackers, or ethical tech to show precise relevance.",
        "Propose Authentic Integration: Suggest how Plausible could be naturally integrated into your content, perhaps by discussing its benefits in a real-world scenario or an ethical tech discussion."
      ]
    }
  },
  {
    "id": "balsamiq",
    "name": "Balsamiq",
    "type": "brand",
    "category": "Design",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "sales@balsamiq.com",
    "contactForm": "https://balsamiq.com/company/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=balsamiq.com",
    "dna": {
      "requirements": "Audience of UX/UI designers, product managers, developers, entrepreneurs, students interested in wireframing, prototyping, product design. Clean, educational content focusing on design workflow and ideation.",
      "dealStructure": "Flat fee for event sponsorships, free Balsamiq Cloud licenses for contest giveaways or community members, educational discounts for associated programs.",
      "pitchHelper": "Subject: Collaboration Opportunity: Balsamiq with [Your Platform Name]'s Design Community\n\nHi Balsamiq Team,\n\nI'm [Your Name], the creator behind [Your Platform Name] ([Link to Platform]), a [describe platform, e.g., 'thriving YouTube channel for aspiring UX designers' or 'newsletter for product managers and entrepreneurs'] with a dedicated following of [X] individuals passionate about design and product development.\n\nBalsamiq has long been a go-to tool for quick wireframing and ideation, and I know many in my community already use it or are looking for intuitive ways to visualize their ideas. Your focus on simplicity and efficiency aligns perfectly with the needs of my audience, who are always seeking tools to streamline their design workflow.\n\nI'd be excited to discuss a partnership that could involve [suggest content format, e.g., 'a sponsored segment in an upcoming video on prototyping workflows' or 'a dedicated review showcasing Balsamiq's new features']. We could also explore giveaways of Balsamiq licenses to engage my audience further.\n\nYou can view my audience demographics and engagement metrics here: [Link to Media Kit]\n\nWould you be open to a brief discussion about how we could collaborate to reach and educate the next generation of designers and product innovators?\n\nThanks,\n[Your Name]",
      "pitchTips": [
        "Show Visual Examples: If applicable, include a link to a previous design-related content piece you've created to showcase your expertise and content quality.",
        "Highlight Practical Application: Suggest ways your content could demonstrate Balsamiq's practical use cases for different roles (e.g., 'for rapid ideation in a startup,' 'for communicating ideas in a design sprint').",
        "Focus on Learning & Growth: Balsamiq often supports education; position your audience as learners or professionals looking to improve their skills, making the pitch more aligned with their community initiatives."
      ]
    }
  },
  {
    "id": "datastax",
    "name": "DataStax",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "community@datastax.com",
    "contactForm": "https://www.datastax.com/contact-us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=datastax.com",
    "dna": {
      "requirements": "Content focused on Apache Cassandra, real-time data, data streaming, cloud-native development, or open-source advocacy. Target audience should be developers, data engineers, or architects. High-quality technical content and clear explanations.",
      "dealStructure": "Flat fee for sponsored content (e.g., dedicated video, article, live stream), product access to Astra DB for content creation, potential for joint webinars or co-marketing activities.",
      "pitchHelper": "Subject: Partnership Opportunity: [Your Channel/Podcast Name] x DataStax (Astra DB/Cassandra Content)\n\nDear DataStax Team,\n\nI'm [Your Name] from [Your Channel/Podcast Name], a growing platform ([Number] subscribers/listeners) dedicated to [Your Niche, e.g., cloud-native development, data engineering, backend systems]. My audience is highly engaged with [Specific Technologies, e.g., distributed databases, open-source solutions, real-time data processing].\n\nI've been impressed by DataStax's commitment to Apache Cassandra and the innovation with Astra DB. I believe there's a significant synergy between DataStax's offerings and my audience's interests in scalable, high-performance data solutions.\n\nI propose creating [Type of Content, e.g., a dedicated video tutorial, a series of blog posts, a podcast segment] showcasing [Specific DataStax Product/Feature, e.g., Astra DB's serverless capabilities, getting started with Cassandra, building real-time apps]. My goal would be to provide valuable, practical insights to my community while highlighting how DataStax solves key challenges.\n\nYou can find examples of my work here: [Link to relevant content]. My media kit is attached for your review.\n\nWould you be open to discussing a potential collaboration?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Hyper-Target Content: Show concrete examples of how your content aligns with Cassandra, Astra DB, or real-time data topics. Mention specific features or use cases you plan to cover.",
        "Highlight Developer Audience: Emphasize that your audience consists primarily of developers, data engineers, or architects, as DataStax's target demographic is very technical.",
        "Suggest Specific Call-to-Action: Instead of a general 'partnership,' propose a clear deliverable like a tutorial series, a specific project build, or a 'deep dive' into a DataStax technology."
      ]
    }
  },
  {
    "id": "new-relic",
    "name": "New Relic",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "community@newrelic.com",
    "contactForm": "https://newrelic.com/contact-us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=newrelic.com",
    "dna": {
      "requirements": "Content focused on observability, APM, infrastructure monitoring, error tracking, cloud-native apps, or DevOps practices. Target audience of developers, SREs, or DevOps engineers. Clear value proposition for New Relic's platform.",
      "dealStructure": "Flat fee for dedicated content (e.g., video, blog post, live stream), mentions in podcasts, free access to New Relic platform features for content creation, co-promotion opportunities.",
      "pitchHelper": "Subject: Collaboration Proposal: Enhancing Observability with New Relic on [Your Platform Name]\n\nDear New Relic Team,\n\nMy name is [Your Name], and I run [Your Platform Name], a [Type of Platform, e.g., YouTube channel, podcast, newsletter] with a dedicated audience of [Number] [Target Audience, e.g., developers, DevOps engineers, SREs] passionate about [Specific Topics, e.g., building resilient systems, performance optimization, cloud infrastructure].\n\nI deeply appreciate New Relic's comprehensive approach to observability, which is a critical topic for my community. I believe a partnership could genuinely benefit my audience by illustrating how New Relic helps solve real-world challenges in monitoring and debugging complex applications.\n\nI propose creating [Type of Content, e.g., an in-depth tutorial, a practical demo, a discussion panel] focusing on [Specific New Relic Feature/Use Case, e.g., using APM for performance bottlenecks, setting up custom dashboards, integrating with cloud services]. I aim to deliver high-quality, practical content that resonates with engineers looking to improve their system's reliability and performance.\n\nYou can view my previous work here: [Link to relevant content]. My media kit is available upon request.\n\nWould you be interested in exploring a content collaboration?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Focus on 'Why Observability Matters': Frame your pitch around solving developer pain points related to system performance, debugging, or reliability, and how New Relic provides the solution.",
        "Show Technical Depth: Demonstrate a clear understanding of observability concepts and how New Relic fits into a modern tech stack. Mention specific New Relic products or features you'd like to highlight.",
        "Quantify Audience Engagement: Provide specific metrics beyond just follower count, such as average view duration, engagement rates, or demographic data that aligns with New Relic's target users."
      ]
    }
  },
  {
    "id": "confluent",
    "name": "Confluent",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@confluent.io",
    "contactForm": "https://www.confluent.io/contact-us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=confluent.io",
    "dna": {
      "requirements": "Content focused on Apache Kafka, real-time data streaming, event-driven architectures, or Confluent Platform/Cloud. Target audience of data engineers, software architects, or developers. Clear, technically accurate explanations are essential.",
      "dealStructure": "Flat fee for sponsored videos, articles, or workshops; free access to Confluent Cloud credits for content creation; co-marketing opportunities for highly relevant content.",
      "pitchHelper": "Subject: Exploring a Partnership: Real-time Data Streaming with Confluent on [Your Platform Name]\n\nDear Confluent Team,\n\nMy name is [Your Name], and I manage [Your Platform Name], a [Type of Platform, e.g., blog, YouTube channel, podcast] that reaches [Number] [Target Audience, e.g., data engineers, software architects, backend developers] passionate about [Specific Topics, e.g., distributed systems, event-driven architecture, data pipelines].\n\nI'm deeply impressed by Confluent's role in advancing Apache Kafka and real-time data streaming. My audience frequently seeks practical guidance on building scalable, event-driven applications, and I believe Confluent Cloud is an ideal solution to showcase.\n\nI propose creating [Type of Content, e.g., a tutorial series, a project build, a deep-dive analysis] demonstrating [Specific Confluent/Kafka Use Case, e.g., building a real-time analytics pipeline, integrating Kafka Connect with X, migrating to Confluent Cloud]. My aim is to provide valuable, hands-on content that educates my community on the power of event streaming with Confluent.\n\nExamples of my relevant work can be found here: [Link to relevant content]. I can provide a media kit detailing my audience demographics and engagement.\n\nWould you be open to discussing how a collaboration could benefit both our communities?\n\nSincerely,\n[Your Name]",
      "pitchTips": [
        "Demonstrate Kafka Expertise: Show prior knowledge or a strong interest in Apache Kafka and event streaming. This demonstrates you understand their core business.",
        "Focus on Specific Use Cases: Propose content that solves a clear problem for developers, e.g., 'how to build X with Kafka,' 'migrating Y to Confluent Cloud,' rather than a general overview.",
        "Highlight Data/Architect Audience: Emphasize that your audience consists of data professionals, architects, or senior developers who are likely to implement or recommend streaming platforms."
      ]
    }
  },
  {
    "id": "red-hat",
    "name": "Red Hat",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "community@redhat.com",
    "contactForm": "https://www.redhat.com/en/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=redhat.com",
    "dna": {
      "requirements": "Content focused on open source technologies, Linux, Kubernetes (OpenShift), Ansible, cloud-native development, or Java (Quarkus). Audience aligned with enterprise developers, sysadmins, or open-source enthusiasts. High-quality technical content and a clear understanding of Red Hat's ecosystem.",
      "dealStructure": "Flat fee for sponsored content (e.g., videos, articles, workshops), opportunities for joint presentations or webinars, access to Red Hat technologies for content creation, co-promotion through Red Hat Developer channels.",
      "pitchHelper": "Subject: Open Source & Developer Content Collaboration with Red Hat - [Your Channel/Platform Name]\n\nDear Red Hat Community/DevRel Team,\n\nMy name is [Your Name], and I operate [Your Channel/Platform Name], a [Type of Platform, e.g., YouTube channel, blog, podcast] with a dedicated audience of [Number] [Target Audience, e.g., developers, sysadmins, open source enthusiasts] keenly interested in [Specific Topics, e.g., cloud-native technologies, Kubernetes, Linux administration, open-source development].\n\nAs a long-time admirer of Red Hat's unwavering commitment to open source and its significant contributions to the developer ecosystem, I see immense potential for a collaboration. My community frequently engages with topics related to [Specific Red Hat Technologies, e.g., OpenShift, Ansible, Quarkus, RHEL], seeking practical guidance and insights.\n\nI propose creating [Type of Content, e.g., a series of tutorials, a deep-dive project, a comparative analysis] that highlights [Specific Red Hat Product/Initiative, e.g., getting started with OpenShift, automating with Ansible, building microservices with Quarkus]. My goal is to deliver high-quality, educational content that empowers developers to leverage Red Hat's powerful open-source solutions.\n\nYou can find examples of my technical content here: [Link to relevant content]. My media kit, with detailed audience demographics, is available for your review.\n\nWould you be interested in exploring a content partnership?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Emphasize Open Source Alignment: Clearly state your passion for open source and how your content aligns with Red Hat's core values and developer community initiatives.",
        "Propose Technical Depth: Focus on specific Red Hat products or open-source technologies they champion (e.g., OpenShift, Ansible, Quarkus) and propose deep, technical content rather than superficial reviews.",
        "Target Developer/IT Pro Audience: Highlight that your audience comprises IT professionals, developers, or system administrators who are actual users or decision-makers for Red Hat technologies."
      ]
    }
  },
  {
    "id": "launchdarkly",
    "name": "LaunchDarkly",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "hello@launchdarkly.com",
    "contactForm": "https://launchdarkly.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=launchdarkly.com",
    "dna": {
      "requirements": "Content focused on feature flags, progressive delivery, A/B testing, experimentation, DevOps practices, or modern software development workflows. Audience of developers, product managers, or DevOps engineers. Practical, problem-solving content is preferred.",
      "dealStructure": "Flat fee for sponsored content (e.g., video, blog post, podcast segment), free access to LaunchDarkly's platform for content creation, co-promotion through their developer channels.",
      "pitchHelper": "Subject: Partnership Idea: Boosting Development Workflows with LaunchDarkly on [Your Platform Name]\n\nDear LaunchDarkly Team,\n\nMy name is [Your Name], and I manage [Your Platform Name], a [Type of Platform, e.g., YouTube channel, blog, newsletter] that reaches [Number] [Target Audience, e.g., software engineers, product managers, DevOps practitioners] focused on [Specific Topics, e.g., efficient software delivery, modern DevOps, product experimentation].\n\nI'm incredibly impressed by LaunchDarkly's leadership in feature management and progressive delivery – topics that are increasingly vital for efficient and safe software releases. My audience constantly seeks tools and strategies to streamline their development cycles and accelerate innovation.\n\nI propose creating [Type of Content, e.g., a practical tutorial, a case study, a live coding session] that showcases [Specific LaunchDarkly Feature/Use Case, e.g., implementing feature flags for phased rollouts, A/B testing new features, using kill switches for incidents]. My aim would be to provide clear, actionable insights into how LaunchDarkly empowers teams to deliver software with confidence.\n\nYou can find examples of my work demonstrating technical explanations here: [Link to relevant content]. A media kit outlining my audience demographics and engagement rates is available upon request.\n\nWould you be interested in discussing a potential content collaboration?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Focus on Software Delivery Outcomes: Frame your pitch around how LaunchDarkly helps teams achieve faster, safer releases, reduce risk, and enable experimentation – appealing to their core value proposition.",
        "Target Developers/Product Managers: Emphasize that your audience consists of the roles that directly benefit from feature management.",
        "Propose a Specific Feature Flag Use Case: Instead of a general mention, suggest a concrete scenario where feature flags provide clear value, like 'A/B testing a new UI component' or 'gradually rolling out a critical backend change.'"
      ]
    }
  },
  {
    "id": "replit",
    "name": "Replit",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partnerships@replit.com",
    "contactForm": "https://replit.com/site/partnerships",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=replit.com",
    "dna": {
      "requirements": "Active developers, educational focus, hands-on tutorials, hackathon participation, strong community engagement.",
      "dealStructure": "Sponsorship packages for events (cash, premium accounts), affiliate programs, co-marketing, educational licenses.",
      "pitchHelper": "Subject: Collaboration Opportunity: [Your Channel/Podcast/Event Name] x Replit\n\nDear Replit Partnerships Team,\n\nMy name is [Your Name] and I run [Your Channel/Podcast/Event Name] ([Link to your platform]), where I focus on [Your Niche, e.g., web development, coding tutorials, hackathon organization]. My audience of [X,000+] developers and students is always eager to discover powerful, accessible tools that enhance their coding experience.\n\nI'm a big admirer of Replit's mission to make coding universally accessible, and I believe my content/event aligns perfectly with your goals. I'm proposing a partnership where I can [e.g., create a dedicated tutorial series, integrate Replit into my hackathon, feature Replit in my newsletter] to showcase its capabilities to a highly engaged and relevant audience.\n\nMy audience demographics are [briefly describe, e.g., 60% students, 40% early-career developers, interested in Python/JavaScript]. I am confident this collaboration would drive significant awareness and user acquisition for Replit among a crucial demographic.\n\nCould we schedule a brief call to discuss how we can tailor a mutually beneficial partnership?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Showcase Replit-specific projects: Briefly mention a personal project you've built or seen built on Replit to show genuine interest and understanding of the platform.",
        "Highlight educational impact: Emphasize how your audience learns or benefits from coding platforms, aligning with Replit's educational focus.",
        "Quantify community engagement: Beyond follower count, mention average views, engagement rate, or past successful community events to demonstrate active audience participation."
      ]
    }
  },
  {
    "id": "dagster",
    "name": "Dagster",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "contact@dagster.io",
    "contactForm": "https://dagster.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=dagster.io",
    "dna": {
      "requirements": "Data engineering audience, expertise in data orchestration/MLOps, technical depth, relevant podcast/newsletter.",
      "dealStructure": "Podcast/newsletter sponsorships, conference booth sponsorships, joint webinars/content.",
      "pitchHelper": "Subject: Data Engineering Sponsorship Opportunity: Dagster x [Your Podcast/Newsletter/Event]\n\nDear Dagster Team,\n\nMy name is [Your Name], and I host/curate [Your Podcast/Newsletter/Event Name] ([Link to your platform]), which reaches [X,000+] dedicated data engineers and MLOps professionals. My audience values deep dives into modern data stack tooling and best practices.\n\nI've been following Dagster's impressive work in data orchestration and believe its approach to building and maintaining data assets would resonate strongly with my listeners/readers. I'm reaching out to explore a potential sponsorship where Dagster could be featured as a [e.g., segment sponsor, dedicated ad read, featured tool in a tutorial].\n\nOur audience demographics are [briefly describe, e.g., 80% data engineers, 15% data scientists, interested in Python, orchestrators, ETL]. I am confident that partnering with [Your Platform Name] would provide Dagster with highly targeted exposure to key decision-makers and practitioners in the data space.\n\nPlease let me know if you'd be open to a brief discussion about this opportunity.\n\nSincerely,\n[Your Name]",
      "pitchTips": [
        "Highlight niche relevance: Clearly state your audience's interest in data orchestration, MLOps, or Python-based data tooling, directly connecting to Dagster's core offering.",
        "Demonstrate technical understanding: Use a relevant data engineering term or briefly mention a Dagster feature you appreciate to show you're not just a generic sponsor seeker.",
        "Provide engagement metrics: Focus on listener/subscriber quality and engagement (e.g., average listen time, open rates, demographic breakdown) rather than just raw numbers, to prove audience value."
      ]
    }
  },
  {
    "id": "apollo-graphql",
    "name": "Apollo GraphQL",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "contact@apollographql.com",
    "contactForm": "https://www.apollographql.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=apollographql.com",
    "dna": {
      "requirements": "GraphQL-focused content, developer audience, expertise in API development, strong community engagement.",
      "dealStructure": "Event sponsorships, podcast/newsletter ads, content collaboration (e.g., guest posts on their blog, joint webinars).",
      "pitchHelper": "Subject: Apollo GraphQL Sponsorship: [Your Channel/Podcast/Newsletter] - [Topic]\n\nDear Apollo GraphQL Team,\n\nMy name is [Your Name], and I manage [Your Channel/Podcast/Newsletter Name] ([Link to your platform]), a growing resource for [X,000+] developers passionate about modern API development and GraphQL. My audience actively seeks out best practices and tooling that streamline their backend and frontend interactions.\n\nI'm highly impressed by Apollo GraphQL's pivotal role in the GraphQL ecosystem, from Federation to Studio. I believe a partnership with [Your Platform Name] would be an excellent way to connect Apollo's innovations with a highly engaged and relevant developer community. I envision [e.g., a sponsored segment on my podcast discussing Schema design, a tutorial series on using Apollo Client, a feature in my newsletter on new Apollo features].\n\nOur audience includes [briefly describe, e.g., backend developers, frontend engineers, full-stack teams, interested in Node.js, React, API design]. This presents a unique opportunity to showcase Apollo GraphQL to developers actively building and scaling their applications.\n\nWould you be open to a brief conversation to explore how our platforms can collaborate effectively?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Demonstrate GraphQL proficiency: Mention specific GraphQL concepts or Apollo features (e.g., Apollo Federation, caching strategies) to show you genuinely understand the technology.",
        "Target specific products: Instead of just 'Apollo GraphQL,' if relevant, specify which part of their ecosystem (e.g., Apollo Client, Apollo Server, Apollo Studio) you plan to feature, showing a focused approach.",
        "Highlight community involvement: If you're active in the GraphQL community (e.g., attend meetups, contribute to open source), mention this to show alignment with Apollo's community-driven nature."
      ]
    }
  },
  {
    "id": "assemblyai",
    "name": "AssemblyAI",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@assemblyai.com",
    "contactForm": "https://www.assemblyai.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=assemblyai.com",
    "dna": {
      "requirements": "AI/ML developer audience, content focused on speech-to-text, NLP, audio processing, technical demonstrations.",
      "dealStructure": "Podcast/newsletter sponsorships, dedicated video reviews/tutorials, hackathon challenges with API credits.",
      "pitchHelper": "Subject: AI/ML Developer Sponsorship: AssemblyAI x [Your Channel/Podcast/Newsletter]\n\nDear AssemblyAI Partnerships Team,\n\nMy name is [Your Name], and I create content for [Your Channel/Podcast/Newsletter Name] ([Link to your platform]), reaching [X,000+] developers, data scientists, and AI/ML enthusiasts interested in cutting-edge AI technologies, particularly in areas like natural language processing and audio analysis.\n\nI'm particularly impressed by AssemblyAI's robust APIs for speech-to-text, summarization, and sentiment analysis, which I believe offer immense value to developers building voice-enabled applications. I am keen to explore a partnership where I could [e.g., develop a hands-on tutorial integrating AssemblyAI, feature your latest models in a tech review, sponsor a segment on my podcast discussing audio AI].\n\nMy audience demographics are [briefly describe, e.g., 70% software engineers, 20% data scientists, interested in Python, AI APIs, large language models]. This collaboration would provide AssemblyAI with direct access to highly motivated developers looking for powerful AI tools.\n\nCould we schedule a quick call to discuss how we can create impactful content together?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Showcase a use case: Propose a specific, creative project or problem that AssemblyAI could solve, demonstrating your understanding of their API's capabilities.",
        "Highlight audience's AI interest: Emphasize your audience's specific interest in AI, NLP, or voice technology, proving they are a perfect fit for AssemblyAI.",
        "Mention specific features: Refer to specific AssemblyAI features like 'Speaker Diarization' or 'Sentiment Analysis' to show you've done your homework and understand their offerings."
      ]
    }
  },
  {
    "id": "videogen",
    "name": "VideoGen",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Affiliate",
    "creatorSize": "All Scale",
    "contactEmail": "info@videogen.io",
    "contactForm": "https://videogen.io/affiliate-program",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=videogen.io",
    "dna": {
      "requirements": "Manually reviewed applications from creators and marketers. No self-referrals, Google search ads, unauthorized branded keyword bidding, spam, incentivized traffic or cookie stuffing. Official terms: https://videogen.io/affiliate-tos",
      "dealStructure": "30% recurring commission on referred VideoGen subscriptions. Up to 60-day cookie with last-click attribution. Monthly payouts with a $50 minimum; commissions payable at least 30 days after purchase. Tracking via FirstPromoter.",
      "pitchHelper": "Hi VideoGen Team,\n\nI would like to apply to the VideoGen affiliate program. My audience is [Audience] on [Channel URL], and I plan to promote VideoGen through [Content plan]. Please review my application through https://videogen.io/affiliate-program.\n\nBest,\n[Name]"
    }
  },
  {
    "id": "raycast",
    "name": "Raycast",
    "type": "brand",
    "category": "Productivity",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@raycast.com",
    "contactForm": "https://www.raycast.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=raycast.com",
    "dna": {
      "requirements": "Productivity-focused content, developer/power-user audience, Mac user base, integration showcases, extensions development.",
      "dealStructure": "Product keys, affiliate codes, flat fees for dedicated reviews/integrations, co-marketing.",
      "pitchHelper": "Subject: Enhance Developer Productivity: Raycast x [Your Channel/Blog/Newsletter]\n\nDear Raycast Team,\n\nMy name is [Your Name], and I run [Your Channel/Blog/Newsletter Name] ([Link to your platform]), where I help [X,000+] developers and power users streamline their workflows and boost productivity, particularly on macOS. My audience is always on the lookout for tools that make their daily computing faster and more efficient.\n\nI'm a massive fan and daily user of Raycast – it has fundamentally changed how I interact with my Mac. I believe its powerful features and extensibility would resonate incredibly well with my audience, who are constantly seeking ways to optimize their developer experience. I'd love to explore a partnership where I could [e.g., create a deep-dive video on custom Raycast extensions, showcase how Raycast supercharges my coding workflow, review its latest features in my newsletter].\n\nMy audience demographics are [briefly describe, e.g., 90% macOS users, 80% developers/engineers, interested in productivity hacks, coding tools]. I am confident this collaboration would introduce Raycast to a highly targeted and appreciative user base.\n\nWould you be open to a brief discussion about how we can collaborate to showcase Raycast's value?\n\nBest regards,\n[Your Name]",
      "pitchTips": [
        "Be a genuine user: Mention specific Raycast commands, extensions, or features you personally use and love, demonstrating authentic enthusiasm.",
        "Highlight Mac user base: Explicitly state your audience consists predominantly of macOS users, which is Raycast's primary target.",
        "Focus on productivity gains: Frame the sponsorship around how Raycast helps your audience *save time* or *be more efficient*, aligning with its core value proposition."
      ]
    }
  },
  {
    "id": "convertkit",
    "name": "ConvertKit",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Affiliate / Referral",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@convertkit.com",
    "contactForm": "https://convertkit.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=convertkit.com",
    "dna": {
      "requirements": "Audience of creators, entrepreneurs, bloggers, podcasters. Alignment with 'creator first' mission. High engagement with creators seeking email marketing and audience growth solutions.",
      "dealStructure": "Affiliate commissions for new sign-ups, potential flat fees for larger podcast/newsletter placements, access to ConvertKit tools for content creation.",
      "pitchHelper": "Subject: Partnership Opportunity: [Your Name/Podcast/Newsletter] x ConvertKit\n\nDear ConvertKit Partnerships Team,\n\nMy name is [Your Name] and I'm the creator behind [Your Podcast/Newsletter/Platform - e.g., 'The Creative Hustle Podcast'], reaching a dedicated audience of [Number] creators, entrepreneurs, and indie builders focused on growing their online businesses.\n\nI've been deeply impressed by ConvertKit's commitment to empowering creators, and I believe my audience would greatly benefit from your robust email marketing tools. Many of my listeners/readers are actively looking for reliable platforms to connect with their audience and monetize their work effectively.\n\nI propose a partnership to introduce ConvertKit to my engaged community through [mention specific channels, e.g., dedicated podcast segments, newsletter features, blog reviews]. I envision demonstrating how ConvertKit helps creators build stronger relationships and scale their impact.\n\nCould we schedule a brief call to discuss how our shared values of creator empowerment could translate into a successful collaboration?\n\nThank you for your time and consideration.\n\nBest regards,\n\n[Your Name]\n[Your Website/Link to content]\n[Your Social Media Link]",
      "pitchTips": [
        "Highlight Creator Alignment: Emphasize how your content directly supports or resonates with the creator economy, aligning perfectly with ConvertKit's mission.",
        "Showcase Engagement, Not Just Size: Provide specific metrics beyond follower count, such as average open rates, listenership, community interaction, or subscriber growth, to prove active engagement.",
        "Propose Specific Content Ideas: Don't just ask for sponsorship; suggest concrete ways you'd integrate ConvertKit authentically into your content (e.g., 'a series on building an email list with ConvertKit,' 'a live demo of ConvertKit automation')."
      ]
    }
  },
  {
    "id": "docker",
    "name": "Docker",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partner_program@docker.com",
    "contactForm": "https://www.docker.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=docker.com",
    "dna": {
      "requirements": "Audience of developers, DevOps professionals, software engineers. Content focused on containerization, cloud-native development, open-source. Strong technical credibility and active participation in developer communities.",
      "dealStructure": "Sponsorship of conferences, hackathons, developer meetups, technical content series. Potential for free Docker licenses or credits for sponsored events. Flat payout for content.",
      "pitchHelper": "Subject: Collaboration Opportunity: [Your Dev Community/Podcast] x Docker\n\nDear Docker Partnerships Team,\n\nMy name is [Your Name], and I lead [Your Developer Community/Podcast/YouTube Channel - e.g., 'Container Insights Podcast'], a highly engaged platform for [Number] developers, DevOps engineers, and tech enthusiasts passionate about containerization, cloud-native solutions, and efficient software delivery.\n\nDocker is an indispensable tool for our audience, and we regularly discuss its pivotal role in modern development workflows. We believe a partnership would be incredibly valuable in providing our community with direct insights and resources from the industry leader.\n\nWe propose collaborating on [mention specific ideas, e.g., sponsoring a segment on container best practices, hosting a workshop on Docker Compose, featuring Docker in a series on microservices]. Our goal is to empower developers with practical knowledge and tools.\n\nWould you be open to a brief discussion about how we can craft a mutually beneficial partnership to reach and educate the developer community?\n\nThank you for your time.\n\nSincerely,\n\n[Your Name]\n[Link to Your Content/Community]\n[Link to Your Professional Profile]",
      "pitchTips": [
        "Showcase Technical Authority: Emphasize your deep technical knowledge and credibility within the developer community to assure them your content is accurate and valuable.",
        "Focus on Specific Use Cases: Instead of general praise, highlight how your audience *uses* Docker and propose content that solves specific developer challenges using Docker's features.",
        "Quantify Developer Engagement: Provide metrics on developer audience size, engagement rates (e.g., GitHub stars, YouTube watch time, meetup attendance), and demographic data if available, to show the quality of your reach."
      ]
    }
  },
  {
    "id": "vimeo",
    "name": "Vimeo",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@vimeo.com",
    "contactForm": "https://vimeo.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=vimeo.com",
    "dna": {
      "requirements": "Audience of video creators, small businesses, marketers, educators. Focus on high-quality video content, professional use cases, education around video production/distribution. Content should align with Vimeo's brand of quality and professionalism.",
      "dealStructure": "Flat fee for sponsored content, free Vimeo Pro/Business accounts, co-marketing opportunities, potential affiliate commissions for referrals.",
      "pitchHelper": "Subject: Partnership Proposal: [Your Channel/Agency] & Vimeo - Empowering Visual Storytellers\n\nDear Vimeo Partnerships Team,\n\nMy name is [Your Name], and I run [Your YouTube Channel/Blog/Agency - e.g., 'Creative Lens Tutorials'], where I guide a community of [Number] video creators, filmmakers, and small businesses on mastering video production, marketing, and distribution.\n\nVimeo's platform is renowned for its professional-grade tools and commitment to quality, which aligns perfectly with the needs and aspirations of my audience. Many of our members rely on robust video solutions for their client work, online courses, and business growth.\n\nI envision a partnership where we can showcase Vimeo's powerful features for [mention specific benefits, e.g., professional hosting, advanced analytics, live streaming, collaboration tools] through [mention specific content, e.g., dedicated video tutorials, in-depth reviews, a sponsored segment on my podcast]. I'm confident this would provide immense value to both our communities.\n\nWould you be available for a quick chat to explore how a collaboration could mutually benefit our audiences and elevate professional video endeavors?\n\nThank you for your consideration.\n\nSincerely,\n\n[Your Name]\n[Your Content Link]\n[Your Portfolio/Relevant Social Link]",
      "pitchTips": [
        "Focus on Professionalism & Quality: Highlight how your content emphasizes high-quality production and professional use cases, mirroring Vimeo's brand image.",
        "Demonstrate Niche Expertise: Clearly define your audience's specific video needs (e.g., educators needing course hosting, agencies needing client review tools, filmmakers needing portfolio showcases) and how Vimeo addresses them.",
        "Provide Engagement Metrics for Video: Share metrics relevant to video content, such as average view duration, audience demographics, comments, and conversion rates from your video content, to demonstrate impact."
      ]
    }
  },
  {
    "id": "asana",
    "name": "Asana",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@asana.com",
    "contactForm": "https://asana.com/resources/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=asana.com",
    "dna": {
      "requirements": "Audience of professionals, teams, entrepreneurs, startups. Content focused on productivity, project management, remote work, team collaboration, business growth. Demonstrates practical application of productivity tools.",
      "dealStructure": "Flat fee for sponsored content (e.g., podcast ads, newsletter features, dedicated videos), affiliate commissions for new sign-ups to Asana.",
      "pitchHelper": "Subject: Partnership Opportunity: [Your Productivity Channel/Podcast] x Asana\n\nDear Asana Partnerships Team,\n\nMy name is [Your Name], and I am the creator of [Your Blog/YouTube Channel/Podcast - e.g., 'Productivity Power-Up'], where I share actionable strategies and tool reviews with a dedicated audience of [Number] entrepreneurs, team leaders, and busy professionals seeking to optimize their workflows and enhance team collaboration.\n\nAsana is a name synonymous with efficient project management, and its features for task tracking, team coordination, and goal setting are directly relevant to the challenges my audience faces daily. I believe a partnership could introduce Asana to a highly engaged group actively looking for solutions to improve their productivity.\n\nI propose creating [mention specific content, e.g., a tutorial series on using Asana for small business growth, a podcast segment on remote team management with Asana, a comparative review emphasizing Asana's strengths]. My aim is to provide practical value and demonstrate how Asana can transform team productivity.\n\nWould you be open to a brief call to discuss a potential collaboration?\n\nThank you for your time and consideration.\n\nBest regards,\n\n[Your Name]\n[Your Content Link]\n[Your LinkedIn Profile]",
      "pitchTips": [
        "Emphasize Problem/Solution: Clearly articulate a common productivity challenge your audience faces and how Asana provides an elegant solution, making the partnership highly relevant.",
        "Showcase Workflow Examples: If possible, demonstrate your own experience or willingness to showcase practical workflows and templates within Asana that your audience can replicate.",
        "Target Decision-Makers: Highlight that your audience includes team leaders, managers, and small business owners who are often the decision-makers for adopting new project management software."
      ]
    }
  },
  {
    "id": "sendgrid",
    "name": "SendGrid",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partner_program@sendgrid.com",
    "contactForm": "https://sendgrid.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=sendgrid.com",
    "dna": {
      "requirements": "Audience of developers, software engineers, marketers, product managers working with transactional email or email marketing at scale. Content about APIs, web development, marketing automation, deliverability, e-commerce.",
      "dealStructure": "Flat fee for sponsored content (e.g., technical blog posts, video tutorials, podcast ads), free SendGrid credits for developers, co-marketing opportunities.",
      "pitchHelper": "Subject: Partnership Opportunity: [Your Dev Blog/Podcast] x SendGrid - Email API Expertise\n\nDear SendGrid Partnerships Team,\n\nMy name is [Your Name], and I manage [Your Developer Blog/YouTube Channel/Podcast - e.g., 'The API Explorer Podcast'], a platform dedicated to [Number] developers and technical founders exploring the best tools and practices for building robust applications, with a particular focus on backend services and APIs.\n\nSendGrid is an industry-leading solution for transactional and marketing email, and its reliability and developer-friendly API are highly relevant to my audience who are constantly seeking robust and scalable communication infrastructure.\n\nI propose a collaboration where we can delve into [mention specific topics, e.g., integrating SendGrid with a specific framework, best practices for email deliverability, setting up email marketing automation with SendGrid]. This would offer invaluable, practical insights to developers building features that rely on email.\n\nWould you be open to a brief discussion about how our shared interest in empowering developers can lead to a successful partnership?\n\nThank you for your consideration.\n\nBest regards,\n\n[Your Name]\n[Link to Your Content/Community]\n[Link to Your GitHub/Professional Profile]",
      "pitchTips": [
        "Highlight Technical Depth: Emphasize that your content goes beyond surface-level reviews and dives into actual implementation, code examples, and best practices relevant to SendGrid's technical users.",
        "Quantify Developer Audience: Clearly state the size and demographic of your developer audience (e.g., '50k backend developers,' 'startups using Python/Node.js') to demonstrate target market fit.",
        "Propose a Specific Technical Use Case: Instead of a generic ad, suggest a tutorial or project demonstrating a specific, valuable use case of SendGrid (e.g., 'Building a user notification system with SendGrid and Next.js')."
      ]
    }
  },
  {
    "id": "zendesk",
    "name": "Zendesk",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "contact@zendesk.com",
    "contactForm": "https://www.zendesk.com/partner/get-in-touch/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=zendesk.com",
    "dna": {
      "requirements": "Audience interested in customer service, sales, CRM, and business growth. Requires professional content and strong engagement with a B2B audience (e.g., founders, sales leaders, support managers).",
      "dealStructure": "Co-marketing initiatives, affiliate commissions, referral fees, flat fee for sponsored content, event sponsorships, or speaking opportunities.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating Customer Experience with Zendesk to [Your Audience Name]\n\nHi [Zendesk Contact Name],\n\nI'm [Your Name] from [Your Platform], a [brief description of platform/audience, e.g., prominent podcast for SaaS founders, blog for growing businesses]. My audience of [X] professionals is constantly looking for innovative solutions to enhance customer service and streamline operations.\n\nI believe Zendesk's comprehensive suite of customer experience tools would resonate strongly with them. I'd love to explore how a partnership, potentially involving [mention specific idea: e.g., sponsored segment, dedicated review, co-created content], could effectively showcase Zendesk's value to our engaged community.\n\nWould you be open to a brief discussion about the potential synergies?\n\nBest,\n[Your Name]",
      "pitchTips": [
        "Clearly state your value proposition for a B2B audience directly in the subject line to immediately capture attention.",
        "Reference specific Zendesk products or features that you genuinely find valuable and can tie to your audience's needs.",
        "Provide data on your audience demographics, not just size, to highlight their specific B2B relevance and purchasing power."
      ]
    }
  },
  {
    "id": "segment",
    "name": "Segment (Twilio Segment)",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partners@segment.com",
    "contactForm": "https://segment.com/partners/technology/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=segment.com",
    "dna": {
      "requirements": "Audience of developers, data engineers, product managers, or marketers interested in customer data platforms, analytics, and integrations. Requires high-quality, technically-focused content.",
      "dealStructure": "Flat fee for sponsored content, co-produced webinars or technical content, potential product access/credits, event sponsorships, or content feature on Segment channels.",
      "pitchHelper": "Subject: Partnering with Segment: Reaching [Your Audience Type] Developers and Data Professionals\n\nHi [Segment Contact Name],\n\nI'm [Your Name] from [Your Platform], a [brief description of platform/audience, e.g., popular newsletter for data engineers, YouTube channel for SaaS product managers]. My audience of [X] highly engaged professionals is always seeking robust solutions for customer data management and activation.\n\nSegment stands out as a critical tool for unifying customer data, and I see a strong alignment between your offerings and my audience's needs. I'm keen to discuss a potential collaboration, such as [mention specific idea: e.g., a technical deep-dive sponsorship, a joint webinar, a sponsored tutorial], to educate our community on Segment's power.\n\nCould we schedule a brief call to explore this further?\n\nBest,\n[Your Name]",
      "pitchTips": [
        "Highlight your audience's technical proficiency and direct relevance to data infrastructure or customer data roles.",
        "Suggest specific, technically-focused content ideas that align with Segment's core use cases and features.",
        "Emphasize audience engagement metrics (e.g., average open rates, watch time, interaction rate) rather than just raw subscriber count."
      ]
    }
  },
  {
    "id": "mailgun",
    "name": "Mailgun",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Affiliate / Referral",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@mailgun.com",
    "contactForm": "https://www.mailgun.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=mailgun.com",
    "dna": {
      "requirements": "Audience of developers, DevOps professionals, product builders, or small to mid-sized businesses who frequently send transactional or marketing emails. Content should be related to web development, SaaS, or backend infrastructure.",
      "dealStructure": "Flat fee for sponsored content, free credits/access for creators, affiliate commissions for referrals, or co-marketing opportunities.",
      "pitchHelper": "Subject: Partnership Idea: Mailgun for Developers at [Your Platform Name]\n\nHi [Mailgun Contact Name],\n\nI'm [Your Name], the creator behind [Your Platform], a [brief description of platform/audience, e.g., popular blog for web developers, podcast for indie hackers]. My audience of [X] developers frequently tackles challenges with reliable email delivery and management.\n\nI've personally found Mailgun to be an indispensable tool for transactional emails and robust email APIs. I believe a partnership could be highly beneficial, allowing me to create [mention specific idea: e.g., a sponsored tutorial on integrating Mailgun, a segment discussing email best practices with Mailgun] that directly addresses my audience's pain points while showcasing your powerful features.\n\nWould you be interested in exploring a potential collaboration?\n\nBest,\n[Your Name]",
      "pitchTips": [
        "Clearly state your audience's relevance to email API solutions and development in the subject line.",
        "Mention a specific Mailgun feature or a practical use case that you believe would resonate most with your audience.",
        "Provide examples of past successful integrations or sponsorships with other developer tools to demonstrate credibility."
      ]
    }
  },
  {
    "id": "appsmith",
    "name": "Appsmith",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "community@appsmith.com",
    "contactForm": "https://www.appsmith.com/contact-us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=appsmith.com",
    "dna": {
      "requirements": "Audience of developers, product managers, or technical founders interested in building internal tools, dashboards, or workflows quickly. Content should be related to web development, low-code, productivity, or specific database/API integrations.",
      "dealStructure": "Flat fee for sponsored content, free access to Appsmith Enterprise features, co-promotion on Appsmith's community channels, or opportunities for contributions to open-source initiatives.",
      "pitchHelper": "Subject: Collaboration Idea: Appsmith for [Your Audience Type] Building Internal Tools\n\nHi [Appsmith Contact Name],\n\nI'm [Your Name] from [Your Platform], a [brief description of platform/audience, e.g., YouTube channel for full-stack developers, newsletter for SaaS founders]. My audience of [X] professionals is constantly seeking efficient ways to build internal applications and custom dashboards.\n\nAppsmith's open-source, low-code platform for building internal tools is incredibly powerful, and I see a strong fit for my community. I'd love to explore a partnership to create [mention specific idea: e.g., a tutorial series on building an app with Appsmith and [X database], a demo showcasing Appsmith's integration capabilities] that highlights its value to our engaged audience.\n\nWould you be open to a quick chat about this opportunity?\n\nBest,\n[Your Name]",
      "pitchTips": [
        "Demonstrate prior experience or knowledge of Appsmith or low-code development, showing genuine interest.",
        "Propose a specific project or tutorial idea that clearly showcases Appsmith's unique features and solves a real problem for your audience.",
        "Highlight your audience's hunger for practical, time-saving development solutions and tools."
      ]
    }
  },
  {
    "id": "typeform",
    "name": "Typeform",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "hello@typeform.com",
    "contactForm": "https://www.typeform.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=typeform.com",
    "dna": {
      "requirements": "Audience interested in data collection, user feedback, lead generation, interactive content, surveys, or quizzes. Requires professional and engaging content that aligns with Typeform's brand aesthetic and user experience focus.",
      "dealStructure": "Flat fee for sponsored content, affiliate commissions, co-marketing opportunities, or product access/credits for premium features.",
      "pitchHelper": "Subject: Partnership Opportunity: Engaging Audiences with Typeform on [Your Platform]\n\nHi [Typeform Contact Name],\n\nI'm [Your Name] from [Your Platform], a [brief description of platform/audience, e.g., popular marketing blog, podcast for small business owners]. My audience of [X] professionals is constantly looking for innovative ways to interact with their users, collect feedback, and generate leads.\n\nTypeform's beautiful and engaging forms are a perfect fit for these needs, offering a superior user experience. I'm excited to propose a partnership to create [mention specific idea: e.g., a sponsored guide on maximizing Typeform for lead generation, a segment demonstrating interactive surveys with Typeform] that resonates deeply with my community.\n\nWould you be open to a brief conversation about how we can collaborate?\n\nBest,\n[Your Name]",
      "pitchTips": [
        "Showcase how Typeform's visual appeal and interactivity align perfectly with your existing content style and audience expectations.",
        "Highlight specific use cases (e.g., lead generation, customer feedback, event registration) that are strong points for Typeform and relevant to your audience.",
        "Provide examples of how you've previously incorporated interactive elements or surveys into your content, demonstrating your ability to promote engagement."
      ]
    }
  },
  {
    "id": "openai",
    "name": "OpenAI",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@openai.com",
    "contactForm": "https://openai.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=openai.com",
    "dna": {
      "requirements": "Strong alignment with OpenAI's mission of ensuring artificial general intelligence benefits all of humanity. Preference for innovative use cases, educational content, or events (hackathons, conferences) targeting developers, researchers, or tech enthusiasts. High-quality content and significant reach within the AI/tech community are crucial. Ethical considerations and responsible AI development are key themes.",
      "dealStructure": "Financial sponsorship for events or dedicated content, API credits for contests or innovative projects, co-marketing opportunities, access to beta features for influential creators, technical support for deep integrations.",
      "pitchHelper": "Subject: Partnership Proposal: Integrating [Your Content/Community] with OpenAI's Ecosystem\n\nDear OpenAI Partnerships Team,\n\nI'm [Your Name] from [Your Organization/Channel], a [brief description of your platform/audience, e.g., tech podcast reaching X developers, YouTube channel focused on AI development with Y subscribers]. Our mission aligns with advancing AI understanding and application, and we believe our audience would greatly benefit from deeper engagement with OpenAI's cutting-edge technologies.\n\nWe're particularly interested in exploring sponsorship opportunities for [specific initiative, e.g., our upcoming series on AI development, our community hackathon focused on GPT APIs, a sponsored segment showcasing DALL-E/ChatGPT capabilities]. We aim to [explain goal, e.g., educate developers on ethical AI use, inspire new applications with your tools].\n\nCould we discuss how a collaboration could amplify OpenAI's message within our engaged community, potentially through [mention specific deal structure ideas, e.g., a flat fee for dedicated content, API credit integration for a contest, co-hosting a workshop]? We're eager to contribute to the responsible and innovative growth of the AI ecosystem.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Clearly articulate how your content/community aligns with OpenAI's mission of ensuring AI benefits all of humanity, not just promoting tool usage, by focusing on safe, ethical, and beneficial applications.",
        "Highlight specific, innovative use cases or ethical discussions related to OpenAI's products that you plan to cover, demonstrating thoughtful engagement beyond basic tutorials.",
        "Focus on the quality and active engagement of your developer or tech-savvy audience, emphasizing genuine interest in AI advancement rather than just raw follower count."
      ]
    }
  },
  {
    "id": "anthropic",
    "name": "Anthropic",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "partnerships@anthropic.com",
    "contactForm": "https://www.anthropic.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=anthropic.com",
    "dna": {
      "requirements": "Strong emphasis on AI safety, responsible development, and ethical considerations. Target audience should consist of AI researchers, developers focused on LLM safety, policymakers, or academic institutions. Content should reflect a deep understanding of large language models and their societal impact.",
      "dealStructure": "Research grants, event sponsorship (especially for AI safety/ethics conferences), API credits for academic/non-profit projects, co-marketing opportunities for thought leadership content.",
      "pitchHelper": "Subject: Collaboration Proposal: Advancing Responsible AI with [Your Platform]\n\nDear Anthropic Partnerships Team,\n\nMy name is [Your Name] from [Your Organization/Channel], a [brief description of your platform/audience, e.g., an AI ethics research group, a developer community focused on LLM safety, a podcast exploring the societal impact of AI]. We deeply resonate with Anthropic's commitment to developing safe and steerable AI systems.\n\nWe are actively seeking to [explain your initiative, e.g., host a series of discussions on constitutional AI, organize a hackathon focused on mitigating LLM biases, publish in-depth analyses of AI safety benchmarks]. Given your pioneering work with Claude and responsible AI, we believe a partnership would be mutually beneficial, offering Anthropic visibility among our [quantify audience, e.g., 60,000 engaged researchers and developers] while enriching our content with your expertise.\n\nWould you be open to exploring sponsorship opportunities for [specific project, e.g., our upcoming Responsible AI Summit, a dedicated research paper series]? We envision a collaboration that could include [mention deal structure ideas, e.g., financial support for event logistics, providing Claude API access for research projects, a co-authored piece].\n\nThank you for considering our proposal to collaboratively foster safer AI development.\n\nSincerely,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Clearly articulate your understanding of and commitment to AI safety and responsible AI, directly referencing Anthropic's core principles and research areas like Constitutional AI.",
        "Propose initiatives that focus on the *impact* and *safety* of AI, demonstrating a deeper alignment than just promoting their product's features.",
        "Target an audience that is either academic, policy-oriented, or deeply technical in AI/ML, emphasizing quality engagement and intellectual rigor over broad, general reach."
      ]
    }
  },
  {
    "id": "perplexity-ai",
    "name": "Perplexity AI",
    "type": "brand",
    "category": "Productivity",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@perplexity.ai",
    "contactForm": "https://www.perplexity.ai/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=perplexity.ai",
    "dna": {
      "requirements": "Audience interested in AI, productivity, research, verifiable information, or developer tools. Content should authentically showcase Perplexity AI's accuracy, source citation, and innovative features (e.g., Copilot, Collections, API). High-quality content with clear calls to action.",
      "dealStructure": "Financial sponsorships for podcast/YouTube segments, affiliate links for Perplexity Pro subscriptions, product credits for creators, co-marketing for content pieces or product launches.",
      "pitchHelper": "Subject: Sponsorship Opportunity: Elevating [Your Content Topic] with Perplexity AI\n\nDear Perplexity AI Partnerships Team,\n\nI'm [Your Name], host/creator of [Your Podcast/Channel/Newsletter], where we [briefly describe your content and audience, e.g., explore cutting-edge AI tools for productivity, provide in-depth analysis for 40,000 tech enthusiasts]. I'm a big admirer of Perplexity AI's innovative approach to answer engine technology, especially its transparency with sources.\n\nI believe my audience, who are constantly seeking reliable information and powerful AI tools, would highly value an introduction to Perplexity AI. I envision a sponsorship that could involve [mention specific ideas, e.g., dedicated segments on our weekly podcast, a tutorial video showcasing Perplexity Pro's features, an integrated review in our newsletter]. We could highlight [specific Perplexity feature, e.g., 'Discover' function, API for developers, Pro features] and drive adoption through [e.g., a custom affiliate link, promo code].\n\nWe typically see [mention metrics, e.g., X average listens/views, Y open rate] and are confident we can deliver a highly engaged audience. Would you be interested in discussing a potential partnership to integrate Perplexity AI into our upcoming content?\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize how your content specifically aligns with the *value proposition* of Perplexity AI (e.g., research, fact-checking, developer API use, productivity gains) rather than just general AI interest.",
        "Provide concrete, natural ideas for how you would integrate Perplexity AI into your content, showcasing specific features and benefits relevant to your audience without feeling forced.",
        "Quantify your audience's engagement and relevance (e.g., 'my audience of software engineers actively researches new tools') beyond just follower counts, demonstrating a clear target market."
      ]
    }
  },
  {
    "id": "cal-com",
    "name": "Cal.com",
    "type": "brand",
    "category": "Productivity",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@cal.com",
    "contactForm": "https://cal.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cal.com",
    "dna": {
      "requirements": "Enthusiasm for open-source software and developer-focused tools. Audience should be interested in productivity, workflow automation, or building custom solutions. Content creators should demonstrate authentic use and promotion of Cal.com's features (e.g., API, self-hosting, integrations).",
      "dealStructure": "Financial sponsorship for open-source projects or developer events, premium account access for creators, affiliate commissions, co-marketing via blog posts or social media mentions, feature spotlights within the Cal.com community.",
      "pitchHelper": "Subject: Open-Source Collaboration: Integrating Cal.com into [Your Community/Content]\n\nDear Cal.com Partnerships Team,\n\nI'm [Your Name], the founder/creator of [Your Organization/Channel], a [brief description, e.g., growing open-source developer community, a YouTube channel focused on developer productivity with X subscribers]. I'm a huge advocate for open-source solutions and have been incredibly impressed with Cal.com's mission to create an open and flexible scheduling infrastructure.\n\nMy audience/community is actively seeking efficient and customizable tools, and I believe Cal.com's self-hostable and API-first approach perfectly aligns with their needs. I'd love to explore a partnership where we could [mention specific ideas, e.g., integrate Cal.com as a scheduling solution for our community events, create a tutorial series on customizing Cal.com for specific workflows, highlight Cal.com's API in a developer workshop].\n\nWe could offer [mention what you offer, e.g., dedicated promotional slots, a featured integration guide, a co-branded open-source project] to help expand Cal.com's reach within the developer and productivity-focused communities. Would you be interested in discussing how we can work together to promote open-source innovation and superior scheduling?\n\nThank you for your time.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Highlight your genuine connection to open-source software and developer communities, demonstrating an authentic fit with Cal.com's ethos and its commitment to an open ecosystem.",
        "Propose integration ideas that go beyond simple advertisements, such as building on top of Cal.com's API, creating custom themes, or contributing to its open-source ecosystem.",
        "Showcase how your audience actively uses or is interested in productivity and developer tools, making it clear that they are a relevant and engaged target for a flexible scheduling platform."
      ]
    }
  },
  {
    "id": "readme",
    "name": "ReadMe",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@readme.com",
    "contactForm": "https://readme.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=readme.com",
    "dna": {
      "requirements": "Developer-centric audience. Content focused on APIs, documentation best practices, developer experience, or building technical products. Authentic advocacy for clear, interactive, and user-friendly API documentation. Engagement with developer communities (e.g., hackathons, dev conferences, online forums).",
      "dealStructure": "Event/hackathon sponsorship, financial support for high-quality technical content (e.g., tutorials, deep-dives), premium account access for creators, co-marketing through their blog/social channels, potential for featured content in ReadMe's resources.",
      "pitchHelper": "Subject: Partnership Idea: Enhancing Developer Experience with ReadMe on [Your Platform]\n\nDear ReadMe Partnerships Team,\n\nI'm [Your Name] from [Your Organization/Channel], a [brief description, e.g., platform dedicated to API development tutorials, a podcast interviewing leading developers, a newsletter reaching 35,000 software engineers]. My work consistently emphasizes the importance of excellent API documentation and a superior developer experience, making me a strong admirer of ReadMe's platform.\n\nI believe my audience, who are actively building with and consuming APIs, would greatly benefit from understanding how ReadMe empowers businesses to create interactive and user-friendly documentation. I'm keen to explore sponsorship opportunities that could involve [mention specific ideas, e.g., a dedicated segment on our podcast discussing best practices for API docs using ReadMe, a technical deep-dive on our blog showcasing ReadMe's features, sponsoring our upcoming developer workshop focused on API integration].\n\nOur content typically garners [mention metrics, e.g., X views/reads, Y engagement rate] from a highly technical audience. Would you be open to discussing how a partnership could help ReadMe reach more API builders and enthusiasts, fostering better documentation standards across the industry?\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Demonstrate a deep understanding of API documentation best practices and the challenges developers face, showing genuine insight into ReadMe's value proposition for improving DX.",
        "Propose content ideas that are highly technical and provide tangible value to developers, such as tutorials on interactive docs, case studies of great API portals, or discussions on improving the developer journey using ReadMe.",
        "Highlight your audience's composition (e.g., backend developers, API product managers, technical writers, DevOps engineers) to clearly illustrate a direct and relevant target market for ReadMe's solutions."
      ]
    }
  },
  {
    "id": "zoom",
    "name": "Zoom",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "press@zoom.us",
    "contactForm": "https://www.zoom.com/en/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=zoom.us",
    "dna": {
      "requirements": "Audience interested in business, remote work, collaboration, education, or virtual events. High engagement rates, professional content production. Sponsorships often target large-scale events or influential platforms in relevant niches.",
      "dealStructure": "Financial sponsorships for podcasts, newsletters, and conferences. Potential for product licenses or enhanced features for smaller-scale collaborations. Co-marketing and content collaboration opportunities.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating [Your Content/Event Name] with Zoom\n\nDear Zoom Partnerships Team,\n\nMy name is [Your Name] and I lead [Your Content/Event Name], a [brief description of your content/event, e.g., weekly podcast, developer newsletter, virtual conference series] that reaches [Your Audience Size] [e.g., tech professionals, remote workers, educators].\n\nOur audience is highly engaged with topics related to [mention relevant topics like productivity, collaboration, remote work, virtual events], making them an ideal fit for Zoom's suite of communication solutions.\n\nWe're particularly impressed with [mention a specific Zoom feature or recent initiative, e.g., Zoom Events, AI Companion, seamless integration], and believe a partnership would offer significant value by [explain value proposition, e.g., providing our audience with access to premium communication tools, enhancing the virtual experience of our events].\n\nWe offer various sponsorship opportunities including [mention specific formats, e.g., dedicated segments, newsletter features, event branding, co-hosted webinars] to effectively connect with our community. Would you be open to a brief call to discuss how [Your Content/Event Name] can help Zoom reach a highly targeted and engaged audience?\n\nThank you for your time and consideration.\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Clearly articulate how your audience aligns with Zoom's business objectives, focusing on roles like IT decision-makers, remote teams, or educators.",
        "Emphasize the professional quality of your content/event and your ability to deliver a broad, engaged audience, potentially backed by audience demographics.",
        "Propose specific Zoom products (e.g., Zoom Webinars, Zoom Events, Zoom Phone) that could be integrated or promoted, rather than just 'Zoom' generally."
      ]
    }
  },
  {
    "id": "drift",
    "name": "Drift",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@drift.com",
    "contactForm": "https://www.drift.com/contact-us/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=drift.com",
    "dna": {
      "requirements": "Audience primarily consists of B2B marketers, sales leaders, and SaaS founders. Content should focus on demand generation, lead qualification, conversational AI, and enhancing customer experience. High-quality, strategic content is preferred.",
      "dealStructure": "Financial sponsorship for podcasts, newsletters, or online communities targeting B2B marketing/sales professionals. Opportunities for joint webinars or co-created content.",
      "pitchHelper": "Subject: Collaboration Opportunity: Reaching B2B Marketing & Sales Leaders with Drift\n\nDear Drift Marketing Team,\n\nMy name is [Your Name], and I manage [Your Content/Event Name], a [brief description, e.g., leading podcast for SaaS sales, newsletter focused on B2B demand gen, conference for marketing operations]. Our community of [Your Audience Size] actively seeks out innovative solutions for [mention relevant pain points, e.g., improving lead qualification, personalizing buyer journeys, scaling conversations].\n\nGiven Drift's leadership in conversational AI and buyer experience, I see a strong synergy with our audience, who are ideal users and decision-makers for your platform. We often cover topics such as [mention relevant topics like ABM, conversational marketing, pipeline acceleration], which directly align with Drift's value proposition.\n\nWe are currently exploring sponsorship opportunities to provide our audience with valuable resources and connect them with cutting-edge tools. We can offer [mention specific formats, e.g., sponsored segments, dedicated newsletter features, event speaking slots, co-created content].\n\nWould you be open to a brief discussion about how [Your Content/Event Name] can help Drift engage with a highly targeted and influential audience in the B2B space?\n\nThank you for your consideration.\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Provide specific demographics or psychographics that prove your audience consists of B2B sales/marketing decision-makers.",
        "Demonstrate a clear understanding of Drift's product, market position, and how it solves specific challenges for their target customers.",
        "Be ready to discuss actionable metrics like engagement rates, typical conversion metrics, or qualitative feedback from previous B2B sponsorships."
      ]
    }
  },
  {
    "id": "sendoso",
    "name": "Sendoso",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@sendoso.com",
    "contactForm": "https://sendoso.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=sendoso.com",
    "dna": {
      "requirements": "Audience consists of B2B sales, marketing, customer success, or HR professionals. Content should discuss gifting strategies, customer engagement, ABM, virtual events, or direct mail campaigns. Emphasis on tangible ROI for engagement.",
      "dealStructure": "Financial sponsorships for relevant podcasts, newsletters, or events. Potential for joint content creation (e.g., case studies, webinars) or affiliate commissions for new customer referrals. Product credits for hands-on experience/reviews.",
      "pitchHelper": "Subject: Partnership Proposal: Engaging B2B Gifting & Customer Experience Leaders with Sendoso\n\nDear Sendoso Partnerships Team,\n\nMy name is [Your Name], and I manage [Your Content/Event Name], a [brief description, e.g., thriving community for B2B sales development professionals, newsletter on modern marketing tactics, industry event focused on customer engagement]. Our audience of [Your Audience Size] is keenly interested in strategies to [mention relevant goals, e.g., deepen customer relationships, accelerate sales cycles, improve event ROI].\n\nI believe Sendoso's leading platform for gifting and direct mail offers immense value to our community, aligning perfectly with our discussions around [mention relevant topics like personalized outreach, virtual event engagement, account-based experiences]. We often highlight innovative tools that help B2B teams stand out and drive results.\n\nWe are seeking partners to sponsor our [mention specific formats, e.g., podcast episodes, newsletter spotlights, workshop sessions, content series] and would love to explore how Sendoso can effectively reach and resonate with our highly targeted audience. We can facilitate [mention specific offerings, e.g., product reviews, case study features, co-authored articles].\n\nWould you be available for a brief call to discuss a potential collaboration that introduces Sendoso to a highly receptive audience?\n\nThank you for your time.\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Clearly demonstrate how your content or audience specifically aligns with the concept of strategic B2B gifting and relationship-building.",
        "Emphasize that your audience consists of professionals making purchasing decisions for B2B tools, not just general consumers.",
        "Suggest ways to involve Sendoso's platform directly, such as using Sendoso to send gifts to your audience members as part of a campaign or demonstrating its use."
      ]
    }
  },
  {
    "id": "canny",
    "name": "Canny",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "contact@canny.io",
    "contactForm": "https://canny.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=canny.io",
    "dna": {
      "requirements": "Audience primarily comprised of product managers, SaaS founders, developers, and teams involved in building products. Content should focus on product management, customer feedback, feature prioritization, and roadmapping. An engaged, professional community is key.",
      "dealStructure": "Financial sponsorship for podcasts, newsletters, or online communities dedicated to product development. Opportunities for product accounts for review or demonstration purposes.",
      "pitchHelper": "Subject: Sponsorship Inquiry: Connecting Canny with Product-Focused Audiences\n\nDear Canny Team,\n\nMy name is [Your Name], and I manage [Your Content/Event Name], a [brief description, e.g., popular podcast for product managers, newsletter for SaaS founders, online community for developers focused on product strategy]. Our audience of [Your Audience Size] is deeply invested in best practices for [mention relevant topics, e.g., collecting customer feedback, prioritizing features, building effective product roadmaps].\n\nCanny's reputation as a leading solution for capturing and organizing customer feedback resonates strongly with the needs of our community. We often discuss the challenges of [mention a specific problem Canny solves, e.g., managing disparate feedback channels, ensuring user voice is heard in development].\n\nWe are seeking aligned partners to sponsor our content, offering opportunities such as [mention specific formats, e.g., sponsored segments, dedicated newsletter mentions, guest blog posts, co-hosted Q&A sessions]. We believe a partnership would effectively introduce Canny to a highly relevant and influential audience of product builders.\n\nWould you be open to a brief call to explore how a collaboration could benefit both Canny and our community?\n\nThank you for your consideration.\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Demonstrate your understanding of the nuances of product management and how Canny fits into a product team's workflow.",
        "Emphasize that your audience isn't just 'tech' but specifically 'product-focused' or actively involved in 'SaaS building'.",
        "Offer to showcase how you or a relevant figure in your community uses Canny to solve real-world problems in product development."
      ]
    }
  },
  {
    "id": "rippling",
    "name": "Rippling",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Macro (50k+)",
    "contactEmail": "info@rippling.com",
    "contactForm": "https://www.rippling.com/contact-us",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=rippling.com",
    "dna": {
      "requirements": "Audience of HR leaders, IT managers, startup founders, and business operators interested in streamlining employee management (HR, IT, Payroll). Content should be professional and business-oriented, focusing on HR tech, SaaS management, benefits, global payroll, or IT automation.",
      "dealStructure": "Financial sponsorship for podcasts, newsletters, and events targeting HR/IT decision-makers and founders. Potential for co-hosted webinars or joint whitepapers.",
      "pitchHelper": "Subject: Partnership Opportunity: Reaching HR & Business Leaders with Rippling\n\nDear Rippling Marketing Team,\n\nMy name is [Your Name], and I lead [Your Content/Event Name], a [brief description, e.g., leading podcast for HR professionals, newsletter for startup founders, conference for IT managers] that reaches [Your Audience Size] business leaders and decision-makers. Our community is constantly seeking integrated solutions to simplify [mention relevant pain points, e.g., HR, IT, and payroll management, employee onboarding, global workforce operations].\n\nRippling's unified platform for HR, IT, and Finance perfectly addresses these needs, making it highly relevant to our audience. We frequently cover topics such as [mention relevant topics like HR tech stack, global payroll, IT automation, employee experience], which directly align with Rippling's comprehensive offering.\n\nWe are exploring sponsorship opportunities for [mention specific formats, e.g., sponsored segments, dedicated newsletter features, event keynotes, co-branded content] to provide valuable resources to our audience while connecting them with innovative solutions like Rippling.\n\nWould you be open to a brief discussion about how [Your Content/Event Name] can help Rippling engage with a highly targeted and influential audience of business operators?\n\nThank you for your time and consideration.\n\nBest regards,\n\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize that your audience appreciates comprehensive solutions like Rippling's, rather than fragmented tools, by referencing pain points of disjointed systems.",
        "Clearly state which specific business roles (HR, IT, Finance, Founders) your content reaches, as Rippling targets multiple departments.",
        "Frame the value proposition in terms of how Rippling helps businesses save time, reduce costs, or improve employee experience, and how your content can effectively communicate these benefits."
      ]
    }
  },
  {
    "id": "mixpanel",
    "name": "Mixpanel",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partnerships@mixpanel.com",
    "contactForm": "https://mixpanel.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=mixpanel.com",
    "dna": {
      "requirements": "Creators/developers focused on product management, data analytics, growth, SaaS. Audience should be product managers, marketers, developers, founders. High engagement, quality content, and alignment with data-driven product development.",
      "dealStructure": "Flat fee for sponsored content (videos, podcasts, newsletters), co-marketing opportunities, affiliate commissions for referrals, access to Mixpanel experts/resources.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating Product Analytics for [Your Audience Niche] with Mixpanel\n\nHi [Partner Contact Name],\n\nI'm [Your Name] from [Your Channel/Platform Name], where I create [brief description of content, e.g., in-depth tutorials, expert interviews, thought leadership articles] for a community of [Number] product managers, developers, and founders focused on [Audience Niche, e.g., data-driven growth, product-led strategies].\n\nI've been deeply impressed by Mixpanel's robust product analytics capabilities, particularly [mention a specific feature or use case, e.g., its intuitive funnel analysis or powerful segmentation for understanding user behavior]. My audience consistently seeks tools that empower them to make smarter product decisions, and I believe Mixpanel is a perfect fit to address this need.\n\nI envision a collaboration where we could [suggest specific content ideas, e.g., develop a tutorial series on advanced Mixpanel features, host a webinar on using analytics for feature prioritization, or integrate Mixpanel insights into my upcoming 'Product Growth Strategies' guide]. This would provide immense value to my audience while effectively showcasing Mixpanel's impact to a highly relevant and engaged demographic.\n\nWould you be open to a brief chat next week to explore how a partnership could benefit both our communities?\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Personalize with product depth: Reference specific Mixpanel features or case studies your audience would find valuable. This shows you've done your homework beyond just their name.",
        "Focus on audience synergy: Clearly articulate *who* your audience is and *why* they are an ideal match for Mixpanel's user base (e.g., 'my audience of product managers actively looking for better conversion tracking tools').",
        "Suggest concrete B2B content ideas: Instead of vague sponsorship, propose specific content types like a 'deep dive into Mixpanel's A/B testing features' or 'a guest post on product analytics best practices using Mixpanel,' indicating a clear, professional value proposition."
      ]
    }
  },
  {
    "id": "amplitude",
    "name": "Amplitude",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partnerships@amplitude.com",
    "contactForm": "https://amplitude.com/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=amplitude.com",
    "dna": {
      "requirements": "Creators with an audience of product leaders, data scientists, developers, and marketers interested in product analytics, user engagement, and data-driven decision-making. High-quality content and audience relevance.",
      "dealStructure": "Sponsored content (articles, videos, podcasts), co-hosted webinars or events, integration into educational resources, thought leadership collaborations.",
      "pitchHelper": "Subject: Data-Driven Product Insights: Collaboration with [Your Channel/Platform Name] & Amplitude\n\nDear [Partner Contact Name],\n\nMy name is [Your Name], and I run [Your Channel/Platform Name], a growing community of [Number] product professionals, data analysts, and founders deeply invested in [Audience Focus, e.g., optimizing user journeys, leveraging behavioral data for product growth].\n\nI'm particularly impressed by Amplitude's focus on unlocking product intelligence and its robust capabilities for understanding user behavior, especially features like [mention a specific Amplitude feature, e.g., Behavioral Cohorts or Journeys]. My audience consistently seeks tools that translate complex user data into actionable product strategies.\n\nI believe there's a strong synergy for a partnership where we could [suggest specific content ideas, e.g., produce a case study series showcasing Amplitude's impact on product KPIs, develop a masterclass on using Amplitude for feature adoption, or highlight Amplitude in my upcoming 'Product Stack Reviews']. This would not only provide immense value to my engaged audience but also effectively position Amplitude as a crucial tool for data-driven product development.\n\nWould you be available for a brief call next week to discuss this potential collaboration further?\n\nSincerely,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Highlight specific Amplitude features: Demonstrate familiarity with their platform by mentioning features like 'Behavioral Cohorts,' 'Journeys,' or 'Conversion Drivers' in your pitch, showing genuine interest.",
        "Quantify audience relevance: Instead of just 'product people,' specify 'X product managers and Y data analysts keenly interested in user retention,' linking directly to Amplitude's core value proposition.",
        "Propose a specific content format aligned with product analytics: Suggest content types that naturally lend themselves to demonstrating Amplitude's value, such as 'a live demo walkthrough,' 'a comparative analysis with other analytics tools,' or 'a problem/solution focused on a common product challenge Amplitude solves.'"
      ]
    }
  },
  {
    "id": "grafanalabs",
    "name": "Grafana Labs",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partners@grafana.com",
    "contactForm": "https://grafana.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=grafana.com",
    "dna": {
      "requirements": "Creators with an audience of developers, DevOps engineers, SREs, and data professionals interested in observability, monitoring, data visualization, and open-source technologies. Strong technical understanding and quality content, with engagement in the Grafana ecosystem (Grafana, Loki, Prometheus, Tempo).",
      "dealStructure": "Sponsored technical content (tutorials, deep dives, project showcases), hackathon sponsorships, conference speaking opportunities, co-marketing on open-source projects, access to Grafana Cloud credits.",
      "pitchHelper": "Subject: Collaborating on Observability: [Your Channel/Platform Name] x Grafana Labs\n\nHi [Partner Contact Name],\n\nMy name is [Your Name], and I manage [Your Channel/Platform Name], a dedicated resource for [Number] developers, DevOps engineers, and SREs passionate about [Audience Focus, e.g., building robust observability stacks, mastering cloud-native monitoring].\n\nI've been a long-time admirer and user of the Grafana ecosystem, particularly [mention a specific product or feature, e.g., Grafana Cloud's integrated Loki and Tempo capabilities, or the flexibility of Grafana's dashboarding]. My audience consistently seeks practical, deep-dive content on cutting-edge observability solutions, and Grafana Labs stands out as a clear leader.\n\nI see a fantastic opportunity for a partnership where we could [suggest specific content ideas, e.g., create a comprehensive tutorial series on building an end-to-end observability stack with Grafana, Loki, and Prometheus; host a live coding session showcasing Grafana Cloud for incident response; or feature Grafana in my upcoming 'DevOps Tooling Deep Dive']. This would resonate strongly with my engaged technical audience, demonstrating Grafana Labs' power and versatility.\n\nWould you be open to a brief discussion next week to explore how we can collaborate to empower more engineers with Grafana's solutions?\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Demonstrate deep technical knowledge: Reference specific Grafana products (Loki, Tempo, Prometheus), plugins, or advanced dashboarding features. This shows you're not just a general tech influencer but a knowledgeable member of their target community.",
        "Highlight open-source contribution potential: If you contribute to open-source or create tutorials for open-source projects, mention how your content aligns with Grafana Labs' open-source ethos.",
        "Propose actionable technical content: Instead of generic sponsorships, suggest concrete project ideas like 'building a custom Grafana dashboard for Kubernetes monitoring' or 'a tutorial on Grafana Alerts integrated with Slack,' making the value tangible."
      ]
    }
  },
  {
    "id": "appwrite",
    "name": "Appwrite",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Nano (under 10k)",
    "contactEmail": "team@appwrite.io",
    "contactForm": "https://appwrite.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=appwrite.io",
    "dna": {
      "requirements": "Developers, educators, and content creators focusing on backend development, web/mobile app building, open-source technologies, and serverless architectures. Audience should be engaged developers looking for backend solutions. Strong emphasis on practical, hands-on content.",
      "dealStructure": "Sponsored tutorials, coding challenges, hackathon prizes, co-created documentation/examples, cloud credits for demo projects, flat fee for video/article placements.",
      "pitchHelper": "Subject: Empowering Developers with Appwrite: Partnership with [Your Channel/Platform Name]\n\nHi [Appwrite Contact Name],\n\nI'm [Your Name], the creator behind [Your Channel/Platform Name], where I guide a passionate community of [Number] developers through [Audience Focus, e.g., building full-stack applications, exploring open-source backend alternatives].\n\nI've been following Appwrite's journey closely and am incredibly impressed by its mission to simplify backend development with a powerful, open-source platform, especially features like [mention a specific Appwrite feature, e.g., Functions for serverless logic, or Storage for file management]. My audience frequently seeks efficient and developer-friendly backend solutions to accelerate their projects.\n\nI envision a highly impactful partnership where we could [suggest specific content ideas, e.g., develop a multi-part tutorial series building an app from scratch with Appwrite; host a live coding challenge leveraging Appwrite's APIs; or create a comparison guide positioning Appwrite against other backend-as-a-service platforms]. This would provide immense practical value to my developer audience and showcase Appwrite's capabilities to a highly engaged and relevant technical demographic.\n\nWould you be available for a brief chat next week to discuss potential collaboration opportunities?\n\nBest regards,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Highlight open-source alignment: Emphasize your support for open-source projects and how Appwrite's open-source nature aligns with your content philosophy, making it a natural fit.",
        "Focus on practical developer content: Propose hands-on tutorials, code-along sessions, or project builds that directly demonstrate Appwrite's utility for common developer tasks (auth, database, storage, functions).",
        "Mention specific Appwrite features or use cases: Show you understand their product by referencing 'Appwrite Functions,' 'Database,' or specific SDKs, demonstrating that you're genuinely interested and informed."
      ]
    }
  },
  {
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "press@elevenlabs.io",
    "contactForm": "https://elevenlabs.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=elevenlabs.io",
    "dna": {
      "requirements": "Creators, developers, and media professionals focused on AI, voice technology, content creation, game development, and productivity. Audience should be engaged with cutting-edge tech, interested in applying AI to practical projects. High-quality audio/video content.",
      "dealStructure": "Sponsored video reviews/tutorials, podcast segment sponsorships, integration into developer projects/demos, API credits for content creation, co-promotional activities.",
      "pitchHelper": "Subject: Amplifying Content Creation with AI Voice: Partnership with ElevenLabs\n\nDear [ElevenLabs Contact Name],\n\nI'm [Your Name], the voice and creator behind [Your Channel/Platform Name], reaching a dynamic community of [Number] developers, content creators, and media professionals who are constantly seeking innovative tools to [Audience Focus, e.g., enhance audio production, integrate AI into their applications, or streamline content workflows].\n\nI've been incredibly impressed by ElevenLabs' groundbreaking work in AI voice synthesis, especially the realistic quality and emotional range of your models, like [mention a specific ElevenLabs feature or use case, e.g., your Voice Library for diverse voices, or the API for custom applications]. My audience is deeply interested in leveraging such powerful AI tools to elevate their projects.\n\nI believe there's a unique opportunity for a partnership where we could [suggest specific content ideas, e.g., create a tutorial series on integrating ElevenLabs API into a game; produce a showcase demonstrating advanced voice design for podcasts using your platform; or develop a segment on my show exploring the future of AI in content creation with ElevenLabs]. This would provide immense value and practical insights to my engaged audience, while highlighting ElevenLabs' leading-edge technology.\n\nWould you be open to a brief conversation next week to explore how we can collaborate?\n\nWarmly,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Showcase relevant content creation: If you produce audio or video content, highlight examples where high-quality voice synthesis would be impactful (e.g., 'my podcast thrives on engaging narration,' or 'I create game dev tutorials requiring realistic voiceovers').",
        "Demonstrate AI/Tech fluency: Use terms like 'AI voice synthesis,' 'generative AI,' 'API integration,' or 'emotional granularity' to show you understand their technical domain and are not just a generic influencer.",
        "Propose a direct, creative application: Instead of just 'reviewing your product,' suggest a specific creative project like 'building a dialogue system for an indie game with ElevenLabs' or 'creating an AI-narrated documentary short,' illustrating a clear, value-driven partnership."
      ]
    }
  },
  {
    "id": "wp-engine",
    "name": "WP Engine",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partnerships@wpengine.com",
    "contactForm": "https://wpengine.com/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=wpengine.com",
    "dna": {
      "requirements": "Audience interested in WordPress development, hosting, website performance, scaling, and security. Professional content, strong engagement, technical acumen is a plus. Ideal for agencies, developers, and businesses.",
      "dealStructure": "Affiliate commissions, co-marketing, flat fee for events/campaigns, product credits for content creators, potential for B2B referral partnerships.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating [Your Niche] with WP Engine\nHi [WP Engine Contact Name/Team],\n\nMy name is [Your Name] and I run [Your Channel/Podcast/Newsletter, e.g., \"Web Dev Weekly\"], where I focus on [Your Niche/Audience, e.g., \"helping WordPress developers build high-performance, scalable websites\"]. My audience of [Number] [Audience Type, e.g., \"developers and agency owners\"] is always looking for robust, reliable hosting solutions.\n\nI've been impressed with WP Engine's reputation for [Specific WP Engine benefit, e.g., \"managed WordPress hosting and developer-friendly features\"]. I believe there's a strong synergy between your mission to empower digital experiences and my audience's needs.\n\nI'm reaching out to explore potential partnership opportunities, such as [Specific idea, e.g., \"integrating WP Engine into my upcoming tutorial series on scaling WordPress, sponsoring a segment of my podcast, or a dedicated review and affiliate integration\"]. I can offer [Specific Deliverables, e.g., \"a series of technical reviews, dedicated mentions in my newsletter, or speaking opportunities at my community events\"].\n\nWould you be open to a brief call next week to discuss how we could collaborate to reach a highly engaged WordPress-focused audience?\n\nThank you,\n[Your Name]\n[Link to Your Platform]",
      "pitchTips": [
        "Emphasize \"WordPress Ecosystem\" Relevance: Clearly state your connection to the WordPress development, agency, or business community in the subject and opening. WP Engine's core focus is this niche, so immediately demonstrating relevance bypasses general spam filters.",
        "Refer to Specific WP Engine Features/Benefits: Mention specific product features like \"Genesis Framework,\" \"EverCache,\" \"developer environments,\" or their \"agency partner program.\" This shows you've done your homework and are not sending a generic pitch, increasing engagement and deliverability.",
        "Propose a Concrete, Value-Driven Collaboration: Instead of just asking for sponsorship, suggest a specific, well-thought-out content idea (e.g., \"a deep dive into WP Engine's staging environments for client projects\" or \"a tutorial on optimizing WooCommerce with WP Engine\"). This demonstrates genuine interest and value, making your email stand out."
      ]
    }
  },
  {
    "id": "streamyard",
    "name": "StreamYard",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@streamyard.com",
    "contactForm": "https://streamyard.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=streamyard.com",
    "dna": {
      "requirements": "Active live streamers, podcasters, educators, or event organizers with an engaged audience. Content relevant to live video production, online events, or content creation.",
      "dealStructure": "Free access to higher-tier plans, flat fee sponsorships for dedicated segments/reviews, affiliate commissions, co-hosted events, brand mentions.",
      "pitchHelper": "Subject: Partnering with StreamYard: Enhancing [Your Content Type] for [Your Audience]\nHi [StreamYard Contact Name/Team],\n\nMy name is [Your Name], and I host [Your Show/Channel, e.g., \"The Creator's Canvas Podcast\"], where I help [Your Audience, e.g., \"fellow creators navigate the world of live streaming and online content production\"]. My audience of [Number] [Audience Type, e.g., \"aspiring and professional streamers\"] values tools that make their live content look professional and easy to manage.\n\nI've been a big fan of StreamYard's platform for its [Specific StreamYard feature, e.g., \"intuitive interface, multi-platform streaming, and professional branding options\"], and I often recommend it to my community. I see a fantastic opportunity to collaborate, showcasing how StreamYard can empower their live content.\n\nI'm reaching out to discuss a potential partnership, such as [Specific idea, e.g., \"a sponsored segment where I demonstrate advanced StreamYard features, a dedicated review and tutorial series, or an affiliate integration within my resource guides\"]. I can offer [Specific Deliverables, e.g., \"a live demo walkthrough, prominent mentions across my social channels, and exclusive audience discounts\"].\n\nWould you be available for a quick chat next week to explore how we can align our goals and bring value to both our communities?\n\nBest regards,\n[Your Name]\n[Link to Your Platform]",
      "pitchTips": [
        "Highlight \"Live\" or \"Podcast\" Synergy: Start with a clear reference to live streaming, podcasting, or online event creation in the subject line. StreamYard is synonymous with these activities, so instantly showing alignment helps avoid spam filters and grabs attention.",
        "Mention Specific Platform Usage/Features: State if you are already a StreamYard user or mention a feature you admire (e.g., \"love the green screen feature,\" \"multi-stream functionality\"). This personalization indicates a genuine interest beyond a generic pitch and increases engagement.",
        "Focus on Audience Value for Live Content: Clearly articulate how your audience benefits from high-quality live production and how StreamYard helps achieve that. Positioning the partnership as a solution for their customer base (your audience) makes the pitch more compelling and less likely to be seen as spam."
      ]
    }
  },
  {
    "id": "oreilly-media",
    "name": "O'Reilly Media",
    "type": "brand",
    "category": "Education",
    "sponsorType": "B2B Partnership",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "sponsorships@oreilly.com",
    "contactForm": "https://www.oreilly.com/sponsors/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=oreilly.com",
    "dna": {
      "requirements": "Deep technical expertise, engaged audience in specific tech domains (AI, data, cloud, programming), high-quality educational content. Credibility and authority in a tech niche are essential.",
      "dealStructure": "Speaking slots at conferences, sponsored content within their platform, flat fee for newsletter/podcast sponsorships, authoring opportunities, co-marketing events.",
      "pitchHelper": "Subject: Sponsorship & Content Collaboration: [Your Niche] Expertise for O'Reilly's Audience\nHi [O'Reilly Contact Name/Team],\n\nMy name is [Your Name], and I'm a [Your Role/Expertise, e.g., \"Data Scientist and educator specializing in serverless architectures\"]. I run [Your Platform, e.g., \"The Cloud Architect Podcast\"], where I provide in-depth analysis and practical guides on [Your Niche, e.g., \"cutting-edge cloud technologies to a dedicated audience of 50k developers and engineers\"].\n\nO'Reilly Media has always been a trusted resource in my professional journey, and I deeply respect your commitment to high-quality technical education. I believe my expertise in [Specific Technical Area, e.g., \"Kubernetes scalability or advanced machine learning pipelines\"] aligns perfectly with the topics O'Reilly covers and the interests of your professional audience.\n\nI'm reaching out to explore potential collaboration, specifically around [Specific idea, e.g., \"sponsoring a segment of my podcast focused on emerging tech trends, contributing a technical article to your platform, or speaking at an upcoming O'Reilly event\"]. I can offer [Specific Deliverables, e.g., \"expert insights, a highly engaged technical audience, and tailored content that aligns with O'Reilly's educational mission\"].\n\nWould you be open to a brief discussion next week to see how we might partner to deliver valuable content to the tech community?\n\nSincerely,\n[Your Name]\n[Link to Your Platform/Portfolio]",
      "pitchTips": [
        "Lead with Technical Expertise & Specific Niche: Immediately state your specific technical expertise (e.g., \"AI ethics specialist,\" \"Rust performance engineer\") in the subject line and opening. O'Reilly targets highly specialized technical content, so this signals relevance directly, bypassing generic marketing filters.",
        "Reference O'Reilly's Content or Conferences: Mention a specific O'Reilly book, conference, or learning path you admire or have used. This personalization demonstrates genuine engagement with their brand and indicates you're not sending a mass email.",
        "Propose Educational Value, Not Just Promotion: Frame your partnership idea around delivering educational value to their audience (e.g., \"an in-depth tutorial on X,\" \"a panel discussion on Y tech trends\") rather than just self-promotion. O'Reilly values substantive content, making your email more persuasive and less likely to be filtered as spam."
      ]
    }
  },
  {
    "id": "logrocket",
    "name": "LogRocket",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@logrocket.com",
    "contactForm": "https://logrocket.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=logrocket.com",
    "dna": {
      "requirements": "Audience of frontend developers, full-stack engineers, or product teams interested in debugging, performance monitoring, and user experience. High-quality technical content.",
      "dealStructure": "Flat fee for newsletter sections, podcast ad reads, sponsored articles, co-hosted webinars.",
      "pitchHelper": "Subject: Elevating Developer Debugging: Partnership with LogRocket and [Your Platform Name]\nHi [LogRocket Contact Name/Team],\n\nMy name is [Your Name], and I create content at [Your Platform, e.g., \"Frontend Focus Newsletter\"], reaching [Number] [Audience Type, e.g., \"frontend developers and engineering managers\"] with insights into building robust and performant web applications. My audience is constantly looking for tools that simplify debugging and improve user experience.\n\nI'm a big admirer of LogRocket's approach to [Specific LogRocket benefit, e.g., \"session replay and performance monitoring that helps pinpoint frontend issues quickly\"]. I believe there's a strong alignment between your mission to empower developers and my audience's need for efficient debugging solutions.\n\nI'm reaching out to explore a potential partnership, such as [Specific idea, e.g., \"a sponsored segment in my upcoming newsletter issues discussing advanced frontend debugging techniques, or a dedicated deep-dive video into LogRocket's capabilities\"]. I can offer [Specific Deliverables, e.g., \"direct exposure to a highly engaged developer audience, authentic integration into my content, and detailed performance reporting\"].\n\nWould you be open to a quick call next week to discuss how a collaboration could mutually benefit our developer communities?\n\nBest regards,\n[Your Name]\n[Link to Your Platform]",
      "pitchTips": [
        "Lead with \"Frontend\" or \"Developer Tools\" Relevance: Start your subject line and opening with terms like \"Frontend Developers,\" \"Debugging,\" or \"Performance Monitoring.\" LogRocket is a specialized developer tool, so immediately signaling relevance to their core audience helps bypass filters and capture attention.",
        "Reference Specific Pain Points LogRocket Solves: Mention common developer pain points that LogRocket addresses (e.g., \"frustrating bug reproduction,\" \"understanding user behavior,\" \"improving web vitals\"). This shows deep understanding of their product's value proposition and resonates with their marketing team.",
        "Propose Technical Content Integration: Suggest a partnership idea that involves technical demonstration or deep dive into LogRocket's features within your content (e.g., \"a tutorial on using LogRocket to fix a specific performance bottleneck\"). This indicates a valuable, educational integration rather than a simple ad, signaling quality to their team."
      ]
    }
  },
  {
    "id": "8base",
    "name": "8base",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@8base.com",
    "contactForm": "https://www.8base.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=8base.com",
    "dna": {
      "requirements": "Audience of developers interested in low-code, backend-as-a-service, GraphQL APIs, or rapid application development. Focus on productivity and speeding up development cycles.",
      "dealStructure": "Flat fee for dedicated content, hackathon sponsorship, product credits, co-marketing.",
      "pitchHelper": "Subject: Accelerating Dev Workflows: Partnership with 8base & [Your Platform Name]\nHi [8base Contact Name/Team],\n\nMy name is [Your Name], and I run [Your Platform, e.g., \"The Low-Code Revolution Blog\"], focusing on empowering developers to build faster and more efficiently with modern tools. My audience of [Number] [Audience Type, e.g., \"startup founders and full-stack developers\"] is always seeking solutions that streamline backend development and accelerate time-to-market.\n\nI've been following 8base's innovations in [Specific 8base feature/benefit, e.g., \"backend-as-a-service and GraphQL API generation\"] with great interest. Your platform's ability to [Specific problem 8base solves, e.g., \"drastically reduce backend development time\"] resonates strongly with the challenges my audience faces.\n\nI'm reaching out to explore a potential partnership, such as [Specific idea, e.g., \"a sponsored tutorial series demonstrating how to build a full-stack app with 8base, sponsoring a hackathon focused on rapid prototyping, or integrating 8base into my upcoming 'Tools for Modern Devs' guide\"]. I can offer [Specific Deliverables, e.g., \"authentic product integration, exposure to a dedicated developer community, and detailed analytics on engagement\"].\n\nWould you be open to a brief conversation next week to discuss how we can collaborate to showcase 8base's value to an eager developer audience?\n\nBest regards,\n[Your Name]\n[Link to Your Platform]",
      "pitchTips": [
        "Emphasize \"Low-Code\" or \"Backend-as-a-Service\" keywords: Use terms like \"Low-Code Development,\" \"Backend-as-a-Service,\" or \"GraphQL API\" in your subject line and opening. These are core to 8base's offering, immediately signaling relevance and avoiding general marketing filters.",
        "Highlight \"Developer Productivity\" or \"Rapid Development\": Frame your pitch around how 8base (and your content) helps developers build faster and more efficiently. This aligns with 8base's key value proposition, showing you understand their target market and mission.",
        "Propose a Practical Use Case or Project: Instead of a generic ad, suggest a specific project or tutorial idea that showcases 8base's capabilities (e.g., \"building an e-commerce backend in under an hour,\" \"integrating 8base with a specific frontend framework\"). This demonstrates a genuine interest in their technology and provides concrete value, making your email more appealing."
      ]
    }
  },
  {
    "id": "prismic",
    "name": "Prismic",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "contact@prismic.io",
    "contactForm": "https://prismic.io/partners/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=prismic.io",
    "dna": {
      "requirements": "Audience primarily composed of web developers, front-end engineers, JAMstack enthusiasts, or agencies. Content should be high-quality, focused on modern web development practices, headless CMS, React, Vue, Next.js, Nuxt.js, Svelte, Gatsby, etc. Demonstrable engagement within the dev community.",
      "dealStructure": "Flat fee per sponsorship (podcast segment, newsletter ad, YouTube integration), free Prismic credits for workshops/hackathons, co-marketing opportunities, affiliate revenue share for referred customers.",
      "pitchHelper": "Subject: [Your Name/Channel] x Prismic: Exploring [Topic Relevant to Prismic - e.g., Headless CMS with Next.js]\nHi Prismic Team,\n\nMy name is [Your Name] and I run [Your Channel/Podcast/Newsletter] ([Link to Channel/Profile]) where I focus on [briefly describe your niche, e.g., modern front-end development, JAMstack architectures, content management solutions]. My audience of [Audience Size - e.g., 25,000 active web developers] consistently engages with content around [mention relevant topics like React, Next.js, headless CMS, rapid development].\n\nI've been following Prismic's work in the headless CMS space and am impressed by [mention a specific Prismic feature or benefit, e.g., its intuitive editor, custom type builder, integration with specific frameworks]. I believe there's a strong alignment between Prismic's mission to empower developers and content creators and the interests of my community.\n\nI'm reaching out to explore potential sponsorship opportunities. I envision creating [mention specific content idea, e.g., a tutorial integrating Prismic with a Next.js project, a deep-dive podcast segment on content modeling, a sponsored newsletter section highlighting Prismic's features]. My goal would be to authentically showcase how Prismic can streamline content management and development workflows for my audience.\n\nWould you be open to a brief chat to discuss how we might collaborate? I can share my media kit with audience demographics and past sponsorship successes.\n\nThank you,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Highlight Technical Relevance: Explicitly mention how your content aligns with Prismic's tech stack (e.g., React, Next.js, GraphQL, JAMstack) and audience (developers, agencies). Generic 'tech audience' won't stand out.",
        "Propose a Specific Content Idea: Instead of just asking for sponsorship, suggest a concrete content piece (e.g., 'a tutorial on building a blog with Prismic and SvelteKit,' 'a deep-dive into Prismic's preview feature'). This shows you've thought about their product.",
        "Showcase Engagement, Not Just Numbers: Prismic values active, quality engagement from developers. Mention average view duration, newsletter open rates, or specific community interaction examples relevant to development, rather than just raw subscriber counts."
      ]
    }
  },
  {
    "id": "datocms",
    "name": "DatoCMS",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@datocms.com",
    "contactForm": "https://www.datocms.com/company/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=datocms.com",
    "dna": {
      "requirements": "Audience of developers (especially front-end), designers, content strategists, or agencies interested in headless CMS, modern web development, Jamstack, static site generators, and visual editing experiences. High-quality content with a focus on practical application and technical depth.",
      "dealStructure": "Flat fee for sponsored content (e.g., dedicated video, podcast segment, newsletter inclusion), free DatoCMS credits for educational purposes or hackathons, co-marketing opportunities.",
      "pitchHelper": "Subject: Collaboration Idea: DatoCMS & [Your Channel/Podcast] - Focusing on [Specific Integration/Feature]\nDear DatoCMS Team,\n\nMy name is [Your Name] and I manage [Your Platform - e.g., a YouTube channel, a developer newsletter, a podcast] called \"[Your Channel Name]\" ([Link to Your Platform]). My community of [Audience Size, e.g., 30,000 engaged web developers and designers] values practical tutorials, in-depth discussions, and innovative tools for modern web development, with a particular interest in [mention relevant topics like Jamstack, component-based design, headless architecture].\n\nI've been impressed by DatoCMS's approach to headless content management, especially [mention a specific feature or philosophy, e.g., its focus on content governance, visual editing experience, GraphQL API]. I see a significant opportunity to introduce your powerful platform to my audience in an authentic and educational way.\n\nI'm proposing a partnership where I could create [specific content idea, e.g., a video tutorial demonstrating DatoCMS's visual editor with a SvelteKit project, a newsletter series on optimizing content delivery with your CDN, a podcast segment discussing the benefits of a headless approach with DatoCMS]. My aim would be to provide genuine value to my viewers/readers while highlighting how DatoCMS solves real-world challenges.\n\nCould we schedule a brief call to discuss how this collaboration could benefit both our communities? I'm happy to share my media kit with more details on my audience demographics and engagement metrics.\n\nBest regards,\n[Your Name]\n[Your Contact Information]",
      "pitchTips": [
        "Emphasize Visual/Content Focus: DatoCMS often highlights its content creation features (visual editor, content governance) alongside developer tools. Tailor your pitch to show understanding of both aspects, appealing to content strategists and designers as well as developers.",
        "Demonstrate Jamstack/Modern Web Expertise: Clearly articulate your understanding of the Jamstack ecosystem, static site generators, and modern front-end frameworks. DatoCMS integrates deeply with these, so proving your competence here is key.",
        "Offer a 'How-To' or Problem-Solution Narrative: Instead of just showcasing features, propose content that solves a specific problem using DatoCMS (e.g., 'How to build a blazing fast e-commerce site with DatoCMS and Next.js' or 'Simplifying multi-language content management with DatoCMS')."
      ]
    }
  },
  {
    "id": "keycdn",
    "name": "KeyCDN",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "marketing@keycdn.com",
    "contactForm": "https://www.keycdn.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=keycdn.com",
    "dna": {
      "requirements": "Audience interested in website performance, web hosting, CDN, SEO, WordPress optimization, e-commerce, and general web development. Content should be practical, focused on improving website speed and reliability.",
      "dealStructure": "Flat fee for podcast segments, newsletter ads, video sponsorships. Affiliate commission for referred customers. Free CDN credits for personal projects or demonstrations.",
      "pitchHelper": "Subject: Sponsorship Opportunity: KeyCDN & [Your Platform] - Boosting Web Performance\nHello KeyCDN Marketing Team,\n\nMy name is [Your Name] and I produce content for [Your Platform, e.g., my weekly newsletter \"Web Performance Insights\", the \"Fast Websites Podcast\", my YouTube channel \"DevOps Daily\"] ([Link to Platform]). My audience of [Audience Size, e.g., 40,000 web developers, site owners, and performance engineers] is always looking for ways to optimize website speed, improve user experience, and ensure global content delivery.\n\nI've personally used and recommended KeyCDN for [mention a specific use case or benefit, e.g., its fast delivery, intuitive dashboard, competitive pricing] in the past, and I deeply appreciate its reliability and comprehensive feature set for content delivery.\n\nI believe a partnership with KeyCDN would be a perfect fit for my content, which often covers topics like [mention relevant topics, e.g., reducing TTFB, optimizing images, improving global latency, WordPress performance]. I'm looking to partner with brands that genuinely help my audience.\n\nI would love to discuss potential sponsorship opportunities, such as [specific idea, e.g., a dedicated segment on my podcast discussing CDN benefits, a review video showcasing KeyCDN's features, a sponsored article on optimizing static assets with KeyCDN]. I can provide a media kit with detailed audience demographics and engagement statistics.\n\nWould you be available for a quick call next week to explore this further?\n\nThank you,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Emphasize Performance & Speed: KeyCDN's core value proposition is speed and reliability. Frame your content ideas around these benefits and how KeyCDN achieves them.",
        "Highlight Practical Application: Your audience likely uses or is considering a CDN for real-world projects. Propose content that offers practical demonstrations, case studies, or 'how-to' guides using KeyCDN.",
        "Mention SEO & User Experience: Connect CDN usage to broader business benefits like improved SEO rankings (due to speed) and better user experience, which resonates with both developers and website owners."
      ]
    }
  },
  {
    "id": "pipedrive",
    "name": "Pipedrive",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "partners@pipedrive.com",
    "contactForm": "https://www.pipedrive.com/en/partners",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=pipedrive.com",
    "dna": {
      "requirements": "Audience of small to medium business owners, sales professionals, entrepreneurs, startups, or marketing agencies. Content should focus on sales strategies, CRM, productivity, lead management, business growth, or efficiency.",
      "dealStructure": "Flat fee for podcast sponsorships, webinar partnerships, newsletter ads, or dedicated content. Affiliate commission for referred sign-ups. Co-marketing opportunities.",
      "pitchHelper": "Subject: Partnership Proposal: Pipedrive & [Your Business/Channel] - Boosting Sales Efficiency for [Your Audience]\nDear Pipedrive Partnerships Team,\n\nMy name is [Your Name] and I lead [Your Platform - e.g., the \"[Podcast Name]\" podcast, the \"[Newsletter Name]\" for small business owners, a consulting agency focused on sales growth] ([Link to Platform]). My audience of [Audience Size, e.g., 60,000 small business leaders, sales managers, and entrepreneurs] is consistently seeking tools and strategies to streamline their sales processes, manage leads effectively, and ultimately drive revenue growth.\n\nI'm a strong advocate for practical, results-driven solutions, and Pipedrive's intuitive sales CRM and focus on the sales pipeline has always impressed me. I believe there's a compelling synergy between Pipedrive's mission to help businesses sell more and my commitment to providing valuable resources to my audience.\n\nI'm reaching out to explore a potential partnership. I envision collaborating on content that demonstrates how Pipedrive empowers sales teams and entrepreneurs, such as [specific content idea, e.g., a podcast interview discussing CRM best practices with a Pipedrive expert, a sponsored newsletter segment on pipeline management, a tutorial video showcasing Pipedrive's automation features]. My goal would be to authentically highlight how Pipedrive can significantly improve sales efficiency for my community.\n\nCould we schedule a brief discussion to explore how our goals align? I can provide a comprehensive media kit outlining my audience demographics, engagement rates, and previous successful B2B collaborations.\n\nThank you for your time and consideration,\n[Your Name]\n[Your Contact Information]",
      "pitchTips": [
        "Target Business/Sales Audience: Clearly articulate that your audience consists of sales professionals, small business owners, or entrepreneurs. Generic 'business' might be too broad; emphasize sales and growth.",
        "Focus on Solutions, Not Just Features: Instead of listing Pipedrive features, frame your pitch around how Pipedrive *solves* specific sales challenges (e.g., 'lost leads,' 'inefficient follow-up,' 'lack of pipeline visibility') for your audience.",
        "Highlight ROI for Sales: Pipedrive's value is in increasing sales and efficiency. Connect your proposed content to these measurable outcomes (e.g., 'how Pipedrive can boost conversion rates,' 'save X hours on sales admin')."
      ]
    }
  },
  {
    "id": "civo",
    "name": "Civo",
    "type": "brand",
    "category": "Hosting",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "marketing@civo.com",
    "contactForm": "https://www.civo.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=civo.com",
    "dna": {
      "requirements": "Audience primarily composed of developers, DevOps engineers, SREs, cloud architects, and tech enthusiasts interested in Kubernetes, cloud-native computing, open-source technologies, and modern infrastructure. Content should be technical, educational, and hands-on.",
      "dealStructure": "Flat fee for event sponsorships (hackathons, conferences), podcast segments, YouTube tutorials, or newsletter inclusions. Free Civo cloud credits for demos, workshops, or personal projects. Co-marketing and speaking opportunities.",
      "pitchHelper": "Subject: Cloud-Native Collaboration: Civo & [Your Platform] - Exploring Kubernetes for [Specific Audience Segment]\nDear Civo Marketing Team,\n\nMy name is [Your Name] and I run [Your Platform - e.g., the \"Kubernetes Unpacked\" podcast, a YouTube channel focused on cloud-native tutorials, a newsletter for DevOps professionals] ([Link to Platform]). My community of [Audience Size, e.g., 35,000 developers and operations engineers] is deeply engaged with topics around Kubernetes, cloud infrastructure, open-source tools, and simplifying complex deployments.\n\nI've been impressed by Civo's commitment to making Kubernetes accessible and performant, particularly [mention a specific Civo benefit or feature, e.g., its focus on simplicity, fast cluster provisioning, or community involvement]. Your platform resonates strongly with my audience who are constantly seeking efficient and developer-friendly cloud-native solutions.\n\nI am reaching out to explore potential sponsorship opportunities. I believe a partnership could be highly beneficial, allowing me to create valuable content such as [specific content idea, e.g., a hands-on tutorial deploying an application on Civo Kubernetes, a podcast discussion on the benefits of lightweight Kubernetes, a sponsored hackathon challenge using Civo]. My goal is to educate and empower my audience with practical knowledge and tools.\n\nWould you be open to a brief chat to discuss how we could collaborate to reach and educate the cloud-native community? I can share my media kit detailing my audience demographics and engagement metrics.\n\nThank you,\n[Your Name]\n[Your Website/Social Link]",
      "pitchTips": [
        "Deep Technical Alignment: Civo is *very* cloud-native focused. Your pitch must demonstrate deep understanding and target an audience heavily invested in Kubernetes, Docker, CI/CD, and related infrastructure topics.",
        "Highlight Simplicity & Performance: Civo prides itself on being a fast, simple Kubernetes. Frame your content ideas around these aspects (e.g., 'Deploying a full app on Civo in under 5 minutes,' 'Performance benchmarks on Civo's K3s').",
        "Community & Open Source: Civo is active in the open-source community. Mention any involvement you have in open-source projects or developer communities, and suggest content that fosters community engagement."
      ]
    }
  },
  {
    "id": "cloudsmith",
    "name": "Cloudsmith",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "marketing@cloudsmith.com",
    "contactForm": "https://cloudsmith.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=cloudsmith.com",
    "dna": {
      "requirements": "Focus on developer audience (DevOps, SRE, software engineers, security professionals). Content should be technically relevant, professionally presented, and demonstrate strong audience engagement in software supply chain, artifact management, or security.",
      "dealStructure": "Flat fee for sponsored segments on podcasts, dedicated newsletter mentions, event sponsorships (conferences, hackathons), or co-authored technical content.",
      "pitchHelper": "Subject: Partnership Opportunity: Elevating Developer Workflows with Cloudsmith\n\nHi [Contact Name/Team],\n\nMy name is [Your Name] and I run [Your Podcast/Newsletter/Channel], focused on [Your Niche - e.g., DevOps, software supply chain, developer productivity]. My audience of [Number] highly engaged [developers/engineers] are constantly seeking tools that streamline their workflows and enhance security.\n\nI've been following Cloudsmith's mission to simplify artifact management and secure software delivery, and I believe your platform would resonate strongly with my community. I envision [mention specific idea: e.g., a sponsored segment on my podcast discussing secure dependency management, a dedicated newsletter feature on your new features, a talk at an upcoming hackathon].\n\nWould you be open to a brief chat to explore how a partnership could provide valuable exposure to a relevant and growing developer audience? I've attached a media kit for your review.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "Reference a specific piece of Cloudsmith content or announcement (e.g., a blog post about a new feature, a recent funding round) to show genuine interest and research.",
        "Clearly articulate the niche alignment: e.g., 'My audience consists of DevOps engineers deeply interested in software supply chain security and efficient artifact management.'",
        "Suggest a specific content idea that directly addresses a pain point Cloudsmith solves for developers (e.g., 'how Cloudsmith simplifies handling npm/Maven/Docker registries across different environments')."
      ]
    }
  },
  {
    "id": "grafbase",
    "name": "Grafbase",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "partnerships@grafbase.com",
    "contactForm": "https://grafbase.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=grafbase.com",
    "dna": {
      "requirements": "Strong focus on GraphQL, serverless, edge computing, and developer experience. Engaged developer community. Projects demonstrating modern web development and innovative use of API backends.",
      "dealStructure": "Flat fee for sponsored content (blog posts, videos, podcasts), API credits for hackathons, prizes for coding challenges, or co-marketing campaigns.",
      "pitchHelper": "Subject: Partnering to Showcase GraphQL at the Edge with Grafbase\n\nHi [Contact Name/Team],\n\nI'm [Your Name], a [developer/content creator] running [Your Blog/Channel/Newsletter], where I explore [Your Niche - e.g., serverless architectures, modern full-stack development, GraphQL APIs]. My audience of [Number] developers is constantly looking for innovative tools that improve developer productivity and performance.\n\nI've been impressed by Grafbase's approach to simplifying backend development with GraphQL at the edge, and I see a fantastic synergy with the topics my community is passionate about. I'd love to discuss potential collaboration, such as [mention specific idea: e.g., a tutorial series showcasing Grafbase's data sources, a deep-dive video on your new features, sponsoring a segment on my podcast discussing edge databases].\n\nWould you be open to a brief conversation about how we could work together to reach more developers interested in cutting-edge backend solutions?\n\nSincerely,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "Highlight any previous experience with GraphQL or serverless technologies in your portfolio or past projects.",
        "Propose a content idea that involves building a small, practical project using Grafbase, clearly demonstrating its utility and developer benefits.",
        "Mention a specific Grafbase feature (e.g., custom resolvers, serverless functions, database integrations) that you find particularly compelling to show you've done your research."
      ]
    }
  },
  {
    "id": "browserstack",
    "name": "BrowserStack",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Mid (50k-100k)",
    "contactEmail": "info@browserstack.com",
    "contactForm": "https://www.browserstack.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=browserstack.com",
    "dna": {
      "requirements": "Audience of web developers, QA engineers, and product managers. Content should focus on software quality, testing methodologies, CI/CD, and ensuring cross-browser/device compatibility. Professional content delivery expected.",
      "dealStructure": "Flat fee for event sponsorships (conferences, webinars), podcast advertisements, co-hosted webinars, or sponsored technical articles/videos.",
      "pitchHelper": "Subject: Exploring Partnership: Enhancing Web Testing Discussions with BrowserStack\n\nHi [Contact Name/Team],\n\nMy name is [Your Name], and I manage [Your Platform/Event], which reaches [Number] [developers/QA professionals/tech enthusiasts] focused on [Your Niche - e.g., web development best practices, software quality assurance, frontend engineering]. My community values tools that enable robust and efficient testing.\n\nBrowserStack's reputation for comprehensive cross-browser and app testing is well-known in the industry, and I believe a partnership could be incredibly valuable to both our audiences. I'm keen to discuss collaboration opportunities such as [mention specific idea: e.g., sponsoring a segment on my podcast about modern QA challenges, a dedicated webinar on ensuring cross-browser compatibility, a workshop at an upcoming developer conference].\n\nWould you be open to a quick call to explore how we can connect BrowserStack with a highly relevant audience actively looking to improve their testing workflows? I can provide a media kit with audience demographics and past successful collaborations.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "Emphasize the shared goal of improving web quality and developer efficiency, directly linking your content to BrowserStack's mission.",
        "Mention specific BrowserStack products or features (e.g., Live, Automate, App Live, Percy) that you could highlight in your content, showing product familiarity.",
        "Clearly state your audience's relevance to BrowserStack's user base (e.g., 'My community comprises frontend developers who frequently encounter browser compatibility issues and seek reliable testing solutions')."
      ]
    }
  },
  {
    "id": "upstash",
    "name": "Upstash",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@upstash.com",
    "contactForm": "https://upstash.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=upstash.com",
    "dna": {
      "requirements": "Focus on modern web development, serverless architectures, edge computing, backend development with Redis/Kafka, and developer productivity. Engaged developer audience interested in real-time data and scalable solutions.",
      "dealStructure": "Flat fee for sponsored content (blog posts, videos, tutorials), free credits for hackathon participants, prizes for coding challenges, or co-marketing efforts.",
      "pitchHelper": "Subject: Collaboration Idea: Showcasing Serverless Data with Upstash\n\nHi [Contact Name/Team],\n\nI'm [Your Name], a [developer/educator] behind [Your Project/Channel/Newsletter], where I share insights and tutorials on [Your Niche - e.g., building scalable serverless applications, real-time data solutions, Redis best practices]. My audience of [Number] developers is always seeking powerful, easy-to-use data solutions.\n\nI've been truly impressed by Upstash's offerings for serverless Redis and Kafka, which perfectly align with the content my community loves. I believe a partnership would be mutually beneficial. I'd love to discuss ideas such as [mention specific idea: e.g., creating a tutorial series on integrating Upstash into a Next.js application, a sponsored article on serverless caching patterns, sponsoring my upcoming hackathon for students].\n\nWould you be open to a brief chat to explore how we can bring Upstash's innovative data solutions to a highly engaged developer audience? I can share my audience demographics and engagement metrics.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "Highlight any personal experience using Upstash or similar serverless data solutions in your projects, demonstrating authentic engagement.",
        "Propose a content idea that directly solves a common developer problem (e.g., 'how to build a real-time leaderboard with Upstash Redis' or 'implementing a durable serverless queue with Upstash Kafka').",
        "Reference their community involvement (e.g., 'I saw your recent sponsorship of [Event Name] and was impressed by your commitment to the developer ecosystem') to show you're an active observer."
      ]
    }
  },
  {
    "id": "stackbit",
    "name": "Stackbit",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "info@stackbit.com",
    "contactForm": "https://www.stackbit.com/contact/",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=stackbit.com",
    "dna": {
      "requirements": "Audience interested in headless CMS, Jamstack, modern web development, developer experience, and the React/Next.js ecosystem. High-quality content that focuses on productivity and streamlined workflows.",
      "dealStructure": "Flat fee for sponsored tutorials, blog posts, video reviews, or co-marketing campaigns with other tools in their headless ecosystem.",
      "pitchHelper": "Subject: Partnership Opportunity: Showcasing Modern Web Development with Stackbit\n\nHi [Contact Name/Team],\n\nMy name is [Your Name] and I manage [Your Blog/Channel/Newsletter], focused on [Your Niche - e.g., Jamstack development, headless architectures, developer productivity with modern tools]. My audience of [Number] developers is always seeking efficient ways to build and launch websites.\n\nI've been following Stackbit's innovative approach to combining headless CMS with visual editing, and I believe your platform would be highly relevant to my community. I'm excited by the prospect of collaborating on content that demonstrates [mention specific idea: e.g., how to quickly build a marketing site with Stackbit and [CMS name], a video tutorial on customizing Stackbit themes, a deep-dive into your visual editing experience].\n\nWould you be open to a quick discussion about how we could work together to educate and empower more developers with Stackbit? I can provide my media kit and audience insights.\n\nBest regards,\n[Your Name]\n[Your Website/Link]",
      "pitchTips": [
        "Mention specific features like their 'Visual Editor' or seamless integration with popular headless CMSs (e.g., Contentful, Sanity, DatoCMS) to show you understand their product deeply.",
        "Propose content that highlights 'developer experience' and 'productivity' when building with Stackbit, as these are key selling points that resonate with their target audience.",
        "Frame your content idea as a solution for developers who might be struggling with the complexity of setting up a headless stack, positioning Stackbit as the simplifying answer."
      ]
    }
  },
  {
    "id": "tines",
    "name": "Tines",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@tines.com",
    "contactForm": "https://www.tines.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=tines.com",
    "dna": {
      "requirements": "Focus on security automation, DevOps, and workflow automation audiences; high engagement from software engineers and SecOps professionals.",
      "dealStructure": "Sponsored segments in newsletters or tech-focused YouTube channels with a flat fee per integration.",
      "pitchHelper": "Hi [Name], love how Tines simplifies complex workflows. I run [Channel/Newsletter] focusing on developer efficiency with an audience of [X] software engineers. I'd love to discuss a sponsored workflow demo.",
      "pitchTips": [
        "Include specific metric highlights from your latest tech-focused content.",
        "Reference a real workflow automation use case that appeals to security or engineering leads.",
        "Avoid generic outreach templates and mention Tines' specific no-code/low-code builder."
      ]
    }
  },
  {
    "id": "hightouch",
    "name": "Hightouch",
    "type": "brand",
    "category": "SaaS",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "contact@hightouch.com",
    "contactForm": "https://hightouch.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=hightouch.com",
    "dna": {
      "requirements": "Audience interested in data warehousing, reverse ETL, and marketing-data synchronization.",
      "dealStructure": "Flat-fee sponsorships for technical newsletters, data engineering podcasts, and YouTube tech channels.",
      "pitchHelper": "Hi [Name], I create content around modern data stack architectures reaching data engineers and analysts. Hightouch's reverse ETL capabilities are a natural fit for my audience. Let's explore a sponsorship.",
      "pitchTips": [
        "Target data engineers and analytics managers specifically in your pitch framing.",
        "Highlight your audience's decision-making power in software and data tool stacks.",
        "Keep the subject line concise and strictly professional to bypass automated filters."
      ]
    }
  },
  {
    "id": "dbt-labs",
    "name": "dbt Labs",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "support@getdbt.com",
    "contactForm": "https://www.getdbt.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=getdbt.com",
    "dna": {
      "requirements": "Strong alignment with data modeling, analytics engineering, and SQL-heavy workflows.",
      "dealStructure": "Sponsorships for developer podcasts, data engineering newsletters, and community hackathons.",
      "pitchHelper": "Hi [Name], my community of analytics engineers and data practitioners is deeply integrated into the dbt ecosystem. I'd love to collaborate on a sponsored deep-dive.",
      "pitchTips": [
        "Mention your direct involvement or usage of the dbt tool to establish immediate credibility.",
        "Provide clear demographic breakdowns of data professionals in your audience.",
        "Send emails during off-peak hours (e.g., early Tuesday morning) to improve open rates."
      ]
    }
  },
  {
    "id": "temporal",
    "name": "Temporal",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "support@temporal.io",
    "contactForm": "https://temporal.io/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=temporal.io",
    "dna": {
      "requirements": "Engineers building distributed systems, microservices, and reliable asynchronous applications.",
      "dealStructure": "Flat rate sponsorships for backend engineering newsletters, deep technical blogs, and developer conferences.",
      "pitchHelper": "Hi [Name], my audience comprises backend engineers building complex distributed systems. Temporal solves the exact state management problems they face daily. Let's partner up.",
      "pitchTips": [
        "Focus on technical depth rather than high-level marketing metrics.",
        "Reference architectural reliability and fault tolerance in your pitch hook.",
        "Keep links to a minimum in the initial email to avoid spam triggers."
      ]
    }
  },
  {
    "id": "superblocks",
    "name": "Superblocks",
    "type": "brand",
    "category": "Developer Tools",
    "sponsorType": "Flat Fee",
    "creatorSize": "Micro (10k-50k)",
    "contactEmail": "hello@superblocks.com",
    "contactForm": "https://www.superblocks.com/contact",
    "logo": "https://www.google.com/s2/favicons?sz=128&domain=superblocks.com",
    "dna": {
      "requirements": "Full-stack developers, internal tool builders, and engineering leaders looking for rapid application development.",
      "dealStructure": "Flat-fee sponsorships for developer-focused YouTube channels, newsletters, and hackathons.",
      "pitchHelper": "Hi [Name], I create technical content for full-stack developers who frequently build internal admin panels and tools. Superblocks would resonate strongly with them. Let's discuss a partnership.",
      "pitchTips": [
        "Highlight speed-to-market and full-stack flexibility in your message.",
        "Attach a clean media kit PDF without excessive graphics to ensure deliverability.",
        "Follow up once after 4 business days if you don't receive a response."
      ]
    }
  }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = BRANDS_DATA;
}
