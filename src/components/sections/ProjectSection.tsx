import ProjectCard from "../project/ProjectCard";
import SectionHeader from "../ui/SectionHeader";

const projects = [
  {
    title: "Fullstack AI Song generatror",
    description:
      "A modern AI prompt song generator with chords, lyrics, and also a special soundtrack feature.",
    image: "/images/p1.jpg",
    tags: ["Next.js", "Typescript", "Convex"],
    liveURL: "https://ai-song-writer.vercel.app",
    githubURL: "#",
  },
  {
    title: "Fullstack Jones in the fast lane",
    description:
      "A remake of the old game Jones in the fast lane but way better and modern.",
    image: "/images/p2.jpg",
    tags: ["Next.js", "Typescript", "Convex"],
    liveURL: "https://jones-in-the-next-lane.vercel.app",
    githubURL: "#",
  },
  {
    title: "Fullstack Resort bookings and payments",
    description:
      "A proper resort booking system live, with admin functionality to upload different rooms with images and prices and customers from the other end can make payments and bookings.",
    image: "/images/p3.jpg",
    tags: ["Next.js", "Typescript", "Convex"],
    liveURL: "https://resort-bookings.vercel.app",
    githubURL: "#",
  },
  {
    title: "Fullstack AI CV generator",
    description:
      "Generate multiople CV's in various formats and colors and download them digitally or as a PDF file.",
    image: "/images/p4.jpg",
    tags: ["Next.js", "Typescript", "Convex"],
    liveURL: "https://cv-ai-generator-six.vercel.app",
    githubURL: "#",
  },
  {
    title: "Fullstack Unopoly Game",
    description:
      "A modern fullstack game combining Uno and Monopoly very original and fun to play.",
    image: "/images/p5.jpg",
    tags: ["Next.js", "Typescript", "Convex"],
    liveURL: "https://unopoly.vercel.app",
    githubURL: "#",
  },
  {
    title: "Fullstack Gigify App",
    description:
      "A modern Band and venue app where bands can upload a profile images, a few tracks and members of their band, and Venues like restaurants can upload their deatails and both parties can communicate for gigs.",
    image: "/images/p6.jpg",
    tags: ["Next.js", "Typescript", "Convex"],
    liveURL: "https://band-beta.vercel.app",
    githubURL: "#",
  },
];

export default function ProjectSection() {
  return (
    <section id="projects" className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10" />
      <div className="w-[90%] max-w-6xl mx-auto space-y-12">
        <SectionHeader
          title="Some of my recent"
          highlight="work"
          badge="Projects"
          description="A selection of projects showcasing my ability to design, build, and scale modern fullstack applications."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              data-aos="fade-right"
              data-aos-delay={index * 100}
              data-aos-anchor-placement="top-center"
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
