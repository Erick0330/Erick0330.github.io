const EXPERIENCE = [
  {
    company:"AIKoders",
    role:"AI Engineer & Full Stack Developer",
    date:"Feb 2026 – Dec 2026",
    engagement:"Full-time",
    links:[{label:"Guest Concierge", url:"https://guest-concierge.ai/"}],
    graphic:"layers",
    punch:"54% fewer",
    outcome:"messages for property owners",
    stats:[["54%","fewer owner messages"],["72%","resolved without handoff"],["26%","lower token spend"]],
    stories:[
      ["Guest Concierge","I built a guest assistant that retrieves answers from Supabase and pgvector, escalating critical issues to owners. Across 12 properties, owners went from handling about 340 messages a month to 155."],
      ["EasyCargo","I connected voice and WhatsApp agents to customs documents and live shipment APIs. They resolved 72% of roughly 1,200 monthly inquiries without a human handoff."],
      ["Production performance","I traced cost, latency and task success in LangSmith. Tuning retrieval, prompts and model routing cut token spending by 26% and p95 latency from 11 to 7 seconds."],
      ["Bug triage","Three agents validated reports, located faults and opened pull requests. Engineers reviewed each fix and merged nine of the first ten."],
      ["EasyPosting","I automated plan checks, photo enhancement with Cloudinary, caption writing and publishing to Instagram and Facebook."]
    ],
    tags:["Python","TypeScript","FastAPI","Next.js","Anthropic Claude","LangSmith","n8n","Vapi","RAG","pgvector","Supabase","PostGIS","Docker"]
  },
  {
    company:"CIGB",
    role:"Bioinformatics Software Engineer",
    date:"Sep 2025 – Present",
    engagement:"Freelance, ~10 hours/week",
    graphic:"network",
    punch:"Dengue–LRP1",
    outcome:"protein interaction research",
    stories:[
      ["Scoring the evidence","I built a Python algorithm that weighs evidence type, interaction frequency and dataset characteristics to assign comparable confidence scores to protein interactions."],
      ["Search for researchers","I unified experimental datasets and integrated the scores into an Angular application. Researchers can search by protein name, gene symbol, UniProt ID or cell type."]
    ],
    tags:["Angular 21","TypeScript","Python","Algorithm design","REST APIs","Bioinformatics"],
    links:[
      {label:"Algorithm repo", url:"https://github.com/Erick0330/Score-algorithm"},
      {label:"Web app repo", url:"https://github.com/Erick0330/data_base_lrp1_web_app"},
      {label:"Live site", url:"https://data-base-lrp1-web-app.onrender.com/"}
    ]
  },
  {
    company:"Guajiritos",
    role:"AI Engineer — RAG & Automation",
    date:"Jan 2026 – Feb 2026",
    engagement:"Contract",
    graphic:"search",
    punch:"52% → 87%",
    outcome:"answer accuracy on 500 questions",
    stats:[["+35 pp","answer accuracy"],["20%","lower cost per query"],["5","processes automated"]],
    stories:[
      ["Retrieval quality","I changed how we split and embedded internal documents and required structured answers. Accuracy rose from 52% to 87% on a 500-question internal benchmark."],
      ["Cost per query","I built an offline evaluation tool that tracked cost, latency and task success. Changes to retrieval and model routing reduced the cost per query from $0.045 to $0.036."],
      ["Automation","I connected language models to APIs, vector databases and backend services through n8n and MCP, automating five internal workflows."]
    ],
    tags:["Python","LangChain","LangSmith","n8n","Vector DBs","RAG","MCP","OpenAI"]
  },
  {
    company:"INTRUST Security",
    role:"Full Stack Developer",
    date:"Nov 2025 – Jan 2026",
    engagement:"Contract",
    graphic:"shield",
    punch:"2 scanners",
    outcome:"one real-time risk dashboard",
    stories:[
      ["Unified monitoring","I combined results from two security scanners in a Spring Boot and Angular dashboard so teams could review risks in one place."],
      ["Repeatable releases","I automated domain assessments and managed versioned PostgreSQL migrations with Liquibase."]
    ],
    tags:["Java","Spring Boot","Angular","TypeScript","PostgreSQL","Liquibase","REST APIs"]
  },
  {
    company:"A11ySolutions",
    role:"QA Engineer → Web Accessibility Auditor",
    date:"Jan 2025 – Nov 2025",
    engagement:"Contract",
    graphic:"access",
    punch:"WCAG 2.2",
    outcome:"accessibility audits for Crownpeak",
    stories:[
      ["Quality assurance","Over ten months, I tested critical workflows on production sites including BillShark. I ran functional and regression tests across browsers."],
      ["Accessibility","I led WCAG 2.2 audits for Crownpeak clients, documented barriers and worked with developers to fix them."]
    ],
    tags:["WCAG 2.2","NVDA","JAWS","VoiceOver","Regression testing","Cross-browser"]
  },
  {
    company:"ALASolutions",
    role:"Full-Stack Web Developer",
    date:"Oct 2024 – May 2025",
    engagement:"Part-time",
    graphic:"route",
    punch:"GPS & EV",
    outcome:"fleet tracking and charging payments",
    stories:[
      ["Fleet monitoring","I improved the performance of a Traccar-based fleet platform and redesigned the interface for Gaviota staff who needed to track vehicles in real time."],
      ["EV charging","I integrated ETECSA’s Transfermóvil payment service with a network of charging stations."]
    ],
    tags:["TypeScript","Nest.js","Vue.js","Angular","PostgreSQL","REST APIs"],
    links:[
      {label:"Cargando repo", url:"https://github.com/Erick0330/Cargando"},
      {label:"SmartCharger repo", url:"https://github.com/Nelsonma98/SmartCharger-back"}
    ]
  },
  {
    company:"ETECSA",
    role:"Backend Developer",
    date:"Aug 2024 – Nov 2024",
    engagement:"Contract",
    graphic:"database",
    punch:"Data modeling",
    outcome:"digital maturity assessments",
    stories:[
      ["Assessment engine","In a team of three developers, I designed the database and backend that turned questionnaire responses into digital maturity scores by dimension, perspective and business area."]
    ],
    tags:["Java","Spring Boot","PostgreSQL","SQLite","REST APIs"],
    links:[{label:"Repo", url:"https://github.com/Erick0330/TETRDIG"}]
  }
];

const RESEARCH = [
  {
    title:"Real-time drowsiness detection",
    text:"I trained a YOLO model on a custom Roboflow dataset to detect closed eyes and yawns. The OpenCV app checks how long each event lasts to reduce false alarms in live video.",
    repo:"Erick0330/Real-Time-Drowsiness-Detection-System"
  },
  {
    title:"Federated vs. centralized learning",
    text:"I compared predictive performance, privacy and robustness across 10 UCI datasets using a common evaluation protocol in Python, FLEX and scikit-learn.",
    repo:"AdrianRodriguezJorge/test_FL"
  }
];
const ARCHIVE = [
  {title:"Multiversal Tic-Tac-Toe", text:"A two-player Vue game that changes its theme and soundtrack with every win.", repo:"Erick0330/tic-tac-toe", live:"https://tic-tac-toe-anime.onrender.com"},
  {title:"Mass Spectrometry Workshop", text:"A responsive Vue site for a scientific workshop.", repo:"Erick0330/curso_espectrometria_masa"},
  {title:"Animal Shelter Manager", text:"A Java and PostgreSQL application with role-based access and PDF reports.", repo:"Erick0330/RefugioVSC"},
  {title:"iMessage Simulator", text:"An offline C++ messaging app with a circular queue and persistent local storage.", repo:"Erick0330/iMessageSimulator"}
];
// Each technology points to a project, a job, or a certificate.
const SKILLS = [
  ["Python","python","Backend","MARFL","I used Python to run federated training experiments and compare five aggregation baselines under six poisoning attacks."],
  ["LangGraph","langgraph","Agents","MarketMind","I connected a technical analyst to two researchers who work in parallel. A fourth agent synthesizes and streams the answer."],
  ["PyTorch","pytorch","ML & vision","MARFL","I trained a CNN on MNIST and measured how well it handled poisoned updates across 25 rounds with FLEX and FLEXClash."],
  ["TypeScript","typescript","Backend","CIGB","I built the interface for exploring protein interactions by gene symbol, UniProt ID and cell type."],
  ["FastAPI","fastapi","Backend","MarketMind","I built the API that serves price history and streams agent responses to the web interface."],
  ["Next.js","nextdotjs","Frontend","MarketMind","I built a bilingual interface with interactive price charts and live status updates for each analyst."],
  ["PostgreSQL","postgresql","Backend","AIKoders","I used pgvector on Supabase to retrieve property information for Guest Concierge."],
  ["MediaPipe","mediapipe","ML & vision","Frankfort","I checked head pose and photo quality in the browser and hid landmark suggestions during the second pass to measure annotation variability."],
  ["OpenCV","opencv","ML & vision","Drowsiness detection","I processed live video frame by frame and checked how long eyes stayed closed to reduce false alarms."],
  ["Docker","docker","Delivery","AIKoders","I worked with Docker and DigitalOcean to deliver the services behind customer-facing AI applications."],
  ["LangChain","langchain","Agents","Guajiritos","I redesigned retrieval and structured answers for a business knowledge base. Accuracy rose from 52% to 87% on 500 questions."],
  ["React","react","Frontend","MarketMind","I built components that update as each agent reports its progress and the final answer arrives."],
  ["n8n","n8n","Agents","Guajiritos","I automated five internal processes with workflows that connected LLMs, business APIs and vector databases."],
  ["Gemini","googlegemini","Agents","Frankfort","I used Gemini and Groq for four agents and checked the numbers in generated explanations against measurements from the Python engine."],
  ["pytest","pytest","Delivery","Frankfort","I wrote 210 automated tests for the Python measurement engine and the reporting agents."],
  ["Vitest","vitest","Delivery","Frankfort","I wrote 274 automated tests for the web app, bringing the project total to 484 across frontend and backend."],
  ["Claude","claude","Agents","AIKoders","I worked with the Anthropic Claude API and traced cost, latency and task success using LangSmith."],
  ["MCP","modelcontextprotocol","Agents","Guajiritos","I connected agents to internal services through tool calls and MCP-based orchestration."],
  ["Supabase","supabase","Agents","AIKoders","Guest Concierge retrieved answers from a Supabase knowledge base and escalated critical requests to property owners."],
  ["Google ADK","googlecloud","Agents","Google ADK course","I studied agent development with Google ADK as part of my 2026 training in LLM orchestration."],
  ["YOLO","yolo","ML & vision","Drowsiness detection","I fine-tuned an Ultralytics detector to recognize eye state and yawning in live video."],
  ["Roboflow","roboflow","ML & vision","Drowsiness detection","I used a custom image dataset to train a detector for open eyes, closed eyes and yawns."],
  ["Colab","googlecolab","ML & vision","Drowsiness detection","I fine-tuned the YOLO model in Google Colab before integrating it into a Python desktop application."],
  ["NumPy","numpy","ML & vision","MARFL","I used NumPy and Matplotlib to compare results across aggregation strategies and attacks."],
  ["scikit-learn","scikitlearn","ML & vision","Comparative study","I compared centralized and federated learning across ten UCI datasets under a common evaluation protocol."],
  ["Spring Boot","springboot","Backend","INTRUST Security","I built a backend that brought the results of two security scanners into one monitoring dashboard."],
  ["Java","openjdk","Backend","INTRUST Security","I developed Java services to consolidate findings from multiple scanners for risk analysis."],
  ["NestJS","nestjs","Backend","ALASolutions","I worked on backend integrations for fleet monitoring and electric vehicle charging."],
  ["Angular","angular","Frontend","CIGB","I used Angular 21 to connect researchers’ search filters to a protein interaction scoring engine."],
  ["Vue.js","vuedotjs","Frontend","ALASolutions","I worked on user interfaces for transportation services, including a GPS monitoring system for nontechnical users."],
  ["Tailwind CSS","tailwindcss","Frontend","MarketMind","I styled the chart, chat and agent status views for the bilingual market analysis app."],
  ["Cloudinary","cloudinary","Delivery","AIKoders","EasyPosting checks a customer’s plan before enhancing photos and publishing them with brand-specific captions."],
  ["DigitalOcean","digitalocean","Delivery","AIKoders","DigitalOcean was part of the infrastructure I used to deliver production AI services."],
  ["Liquibase","liquibase","Delivery","INTRUST Security","I versioned PostgreSQL migrations so each release applied the same database changes."],
  ["Render","render","Delivery","MarketMind","I deployed the educational market analysis app on Render."]
];
const TOOLKIT = {
  "Agentic AI":"LangGraph, LangChain, MCP, Google ADK, AWS Bedrock, Claude, Groq, Gemini, OpenAI, Vapi, n8n, tool calling, human review and guardrails",
  "Retrieval & evaluation":"RAG, embeddings, Qdrant, Supabase, pgvector, LangSmith, structured outputs, latency and cost tracing",
  "Machine learning":"PyTorch, TensorFlow, scikit-learn, NumPy, pandas, Matplotlib, cross-validation, experimental design and fine-tuning",
  "Federated learning":"FLEX, FLEXClash, FedAvg, robust aggregation, differential privacy and adversarial ML",
  "Computer vision":"MediaPipe, YOLO, OpenCV, Roboflow, real-time inference and temporal validation",
  "Backend & data":"Python, TypeScript, Java, C, C++, FastAPI, Spring Boot, NestJS, PostgreSQL, PostGIS, Redis and Meilisearch",
  "Frontend":"React, Next.js, Angular, Vue, Tailwind CSS and WCAG 2.2 accessibility",
  "Infrastructure & testing":"AWS, Docker, DigitalOcean, Render, GitHub Actions, pytest, Vitest, Liquibase, Jupyter and Google Colab"
};
const CERTIFICATES = [
  ["LangGraph","d84fdcc8a133e397649358a3221d0ee70967349e"],
  ["LangChain","ee19d3da9c02b324aa90b870703eec349bacadb3"],
  ["Google ADK","7a65c85c5a6ae2b99edc4aaaef18a45d4bf50e36"],
  ["Supervised learning","7c6013a6a57f65fc063f1279f22fbd6fac6dc649"],
  ["Unsupervised learning","79f43576ff1251878f2e13cfc4eab6a28287a88e"],
  ["Deep learning with PyTorch","2933e09da3e076b31a72bc23973db5e1c2ab777f"]
];

// All templates use local portfolio data.
const byId = id => document.getElementById(id);
function projectRow({title,text,repo,live}) {
  return `<div class="row">
    <div><h3>${title}</h3><p>${text}</p></div>
    <div class="links">
      <a href="https://github.com/${repo}" aria-label="${title} source code">Code</a>
      ${live ? `<a href="${live}">Live demo</a>` : ""}
    </div>
  </div>`;
}
byId("research").innerHTML = RESEARCH.map(projectRow).join("");
byId("archive").innerHTML = ARCHIVE.map(projectRow).join("");
// Small vector illustrations for the seven areas of work.
function artwork(kind) {
  const line = d => `<path d="${d}" fill="none"/>`;
  const node = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#orb-${kind})"/>`;
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join("");
  const art = {
    layers:()=>[33,0,-33].map((dy,i)=>`<g transform="translate(0 ${dy})">
      <path d="M22 87 100 49 178 87V96L100 135 22 96Z"/>
      <path d="M22 87 100 49 178 87 100 126Z"/>
      ${line("M100 126V135")}
      ${i===2 ? '<path d="M68 87 100 72 132 87 100 103Z" fill="currentColor" opacity=".7"/><path d="M87 87 100 81 113 87 100 94Z" fill="#fff"/>' : ""}
    </g>`).join(""),
    network:()=>{
      const points = [[23,70,7],[59,34,10],[76,91,15],[119,55,8],[156,29,6],[172,85,13],[127,121,11],[80,155,8],[36,131,6],[155,150,5]];
      const edges = [[0,1],[0,2],[1,2],[1,3],[2,3],[3,4],[4,5],[3,5],[2,6],[3,6],[6,5],[2,7],[0,8],[8,2],[8,7],[7,6],[5,9],[6,9]];
      return edges.map(([a,b])=>line("M"+points[a].slice(0,2)+"L"+points[b].slice(0,2))).join("")+
        points.map(p=>node(...p)).join("");
    },
    search:()=>`<g transform="skewY(-10) translate(0 18)">
      <rect x="30" y="24" width="111" height="125" rx="12"/>
      <rect x="44" y="33" width="111" height="125" rx="12"/>
      <path d="M60 53h55M60 68h78M60 83h66M60 98h59M60 113h43M60 128h54" stroke-width="3" opacity=".84"/></g>
      <path d="M145 126l28 29" stroke-width="12"/>
      <circle cx="120" cy="101" r="38" stroke-width="4"/><circle cx="120" cy="101" r="31"/>
      <path d="m104 101 11 11 20-23" stroke="#fff" stroke-width="4" fill="none"/>`,
    shield:()=>`<path d="M91 17 161 43Q163 129 91 164Q25 133 26 46Z"/>
      <path d="M105 17 175 43Q175 129 105 164Q35 129 35 43Z"/>
      <path d="M105 32 160 53Q160 116 105 148Q50 116 50 53Z" fill="none"/>
      <path d="M105 32V148Q160 116 160 53Z" opacity=".43" fill="currentColor"/>
      <path d="M79 84 98 103 132 67" stroke="#fff" stroke-width="5" fill="none"/>`,
    access:()=>`<circle cx="100" cy="90" r="68"/><circle cx="100" cy="90" r="56" fill="none"/>
      ${node(100,56,10)}<path d="m62 73 38 8 38-8M100 81v20m-23 27 23-27 23 27" fill="none" stroke-width="9"/>`,
    route:()=>`<path d="M20 72 73 50 124 68 180 45V124L124 149 73 131 20 153Z"/>
      ${line("M73 50v81m51-63v81")}<path d="M39 121c31-46 54 29 89-20" stroke-dasharray="5 7" stroke="#fff" stroke-width="3" fill="none"/>
      <path d="M128 104Q74 54 101 30C124 7 165 23 161 54Q160 73 128 104Z"/>${node(128,50,12)}${node(40,121,6)}`,
    database:()=>repeat(3,i=>`<g transform="translate(0 ${-i*36})"><path d="M37 116v21a63 22 0 0 0 126 0v-21Z"/>
      <ellipse cx="100" cy="116" rx="63" ry="22"/>${node(138,142,3)}${node(149,139,3)}</g>`)
  };
  return `<svg class="job-art" aria-hidden="true" viewBox="0 0 200 180" fill="url(#glass-${kind})" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient id="glass-${kind}" x2=".88" y2=".35">
        <stop stop-color="currentColor" stop-opacity=".83"/><stop offset=".48" stop-color="#29111d"/><stop offset="1" stop-color="currentColor" stop-opacity=".44"/>
      </linearGradient>
      <radialGradient id="orb-${kind}" cx=".3" cy=".23" r=".78">
        <stop stop-color="white"/><stop offset=".48" stop-color="currentColor"/><stop offset="1" stop-color="#220e20"/>
      </radialGradient>
    </defs>
    ${art[kind]()}
  </svg>`;
}

const jobs = byId("jobs");
const career = byId("career");
let jobIndex = 0;
let layoutOrder = EXPERIENCE.map((_,i)=>i);
function arrangeJobs(layout) {
  jobs.dataset.layout = layout;
  document.querySelectorAll(".view-switch button").forEach(button=>{
    button.setAttribute("aria-pressed",button.dataset.layout === layout);
  });
  // Timeline follows start dates, keeping ongoing work labeled explicitly.
  layoutOrder = EXPERIENCE.map((_,i)=>i);
  if (layout === "timeline") {
    const start = i=>Date.parse(EXPERIENCE[i].date.split(" – ")[0].replace(" "," 1, "));
    layoutOrder.sort((a,b)=>start(b)-start(a));
  }
  jobs.innerHTML = layoutOrder.map(i=>{
    const {company,role,date,graphic,punch,outcome} = EXPERIENCE[i];
    return `<button class="job" data-job="${i}" aria-haspopup="dialog" aria-controls="career">
      <span class="job-date mono">${date}</span>
      <span class="job-title"><b>${company}</b><span>${role}</span></span>
      ${artwork(graphic)}
      <span class="job-result"><strong>${punch}</strong><span>${outcome}</span></span>
      <span class="open-job"><svg class="icon" aria-hidden="true"><use href="#arrow"/></svg></span>
    </button>`;
  }).join("");
}
function showJob(index) {
  jobIndex = index;
  const job = EXPERIENCE[index];
  const position = layoutOrder.indexOf(index);
  byId("job-position").textContent = (position+1)+" / "+EXPERIENCE.length;
  byId("career-body").innerHTML = `
    <h2 id="employer">${job.company}<span class="accent">.</span></h2>
    <div class="job-role">${job.role}</div>
    <div class="job-meta mono">${job.date} · ${job.engagement}</div>
    ${job.stats ? `<div class="job-stats">${job.stats.map(([value,label])=>`<div><b>${value}</b>${label}</div>`).join("")}</div>` : ""}
    ${job.stories.map(([title,copy])=>`<div class="story"><h3>${title}</h3><p>${copy}</p></div>`).join("")}
    <div class="tags">${job.tags.map(tag=>`<span>${tag}</span>`).join("")}</div>
    ${job.links ? `<div class="links">${job.links.map(l=>`<a href="${l.url}">${l.label}</a>`).join("")}</div>` : ""}`;
  if (!career.open) career.showModal();
  career.scrollTop = 0;
}
function stepJob(by) {
  showJob(layoutOrder[(layoutOrder.indexOf(jobIndex)+by+layoutOrder.length)%layoutOrder.length]);
}
document.querySelector(".view-switch").addEventListener("click",event=>{
  const button = event.target.closest("button");
  if (button) arrangeJobs(button.dataset.layout);
});
jobs.addEventListener("click",event=>{
  const button = event.target.closest("button");
  if (button) showJob(Number(button.dataset.job));
});
byId("next-job").addEventListener("click",()=>stepJob(1));
byId("previous-job").addEventListener("click",()=>stepJob(-1));
byId("close-job").addEventListener("click",()=>career.close());
career.addEventListener("keydown",event=>{
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") stepJob(1);
  if (event.key === "ArrowLeft") stepJob(-1);
});
arrangeJobs("cards");

const skillGrid = byId("tools");
const search = byId("find-skill");
const filters = byId("filters");
const skillDialog = byId("skill-dialog");
const mobileSkills = matchMedia("(max-width: 740px)");
const groups = ["Featured", ...new Set(SKILLS.map(item => item[2]))];
const projects = {
  Frankfort:"#frankfort", MarketMind:".market", MARFL:".marfl", "Drowsiness detection":"#research .row", "Comparative study":"#research .row:last-child"
};

function logo(slug) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#logo-${slug}"/></svg>`;
}

function selectSkill(index, interactive) {
  const [name,slug,category,source,description] = SKILLS[index];
  const isJob = EXPERIENCE.some(job => job.company === source);
  const destination = isJob ? "#experience" : projects[source] ? "#projects" : "#certs";
  const html = `<div class="emblem">${logo(slug)}</div>
    <div class="mono">${category}</div><h3>${name}</h3>
    <p>${description}</p>
    <a class="evidence" href="${destination}">${source} <span aria-hidden="true">↗</span></a>`;
  for (const button of skillGrid.children) button.setAttribute("aria-pressed",button.dataset.skill === String(index));
  byId("spotlight").innerHTML = html;
  const openModal = interactive && mobileSkills.matches;
  if (openModal) {
    byId("mobile-detail").innerHTML = html;
    skillDialog.showModal();
  }
  const detail = openModal ? byId("mobile-detail") : byId("spotlight");
  detail.querySelector("a").addEventListener("click",event => {
    event.preventDefault();
    if (skillDialog.open) skillDialog.close();
    let target;
    if (isJob) {
      showJob(EXPERIENCE.findIndex(job=>job.company === source));
      return;
    } else if (projects[source]) {
      target = document.querySelector(projects[source]);
    } else {
      byId("certs").parentElement.open = true;
      target = byId("certs").children[2];
    }
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  });
}

filters.innerHTML = groups.map(group => `<button>${group}</button>`).join("");
function renderSkills(group) {
  const query = search.value.trim().toLowerCase();
  for (const button of filters.children) button.setAttribute("aria-pressed", button.textContent === group);
  const records = [...SKILLS.keys()].filter(i => {
    const item = SKILLS[i];
    if (!query) return group === "Featured" ? i < 12 : item[2] === group;
    return [item[0],item[2],item[3]].some(field => field.toLowerCase().includes(query));
  });
  const extras = query ? Object.entries(TOOLKIT).flatMap(([area,tools]) =>
    tools.split(", ").filter(t => t.toLowerCase().includes(query) &&
      !SKILLS.some(([name]) => name.toLowerCase() === t.toLowerCase())).map(t => [t,area])) : [];
  const total = records.length + extras.length;
  byId("matches").textContent = query ? (total ? total+" found" : "No matches") : "";
  const extraList = byId("other-matches");
  extraList.hidden = !extras.length;
  extraList.innerHTML = extras.map(([tool,area]) => `<span><b>${tool}</b> · ${area}</span>`).join("");
  skillGrid.innerHTML = records.map(i => `<button data-skill="${i}" aria-pressed="false">
    ${logo(SKILLS[i][1])}<span>${SKILLS[i][0]}</span></button>`).join("");
  byId("spotlight").hidden = !records.length;
  byId("no-results").hidden = !!total;
  if (records.length) selectSkill(records[0],false);
}
filters.addEventListener("click",event => {
  if (!event.target.matches("button")) return;
  search.value = "";
  renderSkills(event.target.textContent);
});
search.addEventListener("input",()=>renderSkills(search.value.trim() ? null : "Featured"));
skillGrid.addEventListener("click",event => {
  const button = event.target.closest("button");
  if (button) selectSkill(+button.dataset.skill,true);
});
renderSkills("Featured");
byId("toolkit").innerHTML = Object.entries(TOOLKIT).map(([name,tools]) =>
  `<div class="skill"><h3>${name}</h3><div class="tags">${tools.split(", ").map(t=>`<span>${t}</span>`).join("")}</div></div>`).join("");
byId("certs").innerHTML = CERTIFICATES.map(([name,id]) =>
  `<a href="https://www.datacamp.com/completed/statement-of-accomplishment/course/${id}">${name}</a>`).join("");

// Frankfort's example angle stays fixed. Only the illustrative error margin changes.
const angle = 26.6;
const uncertainty = byId("uncertainty");
function anglePoint(radius, degrees) {
  const radians = degrees * Math.PI / 180;
  return [33 + radius * Math.cos(radians), 29 + radius * Math.sin(radians)];
}
byId("degree-scale").innerHTML = [100,180,253].map(r =>
  `<path d="M${33+r} 29 A${r} ${r} 0 0 1 ${anglePoint(r,45)}" stroke="#ac7082" stroke-opacity=".5" stroke-dasharray="2 4"/>`
).join("") + Array.from({length:46},(_,i)=>{
  const major = i % 5 === 0;
  const [x,y] = anglePoint(294,i);
  return `<path d="M${anglePoint(253,i)}L${anglePoint(major?270:260,i)}" stroke="${major?"#ffb9c1":"#97606e"}"/>
    ${i%10 === 0 ? `<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" fill="#edc2cd">${i}°</text>` : ""}`;
}).join("");
function updateMargin() {
  const error = Number(uncertainty.value);
  const lo = angle-error, hi = angle+error;
  byId("error-band").setAttribute("d",`M33 29 L${anglePoint(253,lo)} A253 253 0 0 1 ${anglePoint(253,hi)} Z`);
  byId("margin").textContent = `± ${error.toFixed(1)}°`;
  byId("bounds").textContent = `${lo.toFixed(1)}° – ${hi.toFixed(1)}°`;
  uncertainty.setAttribute("aria-valuetext",`Plus or minus ${error.toFixed(1)} degrees`);
}
uncertainty.addEventListener("input",updateMargin);
updateMargin();

// Decorative illustrations, independent of live market or benchmark data.
function illustration(id,content) {
  byId(id).innerHTML = `<svg viewBox="0 0 560 218" fill="none">
    <defs>
      <pattern id="${id}-grid" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M28 0H0V28" stroke="currentColor" opacity=".12"/>
      </pattern>
    </defs>
    <rect width="560" height="218" fill="url(#${id}-grid)"/>${content}
  </svg>`;
}
const candles = [160,147,154,130,111,125,119,89,84,97,116,107,120,106,93,66,78,54,38,55,76,66,91,79,60,45];
illustration("market-art", `
  <path d="M-10 176C120 170 117 79 223 131S406 16 590 90" stroke="currentColor" stroke-width="1.5" opacity=".6"/>
  ${candles.slice(1).map((end,i) => {
    const start = candles[i], x = 64+i*18, y = Math.min(start,end), h = Math.abs(end-start);
    return `<g transform="translate(${x} 0)" color="${start>end ? "#ff5e78" : "#c7b0ff"}">
      <path d="M0 ${y-7-i%5}V${y+h+9+i%6}" stroke="currentColor" stroke-width="1.6"/>
      <rect x="-5" y="${y}" width="10" height="${h}" rx="1.5" fill="currentColor"/>
      <path d="M0 218v-${h*1.55}" stroke="currentColor" opacity=".23" stroke-width="10"/>
    </g>`;
  }).join("")}
  <circle cx="496" cy="45" r="13" fill="currentColor" opacity=".17"/>
  <circle cx="496" cy="45" r="4" fill="currentColor"/>`);
illustration("marfl-art", `
  <circle cx="280" cy="109" r="92" stroke="currentColor" stroke-dasharray="1 5" opacity=".5"/>
  <circle cx="280" cy="109" r="68" stroke="currentColor" opacity=".27"/>
  ${[1,-1].map(side => `<g transform="translate(280 109) scale(${side} 1)">
    ${[-67,0,67].map(y => `
      <path d="M62 0C120 0 109 ${y} 171 ${y}" stroke="currentColor" stroke-width="1.5" opacity=".8"/>
      <circle cx="171" cy="${y}" r="16" fill="#231f33" stroke="currentColor"/>
      <circle cx="171" cy="${y}" r="5" fill="currentColor"/>
      <path d="M187 ${y}H280" stroke="currentColor" stroke-dasharray="3 5" opacity=".35"/>
      <circle cx="${y===0?132:115.5}" cy="${y*.5}" r="3.2" fill="#f2efff"/>
    `).join("")}
    </g>`).join("")}
  ${[20,0,-20].map((y,i) => `<path transform="translate(280 ${109+y})" d="M-48 0 0-24 48 0 0 24Z" stroke="#dccfff" stroke-width="1.6" fill="${["#473582","#7551da","#b59aff"][i]}"/>`).join("")}`);

// Navigation and CV chooser.
const burger = byId("burger");
const menu = byId("navlist");
const cv = byId("cv");
// Local previews can open PDFs in a new tab even when file downloads are restricted.
if (location.protocol === "file:") {
  cv.querySelectorAll("a").forEach(link => {
    link.removeAttribute("download");
    link.target = "_blank";
    link.rel = "noopener";
  });
}
function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
}
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open) menu.querySelector("a").focus();
});
document.addEventListener("click", event => {
  if (!burger.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("nav")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    burger.focus();
  }
});
document.querySelector("[data-cv]").addEventListener("click", () => cv.showModal());
cv.addEventListener("click", event => {
  if (event.target.closest("a")) cv.close();
  if (event.target !== cv) return;
  const r = cv.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) cv.close();
});
const sections = [...menu.querySelectorAll("a")].map(link => [link,document.querySelector(link.hash)]);
function showSection() {
  const height = document.documentElement.scrollHeight-window.innerHeight;
  byId("progress").style.transform = "scaleX("+Math.min(1,window.scrollY/Math.max(1,height))+")";
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? byId("contact") : sections.filter(([,section]) => section.getBoundingClientRect().top <= 130).pop()?.[1];
  sections.forEach(([link,section]) => {
    if (section === active) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll",showSection,{passive:true});
new ResizeObserver(showSection).observe(document.body);
showSection();
// Hand-positioned points on the static portrait. No camera, uploads or inference.
const landmarkLines = [
  [[295,352],[313,425],[354,469],[412,504],[472,521],[508,523],[535,507],[562,467],[578,400],[585,352],[577,297]],
  [[384,278],[425,262],[473,262]], [[537,261],[562,255],[581,264]],
  [[401,299],[435,284],[467,297],[433,305],[401,299]],
  [[529,298],[554,282],[575,291],[553,303],[529,298]],
  [[498,295],[516,330],[535,363],[512,376],[489,378],[478,365]],
  [[454,428],[493,415],[511,419],[531,416],[555,429],[510,448],[454,428]],
  [[454,428],[507,426],[555,429]]
];
const mesh = [
  [[295,352],[401,299],[393,360],[313,425],[454,428],[412,504],[510,448],[508,523]],
  [[425,262],[435,284],[498,295],[473,262],[467,297],[393,360],[478,365],[467,297]],
  [[393,360],[454,428],[489,378],[493,415],[512,376],[531,416],[535,363],[555,429],[585,352],[535,363],[529,298],[498,295],[478,365]],
  [[537,261],[529,298],[575,291],[562,255]],
  [[529,298],[585,352],[555,429],[535,507],[510,448]],
  [[313,425],[393,360],[295,352]], [[354,469],[454,428]]
];
function traceLines(paths) {
  return paths.map(points=>`<polyline points="${points.join(" ")}"/>`).join("");
}
const points = new Set([...landmarkLines.flat(), ...mesh.flat()].map(point=>point.join(",")));
byId("facial-map").innerHTML = `
  <g fill="none" stroke-linejoin="round">
    <g stroke="#ff8398" stroke-width="1.8" opacity=".85">${traceLines(mesh)}</g>
    <g stroke="white" stroke-width="1.6">${traceLines(landmarkLines)}</g>
  </g>
  ${Array.from(points,point=>{
    const [x,y]=point.split(",");
    return `<circle cx="${x}" cy="${y}" r="4.2" stroke="#bd102c" stroke-width="2" fill="#fff"/>`;
  }).join("")}`;
const reveal = byId("reveal-map");
reveal.addEventListener("click",()=>{
  const enabled = byId("portrait-view").classList.toggle("mapped");
  reveal.setAttribute("aria-pressed",String(enabled));
  reveal.querySelector("span").textContent = enabled ? "Show portrait" : "Show landmarks";
  byId("map-project").hidden = !enabled;
  byId("portrait-view").setAttribute("aria-label",enabled ?
    "Illustration of hand-placed facial landmarks on Abdiel’s portrait" : "Portrait of Abdiel Rodríguez Lara");
});


// Profile tabs support arrows as well as touch and pointer input.
const tabs = [...document.querySelectorAll('[role="tab"]')];
function switchTab(next) {
  tabs.forEach(tab => {
    const selected = tab === next;
    tab.setAttribute("aria-selected", selected);
    tab.tabIndex = selected ? 0 : -1;
    byId(tab.getAttribute("aria-controls")).hidden = !selected;
  });
  next.focus({preventScroll:true});
}
tabs.forEach((tab,i) => {
  tab.addEventListener("click",()=>switchTab(tab));
  tab.addEventListener("keydown",e => {
    const key = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
    if (key === undefined) return;
    e.preventDefault();
    switchTab(tabs[(key+tabs.length)%tabs.length]);
  });
});

// Guided examples illustrate the projects without running a model.
document.querySelectorAll(".explore").forEach(button => {
  button.addEventListener("click",()=>byId(button.getAttribute("aria-controls")).showModal());
});
document.querySelectorAll("dialog.demo, #skill-dialog, #career").forEach(dialog => {
  dialog.addEventListener("click",e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
});

const agents = [
  ["Technical analyst","Price moved higher on lower volume. I’d compare both moves with recent sessions before treating this as a change in trend."],
  ["Bull researcher","Fewer shares changed hands, yet the price rose. One possible explanation is that fewer holders were willing to sell."],
  ["Bear researcher","The move drew less participation. If demand is thin, a few trades could explain the price increase."],
  ["Synthesizer","Both explanations fit. Price and volume alone can’t distinguish lighter selling from weaker demand. The next question is whether participation recovers."]
];
const nodes = [...document.querySelectorAll(".flow button")];
function showAgent(i) {
  nodes.forEach((node,n) => node.setAttribute("aria-pressed",i===n));
  document.querySelectorAll(".flow path").forEach((path,n) => path.classList.toggle("lit",i===3 || i===n));
  byId("agent-role").textContent = agents[i][0];
  byId("agent-copy").textContent = agents[i][1];
}
nodes.forEach((node,i)=>node.addEventListener("click",()=>showAgent(i)));
showAgent(0);

const slider = byId("round");
function showRound() {
  const round = +slider.value;
  const early = round < 13;
  byId("round-value").value = round+" / 25";
  byId("training").classList.toggle("late",!early);
  byId("method").textContent = early ? "Multi-Krum" : "Krum → Trim";
  byId("phase").textContent = early ? "Rounds 1–12 · Multi-Krum" : "Rounds 13–25 · Two stages";
  byId("phase-copy").textContent = early ?
    "Multi-Krum compares each update with its neighbors. It selects five updates that agree most closely with others and averages them." :
    "The first stage excludes two updates using Krum. A trimmed mean then limits the influence of extreme values in each coordinate.";
}
slider.addEventListener("input",showRound);
showRound();

let clearMessage;
byId("copy").addEventListener("click",async()=>{
  const email = document.querySelector(".email");
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    byId("copied").textContent = "Email copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    byId("copied").textContent = "Email selected. Use Copy to save it.";
  }
  clearTimeout(clearMessage);
  clearMessage = setTimeout(()=>byId("copied").textContent = "",3000);
});

// A static, scalable line field. Pointer movement shifts only the light.
const backdrop = byId("backdrop");
function ribbon(id, count, path) {
  const lines = Array.from({length:count},(_,i)=>
    `<path d="${path(i)}" stroke-width="${i%6===0?1.25:.75}" opacity="${i%6===0?.84:.55}"/>`
  ).join("");
  return `<g stroke="url(#${id})">${lines}</g>`;
}
backdrop.innerHTML = `<svg viewBox="0 0 1440 960" preserveAspectRatio="none" aria-hidden="true" fill="none">
  <defs>
    <linearGradient id="ember">
      <stop stop-color="#f3354b" stop-opacity=".58"/><stop offset=".24" stop-color="#c90d3d" stop-opacity=".12"/>
      <stop offset=".5" stop-color="#de3448" stop-opacity=".18"/><stop offset=".86" stop-color="#ff3146" stop-opacity=".66"/>
      <stop offset="1" stop-color="#fd5266" stop-opacity=".88"/>
    </linearGradient>
    <linearGradient id="dusk">
      <stop stop-color="#ba384e" stop-opacity=".6"/><stop offset=".48" stop-color="#932454" stop-opacity=".1"/>
      <stop offset="1" stop-color="#a35eff" stop-opacity=".55"/>
    </linearGradient>
  </defs>
  ${ribbon("ember",33,i=>`M-60 ${465+8*i} C205 ${730-5*i} 424 ${873-3*i} 733 ${596+2*i} S1150 ${410+i*10} 1500 ${80+i*7}`)}
  ${ribbon("dusk",24,i=>`M-60 ${80+i*7} C90 ${70+i*4} 150 ${250+i*4} 300 ${197+i*3} S840 ${-115+i*8} 1000 ${361+i*6} S1270 ${890-i*6} 1510 ${695+i*9}`)}
</svg>`;
const pointerMotion = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
window.addEventListener("pointermove",event=>{
  if (!pointerMotion.matches) return;
  backdrop.style.setProperty("--light-x",event.clientX+"px");
  backdrop.style.setProperty("--light-y",event.clientY+"px");
},{passive:true});
