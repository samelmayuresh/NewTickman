"use client";

import React, { useState } from 'react';
import { FaLinkedin, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';
import TypewriterLoader from './TypewriterLoader';

const ProfileCard = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadCV = () => {
    setIsDownloading(true);

    // Show animation for 3 seconds before starting download
    setTimeout(() => {
      // Create a dummy download link (replace with actual CV file path)
      const link = document.createElement('a');
      link.href = '/cv.pdf'; // Replace with your actual CV file path
      link.download = 'Mayuresh_Samel_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsDownloading(false);
    }, 3000);
  };

  return (
    <>
      {/* Typewriter Loader Overlay */}
      {isDownloading && (
        <div className="fixed inset-0 bg-brand-bg/95 z-50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-6">
            <TypewriterLoader />
            <p className="text-brand-text font-bold text-lg tracking-wider">Generating CV...</p>
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 tracking-tighter">TRAINER INFO</h2>

        <div className="bg-brand-accent-yellow border-2 border-brand-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start">
          {/* Image Section */}
          <div className="relative shrink-0">
            <div className="w-48 h-48 md:w-56 md:h-56 border-2 border-brand-border overflow-hidden bg-brand-card shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <img
                src="/profile-pic.jpg"
                alt="Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
            {/* Decorative Circle */}
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-brand-accent-purple rounded-full border-2 border-brand-border -z-10"></div>
          </div>

          {/* Info Section */}
          <div className="flex-grow w-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl md:text-4xl font-bold uppercase leading-none mb-2">Mayuresh Samel</h3>
                <p className="text-sm md:text-base font-bold opacity-70">Senior Backend Engineer</p>
              </div>

              {/* Social Icons */}
              <div className="flex gap-2">
                {[
                  { icon: <FaTwitter />, href: "#" },
                  { icon: <FaLinkedin />, href: "#" },
                  { icon: <FaInstagram />, href: "#" },
                  { icon: <FaGithub />, href: "#" }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 flex items-center justify-center border-2 border-brand-border bg-brand-card hover:bg-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <p className="mb-6 text-sm md:text-base leading-relaxed border-b-2 border-brand-border pb-6">
              I'm a Senior Backend Engineer with over 5 years of experience in building scalable distributed systems.
              Passionate about clean code, performance optimization, and solving complex architectural challenges.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Experience", value: "5+ yrs" },
                { label: "Projects", value: "20+" },
                { label: "Stack", value: "Full" },
                { label: "Coffee", value: "∞" }
              ].map((stat, idx) => (
                <div key={idx} className="border-2 border-brand-border bg-brand-card p-3 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className="text-xs uppercase font-bold opacity-60">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="bg-black text-white px-6 py-3 font-bold border-2 border-transparent hover:bg-brand-accent-purple hover:text-black hover:border-black transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,0)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                DOWNLOAD CV
              </button>
              <button className="bg-brand-card px-6 py-3 font-bold border-2 border-brand-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
                PORTFOLIO
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileCard;
