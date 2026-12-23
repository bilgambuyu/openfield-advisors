(() => {
const $ = (s,r=document) => r.querySelector(s), $$ = (s,r=document) => [...r.querySelectorAll(s)];
const im = (k,alt='',cls='') => `<img src="img/${IMG[k]}" alt="${alt}" ${cls?`class="${cls}"`:''} loading="lazy">`;
const esc = t => String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const CATS = Object.fromEntries(PILLARS.map(p=>[p.id,p.name]));
const svcOf = id => SERVICES.find(s=>s.id===id), slug = t => t.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'').split('-').slice(0,5).join('-');
const picked = new Set();

const P = {
 team:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2.500 19c0-3.500 2.500-5.500 5.500-5.500s5.500 2 5.500 5.500M15.500 14c3-.3 6 1.300 6 4.500"/>',
 flex:'<path d="M4 8h11M19 8h1M4 16h1M9 16h11"/><circle cx="17" cy="8" r="2"/><circle cx="7" cy="16" r="2"/>',
 direct:'<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
 heart:'<path d="M12 20s-8-4.600-8-10.500A4.300 4.300 0 0 1 12 7.300a4.300 4.300 0 0 1 8 2.200C20 15.400 12 20 12 20z"/>',
 gov:'<path d="M3 21h18M4 10h16M12 3l8 5H4zM6 10v8M10 10v8M14 10v8M18 10v8"/>',
 star:'<path d="M12 3l2.600 5.600 6 .7-4.500 4.100 1.200 6L12 16.500l-5.300 2.900 1.200-6-4.500-4.100 6-.7z"/>',
 health:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
 leaf:'<path d="M5 19C5 11 10 6 19 5c0 9-5 14-14 14zM5 19l7-7"/>',
 edu:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5"/>',
 shield:'<path d="M12 3l8 3v6c0 4.500-3.400 8-8 9-4.600-1-8-4.500-8-9V6zM9 12l2 2 4-4"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>'
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
const SECTORS = [["globe","International organisations"],["heart","NGOs and civil society"],["gov","Government"],["star","Foundations"],["health","Health"],["leaf","Climate and environment"],["edu","Education"],["shield","Humanitarian"],["brief","Business and CSR"]];
const arrow = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
const tri = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l18 10L4 22z" fill="currentColor"/></svg>';

/* Page heroes: a large photo running to the edge of the page */
const sun = k => `<div class="hp">${im(k)}</div>`;
const profile = (showMeta = true) => `<section class="band mid prof"><div class="wrap"><div class="book" aria-hidden="true"><img src="img/${PROFILE.inside}" alt="" width="605" height="854" loading="lazy"><img src="img/${PROFILE.cover}" alt="" width="605" height="854" loading="lazy"></div><div class="stack"><h2>Everything we do, in one brochure</h2><p class="lead">Our services, how a project runs and how to work with us, in 12 pages you can read, print or share with your team.</p><div class="btns"><a class="btn" href="${PROFILE.file}" download>Download the PDF</a></div>${showMeta ? `<p class="note">${PROFILE.meta}</p>` : ''}</div></div></section>`;
const cta = () => `<section class="cta"><div class="wrap"><div class="c"><h2>Tell us what you are working on</h2><p>A short description is enough. We will reply with questions, ideas and an honest view of whether we can help.</p><a class="btn" href="#contact">Start a project</a></div><div class="hp">${im('contact')}</div></div></section>`;
const inner = (h,p,k,crumb='') => `<section class="ih"><div class="wrap"><div class="c">${crumb}<h1>${h}</h1><p class="lead">${p}</p></div>${sun(k)}</div></section>`;
/* Project picture: the sample artwork, blurred, until the project has  image:"file.jpg"  in content.js */
const shot = p => p.image ? art(p) : `<span class="soon"><span aria-hidden="true">${art(p)}</span><b>Image coming soon</b></span>`;
const VID_SRC = v => ({linkedin:`https://www.linkedin.com/embed/feed/update/urn:li:activity:${v.id}?compact=true`, youtube:`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`, vimeo:`https://player.vimeo.com/video/${v.id}?dnt=1`})[v.type];
const hero = p => !p.video ? `<div class="bigart">${shot(p)}</div>` : p.video.type==='file' ? `<div class="pvid"><video src="img/${p.video.src}" poster="img/${p.image}" controls playsinline preload="metadata"></video></div>` : `<div class="pvid ${p.video.type}"><iframe src="${VID_SRC(p.video)}" title="${p.t}, video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
const card = p => `<a href="#${p.id}"><div class="im">${shot(p)}${p.video?'<span class="play" aria-label="Includes video"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>':''}${p.real?'':'<span class="tagS">Sample</span>'}</div><h3>${p.t}</h3><p>${p.client&&p.real?p.client+' · ':''}${CATS[p.cat]}</p></a>`;
const faqs = q => q.map(([a,b],i)=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('');
const steps = () => `<ol class="steps">${[["Listen","We read what you have, talk to your team and agree what success looks like.",7],["Plan","One page: audiences, messages, formats, dates and budget.",16],["Make","Writers, designers, editors and developers work from the same brief.",26],["Measure","We report against the goals from step one, and tell you what to change.",37]].map(s=>`<li><svg viewBox="0 0 88 100" aria-hidden="true"><path d="M0 0H44V13H13V87H44V100H0Z" fill="#fff"/><path d="M51 0l${s[2]} ${s[2]*20/37}V${100-s[2]*8/37}L51 100z" fill="#ff9e6b"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const sectors = () => `<ul class="sect">${SECTORS.map(s=>`<li>${ic(s[0])}${s[1]}</li>`).join('')}</ul>`;
const ways = () => `<div class="ways">${[
 ["One specialist","A strategist, designer, editor or developer who joins your team for a defined task.",`<circle cx="60" cy="40" r="24" fill="#ff9e6b"/><path d="M14 120a46 46 0 0 1 92 0z" fill="#1b2140"/>`,120],
 ["A full project team","Everyone the job needs, led by one person who answers to you.",`<circle cx="50" cy="52" r="18" fill="#3d4580"/><circle cx="190" cy="52" r="18" fill="#3d4580"/><path d="M12 120a38 38 0 0 1 76 0zM152 120a38 38 0 0 1 76 0z" fill="#8e94c8"/><circle cx="120" cy="36" r="22" fill="#ff9e6b"/><path d="M74 120a46 46 0 0 1 92 0z" fill="#1b2140"/>`,240],
 ["A long-term partner","Monthly support across your communications, planned together and reviewed each quarter.",`<circle cx="70" cy="60" r="60" fill="#3d4580"/><circle cx="140" cy="60" r="60" fill="#ff9e6b"/><path d="M105 11.300a60 60 0 0 1 0 97.400a60 60 0 0 1 0-97.400z" fill="#1b2140"/>`,200]
 ].map(w=>`<div><svg viewBox="0 0 ${w[3]} 120" aria-hidden="true">${w[2]}</svg><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('')}</div>`;
const needs = () => `<fieldset class="needs" aria-label="What you need">${NEEDS.map(([t],i)=>`<label><input type="checkbox" id="need${i}" data-need="${i}" ${picked.has(i)?'checked':''}>${t}</label>`).join('')}</fieldset>`;

/* Client quotes: text and photos come from QUOTES in content.js */
const person = `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="100" cy="88" r="34"/><path d="M34 200c0-42 28-66 66-66s66 24 66 66z"/></svg>`;
const quote = q => `<figure><div class="face">${q.photo?`<img src="img/${q.photo}" alt="Portrait photo" loading="lazy">`:`${person}<span>Client photo</span>`}</div><div class="say"><blockquote><p>${q.text}</p></blockquote><figcaption><b>${q.name}</b>${q.role}</figcaption></div></figure>`;

const pages = {
home: () => `
<section class="hero"><div class="wrap"><div class="copy"><h1>Communications, design and film for organisations with a purpose</h1><p class="lead">Openfield Advisors turns research, programmes and big ideas into campaigns, publications, films and websites that people understand and act on.</p><div class="btns"><a class="btn" href="#contact">Start a project</a><a class="btn line" href="#work">See our portfolio</a></div></div>${sun('hero',true)}</div></section>
<section class="band" style="padding-block:clamp(44px,5vw,72px)"><div class="wrap trio">
 <div><span class="peb">${ic('team')}</span><div><h3>One joined-up team</h3><p class="muted">Strategy, design, film and web work from one brief.</p></div></div>
 <div><span class="peb">${ic('flex')}</span><div><h3>Sized to your project</h3><p class="muted">A single infographic or a year of campaigns.</p></div></div>
 <div><span class="peb">${ic('direct')}</span><div><h3>Direct contact</h3><p class="muted">You talk to the people who do the work.</p></div></div></div></section>
<section class="band pale"><div class="wrap two"><div class="photo">${im('story','Two colleagues reading through printed drafts')}</div><div class="stack"><h2>Good work often goes unseen. We fix that.</h2><p class="lead">Reports go unread. Results stay in spreadsheets. Strong programmes lose funding because nobody could explain them quickly.</p><p>We are a full-service communications and marketing agency. We find the story inside the detail, then give it the shape it needs: a policy brief, a three-minute film, a website or a campaign that runs in several countries.</p><a class="btn line" href="#about">About the agency</a></div></div></section>
<section id="svc"><div class="mid"><div class="wrap band" style="padding-bottom:clamp(36px,4vw,56px)"><div class="head" style="margin:0"><h2>Ten services, one team</h2><p class="muted">Use one or combine several. Each service has its own page with what you receive.</p></div></div></div>
 <div class="check">${PILLARS.map((p,i)=>`<div class="ph">${im(p.img)}</div><div class="tile ${['azure','sky','sunny','mid'][i]}"><h3>${p.name}</h3><p>${p.text}</p><ul>${SERVICES.filter(s=>s.pillar===p.id).map(s=>`<li><a href="#${s.id}">${s.name}</a></li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="band sky"><div class="wrap two"><div><h2>What do you need?</h2><p class="lead" style="margin-top:16px">Tick what applies. We will carry it into your brief.</p>${needs()}<div class="btns" style="align-items:center"><a class="btn" href="#contact" id="briefBtn">Continue to your brief</a><span id="briefN" role="status"></span></div></div><div class="jar">${im('brief','Hand sketching a plan in a notebook during a meeting','fill')}</div></div></section>
<section class="film">${im('film')}<div class="wrap"><div class="stack"><h2>Film and animation, from script to final cut</h2><p class="lead">Interviews, event films, explainers and short edits for social, with subtitles in the languages you need.</p><a class="txt" href="#video-editing">How we make films</a></div><button class="play" data-reel aria-label="Play the showreel">${tri}</button></div></section>
<section class="band sky"><div class="wrap"><div class="head"><h2>Three ways to work with us</h2></div>${ways()}</div></section>
<section class="band mid"><div class="wrap"><div class="head"><h2>How a project runs</h2><p class="muted">Four stages, with dates agreed before we start.</p></div>${steps()}</div></section>
<section class="band"><div class="wrap two" style="align-items:start"><div class="stack"><h2>Sectors we serve</h2><p class="lead muted">Subjects where accuracy matters, approvals take time and the audience is not always an expert.</p></div>${sectors()}</div></section>
<section class="band pale"><div class="wrap"><div class="head"><h2>What clients say</h2></div><div class="quotes">${QUOTES.map(quote).join('')}</div><ul class="logos">${CLIENTS.map(c=>c.logo?`<li><img src="img/${c.logo}" alt="${c.name}" width="${c.width||120}" loading="lazy"></li>`:`<li class="blank">${ic(c.icon)}<span>${c.name}<br>logo here</span></li>`).join('')}</ul></div></section>
${profile(false)}<section class="band"><div class="wrap"><div class="head"><h2>Insights</h2><a class="txt" href="#insights">All articles</a></div><div class="posts"><a class="feat" href="#${slug(POSTS[5].t)}"><div><span>${POSTS[5].cat}</span><h3>${POSTS[5].t}</h3><p>${POSTS[5].ex}</p></div>${im(POST_IMG[5])}</a><div class="plist">${[0,2,3].map(i=>`<a href="#${slug(POSTS[i].t)}">${im(POST_IMG[i])}<div><span>${POSTS[i].cat}</span><h3>${POSTS[i].t}</h3></div></a>`).join('')}</div></div></div></section>
<section class="band pale"><div class="wrap two" style="align-items:start"><div class="stack"><h2>Questions people ask first</h2><a class="btn line" href="#faq">All questions</a></div><div>${faqs([FAQS[0].q[0],FAQS[0].q[1],FAQS[1].q[0],FAQS[2].q[0]])}</div></div></section>${cta()}`,

about: () => `${inner('A team that cares whether people understand','Strategists, writers, designers, editors and developers, working from one brief.','team')}
<section class="band"><div class="wrap two"><div class="stack"><h2>Why we exist</h2><p class="lead">Organisations doing serious work deserve communications of the same quality.</p><p>Too often they choose between a large agency that is slow and expensive, and a patchwork of freelancers who never meet. We offer a third option: a compact senior team that covers the whole job and stays easy to reach.</p><p>We work with international organisations, NGOs, public bodies, foundations and responsible businesses.</p></div><div class="photo">${im('svcFunding','Two colleagues reading notes at a table')}</div></div></section>
<section class="band mid"><div class="wrap"><div class="head"><h2>How a project runs</h2></div>${steps()}</div></section>
<section class="srow"><div class="ph">${im('expect','Two colleagues discussing a document by a window')}</div><div class="tile sky"><h2>What you can expect</h2><ul class="ticks" style="font-weight:400;font-size:17px">${["Senior people on your project from the first call to the last file","A written scope and price before anything starts","Plain language, in our emails as well as your report","Accessible design as standard, not as an extra","Files you own, in formats your team can edit"].map(t=>`<li>${t}</li>`).join('')}</ul></div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Three ways to work with us</h2></div>${ways()}</div></section>
<section class="band pale"><div class="wrap two" style="align-items:start"><h2>Sectors we serve</h2>${sectors()}</div></section>${profile()}${cta()}`,

services: () => `${inner('Services','Ten specialisms in four groups. Choose one, or let us put the right mix together.','svcStrategy')}
<div>${PILLARS.map((p,i)=>`<section class="srow"><div class="ph">${im(p.img)}</div><div class="tile ${['azure','sky','sunny','mid'][i]}"><h2>${p.name}</h2><p style="font-size:18px">${p.text}</p><ul>${SERVICES.filter(s=>s.pillar===p.id).map(s=>`<li><a href="#${s.id}">${s.name}</a></li>`).join('')}</ul></div></section>`).join('')}</div>
<section class="band"><div class="wrap"><div class="head"><h2>Three ways to work with us</h2></div>${ways()}</div></section>${cta()}`,

work: () => `${inner('Portfolio','Campaigns, identities, publications, films and websites.','svcMotion')}
<section class="band"><div class="wrap"><div class="head"><div class="filters" data-filters>${filterBtns()}</div></div><div class="work" id="workGrid" data-all>${PROJECTS.map(card).join('')}</div></div></section>${cta()}`,

insights: () => `${inner('Insights','Short, practical reads on communicating work that matters.','brief')}
<section class="band"><div class="wrap pgrid">${POSTS.map((p,i)=>`<a href="#${slug(p.t)}">${im(POST_IMG[i])}<span>${p.cat}</span><h3>${p.t}</h3><p>${p.ex}</p></a>`).join('')}</div></section>${cta()}`,

faq: () => `${inner('Frequently asked questions','Cost, scope and what it is like to work together.','svcFunding')}
${FAQS.map((g,i)=>`<section class="band ${i%2?'pale':''}" style="padding-block:clamp(40px,6vw,80px)"><div class="wrap two" style="align-items:start"><h2>${g.g}</h2><div>${faqs(g.q)}</div></div></section>`).join('')}${cta()}`,

contact: () => `${inner('Start a project','Tell us the basics. We will come back with questions and next steps.','expect')}
<section class="band"><div class="wrap two" style="align-items:start;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))"><form class="f" id="brief" ${CONFIG.formEndpoint?`action="${CONFIG.formEndpoint}"`:''} method="POST" novalidate>
<fieldset class="pick full"><legend>What do you need?</legend><div>${NEEDS.map(([t],i)=>`<label><input type="checkbox" id="cneed${i}" data-need="${i}" ${picked.has(i)?'checked':''}>${t}</label>`).join('')}</div></fieldset>
<label class="l">Name<input id="fName" name="name" autocomplete="name" required></label><label class="l">Email<input id="fEmail" name="email" type="email" autocomplete="email" required></label>
<label class="l">Organisation (optional)<input id="fOrg" name="organisation" autocomplete="organization"></label><label class="l">When do you need it?<select id="fWhen" name="timing"><option>No fixed date</option><option>Within a month</option><option>In one to three months</option><option>Later this year or next</option></select></label>
<label class="l full">About the project<textarea id="fMsg" name="message" required placeholder="What is it, who is it for, and what should change as a result?"></textarea></label>
<div class="full btns" style="align-items:center"><button class="btn" type="submit">Send brief</button><span class="err" id="fErr" role="alert"></span></div></form>
<div class="ways3"><div class="photo" style="max-width:420px">${im('fundingGroup','Two colleagues talking at a meeting table')}</div><div><h3>Email</h3><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></div><div><h3>Phone</h3><p>${CONFIG.phone}</p></div><div><h3>Where we work</h3><p>${CONFIG.place}</p></div><div><h3>Follow us</h3>${socialLinks()}</div></div></div></section>`
};

function filterBtns(){const used=PILLARS.filter(p=>PROJECTS.some(x=>x.cat===p.id)); if(used.length<2) return ''; return [['','All'],...used.map(p=>[p.id,p.name])].map(([id,n],i)=>`<button data-cat="${id}" aria-pressed="${!i}">${n}</button>`).join('')}

const service = s => `${inner(s.name,s.short,SERVICE_IMG[s.id],'<a class="crumb" href="#services">All services</a>')}
<section class="band"><div class="wrap two" style="align-items:start"><div class="prose"><p>${s.intro}</p><p><a class="btn" href="#contact">Ask about this service</a></p></div><div><h2 style="font-size:30px;margin-bottom:14px">What we deliver</h2><ul class="deliv">${s.deliver.map(d=>`<li>${d}</li>`).join('')}</ul></div></div></section>
${(r=>r.length?`<section class="band pale"><div class="wrap"><div class="head"><h2>Related work</h2></div><div class="work">${r.slice(0,3).map(card).join('')}</div></div></section>`:'')(PROJECTS.filter(p=>p.svc.includes(s.id)))}
<section class="band"><div class="wrap"><h2 style="font-size:30px;margin-bottom:20px">Goes well with</h2><div class="chips">${SERVICES.filter(x=>x.id!==s.id).map(x=>`<a href="#${x.id}">${x.name}</a>`).join('')}</div></div></section>${cta()}`;

const project = p => {const n=PROJECTS[(PROJECTS.indexOf(p)+1)%PROJECTS.length];return `<section class="mid" style="padding-block:56px 0"><div class="wrap"><a class="crumb" href="#work">Portfolio</a><h1>${p.t}</h1>${p.real?`<p class="kick" style="margin-top:14px">${p.client}${p.by?` · Lead designer: ${p.by}`:''}</p>`:''}<p class="lead muted" style="margin:18px 0 40px">${p.d}</p>${hero(p)}${p.gallery?`<div class="pgal">${(p.video?[p.image,...p.gallery]:p.gallery).map((g,i)=>`<img src="img/${g}" alt="${p.t}, image ${i+1}" loading="lazy">`).join('')}</div>`:''}${p.video&&p.video.type==='linkedin'?`<p style="margin:16px 0 0;text-align:center"><a class="txt" href="https://www.linkedin.com/feed/update/urn:li:activity:${p.video.id}" target="_blank" rel="noopener">Watch on LinkedIn</a></p>`:''}${p.link?`<p style="margin:22px 0 0"><a class="txt" href="${p.link.href}" target="_blank" rel="noopener">${p.link.label}</a></p>`:''}</div></section>
<section class="band"><div class="wrap"><div class="facts"><div><h3>The challenge</h3><p>${p.ch}</p></div><div><h3>What we did</h3><p>${p.ap}</p></div><div><h3>The result</h3><p>${p.out}</p></div></div>${p.real?'':`<p class="note" style="margin-top:36px">Sample case study for ${p.sector.replace('&','and').toLowerCase()}, to be replaced with a real one.</p>`}</div></section>
<section class="band pale"><div class="wrap two" style="align-items:start"><div><h2 style="font-size:30px;margin-bottom:14px">Delivered</h2><ul class="ticks">${p.del.map(d=>`<li>${d}</li>`).join('')}</ul></div><div><h2 style="font-size:30px;margin-bottom:20px">Services used</h2><div class="chips">${p.svc.map(id=>`<a style="background:#fff" href="#${id}">${svcOf(id).name}</a>`).join('')}</div></div></div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Next project</h2></div><div class="work next">${card(n)}</div></div></section>${cta()}`};

const article = (p,i) => `${inner(p.t,p.ex,POST_IMG[i],'<a class="crumb" href="#insights">All articles</a>')}<section class="band"><div class="wrap two" style="align-items:start;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))"><article class="prose">${p.more.map(t=>`<p>${t}</p>`).join('')}</article><aside class="plist"><h2 style="font-size:30px;margin-bottom:20px">Read next</h2>${[1,2,3].map(d=>(i+d)%POSTS.length).map(j=>`<a href="#${slug(POSTS[j].t)}">${im(POST_IMG[j])}<div><span>${POSTS[j].cat}</span><h3>${POSTS[j].t}</h3></div></a>`).join('')}</aside></div></section>${cta()}`;

/* Router */
const app=$('#app'), NAV=[["about","About"],["services","Services"],["work","Portfolio"],["insights","Insights"],["faq","FAQ"]];
const SEO={
 home:['Openfield Advisors | Communications, Design & Film','Communications, design and film for organisations with a purpose.'],
 about:['About Openfield Advisors | Communications Team','Meet the Openfield Advisors team: strategists, writers, designers, editors and developers working from one brief.'],
 services:['Communications, Design & Film Services | Openfield Advisors','Explore Openfield Advisors services: strategy, advocacy, public relations, design, film, web, marketing and multimedia production.'],
 work:['Portfolio | Openfield Advisors','Browse Openfield Advisors campaigns, identities, publications, films and websites for purpose-led organisations.'],
 insights:['Insights | Openfield Advisors','Practical insights on advocacy, communication strategy, accessible design, animation, web and resource mobilization.'],
 faq:['Frequently Asked Questions | Openfield Advisors','Answers about Openfield Advisors pricing, project scope, timelines, feedback and working together.'],
 contact:['Start a Project | Openfield Advisors','Tell Openfield Advisors what you are working on and get an honest view of how we can help.']
};
const setMeta=(name,value)=>{let m=$(`meta[name="${name}"]`);if(!m){m=document.createElement('meta');m.name=name;document.head.append(m)}m.content=value};
const drop = (h,t,label,cls,body) => `<div class="dd"><a href="#${h}">${t}</a><button aria-expanded="false" aria-label="${label}"><svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 1l5 5 5-5"/></svg></button><div class="${cls}">${body}</div></div>`;
const menus = {
 services: t => drop('services',t,'Show all services','',SERVICES.map(s=>`<a href="#${s.id}">${s.name}</a>`).join('')),
 work: t => drop('work',t,'Show selected projects','pf',PROJECTS.slice(0,6).map(p=>`<a href="#${p.id}"><span class="th" aria-hidden="true">${shot(p)}</span><span><b>${p.t}</b><small>${CATS[p.cat]}</small></span></a>`).join('')+'<a class="all" href="#work">All projects</a>')
};
$('#nav').innerHTML = NAV.map(([h,t])=>menus[h]?menus[h](t):`<a href="#${h}">${t}</a>`).join('')+'<a class="btn" href="#contact">Start a project</a>';
const closeDrops = keep => $$('.dd').forEach(d=>{ if(d===keep) return; d.classList.remove('open'); $('button',d).setAttribute('aria-expanded','false'); });
$('#foot').innerHTML=`<div class="wrap"><div class="fg"><div><a href="#home" class="logo" aria-label="Openfield Advisors, home"><img src="img/logo-footer.svg" width="369" height="107" alt="Openfield Advisors"></a><p style="color:var(--sky);max-width:34ch">Communications, design and film for organisations with a purpose.</p><form id="news" ${CONFIG.newsletterEndpoint?`action="${CONFIG.newsletterEndpoint}"`:''} method="POST" novalidate style="margin-top:28px"><label for="nMail" style="font-weight:600">Get new articles by email</label><div class="news"><input id="nMail" name="email" type="email" autocomplete="email" placeholder="you@organisation.org"><button class="btn" type="submit">Subscribe</button></div><p id="nMsg" role="status" style="font-size:15px;margin-top:8px;color:var(--sky)"></p></form></div>
<div><h3>Services</h3><ul>${PILLARS.map(p=>`<li><a href="#services">${p.name}</a></li>`).join('')}</ul></div><div><h3>Agency</h3><ul>${NAV.filter(n=>n[0]!=='services').map(n=>`<li><a href="#${n[0]}">${n[1]}</a></li>`).join('')}<li><a href="#contact">Contact</a></li><li><a href="${PROFILE.file}" download>Company profile (PDF)</a></li></ul></div><div><h3>Contact</h3><ul><li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li><li>${CONFIG.phone}</li></ul>${socialLinks()}</div></div><div class="legal"><span>© ${new Date().getFullYear()} Openfield Advisors</span><a href="#contact" style="color:inherit">Start a project</a></div></div>`;

function closeNav(){ $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded','false'); closeDrops(); }
let first=true;
function route(){
 const h=location.hash.slice(1)||'home'; if(h==='app'||h==='svc') return;
 let html,t; const s=svcOf(h), p=PROJECTS.find(x=>x.id===h), a=POSTS.findIndex(x=>slug(x.t)===h);
 if(pages[h]) html=pages[h](), t=h==='home'?'':h==='work'?'Portfolio':h[0].toUpperCase()+h.slice(1); else if(s) html=service(s),t=s.name; else if(p) html=pages.work(),t=p.t; else if(a>=0) html=article(POSTS[a],a),t=POSTS[a].t; else html=pages.home(),t='';
 app.innerHTML=html; const meta=SEO[h]||SEO.home; document.title=meta[0]; setMeta('description',meta[1]); closeNav();
 const cur=s?'services':p?'work':a>=0?'insights':h; $$('#nav a').forEach(l=>l.getAttribute('href')==='#'+cur?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
 if(!first){ scrollTo({top:0,behavior:'instant'}); app.focus({preventScroll:true}); } first=false; count();
 if(p) openProject(p);
}
function count(){ const b=$('#briefN'); if(b) b.textContent=picked.size?`${picked.size} selected`:''; }
addEventListener('hashchange',route);

document.addEventListener('click',e=>{
 const pl=e.target.closest('a[href^="#"]'), pp=pl&&PROJECTS.find(x=>'#'+x.id===pl.getAttribute('href'));
 if(pp&&!e.target.closest('#pm')){ e.preventDefault(); closeNav(); openProject(pp); return; }
 const t=e.target, f=t.closest('[data-cat]'), r=t.closest('[data-rail]');
 if(t.closest('#skip')){e.preventDefault();app.focus();}
 if(f){ const g=$('#workGrid'), c=f.dataset.cat; $$('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b===f)); const l=PROJECTS.filter(p=>!c||p.cat===c); g.innerHTML=('all' in g.dataset?l:l.slice(0,6)).map(card).join(''); }
 if(r){ const el=$('.rail'); el.scrollBy({left:r.dataset.rail*el.clientWidth*.7,behavior:'smooth'}); }
 if(t.closest('#burger')){ const o=$('#nav').classList.toggle('open'); $('#burger').setAttribute('aria-expanded',o); }
 const d=t.closest('.dd>button'); if(d){ const w=d.parentNode; closeDrops(w); d.setAttribute('aria-expanded',w.classList.toggle('open')); } else if(!t.closest('.dd')) closeDrops();
 const l=t.closest('a[href^="#"]'); if(l&&l.getAttribute('href')==='#'+(location.hash.slice(1)||'home')){ closeNav(); scrollTo({top:0,behavior:'smooth'}); }
 if(t.closest('[data-reel]')) openReel(); if(t.closest('[data-close]')) $('#reel').close(); if(t.closest('[data-again]')) playStills();
 if(t.closest('#copyBrief')) navigator.clipboard.writeText($('#briefText').textContent).then(()=>t.textContent='Copied',()=>t.textContent='Select the text to copy it');
});
addEventListener('keydown',e=>{ if(e.key==='Escape') closeNav(); });
document.addEventListener('change',e=>{ const n=e.target.dataset?.need; if(n!==undefined){ e.target.checked?picked.add(+n):picked.delete(+n); count(); } });

/* Forms */
const okMail=v=>/^\S+@\S+\.\S+$/.test(v);
document.addEventListener('submit',async e=>{
 e.preventDefault(); const f=e.target;
 if(f.id==='news'){ const v=$('#nMail').value.trim(), m=$('#nMsg'); if(!okMail(v)){m.textContent='Enter a full email address, such as name@example.org.';return}
  if(!CONFIG.newsletterEndpoint){m.textContent='Sign-up is not connected yet, so your address was not saved.';return}
  const b=$('.btn',f),body=new FormData(f);body.append('_subject','New article subscriber');b.disabled=true;m.textContent='Sending';try{const r=await fetch(f.action,{method:f.method,headers:{Accept:'application/json'},body});if(!r.ok)throw 0;m.textContent='Thank you. You are on the list.';f.reset()}catch{m.textContent='Sign-up failed. Try again in a moment.'} b.disabled=false; return }
 if(f.id==='brief'){
  const bad=[$('#fName'),$('#fEmail'),$('#fMsg')].filter(i=>{const b=!i.value.trim()||(i.type==='email'&&!okMail(i.value.trim()));i.setAttribute('aria-invalid',b);return b});
  if(bad.length){$('#fErr').textContent='Add your '+bad.map(b=>({fName:'name',fEmail:'full email address',fMsg:'project description'})[b.id]).join(', ')+'.';bad[0].focus();return} $('#fErr').textContent='';
  const d=Object.fromEntries(new FormData(f)); d.needs=[...picked].map(i=>NEEDS[i][0]);
  const txt=`Project brief for Openfield Advisors\n\nNeeds: ${d.needs.join('; ')||'Not specified'}\nTiming: ${d.timing}\n\n${d.message}\n\n${d.name}${d.organisation?', '+d.organisation:''}\n${d.email}`;
  if(CONFIG.formEndpoint){ const body=new FormData(f); body.append('needs',d.needs.join('; ')||'Not specified'); body.append('_subject',`New project brief from ${d.name}`); const b=$('.btn',f); b.disabled=true; b.textContent='Sending'; try{const r=await fetch(f.action,{method:f.method,headers:{Accept:'application/json'},body});if(!r.ok)throw 0;f.innerHTML='<div class="done" role="status"><h3>Brief sent</h3><p>We will reply to '+esc(d.email)+'.</p></div>';picked.clear();}catch{b.disabled=false;b.textContent='Send brief';$('#fErr').textContent='The brief was not sent. Check your connection and try again, or email '+CONFIG.email+'.'} }
  else { f.innerHTML=`<div class="done" role="status"><h3>Your brief is ready to email</h3><p>This form is not connected to an inbox yet, so nothing was sent. Copy the brief and email it to ${CONFIG.email}.</p><pre id="briefText">${esc(txt)}</pre><button type="button" class="btn" id="copyBrief">Copy brief</button></div>`; $('.done').scrollIntoView({block:'center'}); }
 }
});

/* Showreel: plays CONFIG.reelVideo, or a short sequence of stills */
let tm; const REEL=[["svcStrategy","It starts with listening"],["svcMotion","Then we shape the story"],["svcVideo","We cut, animate and build"],["team","And keep people at the centre"],["hero","Openfield Advisors"]];
function openReel(){ const d=$('#reel'); d.innerHTML=`<div class="stage">${CONFIG.reelVideo?`<video src="${CONFIG.reelVideo}" controls autoplay playsinline></video>`:REEL.map(r=>`<figure>${im(r[0])}<figcaption>${r[1]}</figcaption></figure>`).join('')}</div><div class="ctl"><span class="note" style="color:var(--sky)">${CONFIG.reelVideo?'':'Placeholder reel'}</span><span>${CONFIG.reelVideo?'':'<button data-again>Play again</button> '}<button data-close>Close</button></span></div>`; d.showModal(); if(!CONFIG.reelVideo) playStills(); }
function playStills(){ clearInterval(tm); const f=$$('#reel figure'); let i=0; const show=()=>f.forEach((x,j)=>x.classList.toggle('on',j===i)); show(); tm=setInterval(()=>{ if(i===f.length-1){clearInterval(tm);return} i++; show(); },3200); }
$('#reel').addEventListener('close',()=>{clearInterval(tm);$('#reel').innerHTML=''}); $('#reel').addEventListener('click',e=>{if(e.target.id==='reel')e.target.close()});


/* Project pop-up: hero (video, or the main image), description and a website link. Behance links are never shown. */
const okLink=u=>u&&!/behance\.net/i.test(u);
function openProject(p){
 let d=$('#pm'); if(!d){ d=document.createElement('dialog'); d.id='pm'; d.setAttribute('aria-labelledby','pmT'); document.body.append(d);
  d.addEventListener('click',e=>{ if(e.target===d||e.target.closest('[data-pmclose]')) d.close(); const th=e.target.closest('[data-pmi]'); if(th) pmShow(d,+th.dataset.pmi); const st=e.target.closest('[data-pmstep]'); if(st) pmShow(d,d._i+ +st.dataset.pmstep); });
  d.addEventListener('keydown',e=>{ if(!d._items||d._items.length<2||/INPUT|TEXTAREA/.test(e.target.tagName)) return; if(e.key==='ArrowRight'){e.preventDefault();pmShow(d,d._i+1)} if(e.key==='ArrowLeft'){e.preventDefault();pmShow(d,d._i-1)} });
  d.addEventListener('close',()=>{ if(d.open) return; d.innerHTML=''; if(PROJECTS.some(x=>'#'+x.id===location.hash)) history.replaceState(null,'','#work'); document.title=(SEO.work||SEO.home)[0]; }); }
 const imgs=p.real?[p.image,...(p.gallery||[])]:[];
 const items=p.real?(p.video?['video',...imgs]:imgs):[];
 const heroHtml=p.real?'':`<div class="pmimg art">${shot(p)}</div>`;
 const sec=[['The challenge',p.ch],['Our approach',p.ap],['The result',p.out]].filter(x=>x[1]);
 const links=[]; if(p.link&&okLink(p.link.href)) links.push(`<a class="btn" href="${p.link.href}" target="_blank" rel="noopener">${p.link.label||'Visit the website'}</a>`);
 if(p.video&&p.video.type==='linkedin') links.push(`<a class="txt" href="https://www.linkedin.com/feed/update/urn:li:activity:${p.video.id}" target="_blank" rel="noopener">Video not playing? Watch it on LinkedIn</a>`);
 d.innerHTML=`<button type="button" class="x" data-pmclose aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="pmhero"><div id="pmStage">${heroHtml}</div>${items.length>1?`<button type="button" class="pmnav prev" data-pmstep="-1" aria-label="Previous image"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="pmnav next" data-pmstep="1" aria-label="Next image"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><span class="pmcount" aria-live="polite"></span>`:''}</div>
 ${items.length>1?`<div class="pmthumbs">${items.map((g,i)=>`<button type="button" data-pmi="${i}" aria-pressed="${i===0}" aria-label="${g==='video'?'Play the video':`Show image ${p.video?i:i+1}`}"${g==='video'?' class="isvid"':''}><img src="img/${g==='video'?p.image:g}" alt="" loading="lazy"></button>`).join('')}</div>`:''}
 <div class="pmtxt"><p class="kick">${p.label||CATS[p.cat]}</p><h2 id="pmT">${p.t}</h2>${p.real?`<p class="pmby">${p.client}${p.by?` · Lead designer: ${p.by}`:''}</p>`:'<p class="pmby">Sample project, to be replaced with a real case study</p>'}
 <p class="lead">${p.d}</p>${sec.length?`<div class="pmsec">${sec.map(x=>`<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`:''}
 ${links.length?`<div class="pmlinks">${links.join('')}</div>`:''}</div>`;
 document.title=`${p.t} | Openfield Advisors`;
 d._items=items; d._p=p; if(items.length) pmShow(d,0);
 if(!d.open) d.showModal(); d.scrollTop=0;
}
function pmShow(d,i){
 const items=d._items, p=d._p, n=items.length; if(!n) return; i=(i+n)%n; d._i=i;
 const it=items[i], st=$('#pmStage',d);
 st.innerHTML=it==='video'?hero(p):`<div class="pmimg" id="pmHero"><img src="img/${it}" alt="${p.t}${n>1?`, image ${p.video?i:i+1}`:''}"></div>`;
 $$('[data-pmi]',d).forEach(b=>{ const on=+b.dataset.pmi===i; b.setAttribute('aria-pressed',on); if(on) b.scrollIntoView({block:'nearest',inline:'nearest'}); });
 const c=$('.pmcount',d); if(c) c.textContent=`${i+1} / ${n}`;
}

route();

/* Company profile pop-up: shown once to each new visitor */
(()=>{ if(!PROFILE.popup) return; let seen; try{seen=localStorage.getItem('ofProfile')}catch{} if(seen) return;
 const d=document.createElement('dialog'); d.id='prof'; d.setAttribute('aria-labelledby','profT');
 d.innerHTML=`<button type="button" class="x" data-pclose aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="pimg"><img src="img/${PROFILE.cover}" alt="Cover of the Openfield Advisors company profile" width="605" height="854"></div><div class="ptxt"><h2 id="profT">Get to know us in 12 pages</h2><p>Our services, how a project runs and how to work with us. Read it now, or share it with your team.</p><a class="btn" href="${PROFILE.file}" download data-dl>Download the PDF</a><button type="button" class="later" data-pclose>Not now</button></div>`;
 document.body.append(d);
 d.addEventListener('close',()=>{try{localStorage.setItem('ofProfile','1')}catch{}});
 d.addEventListener('click',e=>{ if(e.target===d||e.target.closest('[data-pclose]')) d.close(); if(e.target.closest('[data-dl]')) setTimeout(()=>d.close(),400); });
 setTimeout(()=>{ if(!document.querySelector('dialog[open]') && !/^#contact/.test(location.hash)) d.showModal(); }, PROFILE.delay*1000);
})();
})();
