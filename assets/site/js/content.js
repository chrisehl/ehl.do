/*
  ehl.do content file
  --------------------
  Edit this file to update the site. No build step: save, commit, push.

  PLANNING / DOING cards
    map:   one of germany, south-africa, india, mexico, china, usa, world
           (any other value falls back to the world map)
    stars: list of [latitude, longitude] for each pink star; [] for none
*/
window.STW = {
  updated: "Updated December 2026",

  planning: [
    { when: "January 2027", title: "hyperSPRINT + Ride", where: "Hamburg, Germany", map: "germany", stars: [[53.55, 9.99]] },
    { when: "January 2027", title: "Investor Conference + Ride", where: "Johannesburg, South Africa", map: "south-africa", stars: [[-26.20, 28.05]] },
    { when: "January 2027", title: "Friends of Water Meeting + Ride", where: "Hyderabad, India", map: "india", stars: [[17.39, 78.49]] },
    { when: "February 2027", title: "Baja California Bike Tour", where: "Baja California, Mexico", map: "mexico", stars: [[30.0, -115.2]] },
    { when: "April 2027", title: "US Space Grand Challenge + Ride", where: "San Francisco and Austin, Texas", map: "usa", stars: [[37.77, -122.42], [30.27, -97.74]] },
    { when: "June 2027", title: "Robotics Grand Challenge + Ride", where: "Munich, Germany", map: "germany", stars: [[48.14, 11.58]] }
  ],

  doing: [
    { when: "Writing", title: "China Grand Challenge white paper", where: "Beijing, Shanghai, Shenzhen", map: "china", stars: [[39.90, 116.40], [31.23, 121.47], [22.54, 114.06]] },
    { when: "Writing", title: "Spin the Wheel, the book", where: "From the saddle, wherever 2027 takes me", map: "world", stars: [] }
  ],

  rides: [
    { title: "New York → San Francisco", line: "My own Race Across America, coast to coast.", img: "assets/site/img/ride-ny-sf-selfie.jpg", pos: "center" },
    { title: "Norway → Spain", line: "North to south through Europe, via Paris.", img: "assets/site/img/ride-norway-spain-paris.jpg", pos: "center 30%" },
    { title: "Trans Germany", line: "Sleeping in the fields, up with the sun.", img: "assets/site/img/ride-trans-germany.jpg", pos: "center" },
    { title: "Kazakhstan", line: "Gravel, steppe and endless sky.", img: "assets/site/img/ride-kazakhstan-gravel.jpg", pos: "center" },
    { title: "India", line: "Riding for clean water, right where it is needed.", img: "assets/site/img/ride-india-hyderabad.jpg", pos: "center 30%" },
    { title: "Ghana", line: "Riding with Ghana’s cycling community.", img: "assets/site/img/ride-ghana-group.jpg", pos: "30% center" }
  ],

  ventures: [
    { name: "iteratec", role: "AI Transformation", url: "https://www.iteratec.com/", text: "Real enterprise AI transformation: from hyperSPRINTs to human-agent teams that ship." },
    { name: "Skalo", role: "Co-CEO", url: "https://skalo.io", text: "Backing and scaling purposeful ventures." },
    { name: "GoGoo Fleet", role: "Co-Founder", url: "https://www.gogoofleet.com", text: "An AI-native venture: one operating system for Africa’s fleets, with live tracking, driver coaching and an AI assistant that briefs fleet owners every morning." }
  ],

  supported: [
    { name: "WAHU", url: "https://wahu.me" },
    { name: "PLIM", url: "https://plim.com" },
    { name: "Sphaira", url: "https://sphaira.com" },
    { name: "Vexxel", url: "https://vexxel.bio" },
    { name: "The DO", url: "https://thedo.world" },
    { name: "Nui Care", url: "https://www.nui.care" }
  ],

  // done: true = already happened (filled dot); false = upcoming (open dot)
  grandChallenges: [
    { name: "Starnberg", when: "May 2025", topic: "The AI-native organisation and human-agent teams.", done: true },
    { name: "London", when: "Sep 2025", topic: "AI-powered digital innovation and transformation.", done: true },
    { name: "Mallorca", when: "Mar 2026", topic: "Agentic intelligence and ecosystem power.", done: true },
    { name: "Vienna", when: "May 2026", topic: "An AI-native operating system for organisations.", done: true },
    { name: "China", when: "Oct 2026", topic: "Embodied intelligence: AI + robotics in Beijing, Shanghai and Shenzhen. White paper coming soon.", done: true },
    { name: "San Francisco + Texas", when: "Apr 2027", topic: "Frontier space technology.", done: false },
    { name: "Munich", when: "Jun 2027", topic: "Leading use cases in robotics.", done: false }
  ],

  // Lead books: img "" shows a typographic Spin The Wheel cover
  leadBooks: [
    { meta: "2026 · with Sharad Gandhi", title: "The Intelligence Age", img: "assets/site/img/books/intelligence-age.jpg", text: "How humans and agentic AI become partners. A practical guide to working, leading and living alongside AI agents.", cta: "Explore the book", url: "intelligenceage/" },
    { meta: "Coming late 2027", title: "Spin the Wheel", img: "", text: "Written from the saddle across 2027. On momentum, clarity and keeping the wheel spinning.", cta: "Follow the ride", url: "https://instagram.com/cehl" },
    { meta: "Free PDF playbook", title: "agentic hyperSPRINT Playbook", img: "assets/site/img/books/agentic-hypersprint-playbook.jpg", text: "How humans and AI agents decide, build and deliver breakthrough solutions in three days.", cta: "Download free", url: "assets/agentic-hyperSPRINT-Playbook.pdf" }
  ],

  books: [
    { meta: "2025 · with Julian Autenrieth", title: "hyperSPRINT", img: "assets/site/img/books/hypersprint.jpg", text: "The 5-day AI-supported decision format, tested in 200+ enterprise sprints.", url: "https://www.amazon.de/dp/B0DTFPW4G1" },
    { meta: "2023 · with Sharad Gandhi", title: "Generative AI", img: "assets/site/img/books/gen-ai.jpg", text: "The Future of Everything. What generative AI means for work and business.", url: "https://www.amazon.de/dp/B0CKW8L7LH" },
    { meta: "2023 · free PDF", title: "The Regeneration", img: "assets/site/img/books/the-regeneration.jpg", text: "An illustrated story of automation, renewal and hope, for future generations.", url: "assets/The-Regeneration-1.pdf" },
    { meta: "2018", title: "Don’t talk. Do!", img: "assets/site/img/books/dont-talk-do.jpg", text: "50 steps to becoming an impact entrepreneur.", url: "https://donttalkdo.ehl.do/" },
    { meta: "2017 · with Sharad Gandhi", title: "AI&U", img: "assets/site/img/books/aiu.jpg", text: "Translating artificial intelligence into business.", url: "https://www.amazon.com/dp/B073NQF6XL" },
    { meta: "2011 · with Sharad Gandhi", title: "The Social Resource", img: "assets/site/img/books/social-resource.jpg", text: "Translating social media into business.", url: "https://www.amazon.com/dp/B006G36JJQ" }
  ],

  lanes: [
    { head: "Follow the ride", line: "Daily moments from the saddle, the road and the people I meet.", where: "Instagram", url: "https://instagram.com/cehl" },
    { head: "Build with me", line: "hyperSPRINTs, human-agent teams, ventures. Let’s connect.", where: "LinkedIn", url: "https://www.linkedin.com/in/christianehl" },
    { head: "Invite me", line: "Keynotes, workshops and Grand Challenges. Write to c@ehl.do", where: "Email", url: "mailto:c@ehl.do" }
  ]
};
