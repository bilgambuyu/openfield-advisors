/* ============================================================
   CONTENT: everything you are likely to edit lives in this file.
   Images: swap the file names in IMG.
   ============================================================ */
const CONFIG = {
  email: "hello@openfieldadvisors.com",
  phone: "+43 688 6469 7117",
  hours: "Monday to Friday, 9:00 to 18:00",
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

const PROJECTS = [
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
