"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Twitter } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";

interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  color: string;
  socials: { linkedin?: string; github?: string; twitter?: string };
}

const TEAM_FR: TeamMember[] = [
  { name: "Yassine El Idrissi", role: "CEO & Fondateur", avatar: "YE", color: "from-primary to-accent", socials: { linkedin: "#", twitter: "#" } },
  { name: "Salma Bennani", role: "Directrice Marketing", avatar: "SB", color: "from-secondary to-primary", socials: { linkedin: "#", twitter: "#" } },
  { name: "Karim Tazi", role: "Lead Developpeur", avatar: "KT", color: "from-emerald to-secondary", socials: { linkedin: "#", github: "#" } },
  { name: "Nadia Alaoui", role: "UX/UI Designer", avatar: "NA", color: "from-accent to-emerald", socials: { linkedin: "#" } },
];

const TEAM_AR: TeamMember[] = [
  { name: "ياسين الإدريسي", role: "المدير التنفيذي والمؤسس", avatar: "ي", color: "from-primary to-accent", socials: { linkedin: "#", twitter: "#" } },
  { name: "سلمى بناني", role: "مديرة التسويق", avatar: "س", color: "from-secondary to-primary", socials: { linkedin: "#", twitter: "#" } },
  { name: "كريم التازي", role: "كبير المطورين", avatar: "ك", color: "from-emerald to-secondary", socials: { linkedin: "#", github: "#" } },
  { name: "نادية العلوي", role: "مصممة تجربة المستخدم", avatar: "ن", color: "from-accent to-emerald", socials: { linkedin: "#" } },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Team() {
  const { locale } = useLanguage();
  const team = locale === "ar" ? TEAM_AR : TEAM_FR;
  const badge = locale === "ar" ? "فريقنا" : "Notre Equipe";
  const title = locale === "ar" ? "فريق شغوف يصنع الفرق" : "Une Equipe Passionnee";
  const subtitle = locale === "ar"
    ? "خبراء مغاربة ملتزمون بنجاحك الرقمي"
    : "Des experts marocains engages pour votre succes digital";

  return (
    <section id="team" className="bg-muted/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={badge} title={title} subtitle={subtitle} />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={item} className="group">
              <div className="relative overflow-hidden rounded-2xl">
                {/* Avatar */}
                <div className={`flex aspect-square items-center justify-center bg-gradient-to-br ${member.color} transition-transform duration-300 group-hover:scale-105`}>
                  <span className="text-5xl font-bold text-white/90">
                    {member.avatar}
                  </span>
                </div>
                {/* Social Overlay */}
                <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-3 bg-black/60 p-3 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} className="rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40" aria-label="LinkedIn">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.github && (
                    <a href={member.socials.github} className="rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40" aria-label="GitHub">
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.twitter && (
                    <a href={member.socials.twitter} className="rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40" aria-label="Twitter">
                      <Twitter className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
              <p className="text-sm text-primary">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
