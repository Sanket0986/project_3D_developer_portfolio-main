import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { certifications } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Certifications = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>Certificates</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Certifications.
        </h2>
      </motion.div>

      <div className='mt-6 flex flex-col gap-6'>
        {certifications.map((cert, index) => (
          <motion.div
            key={`${cert.title}-${index}`}
            variants={fadeIn("up", "spring", index * 0.2, 0.75)}
            className='bg-black-100 p-6 rounded-2xl border border-white/10'
          >
            <div className='flex flex-col gap-2'>
              <h3 className='text-white text-[20px] font-bold'>
                {cert.title}
              </h3>
              <p className='text-secondary text-[16px]'>
                {cert.provider}
              </p>
              <p className='text-white-100 text-[14px]'>{cert.date}</p>
            </div>
            <div className='mt-5'>
              <a
                href={cert.link || "#"}
                target='_blank'
                rel='noreferrer'
                className={`inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold ${
                  cert.link
                    ? "bg-[#915EFF] text-white hover:bg-[#7a46d4]"
                    : "bg-slate-600 text-slate-200 cursor-not-allowed"
                }`}
                aria-disabled={!cert.link}
              >
                View Certificate
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Certifications, "certifications");
