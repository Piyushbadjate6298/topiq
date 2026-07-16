import { motion } from "framer-motion";
import ScaleIn from "../../../animations/ScaleIn";
import { cardHover } from "../../../utils/animationVariants";

export default function FounderCard({
  name,
  role,
  description,
  achievements = [],
  accent = "from-blue-600 to-indigo-600",
}) {
  return (
    <ScaleIn>
      <motion.article
        {...cardHover}
        className="group founder-profile-card relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-2xl"
      >
        <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${accent}`} />

        <div className="founder-profile-details text-left">
          <h3 className="text-2xl font-bold text-slate-900">{name}</h3>
          <p className={`mt-2 bg-gradient-to-r ${accent} bg-clip-text font-semibold text-transparent`}>
            {role}
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
        </div>

        {achievements.length > 0 && (
          <div className="founder-achievements-grid">
            {achievements.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
              >
                {item}
              </motion.div>
            ))}
          </div>
        )}

        <div className="pointer-events-none absolute -bottom-14 -right-14 h-40 w-40 rounded-full bg-blue-100/50 blur-3xl transition-transform duration-500 group-hover:scale-150" />
      </motion.article>
    </ScaleIn>
  );
}
