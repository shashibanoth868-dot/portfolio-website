// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after tapping a link (smooth scroll is handled in CSS)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder social links (LeetCode) — replace href="#" with real profile URLs
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Project overview modal
const PROJECTS = {
  weathermind:{title:"WeatherMind AI",desc:"Premium futuristic AI-powered weather forecasting web app with a dark navy glassmorphism dashboard, live weather for your exact current location, and smart assistants for daily life, travel, farming and health.",tech:["HTML","CSS","JavaScript","Weather API","Geolocation","PWA"],features:["Exact current location auto-detect with area name","AI rain prediction for next 15/30/60/120 minutes","Smart alerts: heavy rain, thunderstorm, heatwave, wind, flood risk","Hourly + 14-day forecast, last 7 days history, air quality (AQI)","Weather maps, saved locations, travel planner","Farming assistant and health & pollution assistant","Installable PWA, responsive for iPhone, Android and laptop"],skills:["JavaScript", "API Integration", "Responsive UI Design", "Data Visualisation", "PWA Development", "Geolocation", "Rule-based AI Logic"],tools:[["HTML", "Page structure for the 12 dashboard sections and sidebar navigation"], ["CSS", "Dark navy glassmorphism theme, dynamic weather backgrounds and iPhone/Android/laptop responsive layouts"], ["JavaScript", "All app logic \u2014 fetching data, rain prediction, alerts, recommendations and section switching"], ["Weather API", "Live temperature, hourly and 14-day forecast, rain probability, UV, sunrise/sunset and air quality data"], ["Geolocation API", "Detects the user's exact current location with high-accuracy GPS"], ["Reverse Geocoding", "Converts GPS coordinates into the exact area name, like Sururnagar, Hyderabad"], ["Canvas", "Draws temperature, rainfall and forecast charts"], ["Service Worker + Manifest", "Makes the app installable (PWA) and caches the app shell for offline opening"], ["localStorage", "Saves favourite locations, alert settings and alert history in the browser"], ["Windy Map Embed", "Interactive rain radar, cloud, wind and temperature map layers"], ["GitHub Pages", "Free live hosting of the website"]],live:"https://shashibanoth868-dot.github.io/weather-app/",github:"https://github.com/shashibanoth868-dot/weather-app"},
  bus:{title:"Bus Booking",desc:"Full bus booking project with a Node.js + Express backend REST API and a neat RedBus-style frontend website with 36 buses across 20 cities.",tech:["Node.js","Express","JavaScript","HTML","CSS","REST API"],features:["Search buses by route and date","Seat selection with clean seat map","Booking, My Bookings and cancel","Backend: auth, double-booking protection, hashed passwords","Frontend works standalone in Chrome, bookings saved locally"],skills:["Backend Development", "REST API Design", "Authentication", "Frontend Development", "Seat Booking Logic", "Data Validation"],tools:[["Node.js", "Runs the backend server"], ["Express", "Creates REST API routes for buses, seats, users and bookings"], ["JavaScript", "Booking logic, seat selection and double-booking protection"], ["scrypt (Node crypto)", "Hashes user passwords safely before storing"], ["JSON File Storage", "Stores buses, users and bookings in the backend"], ["localStorage", "Saves bookings in the browser for the standalone frontend"], ["HTML + CSS", "Neat RedBus-style interface, bus cards and clean seat map"], ["GitHub Pages", "Hosts the live frontend website"]],live:"https://shashibanoth868-dot.github.io/bus-booking/frontend/",github:"https://github.com/shashibanoth868-dot/bus-booking"},
  grains:{title:"Grains Detection App",desc:"Web/PWA app that identifies grains (rice, wheat, maize, millet) from a photo using colour and texture features, running fully in the browser.",tech:["JavaScript","Python","Pillow","NumPy","PWA"],features:["Upload or capture a grain photo with camera","Prediction with confidence and 4-class bars","Photo never leaves the device","Installable mobile app (PWA), works offline","Python version with train/predict CLI"],skills:["Machine Learning Basics", "Image Processing", "Feature Extraction", "Classification", "PWA Development", "Python"],tools:[["JavaScript + Canvas", "Reads the uploaded photo in the browser and extracts colour/texture features"], ["Nearest-Centroid Classifier", "Compares the photo's features with rice, wheat, maize and millet and predicts the grain"], ["Python", "Original ML version with train, predict and demo commands"], ["Pillow", "Loads and resizes grain images in the Python version"], ["NumPy", "Calculates colour and texture feature values from image pixels"], ["Camera / File Input", "Lets the user capture or upload a grain photo from mobile"], ["Service Worker + Manifest", "Installable mobile app (PWA) that also works offline"], ["GitHub Pages", "Hosts the live app"]],live:"https://shashibanoth868-dot.github.io/grains-detection-app/",github:"https://github.com/shashibanoth868-dot/grains-detection-app"},
  chatbot:{title:"AI Chatbot with RAG",desc:"Live RAG chatbot website plus Python version — it retrieves relevant chunks from a knowledge base with TF-IDF and answers from them with sources shown. Upload or paste your own text on the live site and ask questions from it.",tech:["JavaScript","Python","TF-IDF","RAG","LLM (optional)"],features:["Live website — chat in the browser, no install or API key","Upload or paste your own .txt knowledge base and ask from it","Retrieved sources with relevance scores for every answer","Knowledge base chunking and TF-IDF retrieval","Extractive answers grounded in the data","Optional LLM mode with API key in the Python version","Honestly declines questions outside the knowledge base"],skills:["Python", "RAG (Retrieval-Augmented Generation)", "NLP Basics", "Information Retrieval", "LLM Integration"],tools:[["Python", "Complete chatbot logic and command-line interface"], ["Text Chunking", "Splits the knowledge base into small searchable pieces"], ["TF-IDF", "Scores which chunks best match the user's question"], ["Retrieval Logic", "Picks the most relevant chunks to answer from"], ["Extractive Answering", "Builds the answer directly from retrieved text, so it stays grounded"], ["LLM API (optional)", "Generates a natural answer from retrieved chunks when an API key is provided"]],live:"https://shashibanoth868-dot.github.io/ai-chatbot-rag/",github:"https://github.com/shashibanoth868-dot/ai-chatbot-rag"},
  portfolio:{title:"Portfolio Website",desc:"My personal developer portfolio — profile, skills, projects with overviews, and contact cards, in a premium Netflix-style black and red theme.",tech:["HTML","CSS","JavaScript","GitHub Pages"],features:["Profile photo with glowing frame","Clickable email, phone and social links","Project overview modal for every project","Fully responsive for mobile and laptop"],skills:["HTML", "CSS", "JavaScript", "Responsive Design", "UI/UX", "Web Hosting"],tools:[["HTML", "Semantic structure \u2014 hero, about, skills, projects and contact sections"], ["CSS", "Netflix-style black and red theme, glowing profile frame, cards and mobile-responsive layout"], ["JavaScript", "Mobile menu, project overview modal and interactive elements"], ["mailto: / tel: Links", "Clicking email opens the mail app; clicking phone opens the dialler"], ["SVG Icons", "GitHub, LinkedIn, LeetCode and Instagram social icons"], ["GitHub Pages", "Free live hosting of the portfolio"]],live:"https://shashibanoth868-dot.github.io/portfolio-website/",github:"https://github.com/shashibanoth868-dot/portfolio-website"},
  gitlab:{title:"Git Remote Lab",desc:"Practising Git version control and remote collaboration: commits, pushing to GitHub, and working with branches.",tech:["Git","GitHub"],features:["Commits and remote push","Branch collaboration practice"],skills:["Git", "Version Control", "Remote Collaboration", "Branching"],tools:[["Git", "Commits, branches and tracking file changes"], ["GitHub Remotes", "Pushing local work to a remote repository and pulling updates"], ["Branches", "Practising separate lines of work for collaboration"]],live:"",github:"https://github.com/shashibanoth868-dot/GitRemoteLab"},
};
const modal=document.getElementById("projectModal");
function openProject(key){
  const p=PROJECTS[key]; if(!p) return;
  document.getElementById("modalTitle").textContent=p.title;
  document.getElementById("modalDesc").textContent=p.desc;
  document.getElementById("modalSkills").innerHTML=(p.skills||p.tech).map(t=>`<li>${t}</li>`).join("");
  document.getElementById("modalTools").innerHTML=(p.tools||[]).map(([name,purpose])=>`<div class="tool-row"><strong>${name}</strong><span>${purpose}</span></div>`).join("");
  document.getElementById("modalFeatures").innerHTML=p.features.map(f=>`<li>${f}</li>`).join("");
  document.getElementById("modalLinks").innerHTML=
    (p.live?`<a class="btn" href="${p.live}" target="_blank" rel="noopener">Live Demo →</a>`:"")+
    `<a class="btn btn-outline" href="${p.github}" target="_blank" rel="noopener">GitHub →</a>`;
  modal.hidden=false; document.body.classList.add("modal-open");
  const box=modal.querySelector(".modal"); if(box)box.scrollTop=0;
  document.getElementById("modalClose").focus();
}
function closeProject(){modal.hidden=true;document.body.classList.remove("modal-open");}
// One delegated handler: the explicit "View Overview" button on every card
// opens the modal; tapping anywhere else on the card does too. GitHub links
// keep their normal behaviour.
document.addEventListener("click",e=>{
  const btn=e.target.closest("[data-overview]");
  if(btn){e.preventDefault();e.stopPropagation();openProject(btn.dataset.overview);return;}
  if(e.target.closest("a"))return;
  const card=e.target.closest("[data-project]");
  if(card)openProject(card.dataset.project);
});
document.getElementById("modalClose").addEventListener("click",closeProject);
modal.addEventListener("click",e=>{if(e.target===modal)closeProject();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeProject();});

// ===== Animations (netflix3) =====
(function(){
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js-anim");

  // Scroll progress bar
  const bar = document.createElement("div");
  bar.id = "scrollProgress";
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Hero heading: letter-by-letter reveal (text unchanged)
  const h1 = document.querySelector(".hero h1");
  if (h1 && !reduced) {
    const text = h1.textContent;
    h1.setAttribute("aria-label", text);
    h1.innerHTML = [...text].map((ch, i) =>
      ch === " " ? " " : `<span class="letter" style="--i:${i}" aria-hidden="true">${ch}</span>`
    ).join("");
  }

  // Eyebrow typing effect (same text, typed out)
  const eyebrow = document.querySelector(".eyebrow");
  if (eyebrow && !reduced) {
    const full = eyebrow.textContent;
    eyebrow.textContent = "";
    eyebrow.classList.add("typing");
    let i = 0;
    const type = () => {
      eyebrow.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(type, 70);
      else setTimeout(() => eyebrow.classList.remove("typing"), 1600);
    };
    setTimeout(type, 350);
  }

  // Scroll reveal on sections, headings, cards, skill pills
  const groups = [
    [".section h2", "reveal-left"],
    [".about-layout > p, .projects-hint", "reveal"],
    [".about-photo", "reveal-zoom"],
    [".skill-group, .projects .card, .contact-card", "reveal"],
  ];
  const targets = [];
  groups.forEach(([sel, cls]) => {
    document.querySelectorAll(sel).forEach((el, idx) => {
      el.classList.add("reveal", cls);
      el.style.setProperty("--d", (idx % 6) * 90 + "ms");
      targets.push(el);
    });
  });
  // Skill pills pop in one by one inside each group
  document.querySelectorAll(".skill-group .skills li").forEach((li, idx) => {
    li.classList.add("reveal", "reveal-zoom");
    li.style.setProperty("--d", (idx % 10) * 60 + "ms");
    targets.push(li);
  });

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(el => io.observe(el));
})();
