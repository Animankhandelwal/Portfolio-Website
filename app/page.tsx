"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  PerspectiveCamera,
  ContactShadows,
  Stars,
  RoundedBox,
  Torus,
  Sparkles as DreiSparkles,
} from "@react-three/drei";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  CarFront,
  GraduationCap,
  FolderKanban,
  Microscope,
  Briefcase,
  Mail,
  MessageSquare,
  Trophy,
  ChevronDown,
  FileText,
  Sparkles,
  Globe,
  Link,
  ArrowUpRight,
  Send,
  Brain,
  Zap,
  CircleDashed,
} from "lucide-react";

const ACCENT = "from-red-600 via-orange-500 to-yellow-400";

const profile = {
  name: "Animan Khandelwal",
  title: "ML Engineer • Researcher • Builder",
  tagline:
    "Machine learning, research, and product thinking — designed with the energy of motorsport and the precision of a well-tuned machine.",
  intro:
    "I build intelligent systems across machine learning, computer vision, multimodal reasoning, and agentic AI. I enjoy turning ambitious ideas into polished systems that feel fast, useful, and memorable.",
  links: {
    email: "animan.khandelwal@gmail.com",
    linkedin: "linkedin.com/in/animankhandelwal",
    github: "github.com/Animankhandelwal",
    portfolio: "animankhandelwal.dev",
  },
};

const papers = [
  {
    title: "From Clusters to Scores: Unsupervised Acne Detection and Severity Assessment with Deep Learning",
    venue: "Conference Publication",
    description:
      "A deep learning and clustering-based framework for acne severity estimation using visual patterns and representation learning.",
    tags: ["Computer Vision", "Healthcare AI", "Research"],
  },
  {
    title: "Water Quality Monitoring and Control in Urban Areas in Real-Time via IoT and Mobile Applications",
    venue: "IEEE Conference Publication",
    description:
      "A practical research project connecting sensing, monitoring, and decision-making for urban environmental systems.",
    tags: ["IoT", "Smart Cities", "Applied AI"],
  },
];

const projects = [
  {
    title: "Single-Image 3D Character Interaction",
    description:
      "Segmentation, depth estimation, and scene reasoning to enable believable character interaction with objects in a single image.",
    tech: ["Segmentation", "Depth Estimation", "Scene Graphs", "Agentic AI"],
  },
  {
    title: "Medical Report Assistant",
    description:
      "A multilingual assistant that reads reports, understands symptoms, and generates structured health-oriented summaries.",
    tech: ["RAG", "LLMs", "PDF Parsing", "Multilingual AI"],
  },
  {
    title: "AI Trip Planner",
    description:
      "A personalized travel planning assistant that creates itinerary logic across stays, routes, and preferences.",
    tech: ["LLM", "Recommendation Systems", "Travel APIs"],
  },
  {
    title: "Tire Life Prediction",
    description:
      "A CNN-based system to identify tire condition and predict useful life from visual inputs.",
    tech: ["CNN", "Computer Vision", "Predictive Modeling"],
  },
];

const experience = [
  {
    title: "Research Project Contributor",
    subtitle: "Interactive vision + agentic systems",
    description:
      "Worked on image understanding pipelines involving segmentation, depth estimation, object relations, and interaction reasoning for dynamic 3D behavior.",
  },
  {
    title: "Deep Learning Intern",
    subtitle: "Computer vision and NLP systems",
    description:
      "Built and improved vision and language workflows, with emphasis on performance, deployment realism, and research-to-product thinking.",
  },
];

const education = [
  {
    title: "Columbia University",
    subtitle: "M.S. in Computer Science",
    description:
      "Advanced academic direction across machine learning, AI systems, and computational research.",
  },
  {
    title: "VIT Vellore",
    subtitle: "B.Tech. in Computer Science and Engineering",
    description:
      "Strong technical foundation in algorithms, AI, software systems, and research-led building.",
  },
];

const activities = [
  "Research writing and conference publications",
  "Kaggle problem solving and ML experimentation",
  "Hackathons and prototype building under pressure",
  "Healthcare-oriented AI product ideas",
  "Cars, racing culture, and immersive experience design",
];

const quickPrompts = [
  "What kind of ML projects has Animan built?",
  "What are his main research interests?",
  "What makes his profile unique?",
  "How would you describe his technical style?",
];

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
}

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function CursorFollower() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.6 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed z-[70] hidden h-6 w-6 rounded-full border border-yellow-300/70 bg-yellow-300/10 mix-blend-screen md:block"
      />
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed z-[69] hidden h-14 w-14 -translate-x-4 -translate-y-4 rounded-full bg-red-500/10 blur-xl md:block"
      />
    </>
  );
}

function TrackLines() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[-10%] top-[18%] h-px w-[55%] rotate-[-8deg] bg-gradient-to-r from-transparent via-red-400/60 to-transparent" />
      <div className="absolute right-[-8%] top-[34%] h-px w-[45%] rotate-[10deg] bg-gradient-to-r from-transparent via-yellow-300/50 to-transparent" />
      <div className="absolute left-[6%] bottom-[18%] h-px w-[60%] rotate-[6deg] bg-gradient-to-r from-transparent via-orange-400/35 to-transparent" />
    </div>
  );
}

function OrbitingElements() {
  return (
    <>
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[22%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg lg:block"
      >
        <div className="flex items-center gap-3 text-sm text-zinc-200">
          <Brain className="h-4 w-4 text-yellow-300" />
          Agentic Intelligence
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 6.1, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[56%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg lg:block"
      >
        <div className="flex items-center gap-3 text-sm text-zinc-200">
          <Zap className="h-4 w-4 text-orange-300" />
          Fast Prototyping
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[16%] right-[18%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg lg:block"
      >
        <div className="flex items-center gap-3 text-sm text-zinc-200">
          <CircleDashed className="h-4 w-4 text-red-300" />
          Research Precision
        </div>
      </motion.div>
    </>
  );
}

function FloatingProps() {
  return (
    <>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.4} position={[-2.6, 1.15, -1.8]}>
        <mesh>
          <torusKnotGeometry args={[0.25, 0.08, 120, 16]} />
          <meshStandardMaterial color="#ffb703" metalness={0.6} roughness={0.28} emissive="#ff8c00" emissiveIntensity={0.16} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.55} position={[2.7, 0.7, -1.4]}>
        <RoundedBox args={[0.55, 0.55, 0.55]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color="#c1121f" metalness={0.55} roughness={0.22} emissive="#7f1d1d" emissiveIntensity={0.12} />
        </RoundedBox>
      </Float>
      <Float speed={0.95} rotationIntensity={0.18} floatIntensity={0.35} position={[0, 1.8, -2.5]}>
        <Torus args={[0.42, 0.04, 16, 100]}>
          <meshStandardMaterial color="#ffd166" metalness={0.65} roughness={0.2} />
        </Torus>
      </Float>
    </>
  );
}

function CarModel({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const group = useRef<any>(null);
  const wheels = useRef<any[]>([]);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += ((mouseX * 0.18 + Math.sin(state.clock.elapsedTime * 0.4) * 0.12) - group.current.rotation.y) * 0.06;
    group.current.rotation.x += ((-mouseY * 0.08) - group.current.rotation.x) * 0.06;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.08;

    wheels.current.forEach((wheel) => {
      if (wheel) wheel.rotation.z -= delta * 5.5;
    });
  });

  return (
    <group ref={group} position={[0, 0.25, 0]}>
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
        <group>
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[3.9, 0.52, 1.7]} />
            <meshStandardMaterial color="#b80f0a" metalness={0.8} roughness={0.24} />
          </mesh>

          <mesh position={[0.15, 0.5, 0]} castShadow>
            <boxGeometry args={[1.9, 0.48, 1.32]} />
            <meshStandardMaterial color="#ff7b00" metalness={0.55} roughness={0.18} />
          </mesh>

          <mesh position={[1.65, 0.04, 0]} rotation={[0, 0, 0.28]} castShadow>
            <boxGeometry args={[0.76, 0.08, 1.78]} />
            <meshStandardMaterial color="#ffd166" metalness={0.45} roughness={0.26} />
          </mesh>

          <mesh position={[-1.82, 0.05, 0]} rotation={[0, 0, -0.08]} castShadow>
            <boxGeometry args={[0.8, 0.12, 1.68]} />
            <meshStandardMaterial color="#1f2937" metalness={0.72} roughness={0.38} />
          </mesh>

          <mesh position={[0.18, 0.61, 0]} castShadow>
            <boxGeometry args={[0.95, 0.16, 1.08]} />
            <meshStandardMaterial color="#190b09" transparent opacity={0.76} roughness={0.1} />
          </mesh>

          {[
            [-1.2, -0.46, 1.0],
            [1.2, -0.46, 1.0],
            [-1.2, -0.46, -1.0],
            [1.2, -0.46, -1.0],
          ].map((position, index) => (
            <group key={index} position={position as [number, number, number]}>
              <mesh ref={(node) => (wheels.current[index] = node)} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.39, 0.39, 0.32, 32]} />
                <meshStandardMaterial color="#101010" metalness={0.45} roughness={0.85} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.18, 0.04, 14, 30]} />
                <meshStandardMaterial color="#ffe29a" metalness={0.68} roughness={0.18} />
              </mesh>
            </group>
          ))}
        </group>
      </Float>
    </group>
  );
}

function HeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 -z-0"
      onMouseMove={(event) => {
        const bounds = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
        const relativeX = (event.clientX - bounds.left) / bounds.width;
        const relativeY = (event.clientY - bounds.top) / bounds.height;
        setMouse({ x: (relativeX - 0.5) * 2, y: (relativeY - 0.5) * 2 });
      }}
    >
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 1.8, 7]} fov={45} />
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 7, 18]} />
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 7, 4]} intensity={2.4} castShadow />
        <pointLight position={[-4, 2, -2]} intensity={1.25} color="#ff6b00" />
        <pointLight position={[4, 2, 1]} intensity={0.9} color="#ffd166" />
        <Stars radius={60} depth={40} count={1800} factor={2.3} saturation={0} fade speed={0.7} />
        <DreiSparkles count={30} scale={[10, 5, 6]} size={2} speed={0.4} opacity={0.55} color="#fca311" />
        <Environment preset="city" />
        <CarModel mouseX={mouse.x} mouseY={mouse.y} />
        <FloatingProps />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.02, 0]} receiveShadow>
          <planeGeometry args={[20, 12]} />
          <meshStandardMaterial color="#0b0b0c" roughness={0.95} metalness={0.05} />
        </mesh>
        <ContactShadows position={[0, -0.98, 0]} opacity={0.55} blur={2.6} scale={12} far={6} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} maxPolarAngle={Math.PI / 2.2} minPolarAngle={Math.PI / 2.8} />
      </Canvas>
    </div>
  );
}

function NavBar() {
  const items = [
    ["Research", "research"],
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["Education", "education"],
    ["Activities", "activities"],
    ["AI Twin", "chat"],
    ["Connect", "connect"],
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/35 px-4 py-3 shadow-2xl backdrop-blur-xl md:px-6">
        <button onClick={() => scrollToSection("home")} className="flex items-center gap-2 text-sm font-semibold text-white">
          <CarFront className="h-5 w-5 text-orange-300" />
          <span>Animan // Full Throttle Portfolio</span>
        </button>

        <div className="hidden items-center gap-2 lg:flex">
          {items.map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="rounded-full px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10 hover:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-white shadow-2xl backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}

function SectionHeader({ icon: Icon, eyebrow, title, subtitle }: any) {
  return (
    <div className="mb-10">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur-lg">
        <Icon className="h-4 w-4 text-orange-300" />
        <span>{eyebrow}</span>
      </div>
      <h2 className={`bg-gradient-to-r ${ACCENT} bg-clip-text text-3xl font-black text-transparent md:text-5xl`}>
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-300 md:text-base">{subtitle}</p>
    </div>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.18]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 md:px-8">
      <HeroScene />
      <TrackLines />
      <OrbitingElements />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,91,0,0.18),transparent_28%),radial-gradient(circle_at_right,rgba(255,204,0,0.12),transparent_20%),linear-gradient(to_bottom,rgba(0,0,0,0.22),rgba(0,0,0,0.84))]" />

      <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-orange-300/30 bg-orange-400/10 px-4 py-2 text-sm text-orange-200 backdrop-blur-lg">
            Racing-inspired AI portfolio experience
          </div>
          <h1 className={`bg-gradient-to-r ${ACCENT} bg-clip-text text-5xl font-black leading-[0.96] text-transparent md:text-7xl`}>
            Build fast.
            <br />
            Think deep.
            <br />
            Drive the future.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-200">{profile.tagline}</p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToSection("projects")} className="rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-6 py-3 text-white shadow-lg shadow-red-900/30 transition hover:scale-[1.02]">
              Explore Projects
            </button>
            <button onClick={() => scrollToSection("connect")} className="rounded-full border border-white/15 bg-black/30 px-6 py-3 text-white transition hover:bg-white/10">
              Connect With Me
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-300">
            {[
              "3D Motion",
              "AI Persona",
              "Research Showcase",
              "Cars + Precision",
            ].map((pill) => (
              <div key={pill} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-lg">
                {pill}
              </div>
            ))}
          </div>
        </div>

      </motion.div>

      <button onClick={() => scrollToSection("research")} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-black/40 p-3 backdrop-blur-xl transition hover:scale-105">
        <ChevronDown className="h-5 w-5" />
      </button>
    </section>
  );
}

function ContentSections() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-24 px-4 py-10 md:px-8 md:py-16">
      <section id="research">
        <SectionHeader
          icon={Microscope}
          eyebrow="Research"
          title="Research at speed"
          subtitle="A selection of publications and technical work shaped by curiosity, rigor, and real-world usefulness."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {papers.map((paper) => (
            <GlassCard key={paper.title} className="group transition duration-300 hover:-translate-y-1 hover:border-yellow-300/20">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold leading-7">{paper.title}</h3>
                  <p className="mt-2 text-sm text-orange-200">{paper.venue}</p>
                </div>
                <FileText className="h-6 w-6 text-yellow-300" />
              </div>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{paper.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {paper.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm text-zinc-100">
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="projects">
        <SectionHeader
          icon={FolderKanban}
          eyebrow="Projects"
          title="Projects with horsepower"
          subtitle="Systems built to feel sharp, expressive, and technically grounded."
        />
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <GlassCard key={project.title} className="h-full transition duration-300 hover:-translate-y-1 hover:border-red-300/20">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-300">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-gradient-to-r from-red-600/25 to-yellow-400/15 px-3 py-1 text-sm text-zinc-100">
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="experience">
        <SectionHeader
          icon={Briefcase}
          eyebrow="Experience"
          title="Track record"
          subtitle="Work shaped by research instincts, strong technical execution, and a builder’s mindset."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {experience.map((item) => (
            <GlassCard key={item.title} className="transition duration-300 hover:-translate-y-1">
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500">{item.subtitle}</p>
              <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="education">
        <SectionHeader
          icon={GraduationCap}
          eyebrow="Education"
          title="Engineering line"
          subtitle="Academic training that shaped the foundation for research, systems thinking, and applied AI."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <GlassCard key={item.title} className="transition duration-300 hover:-translate-y-1">
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-2 text-orange-200">{item.subtitle}</p>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="activities">
        <SectionHeader
          icon={Trophy}
          eyebrow="Activities"
          title="Beyond the circuit"
          subtitle="The extra layers — competitive problem solving, writing, experiments, and design taste."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {activities.map((item) => (
            <GlassCard key={item} className="py-4">
              <div className="flex items-start gap-3">
                <div className="mt-2 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-red-500 to-yellow-300" />
                <p className="text-sm leading-7 text-zinc-300">{item}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </main>
  );
}

function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "I’m Animan’s AI twin. Ask about research, projects, experience, technical interests, or how he thinks about building things.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(promptOverride?: string) {
    const text = (promptOverride ?? input).trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: "user" as const, content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          messages: nextMessages,
          context: {
            profile,
            papers,
            projects,
            experience,
            education,
            activities,
          },
        }),
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.answer ||
            "The engine misfired for a second there. Try again in a moment.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went off-track for a moment. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="chat" className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <SectionHeader
        icon={MessageSquare}
        eyebrow="AI Twin"
        title="Ask Animan"
        subtitle="A portfolio-aware conversational layer that can answer questions with context, tone, and restraint."
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <GlassCard className="min-h-[580px]">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Pit Wall Chat Console</h3>
              <p className="mt-1 text-sm text-zinc-400">Smart, context-aware, and tuned for relevant questions.</p>
            </div>
            <div className="rounded-full border border-yellow-300/20 bg-yellow-400/10 px-3 py-1 text-sm text-yellow-200">
              API-Powered
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-200 transition hover:border-yellow-300/25 hover:bg-white/10"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex h-[360px] flex-col gap-3 overflow-y-auto rounded-[1.4rem] border border-white/10 bg-black/30 p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                  message.role === "user"
                    ? "ml-auto bg-gradient-to-r from-red-600 to-orange-500 text-white"
                    : "bg-white/8 text-zinc-100"
                }`}
              >
                {message.content}
              </div>
            ))}
            {loading && (
              <div className="max-w-[85%] rounded-2xl bg-white/8 px-4 py-3 text-sm text-zinc-300">
                Thinking through the next corner...
              </div>
            )}
          </div>

          <div className="mt-4 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask about research, projects, background, technical interests..."
              className="h-12 flex-1 rounded-full border border-white/10 bg-white/5 px-5 text-white outline-none placeholder:text-zinc-500"
            />
            <button
              onClick={() => sendMessage()}
              className="flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 px-6 font-medium text-white transition hover:scale-[1.02]"
            >
              <Send className="h-4 w-4" />
              Send
            </button>
          </div>
        </GlassCard>

      </div>
    </section>
  );
}

function ConnectSection() {
  return (
    <section id="connect" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeader
        icon={Mail}
        eyebrow="Connect"
        title="Let’s build something fast"
        subtitle="Research, internships, collaborations, product ideas, or just a sharp conversation about AI and cars."
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard>
          <h3 className="text-2xl font-bold">Reach out</h3>
          <p className="mt-3 text-sm leading-7 text-zinc-300">
            I enjoy ambitious ideas, technically deep problems, and meaningful products with strong design taste.
          </p>

          <div className="mt-6 space-y-4 text-sm text-zinc-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Email: {profile.links.email}</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">LinkedIn: {profile.links.linkedin}</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">GitHub: {profile.links.github}</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Portfolio: {profile.links.portfolio}</div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-white/20">
              <Globe className="mr-2 inline h-4 w-4" /> GitHub
            </button>
            <button className="rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-white/20">
              <Link className="mr-2 inline h-4 w-4" /> LinkedIn
            </button>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="grid gap-4">
            <input
              placeholder="Your name"
              className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none placeholder:text-zinc-500"
            />
            <input
              placeholder="Your email"
              className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none placeholder:text-zinc-500"
            />
            <input
              placeholder="Subject"
              className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none placeholder:text-zinc-500"
            />
            <textarea
              placeholder="Message"
              className="min-h-[180px] rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none placeholder:text-zinc-500"
            />
            <button className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 font-medium text-white transition hover:scale-[1.02]">
              Send message
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

export default function PortfolioCarsite() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <CursorFollower />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[6%] h-96 w-96 rounded-full bg-red-600/15 blur-3xl" />
        <div className="absolute bottom-[8%] right-[-5%] h-[28rem] w-[28rem] rounded-full bg-yellow-500/10 blur-3xl" />
      </div>
      <NavBar />
      <Hero />
      <ContentSections />
      <ChatPanel />
      <ConnectSection />
      <footer className="border-t border-white/10 px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-zinc-500 md:flex-row">
          <p>© 2026 Animan Khandelwal — designed like a late-braking overtake, built with intention.</p>
          <p>React • Tailwind • Framer Motion • React Three Fiber</p>
        </div>
      </footer>
    </div>
  );
}
