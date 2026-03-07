"use client";

import { motion } from "framer-motion";

interface MemberProps {
  name: string;
  urduName: string;
  role: string;
  urduRole: string;
  romanRole: string;
  intro: string;
  achievements: string[];
  goal: string;
  index: number;
}

const Member = ({ name, urduName, role, urduRole, romanRole, intro, achievements, goal, index }: MemberProps) => {
  const isEven = index % 2 === 0;

  return (
    <section className={`py-32 px-6 md:px-12 ${isEven ? "bg-[#0E0E12]" : "bg-[#14141A]"}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-24">
        {/* Profile Content */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className={`w-full md:w-3/5 space-y-12 ${!isEven && "md:order-2"}`}
        >
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-sm md:text-lg font-heading text-nomad-gold/60" dir="rtl">
                {urduRole.split(" اور ")[0]}
              </h3>
              <p className="text-[9px] text-nomad-gold/30 lowercase tracking-[0.3em] font-body opacity-60">
                {romanRole}
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl md:text-8xl font-heading tracking-widest text-white/95 uppercase leading-none">
                {name}
              </h2>
              <h2 className="text-2xl md:text-4xl font-heading text-nomad-gold/80" dir="rtl">
                {urduName}
              </h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 100 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-[1px] bg-nomad-gold/40"
              />
            </div>
            <p className="text-nomad-gold/40 font-body text-[10px] uppercase tracking-[0.4em]">
              {role}
            </p>
          </div>

          <p className="text-xl md:text-2xl text-white/70 leading-relaxed tracking-wide font-heading italic font-light">
            "{intro}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-8">
            <div className="space-y-8">
              <h4 className="text-nomad-gold font-body tracking-[0.3em] text-[10px] uppercase flex items-center gap-4">
                <span className="w-12 h-[1px] bg-nomad-gold/20" />
                Spotlight Achievements
              </h4>
              <ul className="space-y-5">
                {achievements.map((ach, i) => (
                  <li key={i} className="flex gap-4 text-white/40 font-body text-[13px] leading-relaxed tracking-wider">
                    <span className="text-nomad-gold">•</span>
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Member Visual Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className={`w-full md:w-2/5 aspect-[3/4] glass relative group overflow-hidden ${!isEven && "md:order-1"}`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-transparent opacity-60 z-10" />
          <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity duration-1000">
            <div className="text-nomad-gold text-8xl md:text-[10rem] font-heading rotate-[-45deg] select-none tracking-tighter">
              {name.split(" ")[0][0]}
            </div>
          </div>
          <div className="absolute inset-0 border-[1px] border-nomad-gold/10 group-hover:border-nomad-gold/30 transition-all duration-1000 pointer-events-none" />

          <div className="absolute inset-0 bg-nomad-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        </motion.div>
      </div>
    </section>
  );
};

const MeetTheBand = () => {
  const members = [
    {
      name: 'Salman "Sallu"',
      urduName: "سلمان 'سلو'",
      role: "Founder & Logistics",
      urduRole: "بانی اور لاجسٹکس",
      romanRole: "baani aur logistics",
      intro:
        "The visionary anchor driving professional excellence and operational harmony within the nomadic soul.",
      achievements: [
        "Architect of the band's core professional framework",
        "Guardian of the Khanabadoosh mission",
        "Primary point of contact for strategic growth",
      ],
      goal: "",
    },
    {
      name: 'Shehryar "Sheryq"',
      urduName: "شہریار 'شیریق'",
      role: "Creative Director & Voice",
      urduRole: "تخلیقی ہدایت کار اور آواز",
      romanRole: "takhleeqi hidayat kar aur awaaz",
      intro:
        "A multi-instrumentalist whose voice bridges raw Pakistani roots with cinematic global production standards.",
      achievements: [
        "Mastermind of our signature distinctive sound",
        "Defined the creative narrative for international reach",
        "Producer of soulful contemporary grooves",
      ],
      goal: "",
    },
    {
      name: 'Mamoon "Momi"',
      urduName: "مامون 'مومی'",
      role: "Rhythm & Community",
      urduRole: "تال اور کمیونٹی",
      romanRole: "taal aur community",
      intro:
        "The heartbeat of the tribe, blending professional discipline with Jazz fusion and Indie grooves.",
      achievements: [
        "Architect of the band's interactive sanctuary",
        "Social media storyteller and community builder",
        "Master of the professional rhythmic groove",
      ],
      goal: "",
    },
    {
      name: 'Shariq "Shaqa"',
      urduName: "شارق 'شاقہ'",
      role: "Foundational Bass",
      urduRole: "بنیادی باس",
      romanRole: "bunyadi bass",
      intro:
        "Providing the deep, professional frequencies that ground our spiritual journey in technical excellence.",
      achievements: [
        "Master of tight, emotive, and professional grooves",
        "Coordinator of live performance logistics",
        "Specialist in genre-bending technical basslines",
      ],
      goal: "",
    },
  ];

  return (
    <div id="meet-the-band" className="overflow-hidden">
      <div className="bg-[#0E0E12] py-32 text-center space-y-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm md:text-lg font-heading text-nomad-gold mb-2"
          dir="rtl"
        >
          ہمارا ٹولہ
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60"
        >
          The Tribe
        </motion.h2>
        <h3 className="text-4xl md:text-7xl font-heading text-white/95 uppercase tracking-widest leading-none">
          Architects of Sound
        </h3>
        <div className="w-24 h-[1px] bg-nomad-gold/30 mx-auto mt-8" />
      </div>
      {members.map((member, index) => (
        <Member key={index} {...member} index={index} />
      ))}
    </div>
  );
};

export default MeetTheBand;
