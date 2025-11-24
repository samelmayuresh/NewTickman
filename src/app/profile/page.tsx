"use client";

import ProfileCard from "@/components/ProfileCard";
import { FaBriefcase, FaStar, FaChartLine } from "react-icons/fa";

export default function ProfilePage() {
    return (
        <div className="flex flex-col gap-8 h-full p-6 md:p-10 pb-20">
            {/* Top Section: Profile + Work Experience */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile Card (Takes up 2 cols on large screens) */}
                <div className="lg:col-span-2">
                    <ProfileCard />
                </div>

                {/* Right Column: Work Experience */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <h2 className="text-3xl font-bold tracking-tighter">WORK EXPERIENCE</h2>

                    <div className="flex flex-col gap-4">
                        {[
                            { role: "Senior Backend Engineer", company: "TechCorp Inc.", period: "May 2022 - Present", icon: <FaBriefcase /> },
                            { role: "Backend Developer", company: "StartUp Hub", period: "Jan 2020 - Apr 2022", icon: <FaBriefcase /> },
                            { role: "Junior Developer", company: "CodeFactory", period: "Jun 2018 - Dec 2019", icon: <FaBriefcase /> }
                        ].map((job, idx) => (
                            <div key={idx} className="bg-brand-card border-2 border-brand-border p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all flex items-start gap-4">
                                <div className="p-3 bg-brand-bg border-2 border-brand-border shrink-0">
                                    {job.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg leading-tight">{job.role}</h4>
                                    <p className="text-sm font-bold opacity-70">{job.company}</p>
                                    <p className="text-xs mt-1 font-mono">{job.period}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section: Client Reviews */}
            <div className="mt-4">
                <div className="flex justify-between items-end mb-6">
                    <h2 className="text-3xl font-bold tracking-tighter">CLIENT REVIEWS</h2>
                    <button className="text-sm font-bold border-2 border-brand-border bg-brand-card px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-brand-accent-yellow transition-colors">
                        View all
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Review Stats Card */}
                    <div className="bg-brand-accent-purple border-2 border-brand-border p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2">
                                <FaStar className="text-brand-text" />
                                <span className="text-2xl font-bold">4.9 / 5.0</span>
                            </div>
                            <button className="text-xs font-bold border-2 border-brand-border bg-white px-2 py-1">See stats</button>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-1">127</div>
                            <div className="text-xs font-bold opacity-70">Happy Clients</div>
                            <FaChartLine className="w-full h-12 mt-2 opacity-50" />
                        </div>
                    </div>

                    {/* Review Cards */}
                    {[
                        { name: "Sarah J.", role: "CTO, TechFlow", rating: "5.0", text: "Mayuresh delivered the backend architecture ahead of schedule. Flawless execution." },
                        { name: "Mike R.", role: "Founder, StartUp", rating: "4.8", text: "Incredible attention to detail. The API performance improved by 300%." },
                        { name: "Elena K.", role: "Product Manager", rating: "5.0", text: "Best engineer I've worked with. Solved our scalability issues in a week." }
                    ].map((review, idx) => (
                        <div key={idx} className="bg-brand-card border-2 border-brand-border p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between hover:-translate-y-1 transition-transform">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h4 className="font-bold">{review.name}</h4>
                                    <p className="text-xs opacity-60">{review.role}</p>
                                </div>
                                <div className="flex items-center gap-1 text-sm font-bold">
                                    <FaStar className="text-brand-accent-yellow" /> {review.rating}
                                </div>
                            </div>
                            <p className="text-sm leading-snug opacity-80">
                                "{review.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
