"use client";

import { motion } from "framer-motion";

interface MemberProps {
  name: string;
  role: string;
  intro: string;
  achievements: string[];
  goal: string;
  index: number;
}

const Member = ({ name, role, intro, achievements, goal, index }: MemberProps) => {
  const isEven = index % 2 === 0;

  return (
    <section className={`py-24 px-6 md:px-12 ${isEven ? "bg-background" : "bg-secondary-bg"}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 overflow-hidden">
        {/* Profile Content */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`w-full md:w-3/5 space-y-12 ${!isEven && "md:order-2"}`}
        >
          <div className="space-y-4">
            <h3 className="text-sm md:text-base font-body text-nomad-gold uppercase tracking-[0.4em] mb-2">
              The {role.split(" & ")[0]}
            </h3>
            <h2 className="text-4xl md:text-6xl font-heading tracking-widest text-text-primary uppercase flex flex-col gap-2">
              {name}
              <span className="h-0.5 w-24 bg-nomad-gold/80 mt-2" />
            </h2>
            <p className="text-nomad-gold/70 font-body text-xs md:text-sm uppercase tracking-widest">
              ({role})
            </p>
          </div>

          <p className="text-lg md:text-xl text-text-secondary leading-relaxed tracking-wide font-body italic">
            "{intro}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-nomad-gold font-heading tracking-widest text-lg uppercase flex items-center gap-3">
                <span className="w-8 h-[1px] bg-nomad-gold/40" />
                Key Achievements
              </h4>
              <ul className="space-y-4">
                {achievements.map((ach, i) => (
                  <li key={i} className="flex gap-4 text-text-secondary font-body text-sm leading-relaxed tracking-wide">
                    <span className="text-nomad-gold font-heading">•</span>
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-nomad-gold font-heading tracking-widest text-lg uppercase flex items-center gap-3">
                <span className="w-8 h-[1px] bg-nomad-gold/40" />
                5-Year Goal
              </h4>
              <p className="text-text-secondary font-body text-sm leading-relaxed tracking-wide">
                {goal}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Placeholder for Member Image/Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`w-full md:w-2/5 aspect-[4/5] glass relative group overflow-hidden ${!isEven && "md:order-1"}`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 z-10" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-nomad-gold/20 text-6xl font-heading rotate-[-45deg] select-none tracking-[0.5em] group-hover:scale-110 transition-transform duration-700">
               {name.split(" ")[0]}
             </div>
          </div>
          <div className="absolute inset-0 border-[20px] border-background/20 group-hover:border-nomad-gold/10 transition-all duration-700 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

const MeetTheBand = () => {
  const members = [
    {
      name: 'Salman "Sallu"',
      role: "Management & Rhythm Guitar",
      intro:
        "Salman is the visionary founder, managing the band's logistics and acting as the external point of contact. A self-taught guitarist, he formed Khanabadoosh to fulfill his dream of creating healing music.",
      achievements: [
        "Successfully recruited the core lineup",
        "Oversees band finances",
        "Ensures smooth operations",
      ],
      goal: "Establish Khanabadoosh as an international brand, with ambitious tours in the UK and Canada, expanding our global footprint.",
    },
    {
      name: 'Shehryar "Sheryq"',
      role: "Lead Vocals & Production",
      intro:
        "Sheryq is the band's creative core, a multi-instrumentalist and lead vocalist. Despite his background as a dental student, his true passion lies in music, where he serves as the musical director and lead producer.",
      achievements: [
        "Produced numerous compelling demos",
        "Established the band's unique creative direction",
        "Founding member of CMS",
      ],
      goal: "Transition from dentistry to a full-time music career, embarking on global tours while consistently maintaining high production standards for our sound.",
    },
    {
      name: 'Mamoon "Momi"',
      role: "Drums & Social Media",
      intro:
        "Mamoon, affectionately known as 'Momi,' is the rhythmic heartbeat of Khanabadoosh and our social media maestro. A self-taught drummer, his diverse background in Jazz fusion, R&B, and Indie sub-genres gives our sound its distinct groove.",
      achievements: [
        "Trained under the renowned Salman Albert",
        "Provides the band with a dedicated rehearsal and recording space",
      ],
      goal: "Consistently release groundbreaking new music, lead successful tours across the continent, and cultivate a vibrant, dedicated community around Khanabadoosh.",
    },
    {
      name: 'Shariq "Shaqa"',
      role: "Bass & Live Shows",
      intro:
        "Shariq, or 'Shaqa,' lays down the foundational basslines that define our sound and coordinates our electrifying live performances. Transitioning from guitar to bass, he specialized in Hard Rock, Funk, and Indie Pop, bringing a rich tapestry of genres to the band.",
      achievements: [
        "Elevated from a session player to a permanent member",
        "Provides a 'tight' groove that enriches Khanabadoosh's original compositions",
      ],
      goal: "Grow with Khanabadoosh until the band achieves global recognition and rockstar status, sharing our music with the world.",
    },
  ];

  return (
    <div id="meet-the-band" className="overflow-hidden">
      <div className="bg-background py-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading tracking-widest text-nomad-gold uppercase"
        >
          The Architects of Sound
        </motion.h2>
        <div className="w-24 h-0.5 bg-nomad-gold/50 mx-auto mt-6" />
      </div>
      {members.map((member, index) => (
        <Member key={index} {...member} index={index} />
      ))}
    </div>
  );
};

export default MeetTheBand;
