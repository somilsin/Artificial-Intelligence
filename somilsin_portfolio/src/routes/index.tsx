import Optics from "../components/Optics";
import { createFileRoute } from "@tanstack/react-router";
import { createElement, useEffect, useState } from "react";
import { registerDigits } from "../components/digits.js";
import ParticleHead from "@/components/fx/ParticleHead";
import SourcesPanel from "@/components/SourcesPanel";
import InsideAIShowcase from "@/components/InsideAIShowcase";
import CreatorShowcase from "@/components/CreatorShowcase";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Somil Singh · Main Portfolio" },
      {
        name: "description",
        content:
          "Somil Singh's main portfolio for AI engineering, computer vision research, Inside AI and YoursTrulyHQ visual stories. Explore the work, articles and creator portfolio.",
      },
      { property: "og:title", content: "Somil Singh · Main Portfolio" },
      {
        property: "og:description",
        content:
          "AI engineering at Oracle, cancer detection research at Strand Life Sciences and earlier 3D perception research at IISc. Founder of Inside AI and coauthor of computer vision research in IJISRT.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:image", content: "https://somilsin.github.io/Artificial-Intelligence/portfolio/media/main-portfolio-featured.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const NAV = [
  {id:"experience",label:"Résumé"},
  {id:"work",label:"Projects"},
  {id:"vae-study",label:"VAE"},
  {id:"stack",label:"Skills"},
  {id:"credentials",label:"Education"},
  {id:"sources",label:"Sources"},
  {id:"inside-ai",label:"Inside AI"},
  {id:"creator",label:"Creator"},
  {id:"contact",label:"Contact"},
];

const METRICS = [
  {
    "value": "07",
    "label": "published LinkedIn lessons"
  },
  {
    "value": "04",
    "label": "GitHub categories for AI, ML, vision and learning"
  },
  {
    "value": "01",
    "label": "coauthored computer vision paper in IJISRT"
  },
  {
    "value": "6:57",
    "label": "public VAE video explainer"
  }
];

const EXPERIENCE = [
  {
    "role": "Founder and Creator",
    "name": "Inside AI",
    "tag": "October 2026 to present",
    "points": [
      "Building Inside AI, an open source learning hub for foundational AI and deep learning. I share research notes, diagrams, code, model explainers and world AI updates.",
      "I published five articles on VAE, VQ VAE and GANs on LinkedIn and followed them with two notes on physics based LLMs. I also develop educational videos and explore GTM, brand growth and marketing through Inside AI."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Machine Learning Researcher",
    "name": "Strand Life Sciences",
    "tag": "Research experience · Previously documented",
    "points": [
      "Researched deep learning methods and built predictive pipelines for early cancer detection using clinical blood data, with a focus on limited samples and data bias.",
      "Developed a variational autoencoder (VAE) to debias tabular cancer data, outperforming the previous model for early detection across 10 cancer types."
    ],
    "link": {
      "label": "View my research experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Full Stack AI Engineer",
    "name": "Oracle · Primavera Cloud",
    "tag": "August 2025 to present",
    "points": [
      "Specialise in agentic AI and LLM orchestration, leading adoption of agentic tools across Oracle Primavera Cloud.",
      "Engineered compositional SQL mapping for Text to SQL RAG agents, consolidating complex routing into a relational table and accelerating fetch queries by 75%.",
      "Automated code generation, test verification and GitLab and SmartBear reviews through Cline, Kilo Code and Codex, with $1.1M in projected savings.",
      "Built a multi agent LLM ecosystem across MCP, PL/SQL, Jira and the codebase to triage 150 to 200 bugs per week. Reduced resolution time from 45 minutes to 2 minutes and saved more than 120 engineering hours monthly.",
      "Built RAG pipelines processing more than 500 RFP documents daily over a knowledge base of more than 100,000 vectors using LangChain and Oracle Vector 23ai. Achieved retrieval latency under 1.5 seconds and improved throughput by 35%.",
      "Led a proof of concept for an agentic low code framework through Oracle Integration Cloud and coordinated team upskilling with organisation directors."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Associate Software Engineer",
    "name": "Oracle · Primavera Cloud",
    "tag": "July 2024 to July 2025",
    "points": [
      "Owned design and development of more than 30 React frontend features with Java and Spring backends, improving workflow responsiveness by 28%.",
      "Learned the React and Redux ecosystem within 72 hours to deliver a schedule interface for stakeholders and was selected for the organisation wide AI and SDLC overhaul.",
      "Resolved more than 25 priority performance and architecture issues and delivered more than 2,500 lines of production code with CI/CD ownership.",
      "Owned the Code Smells epic to reduce automation debt and maintained a zero defect record after fixes across AI augmented deployments."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Project Intern",
    "name": "Oracle",
    "tag": "January 2024 to June 2024 · Internship",
    "points": [
      "Developed experience in Java and full stack software development before moving into a core engineering role at Oracle."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Founder",
    "name": "Stealth AI Startup",
    "tag": "July 2026 to September 2026 · Paused",
    "points": [
      "Explored an early AI startup idea. The initiative is paused while I focus on research and learn from startup founders."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Founder",
    "name": "BehaviorAI (v1)",
    "tag": "June 2026 · Part time",
    "points": [
      "Built a working AI product for an enterprise behaviour change challenge covering 10,000 employees in a two hour sprint using Claude.",
      "Selected as one of five Star Builders from more than 1,000 applicants at the Softway LoveXAI Hackathon.",
      "Presented the product design, ethics and commercial case to Softway leadership, securing possible corporate interest in an enterprise rollout."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "AI Research Assistant",
    "name": "Indian Institute of Science (IISc) Bangalore",
    "tag": "July 2023 to December 2023 · Internship",
    "points": [
      "Researched Neural Radiance Fields and plenoptic functions for 7D scene representations and human pose estimation. Improved reconstruction fidelity by 25% on benchmarks across Blender, LLFF and DTU.",
      "Integrated SfM and SLAM camera calibration with differentiable ray tracing for 3D scene reconstruction, maintaining real time inference at 12 fps.",
      "Used Gaussian splatting, supersampling and custom BVH acceleration structures to reduce mean joint position error by 18% on out of distribution datasets.",
      "Built a volumetric rendering and lightfield modelling pipeline in PyTorch on Ubuntu spanning more than 1,000 lines of code."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Computer Vision Research Intern",
    "name": "Samsung R&D Institute India",
    "tag": "May 2023 to October 2023 · Internship",
    "points": [
      "Led a team of four to build a deep neural network pipeline for video frame interpolation and smoother slow motion playback.",
      "Benchmarked on Vimeo90K, improving PSNR and SSIM over DAIN and SepConv by 8.5% with CUDA optimised inference.",
      "Coordinated task delegation and communication with the company as the student team representative."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "Data Science Intern",
    "name": "Solar Secure Solutions",
    "tag": "January 2023 to March 2023 · Internship",
    "points": [
      "Built regression and classification models in Python, improving predictive accuracy by 20% and reducing manual preprocessing effort by 30%.",
      "Developed data cleaning, feature engineering and visualisation pipelines with Pandas, NumPy, scikit learn and Matplotlib."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  },
  {
    "role": "AI Research Intern",
    "name": "Wipro PARI",
    "tag": "November 2022 to March 2023 · Internship",
    "points": [
      "Trained a customised Single Shot Detector on the WIRIN dataset for autonomous driving, achieving 55 to 75% mAP on real world traffic data.",
      "Integrated Feature Pyramid Networks for multi scale feature fusion to improve detection of small and overlapping objects in dense traffic frames."
    ],
    "link": {
      "label": "View my LinkedIn experience ↗",
      "href": "https://www.linkedin.com/in/somil-singh/details/experience/"
    }
  }
];

type WorkItem = {
  n: string;
  title: string;
  meta: string;
  body: string;
  href: string;
  hrefLabel: string;
  secondary?: { href: string; label: string };
};

const WORK: WorkItem[] = [
  {
    "n": "01",
    "title": "Object Detection, Classification & Tracking of Everyday Common Objects",
    "meta": "Published · IJISRT Vol. 8 Issue 8, Aug 2023",
    "body": "Coauthored a paper on YOLOv4 object detection and video processing with TensorFlow and OpenCV. The implementation includes class filtering, object counting and periodic cropping. The paper reports variable detection performance and identifies occlusion handling as a limitation.",
    "href": "https://doi.org/10.5281/zenodo.8330641",
    "hrefLabel": "doi.org/10.5281/zenodo.8330641 ↗",
    "secondary": {
      "href": "https://github.com/somilsin/Computer-Vision/tree/main/Object-Tracking-with-Boundary-edge-detection-using-yolov4",
      "label": "Explore the YOLOv4 project on GitHub ↗"
    }
  },
  {
    "n": "02",
    "title": "Deep Learning and Computer Vision Experiments",
    "meta": "Course adaptations and original experiments · Python and TensorFlow",
    "body": "I adapted MIT Introduction to Deep Learning exercises to study digit classification and face classification with adaptive sampling. My recorded runs include 97.38% test accuracy for digit classification and 99.76% accuracy on sampled training data in a separate CNN run. I also maintain a NumPy and SciPy neural network engine with explicit gradients and finite difference checks. I retain the course credit and distinguish training measurements from independent evaluation.",
    "href": "https://github.com/somilsin/Machine-Learning/tree/main/Deep-Learning_Computer-Vision",
    "hrefLabel": "Explore deep learning and vision on GitHub ↗"
  },
  {
    "n": "03",
    "title": "Transformers and Large Language Models Experiments",
    "meta": "Sequence modelling · LSTM and LoRA experiments",
    "body": "I explore character level music generation with an RNN/LSTM and language model adaptation with LoRA. The latest READMEs include generated text and audio, execution notes and clearly labelled reduced runs, including a 600 step music experiment and a 20 step LFM2 350M adaptation.",
    "href": "https://github.com/somilsin/Machine-Learning/tree/main/Transformers_Large-Language-Models",
    "hrefLabel": "Explore transformers and language models on GitHub ↗"
  },
  {
    "n": "04",
    "title": "BehaviorAI",
    "meta": "Top 5 winner · Softway LoveXAI Hackathon 2026",
    "body": "I built BehaviorAI at the Softway LoveXAI Hackathon and was selected as one of five winners. An Evidence Analyst and a Coaching Design Strategist use employee evidence to produce a behaviour change plan. I built the interface with HTML, CSS and JavaScript and connected the two agents to the Claude API. The project includes example evidence and a live browser demo.",
    "href": "https://github.com/somilsin/Artificial-Intelligence/tree/main/behaviorai-lovexai",
    "hrefLabel": "Explore BehaviorAI on GitHub ↗",
    "secondary": {
      "href": "https://somilsin.github.io/Artificial-Intelligence/behaviorai-lovexai/",
      "label": "Explore the live demo ↗"
    }
  },
  {
    "n": "05",
    "title": "Indian ANPR",
    "meta": "OCR · MySQL · Twilio",
    "body": "Automatic number plate recognition for Indian vehicles · plate extraction with pytesseract, owner, model and registration validity checks against a MySQL database and Twilio SMS alerts for expired or invalid registrations.",
    "href": "https://github.com/somilsin/Computer-Vision/tree/main/Indian-ANPR",
    "hrefLabel": "Explore Indian ANPR on GitHub ↗"
  },
  {
    "n": "06",
    "title": "Object Detection using SSD",
    "meta": "COCO class labels · Image inference notebook",
    "body": "An image inference notebook for exploring Single Shot Detector object detection, with example images, model configuration and a TensorFlow graph conversion helper. This is part of my computer vision learning and autonomous driving research background.",
    "href": "https://github.com/somilsin/Computer-Vision/tree/main/Object-Detection-using-SSD",
    "hrefLabel": "Explore SSD on GitHub ↗"
  },
  {
    "n": "07",
    "title": "Learning Archive",
    "meta": "Jupyter · self directed",
    "body": "A curated archive of practice projects and academic explorations · continuous experimentation across programming and computer science.",
    "href": "https://github.com/somilsin/Learning-Archive",
    "hrefLabel": "Explore the learning archive on GitHub ↗"
  },
  {
    "n": "08",
    "title": "Inside AI",
    "meta": "Public AI learning and research · October 2026",
    "body": "My public learning initiative. I cover VAE, VQ VAE, GANs and physics based LLMs through diagrams, maths, runnable code and recorded outputs. Sourced world AI updates and a public VAE video explainer extend the written notes.",
    "href": "https://somilsin.github.io/Artificial-Intelligence/Inside-AI/",
    "hrefLabel": "Visit Inside AI ↗",
    "secondary": {
      "href": "https://www.linkedin.com/newsletters/7511777490416250880/",
      "label": "Inside AI newsletter ↗"
    }
  },
  {
    "n": "09",
    "title": "TensorTonic Machine Learning Solutions",
    "meta": "May 2026 to present · Probability and linear algebra",
    "body": "I practise core machine learning mathematics through small Python implementations of dot products, cosine similarity, matrix transpose, expected value, Bernoulli probability and sample statistics. I keep each problem statement beside its implementation with source credit.",
    "href": "https://github.com/somilsin/Machine-Learning/tree/main/TensorTonic-Solutions",
    "hrefLabel": "Explore TensorTonic solutions on GitHub ↗"
  },
  {
    "n": "10",
    "title": "Cybersecurity Reconnaissance Tools",
    "meta": "May 2023 to August 2023 · Networking and security practice",
    "body": "I explored remote operating system discovery and open port detection through a Python reconnaissance toolkit with a SQLite port mapping database. I keep it in my Learning Archive as a record of my networking and security practice.",
    "href": "https://github.com/somilsin/Learning-Archive/tree/main/Cybersecurity-Reconnaissance-Tools",
    "hrefLabel": "Explore reconnaissance tools on GitHub ↗"
  },
  {
    "n": "11",
    "title": "Ivy | Framework Codebase Study",
    "meta": "January 2021 to December 2021 · Codebase study",
    "body": "I studied the Ivy codebase to understand framework interoperability and API design. This is a study of an existing open source project and I retain the original attribution and licence.",
    "href": "https://github.com/somilsin/Learning-Archive/tree/main/ivy",
    "hrefLabel": "Explore the Ivy codebase study on GitHub ↗"
  }
];

const STACK = [
  {
    "n": "01",
    "title": "3D Perception & Robotics",
    "body": "Neural Radiance Fields, Gaussian splatting, SLAM/SfM, camera calibration, differentiable ray tracing, volumetric rendering, BVH acceleration."
  },
  {
    "n": "02",
    "title": "Vision & Multimodal Models",
    "body": "CNNs, Vision Transformers (ViT), Vision Language Models, Vision Language Action models, diffusion models, world models (JEPA)."
  },
  {
    "n": "03",
    "title": "Agent & LLM Infrastructure",
    "body": "Multi agent orchestration over MCP, agent evals and harnesses, fine tuning, pre/post training, RAG, LangChain, LlamaIndex, Vector 23ai."
  },
  {
    "n": "04",
    "title": "Systems & AIOps",
    "body": "Python, Java, JavaScript, C, MATLAB · PyTorch, TensorFlow, HuggingFace, CUDA · Spring, Hibernate, Docker, Redis, CI/CD, quantisation and inference optimisation."
  }
];

const CREDENTIALS = [
  {
    "title": "Bachelor of Engineering, Computer Science",
    "meta": "RV College of Engineering · First Class with Distinction · Scholaro GPA 3.74/4.0"
  },
  {
    "title": "High School Diploma · 96.8%",
    "meta": "National Public School, Indiranagar · CBSE 10th boards"
  },
  {
    "title": "National Talent Search Examination (NTSE) Scholar | Top 800 All India Rank",
    "meta": "National Talent Search Examination"
  },
  {
    "title": "Winner · Softway LoveXAI Hackathon 2026",
    "meta": "Solo entry · BehaviorAI"
  },
  {
    "title": "Published author · IJISRT 2023",
    "meta": "Object Detection, Classification and Tracking of Everyday Common Objects"
  },
  {
    "title": "Best All Rounder Student Award (2015, 2016)",
    "meta": "Campion School, Mumbai · 2015 and 2016"
  },
  {
    "title": "FIDE Rated Chess Player | 8th Place, Maharashtra State Championship",
    "meta": "Maharashtra State Championship · More than 25 chess accolades"
  },
  {
    "title": "MaRRS Spelling Bee | State Level Finalist",
    "meta": "Qualified for the final round"
  },
  {
    "title": "District Level Badminton | 4th Place, Mumbai DSO Competition",
    "meta": "Mumbai DSO competition · Campion School"
  },
  {
    "title": "Sports and Co Curricular Distinctions",
    "meta": "State level football and basketball · District level cricket, tennis and athletics"
  },
  {
    "title": "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    "meta": "Oracle · Issued April 2025"
  },
  {
    "title": "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    "meta": "Oracle · Issued March 2025 · Expires March 2027"
  },
  {
    "title": "GRE · 335/340",
    "meta": "December 2025 · Quantitative 166 · Verbal 169"
  },
  {
    "title": "TOEFL iBT · 116/120",
    "meta": "August 2025 · C2 level proficiency"
  },
  {
    "title": "Team Antariksh · Core Electronics Engineer",
    "meta": "March 2022 to November 2022 · RVSAT1 payload circuitry"
  },
  {
    "title": "National Service Scheme · Design Team Member",
    "meta": "November 2022 to June 2024 · Innovation with a purpose"
  }
];

function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    const ids = ["top", ...NAV.map((n) => n.id)];
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (reduce) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    // Auto-stagger reveals grouped by their nearest <section>, so each act
    // plays its heading → paragraph → cards in the same smooth cadence.
    const groups = new Map<Element, HTMLElement[]>();
    els.forEach((el) => {
      const key = el.closest("section, header, footer") ?? document.body;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(el);
    });
    groups.forEach((list) => {
      list.forEach((el, i) => {
        if (el.dataset.revealDelay === undefined) {
          el.dataset.revealDelay = String(i * 110);
        }
      });
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const delay = Number(el.dataset.revealDelay || 0);
            window.setTimeout(() => el.classList.add("is-visible"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  const [portrait,setPortrait]=useState(false);
  const [roles,setRoles]=useState(false);
  const [projects,setProjects]=useState(false);
  const featured=["Oracle · Primavera Cloud","Indian Institute of Science (IISc) Bangalore","Strand Life Sciences"];
  const first=featured.map(company=>EXPERIENCE.find(c=>c.name===company)!);
  const resume=[...first,...EXPERIENCE.filter(c=>!first.includes(c))];
  useEffect(() => { registerDigits() }, []);
  const active = useActiveSection();
  useReveal();

  return (
    <div id="top" className="page-in relative min-h-screen text-[color:var(--color-foreground)]">
<header className="ss-top">
        <div className="ss-head">
          <a href="#top" aria-label="Somil Singh home" className="ss-word">
            <svg viewBox="0 0 40 40" width="38" height="38" fill="none" aria-hidden="true">
              <path d="M4 11 20 3l16 8-16 8zM4 20l16 8 16-8M4 29l16 8 16-8" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
            </svg>
            <span>Somil Singh</span>
          </a>
          <nav aria-label="Résumé sections" className="ss-links">
            {NAV.filter(n => !['top','creator','vae-study','sources'].includes(n.id)).map(n=><a key={n.id} href={n.id==='inside-ai'?'../Inside-AI/':'#'+n.id} aria-current={active===n.id?'location':undefined}>{n.label}</a>)}
          </nav>
          <nav aria-label="Switch portfolios" className="ss-switch">
            <a href="#top" aria-current="page">Portfolio</a>
            <a href="../my-creator-portfolio/">Creator <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
      <main>
      <section className="ss-front" aria-label="Profile">
        <div className="ss-horizon" aria-hidden="true" />
        {portrait && <div className="ss-portrait"><ParticleHead /></div>}
        <div className="ss-hero">
          <div className="ss-lead">
            <div className="ss-kicker"><i></i> AI ENGINEER &nbsp; / &nbsp; BENGALURU, INDIA</div>
            <h1>Somil <em>Singh<span>.</span></em></h1>
            <p className="ss-summary">I build AI systems at Oracle. My research has taken me from 3D reconstruction at IISc to early cancer detection at Strand Life Sciences.</p>
            <div className="ss-actions">
              <a className="ss-primary" href="#experience">View résumé <span aria-hidden="true">↓</span></a>
              <a href="#work">Projects <span aria-hidden="true">↘</span></a>
            </div>
            <nav className="ss-social" aria-label="My profiles">
              <a href="https://github.com/somilsin" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/somil-singh/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:thesomilsinghofficial@gmail.com">Email ↗</a>
              <a className="ss-ai" href="../Inside-AI/">Inside AI ↗</a>
            </nav>
          </div>
          <div className="ss-side">
            <div className="ss-toolbar">
              <div><span className="ss-pin" />{portrait?'Particle portrait':'Interactive models'}</div>
              <button onClick={()=>setPortrait(!portrait)}>{portrait?'Show 3D lens':'View portrait'} ↗</button>
            </div>
            {!portrait ? <Optics/> : <div className="ss-alt"><span>Move your pointer across the portrait</span></div>}
          </div>
        </div>
      </section>
      <nav className="ss-info" aria-label="Areas of work">
        <div>
          <a href="#oracle"><small>01 &nbsp; / &nbsp; ENGINEERING</small><strong>Oracle</strong><span>Agentic AI and infrastructure ↗</span></a>
          <a href="#iisc"><small>02 &nbsp; / &nbsp; VISION</small><strong>IISc Bangalore</strong><span>NeRF and 3D perception ↗</span></a>
          <a href="#strand"><small>03 &nbsp; / &nbsp; RESEARCH</small><strong>Strand Life Sciences</strong><span>Machine learning in healthcare ↗</span></a>
        </div>
      </nav>



      {/* EXPERIENCE */}
      <section id="experience" className="relative px-6 py-24 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="reveal serif-display max-w-4xl text-4xl leading-[1.02] md:text-6xl lg:text-7xl">
            Experience <em>and research.</em>
          </h2>
          <p className="reveal prose-editorial mt-6 max-w-xl" data-reveal-delay="100">
            Explore my engineering roles and research internships. For the code and published work, see <a className="underline" href="#work">my projects</a>.
          </p>

          <div id="roles" className={"mt-12 space-y-14 "+(roles?"":"ss-collapsed")}>
            {resume.map((c,i) => (
              <article
                key={c.name+c.role+i} id={["oracle","iisc","strand"][i]}
                className="reveal grid gap-8 border-t border-[color:var(--color-border)] pt-10 md:grid-cols-12"
              >
                <div className="md:col-span-3">
                  <p className="eyebrow text-[color:var(--color-foreground)]/60">{c.role}</p>
                  <p className="eyebrow mt-3 text-[color:var(--color-primary)]">{c.tag}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="serif-display text-3xl md:text-4xl">{c.name}</h3>
                  <ul className="mt-5 max-w-3xl space-y-3">
                    {c.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 border-l border-[color:var(--color-border)] pl-5 text-[15px] leading-relaxed text-[color:var(--color-foreground)]/80"
                      >
                        <span aria-hidden="true" className="text-[color:var(--color-primary)]">→</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={c.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block eyebrow text-[color:var(--color-primary)] transition-opacity hover:opacity-70"
                  >
                    {c.link.label}
                  </a>
                </div>
              </article>
            ))}
          </div> 
          <button type="button" className="ss-more" aria-controls="roles" aria-expanded={roles} onClick={()=>setRoles(!roles)}>{roles?"Show fewer roles ↑":"Show all "+resume.length+" roles ↓"}</button>
        </div>
      </section>

      <SectionDivider numeral="II" kicker="Shipped and published" index="02" />

      {/* WORK */}
      <section id="work" className="relative px-6 py-24 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="reveal serif-display max-w-4xl text-4xl leading-[1.02] md:text-6xl lg:text-7xl">
            Selected <em>projects.</em>
          </h2>
          <p className="reveal prose-editorial mt-6 max-w-xl" data-reveal-delay="100">
            One coauthored publication and four organised GitHub categories. Explore the code,
            study notes and recorded experiments behind the work.
          </p>

          <div id="projects" className={"mt-12 space-y-0 "+(projects?"":"ss-collapsed")}>
            {WORK.map((p) => (
              <article
                key={p.n}
                className="reveal grid gap-8 border-t border-[color:var(--color-border)] py-10 md:grid-cols-12"
              >
                <div className="md:col-span-2">
                  <span className="serif-display text-5xl text-[color:var(--color-primary)]">
                    {p.n}
                  </span>
                </div>
                <div className="md:col-span-7">
                  <h3 className="serif-display text-2xl md:text-3xl">{p.title}</h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[color:var(--color-foreground)]/80">
                    {p.body}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <p className="eyebrow text-[color:var(--color-foreground)]/60">{p.meta}</p>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block break-all eyebrow text-[color:var(--color-primary)] transition-opacity hover:opacity-70"
                  >
                    {p.hrefLabel}
                  </a>
                  {p.secondary && (
                    <a
                      href={p.secondary.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 block break-all eyebrow text-[color:var(--color-primary)] transition-opacity hover:opacity-70"
                    >
                      {p.secondary.label}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div> 
          <button type="button" className="ss-more" aria-controls="projects" aria-expanded={projects} onClick={()=>setProjects(!projects)}>{projects?"Show fewer projects ↑":"Show all "+WORK.length+" projects ↓"}</button>
        </div>
      </section>

      <section id="vae-study" aria-label="Explore a variational autoencoder" className="mx-auto max-w-[1400px] px-6 pt-20 md:px-12">
        {createElement("study-digits", { poster: import.meta.env.BASE_URL + "digits.webp" })}
      </section>

      <SectionDivider numeral="III" kicker="What I build with" index="03" />

      {/* STACK */}
      <section id="stack" className="relative px-6 py-24 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="reveal serif-display max-w-4xl text-4xl leading-[1.02] md:text-6xl lg:text-7xl">
            The <em className="text-[color:var(--color-primary)]">stack</em>.
          </h2>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {STACK.map((p, i) => (
              <div
                key={p.n}
                className="reveal border-t border-[color:var(--color-border)] pt-8"
                data-reveal-delay={i * 80}
              >
                <span className="serif-display text-5xl text-[color:var(--color-primary)]">
                  {p.n}
                </span>
                <h3 className="serif-display mt-6 text-2xl">{p.title}</h3>
                <p className="prose-editorial mt-4">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider numeral="IV" kicker="Education & recognition" index="04" />

      {/* CREDENTIALS */}
      <section id="credentials" className="relative px-6 py-24 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="reveal serif-display max-w-4xl text-4xl leading-[1.02] md:text-6xl lg:text-7xl">
            On <em className="text-[color:var(--color-primary)]">record</em>.
          </h2>

          <div className="mt-16 divide-y divide-[color:var(--color-border)]">
            {CREDENTIALS.map((c) => (
              <div
                key={c.title}
                className="reveal flex flex-wrap items-baseline justify-between gap-4 py-7"
              >
                <h3 className="serif-display text-2xl md:text-3xl">{c.title}</h3>
                <p className="eyebrow text-[color:var(--color-foreground)]/60">{c.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider numeral="V" kicker="Receipts" index="05" />

      {/* SOURCES */}
      <section id="sources" className="relative px-6 py-24 md:px-12">
        <SourcesPanel />
      </section>

      {/* METRICS */}
      <section className="relative px-6 pt-24 md:px-12">
        <div className="mx-auto grid max-w-[1400px] gap-8 border-t border-[color:var(--color-border)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m, i) => (
            <div key={m.value} className="reveal" data-reveal-delay={i * 90}>
              <p className="serif-display text-4xl text-[color:var(--color-primary)] md:text-5xl">
                {m.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-foreground)]/70">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <InsideAIShowcase />
      <CreatorShowcase />

      <SectionDivider numeral="VI" kicker="Let's talk" index="06" />

      {/* CONTACT */}
      <section id="contact" className="relative px-6 py-32 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="reveal serif-display max-w-4xl text-4xl leading-[1.02] md:text-6xl lg:text-7xl">
            Open to <em className="text-[color:var(--color-primary)]">computer vision, robotics</em>{" "}
            and AI engineering roles.
          </h2>
          <p className="reveal prose-editorial mt-6 max-w-xl" data-reveal-delay="100">
            Interested in visual intelligence, robotics and AI infrastructure? I am also open to
            educational collaborations through Inside AI and creative collaborations through YoursTrulyHQ. Send me a note.
          </p>

          <div className="reveal mt-12 flex flex-col gap-3 sm:max-w-md" data-reveal-delay="200">
            <a
              href="mailto:thesomilsinghofficial@gmail.com"
              className="inline-flex items-center justify-center rounded-sm bg-[color:var(--color-primary)] px-6 py-4 eyebrow text-[color:var(--color-primary-foreground)] transition-opacity hover:opacity-90"
            >
              Email · thesomilsinghofficial@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/somil-singh/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-[color:var(--color-foreground)]/40 px-6 py-4 eyebrow transition-all hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)]"
            >
              Message on LinkedIn
            </a>
            <a
              href="https://github.com/somilsin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-[color:var(--color-foreground)]/40 px-6 py-4 eyebrow transition-all hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)]"
            >
              github.com/somilsin
            </a>
          </div>
        </div>
      </section>

      </main>
      <footer className="border-t border-[color:var(--color-border)] px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-[color:var(--color-foreground)]/60">
            SOMIL SINGH · {new Date().getFullYear()}
          </p>
          <p className="eyebrow text-[color:var(--color-foreground)]/60">
            AI &amp; Computer Vision Engineer
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionDivider({
  numeral,
  kicker,
  index,
}: {
  numeral: string;
  kicker: string;
  index: string;
}) {
  return (
    <div className="px-6 pt-24 md:px-12">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between border-t border-[color:var(--color-border)] pt-6">
        <p className="serif-display italic text-lg text-[color:var(--color-foreground)]/60">
          {numeral}
        </p>
        <p className="eyebrow text-[color:var(--color-foreground)]/60">
          <span className="serif-display text-base not-italic tracking-normal text-[color:var(--color-foreground)]">
            SOMIL
          </span>{" "}
          <span className="mx-3">{kicker}</span>
          <span className="text-[color:var(--color-primary)]">✶ {index}</span>
        </p>
      </div>
    </div>
  );
}
