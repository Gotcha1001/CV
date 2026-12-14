import { LuQuote } from "react-icons/lu";
import SectionHeader from "../ui/SectionHeader";
import Image from "next/image";

const testimonials = [
  {
    name: "David Okafor",
    role: "Startup Founder",
    image: "/images/user1.jpg",
    feedback:
      "Working with Wesley Olivier was a great experience. He understood our vision perfectly and delivered a clean, professional, and scalable solution that exceeded our expectations.",
  },
  {
    name: "Travis Johnson",
    role: "Product Designer",
    image: "/images/user2.jpg",
    feedback:
      "Wesley Olivier has an excellent eye for detail and design. His ability to turn creative ideas into beautiful, smooth, and responsive user experiences is impressive.",
  },
  {
    name: "Jessica Thompson",
    role: "Business Owner",
    image: "/images/user3.jpg",
    feedback:
      "Wesley Olivier understood exactly what I wanted from the beginning. His professionalism, dedication, and technical expertise made the entire project seamless.",
  },
  {
    name: "Emily Carter",
    role: "Marketing Manager",
    image: "/images/user4.jpg",
    feedback:
      "I was incredibly impressed with Wesley Olivier's creativity and attention to detail. He consistently went the extra mile to ensure everything was delivered to a high standard.",
  },
  {
    name: "James Williams",
    role: "Software Engineer",
    image: "/images/user5.jpg",
    feedback:
      "Wesley Olivier combines strong technical knowledge with excellent problem-solving skills. His work is reliable, well-structured, and thoughtfully executed.",
  },
  {
    name: "Olivia Martinez",
    role: "Creative Director",
    image: "/images/user6.jpg",
    feedback:
      "Wesley Olivier brings a great combination of creativity, passion, and professionalism to every project. I would highly recommend his services to anyone looking for quality work.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/14 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10" />
      <div className="w-[90%] max-w-6xl mx-auto space-y-16">
        <SectionHeader
          title="What people say about me"
          badge="Testimonials"
          description="Feedback from clients and collaborators I&pos;ve worked with on varioius projects."
        />
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-anchor-placement="top-center"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-surface border border-border transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <LuQuote className="absolute top-5 right-5 text-primary/10 w-10 h-10" />
              <p className="text-gray-300 leading-relaxed mb-6 pr-12">
                &quot;{item.feedback}&quot;
              </p>
              <div className="flex items-center gap-4">
                <Image
                  src={item.image}
                  width={50}
                  height={50}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-border"
                />
                <div>
                  <h4 className="text-text font-semibold group-hover:text-primary transition">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
