import React, { useState } from 'react';
import Image from 'next/image';
import { FiMail, FiPhone, FiCalendar, FiMapPin, FiChevronDown } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Sidebar() {
  const [showContacts, setShowContacts] = useState(false);

  return (
    <aside className="glass-card p-6 md:p-8 md:sticky md:top-8 h-max w-full xl:w-[310px] xl:flex-shrink-0">
      <div className="flex xl:flex-col items-center gap-5 xl:gap-4 relative pr-10 xl:pr-0">


        <div className="w-20 h-20 md:w-28 md:h-28 xl:w-32 xl:h-32 rounded-3xl overflow-hidden bg-[#2a2a2b] flex-shrink-0 flex items-center justify-center border-2 border-cardBorder shadow-lg">
          <Image
            src="/images/avatar.webp"
            alt="Tushar Jain"
            width={128}
            height={128}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col xl:items-center text-left xl:text-center flex-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-semibold text-text-primary tracking-tight mb-2">Tushar Jain</h1>
          <div className="bg-[#2b2b2c] text-text-primary px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium w-max mx-0 xl:mx-auto">
            Full Stack Web Developer
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowContacts(!showContacts)}
          aria-expanded={showContacts}
          aria-label={showContacts ? 'Hide contact details' : 'Show contact details'}
          className="xl:hidden absolute top-1/2 -translate-y-1/2 right-0 p-2 text-accent border border-cardBorder rounded-lg bg-[linear-gradient(to_bottom_right,#2a2a2b_0%,#1c1c1d_100%)] shadow-md"
        >
          <FiChevronDown className={`w-5 h-5 transition-transform duration-300 ${showContacts ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className={`xl:block transition-all duration-500 overflow-hidden ${showContacts ? 'max-h-[800px] opacity-100 visible mt-6' : 'max-h-0 opacity-0 invisible xl:visible xl:max-h-[800px] xl:opacity-100 xl:mt-0'}`}>
        <div className="separator hidden xl:block"></div>

        <ul className="flex flex-col gap-6">
          <li className="flex items-center gap-4">
            <div className="icon-box flex-shrink-0">
              <FiMail />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Email</p>
              <a href="mailto:tusharjain1911@gmail.com" className="text-text-primary text-[13px] hover:text-accent transition-colors whitespace-nowrap block">
                tusharjain1911@gmail.com
              </a>
            </div>
          </li>

          <li className="flex items-center gap-4">
            <div className="icon-box">
              <FiPhone />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Phone</p>
              <a href="tel:+917567955573" className="text-text-primary text-sm hover:text-accent transition-colors">
                +91 7567955573
              </a>
            </div>
          </li>

          <li className="flex items-center gap-4">
            <div className="icon-box">
              <FiCalendar />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Birthday</p>
              <time className="text-text-primary text-sm">19-03-2006</time>
            </div>
          </li>

          <li className="flex items-center gap-4">
            <div className="icon-box">
              <FiMapPin />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Location</p>
              <address className="text-text-primary text-sm not-italic">
                Ahmedabad, India
              </address>
            </div>
          </li>
        </ul>

        <div className="separator"></div>

        <ul className="flex items-center justify-start xl:justify-center gap-4">
          <li>
            <a href="https://github.com/Tushar-Jain07" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-text-secondary hover:text-text-primary transition-colors">
              <FaGithub className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/tushar-jain-a5b54131b" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-text-secondary hover:text-text-primary transition-colors">
              <FaLinkedin className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://x.com/TusharJain6002" target="_blank" rel="noreferrer" aria-label="X (Twitter) profile" className="text-text-secondary hover:text-text-primary transition-colors">
              <FaXTwitter className="w-5 h-5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
