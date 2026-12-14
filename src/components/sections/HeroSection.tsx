import { LuArrowRight } from "react-icons/lu";
import DotGrid from "../hero/background";
import LinkButton from "../ui/LinkButton";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center pt-30 py-10"
    >
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10" />

      {/* Background */}
      <div className="inset-0 absolute">
        <DotGrid
          baseColor="#2F293A"
          activeColor="#20b2a6"
          shape="circle"
          dotSize={2}
          gap={15}
          proximity={140}
          strength={1}
          bounce={0.6}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={320}
          shockStrength={5}
          swell={0.8}
          stretch={0.5}
          glow={0.5}
          fade={0}
          intro
          opacity={1}
          mouseInteraction
          clickShock
        />
      </div>
      {/* Content of Hero Section */}

      <div className="relative z-10 w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* leftside */}
        <div className="space-y-6">
          <span
            data-aos="fade-up"
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm border border-border"
          >
            Fullstack Developer • Next.js Specialist
          </span>
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-text/90"
          >
            Building modern web experiences with{" "}
            <span className="text-primary/70">clean code</span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-gray-400 max-w-lg tracking-wide"
          >
            I design and build scalable fullstack applications using modern
            technologies like Next.js, TypeScript, and Convex. Focused on
            performance, clean UI, and real-world products.
          </p>
          <div
            className="flex items-center gap-4 pt-2"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <LinkButton
              text="Get in touch"
              href="#contact"
              rounded
              icon={LuArrowRight}
            />
            <LinkButton
              text="View projects"
              href="#projects"
              rounded
              variant="outline"
            />
          </div>
        </div>
        {/* rigthside */}
        <div
          className="flex justify-center lg:justify-end"
          data-aos="fade-left"
        >
          <div className="relative w-85 h-85 md:w-110 md:h-110 rounded-full bg-surface/80 backdrop-blur-md border border-border flex items-center justify-center">
            {/* image glow */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />
            <Image
              fill
              src={"/images/profile.jpg"}
              alt="Profile"
              className="z-10 object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
