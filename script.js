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
  weathermind:{title:"WeatherMind AI",desc:"Premium futuristic AI-powered weather forecasting web app with a dark navy glassmorphism dashboard, live weather for your exact current location, and smart assistants for daily life, travel, farming and health.",tech:["HTML","CSS","JavaScript","Weather API","Geolocation","PWA"],features:["Exact current location auto-detect with area name","AI rain prediction for next 15/30/60/120 minutes","Smart alerts: heavy rain, thunderstorm, heatwave, wind, flood risk","Hourly + 14-day forecast, last 7 days history, air quality (AQI)","Weather maps, saved locations, travel planner","Farming assistant and health & pollution assistant","Installable PWA, responsive for iPhone, Android and laptop"],live:"https://shashibanoth868-dot.github.io/weather-app/",github:"https://github.com/shashibanoth868-dot/weather-app"},
  bus:{title:"Bus Booking",desc:"Full bus booking project with a Node.js + Express backend REST API and a neat RedBus-style frontend website with 36 buses across 20 cities.",tech:["Node.js","Express","JavaScript","HTML","CSS","REST API"],features:["Search buses by route and date","Seat selection with clean seat map","Booking, My Bookings and cancel","Backend: auth, double-booking protection, hashed passwords","Frontend works standalone in Chrome, bookings saved locally"],live:"https://shashibanoth868-dot.github.io/bus-booking/frontend/",github:"https://github.com/shashibanoth868-dot/bus-booking"},
  grains:{title:"Grains Detection App",desc:"Web/PWA app that identifies grains (rice, wheat, maize, millet) from a photo using colour and texture features, running fully in the browser.",tech:["JavaScript","Python","Pillow","NumPy","PWA"],features:["Upload or capture a grain photo with camera","Prediction with confidence and 4-class bars","Photo never leaves the device","Installable mobile app (PWA), works offline","Python version with train/predict CLI"],live:"https://shashibanoth868-dot.github.io/grains-detection-app/",github:"https://github.com/shashibanoth868-dot/grains-detection-app"},
  chatbot:{title:"AI Chatbot with RAG",desc:"Python chatbot using Retrieval-Augmented Generation — it retrieves relevant chunks from a knowledge base with TF-IDF and answers from them, with optional LLM-generated answers.",tech:["Python","TF-IDF","RAG","LLM (optional)"],features:["Knowledge base chunking and retrieval","Extractive answers grounded in the data","Optional LLM mode with API key","Honestly declines questions outside the knowledge base"],live:"",github:"https://github.com/shashibanoth868-dot/ai-chatbot-rag"},
  portfolio:{title:"Portfolio Website",desc:"My personal developer portfolio — profile, skills, projects with overviews, and contact cards, in a premium dark navy, cyan and purple theme.",tech:["HTML","CSS","JavaScript","GitHub Pages"],features:["Profile photo with glowing frame","Clickable email, phone and social links","Project overview modal for every project","Fully responsive for mobile and laptop"],live:"https://shashibanoth868-dot.github.io/portfolio-website/",github:"https://github.com/shashibanoth868-dot/portfolio-website"},
  department:{title:"Department Website",desc:"Simple static web page for a Department of Computer Science, made with HTML as part of Git lab tasks.",tech:["HTML"],features:["Static department page","Git lab practice"],live:"",github:"https://github.com/shashibanoth868-dot/DepartmentWebsite"},
  gitlab:{title:"Git Remote Lab",desc:"Practising Git version control and remote collaboration: commits, pushing to GitHub, and working with branches.",tech:["Git","GitHub"],features:["Commits and remote push","Branch collaboration practice"],live:"",github:"https://github.com/shashibanoth868-dot/GitRemoteLab"},
  smartwatch:{title:"smart-watch",desc:"My first Git repository, created while learning Git and GitHub.",tech:["Git","GitHub"],features:["First repository","Git basics practice"],live:"",github:"https://github.com/shashibanoth868-dot/smart-watch"}
};
const modal=document.getElementById("projectModal");
function openProject(key){
  const p=PROJECTS[key]; if(!p) return;
  document.getElementById("modalTitle").textContent=p.title;
  document.getElementById("modalDesc").textContent=p.desc;
  document.getElementById("modalTech").innerHTML=p.tech.map(t=>`<li>${t}</li>`).join("");
  document.getElementById("modalFeatures").innerHTML=p.features.map(f=>`<li>${f}</li>`).join("");
  document.getElementById("modalLinks").innerHTML=
    (p.live?`<a class="btn" href="${p.live}" target="_blank" rel="noopener">Live Demo →</a>`:"")+
    `<a class="btn btn-outline" href="${p.github}" target="_blank" rel="noopener">GitHub →</a>`;
  modal.hidden=false; document.body.classList.add("modal-open");
  document.getElementById("modalClose").focus();
}
function closeProject(){modal.hidden=true;document.body.classList.remove("modal-open");}
document.querySelectorAll("[data-project]").forEach(card=>{
  card.addEventListener("click",e=>{if(e.target.closest("a"))return;openProject(card.dataset.project);});
  card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openProject(card.dataset.project);}});
});
document.getElementById("modalClose").addEventListener("click",closeProject);
modal.addEventListener("click",e=>{if(e.target===modal)closeProject();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeProject();});
