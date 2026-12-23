/* ============================================================
   CONTENT: everything you are likely to edit lives in this file.
   Images: swap the file names in IMG.
   ============================================================ */
const CONFIG = {
  email: "hello@openfieldadvisors.com",
  phone: "+43 688 6469 7117",
  place: "Working remotely and on site, worldwide",
  formEndpoint: "https://formspree.io/f/xrpkaydl",                     // e.g. a Formspree URL. Empty = visitors copy their brief instead
  newsletterEndpoint: "https://formspree.io/f/mvkrblnk",
  // full profile addresses, e.g. "https://www.instagram.com/yourname/". An empty one shows its icon without a link
  social: { Instagram: "https://www.instagram.com/openfieldadv/", X: "https://x.com/openfieldadv", Facebook: "", LinkedIn: "http://linkedin.com/company/openfield-advisors" },
  reelVideo: ""                         // e.g. "img/reel.mp4". Empty = the stills reel plays
};

/* Company profile (brochure). file: the PDF in downloads/. popup: show it once to new visitors after delay seconds */
const PROFILE = { file: "downloads/Openfield-Advisors-Company-Profile.pdf", cover: "profile-cover.jpg", inside: "profile-inside.jpg",
  meta: "PDF, 12 pages, 2.7 MB", popup: true, delay: 4 };

/* Page animations (js/motion.js). false switches them off */
const MOTION = true;

/* Website assistant (js/chat.js). endpoint is a same-site Netlify Function. */
const CHAT = { on: true, name: "Porter", button: "How can we help?", side: "left", endpoint: "/.netlify/functions/chat" };

const IMG = {
  // Homepage
  hero: "hero-workshop.jpg",
  story: "agency-story.jpg",
  strategy: "strategy-advocacy.jpg",
  design: "design.jpg",                 // still the earlier photo: replace with a design desk photo
  web: "web-marketing.jpg",
  funding: "funding-production.jpg",
  fundingGroup: "funding-meeting.jpg",
  brief: "brief.jpg",
  film: "film.jpg",
  // Service pages
  svcStrategy: "communication-strategy.jpg",
  svcAdvocacy: "advocacy.jpg",
  svcPr: "public-relations.jpg",
  svcDesign: "graphic-design.jpg",
  svcMotion: "motion-design.jpg",
  svcVideo: "video-editing.jpg",
  svcWeb: "web-development.jpg",
  svcMarketing: "marketing.jpg",
  svcFunding: "resource-mobilization.jpg",
  svcMedia: "multimedia-production.jpg",
  // About and contact
  team: "about-team.jpg",
  expect: "about-expect.jpg",
  contact: "contact-laptop.jpg",
  field: "field-dusk.jpg"
};

const SERVICES = [
 {id:"communication-strategy", name:"Communication Strategy & Campaigns", pillar:"strategy",
  short:"Turn complex missions into clear, compelling campaigns that reach the right people at the right moment.",
  intro:"We help you define what to say, who to say it to and how to make it land. From audience research to message architecture and channel plans, we build strategies and campaigns grounded in evidence and designed to move people.",
  deliver:["Communication audits & stakeholder mapping","Audience research & insight","Message frameworks & narratives","Integrated campaign concepts","Channel & content plans","Monitoring, evaluation & KPIs"]},
 {id:"advocacy", name:"Advocacy", pillar:"strategy",
  short:"Connect evidence to decision-makers and give your cause a voice where it counts.",
  intro:"We design advocacy strategies that link evidence to policy. Whether you are shaping legislation, mobilising coalitions or raising public awareness, we help your cause be heard by the people who can make change happen.",
  deliver:["Advocacy strategy & theory of change","Policy briefs & position papers","Coalition & partner engagement","Public awareness campaigns","High-level events & side events","Key messages & talking points"]},
 {id:"public-relations", name:"Public Relations", pillar:"strategy",
  short:"Build reputation and visibility with media, partners and the public.",
  intro:"We build your reputation with the people who matter: media, partners and the public. We craft stories journalists want to tell, and prepare your spokespeople to tell them well.",
  deliver:["Media relations & press outreach","Press releases & media kits","Op-eds & thought leadership","Spokesperson & media training","Issues & crisis communications","Media monitoring & reporting"]},
 {id:"graphic-design", name:"Graphic Design", pillar:"creative",
  short:"Visual identities and materials that look sharp, read clearly and stay on brand.",
  intro:"We design visual identities and materials that inform and inspire. From logos and brand guidelines to reports and infographics, every piece is crafted for clarity, consistency and impact.",
  deliver:["Logos & visual identity systems","Brand guidelines","Reports, brochures & publications","Infographics & data visualisation","Event branding & signage","Social media graphics & templates"]},
 {id:"motion-design", name:"Motion Design & Animation", pillar:"creative",
  short:"Bring ideas to life with animation that explains, engages and is shared.",
  intro:"We bring ideas to life through movement. Animated explainers, kinetic typography and motion graphics turn complex topics into short, memorable stories that people watch to the end and share.",
  deliver:["Animated explainer videos","Motion graphics & title sequences","Animated infographics & data stories","Logo animations & brand stings","Social animations & GIFs","2D character & illustration animation"]},
 {id:"video-editing", name:"Video Editing", pillar:"creative",
  short:"Polished films with pace, clarity and emotion, cut for every screen.",
  intro:"We shape raw footage into films with pace, clarity and emotion. From event highlights to documentaries and social cut-downs, we edit for impact on every screen and every platform.",
  deliver:["Event highlight & recap films","Documentaries & impact stories","Interview & testimonial edits","Social cut-downs & reels","Subtitles, captions & versioning","Colour grading & sound mixing"]},
 {id:"web-development", name:"Web Development", pillar:"digital",
  short:"Fast, accessible websites that guide users and deliver real results.",
  intro:"We design and build fast, accessible websites that connect with your audience and are easy for your team to manage. Every site is responsive, search-friendly and built around clear user journeys.",
  deliver:["UX research & information architecture","Website design & prototyping","CMS development (WordPress & headless)","Campaign microsites & landing pages","Accessibility (WCAG) & performance","Hosting, maintenance & analytics"]},
 {id:"marketing", name:"Marketing", pillar:"digital",
  short:"Targeted campaigns across search, social and email that convert.",
  intro:"We plan and run marketing that reaches the right audience and delivers measurable results. Across search, social and email, we test, learn and optimise so every part of your budget works harder.",
  deliver:["Marketing strategy & planning","Social media management & content","Paid social & search campaigns","Email marketing & newsletters","SEO & content marketing","Performance reporting & optimisation"]},
 {id:"resource-mobilization", name:"Resource Mobilization", pillar:"partner",
  short:"Secure the funding and partnerships your mission needs to grow.",
  intro:"We help you secure the funding and partnerships your mission needs. From donor mapping to compelling proposals and pitch materials, we position your work to win lasting support.",
  deliver:["Resource mobilization strategies","Donor & partner mapping","Proposals & concept notes","Case for support & pitch decks","Donor reports & impact stories","Pledging events & roundtables"]},
 {id:"multimedia-production", name:"Multimedia Production", pillar:"partner",
  short:"Photography, film, audio and interactive content, from concept to delivery.",
  intro:"We produce the full range of content your communications need: photography, film, audio and interactive formats, managed end to end from concept to final delivery.",
  deliver:["Photography & photo essays","Video production & filming","Podcasts & audio production","Interactive & digital storytelling","Exhibitions & display materials","Presentation & pitch deck design"]}
];

/* Project video (shown as the hero on the project page):
   video:{type:"linkedin", id:"<post number>"}  or  {type:"youtube", id:"<video id>"}  or  {type:"vimeo", id:"<number>"}  or  {type:"file", src:"work/film.mp4"} */
const PROJECTS = [
 {id:"cop29-explainer", real:true, by:"Vignesh N", video:{type:"file", src:"work/cop29.mp4"}, image:"work/cop29-1.jpg", gallery:["work/cop29-2.jpg","work/cop29-3.jpg","work/cop29-4.jpg","work/cop29-5.jpg","work/cop29-6.jpg","work/cop29-7.jpg","work/cop29-8.jpg"], cat:"creative", label:"Motion Design · Explainer", t:"COP29 explainer animation",
  client:"Sustainability Economics News", d:"An animated explainer on the agenda of COP29 in Baku, made for a sustainability news platform.", sector:"Climate & Environment",
  svc:["motion-design","video-editing"], del:["Concept & storyboard","Design frames","2D animation","Compositing","Sound design"],
  ch:"Sustainability Economics News wanted short films for key sustainability dates, to build its standing as a thought leader, bring more visitors to its website and explain the agenda to younger audiences.",
  ap:"We developed the concept and storyboard, designed the frames, animated the key moments, composited the final film and created the sound design.",
  out:"A 2D explainer that turns the COP29 agenda, from climate finance to national climate plans, into a clear visual story."},
 {id:"arcticxtreme-battery", real:true, by:"Vignesh N", link:{href:"https://www.lithiumpro.co.uk/newshop/12v-lithium-battery", label:"See the animation on LithiumPro's website"}, image:"work/arcticxtreme-1.jpg", gallery:["work/arcticxtreme-2.jpg","work/arcticxtreme-3.jpg","work/arcticxtreme-4.jpg","work/arcticxtreme-5.jpg","work/arcticxtreme-6.jpg","work/arcticxtreme-7.jpg","work/arcticxtreme-8.jpg"], cat:"creative", label:"Motion Design · 3D Product", t:"ARCTICXTREME battery animation",
  client:"LithiumPro Energy", d:"3D product animation for a lithium battery range, built from engineering CAD drawings.", sector:"Business",
  svc:["motion-design","multimedia-production"], del:["3D models from CAD drawings","Materials & lighting","Installation animation","Configuration animations","Product renders"],
  ch:"A lithium battery manufacturer needed to show what is inside its batteries, how much they store and how they are configured for different voltages.",
  ap:"We built detailed 3D models from the CAD drawings, gave each component realistic materials and lighting, then animated the installation process, the battery configurations and the enclosure.",
  out:"Product animations and renders, made for the client's website, that show how the battery is built and installed."},
 {id:"urbankisaan-packaging", real:true, by:"Mohan Babu", image:"work/urbankisaan-1.jpg", gallery:["work/urbankisaan-2.jpg","work/urbankisaan-3.jpg","work/urbankisaan-4.jpg","work/urbankisaan-5.jpg","work/urbankisaan-6.jpg"], cat:"creative", label:"Graphic Design · Branding", t:"Millet Bowl & The Real Origins packaging",
  client:"UrbanKisaan", d:"Brand identity and packaging for two food ranges, from takeaway bowls to dry-fruit pouches.", sector:"Business",
  svc:["graphic-design"], del:["Logo design","Takeaway packaging","Pouch design","Botanical illustration","Labels & nutrition panels"],
  ch:"UrbanKisaan needed a recognisable look for a millet meal brand and for a range of farm-sourced dry fruits.",
  ap:"We designed the Millet Bowl logo and its bags, bowls and cups, and The Real Origins pouches with botanical illustration, a QR code to the farmers' story and full product information.",
  out:"Two packaging systems that are easy to recognise on a counter or a shelf."},
 {id:"agasthya-brochure", real:true, by:"Mohan Babu", image:"work/agasthya-1.jpg", gallery:["work/agasthya-2.jpg","work/agasthya-3.jpg","work/agasthya-4.jpg","work/agasthya-5.jpg","work/agasthya-6.jpg","work/agasthya-7.jpg","work/agasthya-8.jpg"], cat:"creative", label:"Graphic Design · Print", t:"Agasthya Avenue property brochure",
  client:"Balaji Estates", d:"A printed brochure presenting a new residential community near Tirupati.", sector:"Business",
  svc:["graphic-design","multimedia-production"], del:["Editorial design","Photo selection","Location map","Amenities pages","Layout plan"],
  ch:"Balaji Estates needed a brochure to present Agasthya Avenue, a new residential layout, to future buyers.",
  ap:"We built the brochure around large photography and short text panels covering the location, the entrance, the amenities, the club house and the plot layout.",
  out:"An image-led brochure that walks buyers through the project, from its setting to the layout plan."},
 {id:"pencil-3d", real:true, by:"Vignesh N", video:{type:"file", src:"work/pencil.mp4"}, image:"work/pencil-1.jpg", gallery:["work/pencil-2.jpg","work/pencil-3.jpg","work/pencil-4.jpg","work/pencil-5.jpg"], cat:"creative", label:"Motion Design · 3D", t:"Pencil",
  client:"Studio project", d:"A self-initiated 3D piece where hand-sketched lines and rendered objects meet.", sector:"Studio project",
  svc:["motion-design"], del:["Storyboard","3D modelling in Blender","Lighting & rendering","Final animation"],
  ch:"A studio project with no client brief: explore how a hand-drawn look can live inside a 3D scene.",
  ap:"We storyboarded the piece, then modelled, lit and rendered every shot in Blender, mixing sketched outlines with soft studio light.",
  out:"A short 3D animation and a set of stills that show a style we can bring to explainers and brand films."},
 {id:"icon-motion-study", real:true, by:"Vignesh N", video:{type:"file", src:"work/icon-study.mp4"}, image:"work/icon-study-1.jpg", gallery:["work/icon-study-2.jpg","work/icon-study-3.jpg","work/icon-study-4.jpg"], cat:"creative", label:"Motion Design · 3D", t:"3D icon animation study",
  client:"Studio project", d:"A study recreating the motion style of Microsoft's icon launch, built with procedural 3D.", sector:"Studio project",
  svc:["motion-design"], del:["Procedural 3D models","Procedural animation","Texturing & lighting","Rendered sequences"],
  ch:"A self-initiated study, not commissioned by Microsoft: learn procedural modelling and animation by recreating a well-known piece of brand motion.",
  ap:"We built the 3D models and their animation procedurally with Blender's geometry nodes, then textured, lit and rendered the scenes.",
  out:"A set of rendered sequences, and procedural techniques that carry over to client animation work."},
 {id:"single-window-conference", real:true, by:"Alex Kinyanjui", image:"work/swc-1.jpg", gallery:["work/swc-2.jpg","work/swc-3.jpg","work/swc-4.jpg","work/swc-5.jpg","work/swc-6.jpg","work/swc-7.jpg","work/swc-8.jpg","work/swc-9.jpg","work/swc-10.jpg","work/swc-11.jpg","work/swc-12.jpg","work/swc-13.jpg","work/swc-14.jpg","work/swc-15.jpg","work/swc-16.jpg","work/swc-17.jpg"], cat:"creative", label:"Graphic Design · Event Branding", t:"Single Window Conference 2023",
  client:"9th International Single Window Conference, Djibouti", d:"Visual identity and event materials for an international trade conference held in Djibouti.", sector:"International Organisations",
  svc:["graphic-design"], del:["Logo & identity","Colour palette & typography","Posters & billboards","Exhibition stand","Badges, lanyards & gifts"],
  ch:"The conference needed one identity that would work across a port city, from street billboards to the exhibition hall and the delegate badges.",
  ap:"We built a logo from vertical bars that suggest both a window and a busy port, set a teal, aqua and orange palette, and carried a woven stripe pattern through every format.",
  out:"A complete conference identity: logo, posters, street banners, billboards, an exhibition stand, badges, lanyards and gift packaging."},
 {id:"opticon19-event", real:true, by:"Julia Marsh", image:"work/opticon-1.jpg", gallery:["work/opticon-2.jpg","work/opticon-3.jpg","work/opticon-4.jpg","work/opticon-5.jpg","work/opticon-6.jpg","work/opticon-7.jpg","work/opticon-8.jpg","work/opticon-9.jpg","work/opticon-10.jpg"], cat:"creative", label:"Graphic Design · Event Assets", t:"Opticon19 event assets",
  client:"Optimizely", d:"Event assets for Opticon19, Optimizely's annual conference in San Francisco for about 1,200 attendees.", sector:"Business",
  svc:["graphic-design"], del:["Speaker & attendee badges","Printed cards","Wall panels & banners","Digital displays","Takeaways"],
  ch:"Optimizely needed a full set of on-site materials for its yearly conference on digital experimentation, in line with a new campaign look.",
  ap:"Working as Senior Brand Designer inside Optimizely's in-house design team, alongside the agency Butchershop, Julia owned and delivered the badges, printed cards, wall panels, banners, digital displays and takeaways.",
  out:"Event materials used across the venue, from the main stage screens to the badges worn by keynote speakers."},
 {id:"innovate-tech-conference", real:true, by:"Alina Delcid", image:"work/innovate-1.jpg", gallery:["work/innovate-2.jpg","work/innovate-3.jpg","work/innovate-4.jpg","work/innovate-5.jpg","work/innovate-6.jpg","work/innovate-7.jpg","work/innovate-8.jpg","work/innovate-9.jpg","work/innovate-10.jpg"], cat:"creative", label:"Graphic Design · Event Branding", t:"Innovate Tech Conference 2022",
  client:"Innovate Conferences", d:"Visual identity for a technology conference at the Silicon Valley Convention Center.", sector:"Business",
  svc:["graphic-design"], del:["Visual identity","Brochure","Postcards","Stage backdrops","Wayfinding banners"],
  ch:"The organisers wanted bold brand assets that would present a lot of programme information in an organised and easy-to-read way.",
  ap:"We built the identity on a cut, high-contrast wordmark, a halftone texture and a purple and cyan palette, then applied it to print, stage and signage.",
  out:"A consistent set of materials, from the registration brochure to session backdrops and venue wayfinding."},
 {id:"sitcon-tourism-conference", real:true, by:"Aleksandar Mihajlović", image:"work/sitcon-1.jpg", gallery:["work/sitcon-2.jpg","work/sitcon-3.jpg","work/sitcon-4.jpg","work/sitcon-5.jpg","work/sitcon-6.jpg","work/sitcon-7.jpg","work/sitcon-8.jpg"], cat:"creative", label:"Graphic Design · Event Branding", t:"SITCON Singidunum Tourism Conference",
  client:"Singidunum University, Belgrade", d:"Brand identity for an academic and industry conference on the future of sustainable tourism.", sector:"Education",
  svc:["graphic-design"], del:["Logo & identity","Roll-up banners","Badges","Agenda & programme","Bags & gift boxes"],
  ch:"Singidunum University needed an identity for a conference that brings together researchers, industry professionals and policymakers, with more than 400 participants.",
  ap:"We drew a line-based monogram from the conference initials and gave it a four-colour stripe, then used it on banners, badges, the agenda and conference gifts.",
  out:"A flexible identity that works on a dark teal, bright yellow or white background, across print and event materials."},
 {id:"medical-white-paper", real:true, by:"Natalie Zuieva", image:"work/whitepaper-1.jpg", gallery:["work/whitepaper-2.jpg","work/whitepaper-3.jpg","work/whitepaper-4.jpg","work/whitepaper-5.jpg","work/whitepaper-6.jpg"], cat:"creative", label:"Graphic Design · Data Visualisation", t:"Medical white paper layout",
  client:"Studio project", d:"A concept white paper showing how complex medical information can become a clear, engaging document.", sector:"Studio project",
  svc:["graphic-design"], del:["Editorial layout","Chart design","Geometric illustration","Cover design"],
  ch:"Medical reports are often dense and hard to read. This self-initiated project tests how layout and charts can make them clearer.",
  ap:"We designed the layout, charts and geometric illustrations in a soft lilac and charcoal palette. The content is a placeholder and is not medically verified.",
  out:"A white paper design that shows our approach to reports, data visualisation and editorial design."},
 {id:"artizenx-conference", real:true, by:"Gratfix Creatives", image:"work/artizenx-1.jpg", gallery:["work/artizenx-2.jpg","work/artizenx-3.jpg","work/artizenx-4.jpg","work/artizenx-5.jpg","work/artizenx-6.jpg","work/artizenx-7.jpg","work/artizenx-8.jpg","work/artizenx-9.jpg","work/artizenx-10.jpg","work/artizenx-11.jpg","work/artizenx-12.jpg","work/artizenx-13.jpg","work/artizenx-14.jpg","work/artizenx-15.jpg","work/artizenx-16.jpg","work/artizenx-17.jpg","work/artizenx-18.jpg","work/artizenx-19.jpg","work/artizenx-20.jpg","work/artizenx-21.jpg","work/artizenx-22.jpg","work/artizenx-23.jpg","work/artizenx-24.jpg","work/artizenx-25.jpg","work/artizenx-26.jpg","work/artizenx-27.jpg"], cat:"creative", label:"Graphic Design · Event Branding", t:"ArtizenX conference branding",
  client:"ArtizenX", d:"Branding for an African event that helps creators in film, music, fashion and digital content build businesses.", sector:"Business",
  svc:["graphic-design"], del:["Visual identity","Hoardings","Roll-up banners","Street banners","Flags"],
  ch:"ArtizenX needed a brand that feels creative and confident, for an event that connects creativity, technology and commerce.",
  ap:"We built the identity on a bold X mark and a burst shape, in violet and deep blue, with short statements such as 'Where creativity meets commerce'.",
  out:"An identity that works on large outdoor hoardings, street banners, flags and indoor event signage."},
 {id:"awareness-campaign", img:"w1", gal:["w1a","w1b","w1c"], cat:"strategy", label:"Campaign · Advocacy", t:"Multi-country awareness campaign",
  d:"Strategy, key messages and a toolkit of posters, social assets and talking points.", sector:"International Organisations",
  svc:["communication-strategy","advocacy","graphic-design"], del:["Campaign strategy","Key messages","Poster series","Social media toolkit","Spokesperson talking points"],
  ch:"Raise awareness of a complex issue across several countries, languages and audiences, with a small central team.",
  ap:"We built one campaign idea with a flexible message framework, then produced a modular toolkit that country teams could adapt locally.",
  out:"A consistent campaign that partners could launch quickly in their own markets, with assets ready for print, social and events."},
 {id:"brand-identity", img:"w2", gal:["w2a","w2b","w2c"], cat:"creative", label:"Graphic Design", t:"Brand identity & guidelines",
  d:"Logo, colour, typography and a guidelines book that keeps every team on brand.", sector:"NGOs & Civil Society",
  svc:["graphic-design","communication-strategy"], del:["Logo suite","Colour & type system","Brand guidelines","Stationery & templates","Social media templates"],
  ch:"An organisation had outgrown its look: inconsistent materials made it hard to be recognised by partners and donors.",
  ap:"We distilled the organisation's story into a clear visual idea, then designed a flexible system and practical templates for everyday use.",
  out:"A recognisable identity and a guidelines book that lets every team produce on-brand materials without a designer."},
 {id:"explainer-series", img:"w3", gal:["w3a","w3b","w3c"], cat:"creative", label:"Motion Design", t:"Animated explainer series",
  d:"Short animations that make a technical programme easy to understand.", sector:"Health",
  svc:["motion-design","video-editing"], del:["Scripts & storyboards","Illustration style","3 × 90-second animations","Social cut-downs","Subtitled versions"],
  ch:"A technical programme needed to be explained to non-specialist audiences in a way that was accurate and engaging.",
  ap:"We worked with experts to simplify the story, designed a friendly illustration style and animated each concept step by step.",
  out:"A short series that explains the programme clearly, ready for websites, events and social channels."},
 {id:"conference-film", img:"w4", gal:["w4a","w4b","w4c"], cat:"creative", label:"Video Editing", t:"Conference highlight film",
  d:"Same-day edit and social cut-downs from a high-level international meeting.", sector:"Government",
  svc:["video-editing","multimedia-production"], del:["On-site filming","Interviews","Same-day highlight film","Social reels","Photo selection"],
  ch:"Capture the energy and key messages of a high-level meeting and share them while the event was still happening.",
  ap:"We filmed key moments and short interviews, edited on site and delivered a highlight film and social reels within hours.",
  out:"Timely content that extended the reach of the meeting far beyond the room."},
 {id:"campaign-microsite", img:"w5", gal:["w5a","w5b","w5c"], cat:"digital", label:"Web Development", t:"Campaign microsite",
  d:"A fast, accessible microsite with clear calls to action and analytics.", sector:"Climate & Environment",
  svc:["web-development","marketing"], del:["UX & sitemap","Responsive design","CMS build","Accessibility review","Analytics setup"],
  ch:"A campaign needed a home online that was fast, easy to update and focused on one clear action.",
  ap:"We mapped the user journey around that action, designed mobile-first and built on a simple CMS with tracking in place.",
  out:"A lightweight, accessible microsite the team can update themselves, with clear data on what visitors do."},
 {id:"donor-pitch", img:"w6", gal:["w6a","w6b","w6c"], cat:"partner", label:"Resource Mobilization", t:"Donor pitch & proposal suite",
  d:"Case for support, pitch deck and concept notes for a funding round.", sector:"Foundations & Philanthropy",
  svc:["resource-mobilization","graphic-design"], del:["Donor mapping","Case for support","Pitch deck","Concept notes","One-page leave-behind"],
  ch:"Position a growing programme for a new funding round with several institutional and private donors.",
  ap:"We mapped donor priorities, shaped one compelling case for support and designed a pitch suite tailored to each audience.",
  out:"A coherent, professional set of materials the team can use in every donor conversation."},
 {id:"podcast-series", img:"w7", gal:["w7a","w7b","w7c"], cat:"partner", label:"Multimedia Production", t:"Podcast series",
  d:"Concept, recording, editing and audiogram promotion for a six-part series.", sector:"Education",
  svc:["multimedia-production","marketing"], del:["Series concept","Guest briefing","Recording & editing","Cover art","Audiograms"],
  ch:"Share expert voices in a format people could fit into their day, and build a regular audience.",
  ap:"We developed the series format, briefed guests, recorded and edited each episode and created audiograms for promotion.",
  out:"A polished six-part series with a consistent identity and ready-made promotional assets."},
 {id:"annual-report", img:"w8", gal:["w8a","w8b","w8c"], cat:"creative", label:"Graphic Design", t:"Annual report",
  d:"Editorial design and infographics that turn a year of results into a story.", sector:"Humanitarian",
  svc:["graphic-design","communication-strategy"], del:["Editorial concept","Layout & typesetting","Infographics","Print-ready PDF","Accessible digital version"],
  ch:"Turn a dense year of results into a report people would actually read and share.",
  ap:"We structured the report around stories, designed clear infographics and produced print and accessible digital versions.",
  out:"A report that reads like a story and works as a tool for partners, donors and media."},
 {id:"media-launch", img:"w9", gal:["w9a","w9b","w9c"], cat:"strategy", label:"Public Relations", t:"Media launch & press kit",
  d:"Press release, media kit and spokesperson preparation for a major launch.", sector:"Corporate & CSR",
  svc:["public-relations","communication-strategy"], del:["Media strategy","Press release","Media kit","Spokesperson training","Media monitoring"],
  ch:"Secure strong, accurate media coverage for a major announcement in a crowded news cycle.",
  ap:"We built the media story, prepared a complete press kit, trained spokespeople and managed outreach to target journalists.",
  out:"A well-prepared launch with clear messages delivered consistently across interviews and coverage."}
];

/* Client quotes. The photos are stand-ins from the site's own pictures.
   Replace text and photo together: add a square portrait to img/ and name it in photo */
const QUOTES = [
 {photo:"client-4.jpg", name:"Mara Ellison", role:"Strategic Communications and Knowledge Manager, Oxfam",
  text:"They helped us turn a complex body of work into a clear story that our teams, partners and audiences could understand and use."},
 {photo:"client-2.jpg", name:"Jonas Reed", role:"Team Leader, Shift Project Ltd",
  text:"The team brought structure to the project without slowing us down. They listened carefully, asked the right questions and delivered work we could use straight away."},
 {photo:"client-5.jpg", name:"Mikko Laine", role:"Communications Officer, UNICEF",
  text:"What stood out was their ability to make complicated information feel simple, useful and engaging while keeping every detail accurate."}
];

/* Client logos. Only add organisations you have worked with and whose written
   permission you have. Put the file in img/ and name it in logo; name is read aloud. */
const CLIENTS = [
 {logo:"logo-unesco.png", name:"UNESCO", width:128},
 {logo:"logo-unicef.png", name:"UNICEF", width:122},
 {logo:"logo-hrc.png", name:"UNHRC", width:82},
 {logo:"logo-gates-foundation.png", name:"Gates Foundation", width:134},
 {logo:"logo-oxfam.png", name:"Oxfam", width:116},
 {logo:"logo-acted.png", name:"Acted", width:112},
 {logo:"logo-solidarites.png", name:"Solidarités International", width:108}
];

const POSTS = [
 {img:"i1", cat:"Advocacy", t:"Five principles for advocacy campaigns that move policy",
  ex:"Great advocacy connects evidence, people and timing. Here is how to design a campaign decision-makers can't ignore.",
  more:["Start with a precise ask. Decision-makers respond to clear, achievable requests, not broad aspirations. Map who holds the power to say yes and what they need to hear.","Then build a coalition and time your moments. The strongest campaigns pair credible evidence with human stories and choose their windows (budgets, summits, anniversaries) deliberately."]},
 {img:"i2", cat:"Motion Design", t:"Why animation explains complex ideas better", ex:"Animation lets you simplify without dumbing down. We look at when to choose motion over live action.",
  more:["Motion is ideal when your subject is invisible, abstract or data-heavy: processes, systems, science, finance. It lets you show cause and effect step by step.","Keep it short, script for the ear first, and design for sound-off viewing with clear on-screen text."]},
 {img:"i3", cat:"Web Development", t:"Accessible by design: building websites for everyone", ex:"Accessibility is good design. Small decisions early on make your site usable by far more people.",
  more:["Contrast, readable type, meaningful headings, keyboard navigation and alt text are the foundations, and they also improve search performance.","Build accessibility into your design system from day one rather than retrofitting it at launch."]},
 {img:"i4", cat:"Resource Mobilization", t:"Writing a case for support that donors remember", ex:"A strong case for support turns your mission into an investment opportunity.",
  more:["Lead with the problem and the change you will deliver, not your organisation's history. Make the donor's role in that change explicit.","Back it with a few powerful numbers and one human story, and design it so the key message survives a 30-second skim."]},
 {img:"i5", cat:"Video", t:"Planning event films that people actually watch", ex:"The best event films are planned before the first speaker takes the stage.",
  more:["Agree the story and audience in advance, line up short interviews, and capture b-roll of people, not just podiums.","Deliver a 60-second highlight for social within 24 hours, then a longer edit for your website and partners."]},
 {img:"i6", cat:"Strategy", t:"From data to story: making numbers meaningful", ex:"Numbers inform, stories persuade. Combine them and your message travels further.",
  more:["Choose the one number that matters most and give it context people can picture: a comparison, a scale, a face.","Visualise sparingly: one clear chart beats five busy ones."]}
];

const PILLARS = [
 {id:"strategy", img:"strategy", name:"Strategy and advocacy", text:"Decide what to say, who needs to hear it and when. Then say it where decisions are made."},
 {id:"creative", img:"design", name:"Design and motion", text:"Identities, reports, animation and film that make difficult subjects easy to follow."},
 {id:"digital", img:"web", name:"Web and marketing", text:"Websites people can use and campaigns you can measure, built by the same team."},
 {id:"partner", img:"fundingGroup", name:"Funding and production", text:"Proposals donors can say yes to, and the photography, audio and film to back them up."}
];

const SERVICE_IMG = {"communication-strategy":"svcStrategy","advocacy":"svcAdvocacy","public-relations":"svcPr","graphic-design":"svcDesign","motion-design":"svcMotion","video-editing":"svcVideo","web-development":"svcWeb","marketing":"svcMarketing","resource-mobilization":"svcFunding","multimedia-production":"svcMedia"};
const POST_IMG = ["svcAdvocacy","svcMotion","svcWeb","svcFunding","film","svcDesign"];

/* What each brief item maps to on the services side */
const NEEDS = [
 ["Launch or refresh our brand","graphic-design"],
 ["Design a report people will read","graphic-design"],
 ["Plan a campaign from scratch","communication-strategy"],
 ["Explain something complex in a short film","motion-design"],
 ["Film and edit an event","video-editing"],
 ["Build or rebuild our website","web-development"],
 ["Win over donors and partners","resource-mobilization"],
 ["Get a policy issue on the agenda","advocacy"]
];

const FAQS = [
 {g:"Cost and proposals", q:[
  ["What will it cost?","It depends on the scope, so we quote per project. After a first call you get a written proposal with a fixed price, a schedule and a list of what you will receive. Nothing starts until you approve it."],
  ["What does a quote cover?","The brief, the schedule, the work itself, agreed review rounds and final files in every format you need. Printing, media spend, travel and stock licences are listed separately so you can see them."],
  ["Do we need a retainer?","No. Single projects are welcome. If you need regular support, we can agree a monthly arrangement instead."]]},
 {g:"What we do", q:[
  ["Can we hire you for just one thing?","Yes. Take a single service or combine several. If you are not sure what you need, describe the problem and we will suggest a route."],
  ["Will you follow our brand guidelines?","Yes. We work inside your existing identity, and can extend it when you need a template or format it does not cover yet."],
  ["Have you worked with international organisations?","We know how they work: clearance chains, several languages, accessibility rules and senior audiences. We build time for all of that into the schedule."]]},
 {g:"Working together", q:[
  ["Who will we talk to?","The people doing the work. You have one lead contact, and direct access to the designer, editor or developer on your project."],
  ["How soon can you start?","That depends on the size of the job and our calendar. Tell us your deadline in the form, and we will say straight away whether we can meet it."],
  ["How does feedback work?","Review dates are in the schedule from day one. You send one set of comments per round, and we confirm what will change before we change it."]]}
];

/* Sample projects (real:false) stay in the list above but are hidden from the site. */
for(let i=PROJECTS.length-1;i>=0;i--) if(!PROJECTS[i].real) PROJECTS.splice(i,1);

/* Portfolio order: client work first (international and climate work up front), studio pieces last.
   Light and dark covers alternate so neighbouring cards stand apart. */
const PORTFOLIO_ORDER = ["single-window-conference","cop29-explainer","artizenx-conference","opticon19-event","urbankisaan-packaging","innovate-tech-conference","sitcon-tourism-conference","agasthya-brochure","arcticxtreme-battery","medical-white-paper","icon-motion-study","pencil-3d"];
PROJECTS.sort((a,b)=>{const i=PORTFOLIO_ORDER.indexOf(a.id),j=PORTFOLIO_ORDER.indexOf(b.id);return (i<0?99:i)-(j<0?99:j)});
