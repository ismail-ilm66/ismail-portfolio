import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolio";

export default function About() {
  return (
    <div
      className="px-5 lg:px-28 flex justify-between flex-col lg:flex-row"
      id="about"
    >
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <img src="/assets/about-me.svg" alt="About Me Illustration" />
      </motion.div>

      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          About <span className="font-extrabold">Me</span>
        </h2>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10">
          {personalInfo.aboutBio1}
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          {personalInfo.aboutBio2}
        </p>

        <div className="mt-5 lg:mt-8 border-2 border-black rounded p-4">
          <h3 className="font-bold text-lg">Education</h3>
          <p className="font-semibold mt-2">
            {personalInfo.education.degree}
          </p>
          <p className="text-[#71717A] text-sm">
            {personalInfo.education.university}
          </p>
          <div className="flex justify-between text-sm text-[#71717A] mt-1">
            <span>{personalInfo.education.period}</span>
            <span className="font-medium text-black">
              GPA: {personalInfo.education.gpa}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
