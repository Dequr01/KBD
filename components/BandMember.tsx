"use client";

import { motion } from "framer-motion";

interface MemberProps {
  name: string;
  urduName: string;
  role: string;
  urduRole: string;
  intro: string;
  achievements: string[];
  goal: string;
  index: number;
}

const Member = ({ name, urduName, role, urduRole, intro, achievements, goal, index }: MemberProps) => {
  const isEven = index % 2 === 0;

  return (
    <section className="py-32 px-6 md:px-12 bg-[#0E0E12]">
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
              <h3 className="text-sm md:text-lg font-heading text-nomad-gold/60 hover-glow-white cursor-none" dir="rtl">
                {urduRole}
              </h3>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl md:text-8xl font-heading tracking-widest text-white/95 uppercase leading-none hover-glow-gold cursor-none">
                {name}
              </h2>
              <h2 className="text-2xl md:text-4xl font-heading text-nomad-gold/80 hover-glow-white cursor-none" dir="rtl">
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
            <p className="text-nomad-gold/40 font-body text-[10px] uppercase tracking-[0.4em] hover-glow-white cursor-none">
              {role}
            </p>
          </div>

          <p className="text-xl md:text-2xl text-white/70 leading-relaxed tracking-wide font-heading italic font-light hover-glow-gold cursor-none">
            "{intro}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-8">
            <div className="space-y-8">
              <h4 className="text-nomad-gold font-body tracking-[0.3em] text-[10px] uppercase flex items-center gap-4 hover-glow-white cursor-none">
                <span className="w-12 h-[1px] bg-nomad-gold/20" />
                The Contribution
              </h4>
              <ul className="space-y-5">
                {achievements.map((ach, i) => (
                  <li key={i} className="flex gap-4 text-white/40 font-body text-[13px] leading-relaxed tracking-wider hover-glow-gold cursor-none">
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
      role: "Logistics & Strategy",
      urduRole: "لاجسٹکس اور حکمت عملی",
      intro:
        "The visionary anchor ensuring our nomadic journey remains anchored in professionalism and global vision.",
      achievements: [
        "Guardian of the Khanabadoosh mission",
        "Strategic growth and brand architecture",
        "Primary contact for collaborations",
      ],
      goal: "",
    },
    {
      name: 'Shehryar "Sheryq"',
      urduName: "شہریار 'شیریق'",
      role: "Vocals & Creative Direction",
      urduRole: "آواز اور تخلیقی ہدایت",
      intro:
        "The sonic architect, blending traditional Pakistani emotion with global production standards.",
      achievements: [
        "Mastermind of our distinctive cinematic sound",
        "Multi-instrumentalist and lead producer",
        "Creative narrative lead",
      ],
      goal: "",
    },
    {
      name: 'Mamoon "Momi"',
      urduName: "مامون 'مومی'",
      role: "Drums & Communication",
      urduRole: "ڈرم اور ابلاغ",
      intro:
        "The rhythmic heartbeat, bridging pure discipline with the raw energy of Indie-Rock fusion.",
      achievements: [
        "Community engagement and digital storytelling",
        "Architect of our interactive sanctuary",
        "Rhythmic foundation specialist",
      ],
      goal: "",
    },
    {
      name: 'Shariq "Shaqa"',
      urduName: "شارق 'شاقہ'",
      role: "Bass & Performance",
      urduRole: "باس اور پرفارمنس",
      intro:
        "Grounding our ethereal melodies with deep, calculated frequencies that command the stage.",
      achievements: [
        "Live performance logistics and flow",
        "Technical specialist in genre-bending basslines",
        "Foundational groove architect",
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
          className="text-sm md:text-lg font-heading text-nomad-gold mb-2 hover-glow-white cursor-none"
          dir="rtl"
        >
          ہمارا ٹولہ
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-nomad-gold/60 hover-glow-white cursor-none"
        >
          The Tribe
        </motion.h2>
        <h3 className="text-4xl md:text-7xl font-heading text-white/95 uppercase tracking-widest leading-none hover-glow-gold cursor-none">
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
