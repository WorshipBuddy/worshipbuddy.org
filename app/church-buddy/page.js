"use client";

import {
  FaApple, FaGooglePlay, FaDesktop, FaAddressBook, FaCalendarCheck, FaQrcode, FaChild,
  FaBullhorn, FaDoorOpen, FaWpforms, FaHandHoldingHeart, FaExchangeAlt,
} from "react-icons/fa";
import AnimatedSection from "@/components/shared/AnimatedSection";
import Footer from "@/components/Footer";
import ChurchBuddyDemo from "@/components/demos/ChurchBuddyDemo";
import TiltCard from "@/components/ui/tilt-card";
import { churchBuddyFaqs } from "@/lib/seo";

// Feature claims verified against the ChurchBuddy app and docs (Dec 2026).
const features = [
  { icon: FaAddressBook, title: "People Directory", desc: "Every member, family, and household in one searchable directory. Import from Excel or CSV — no manual re-entry." },
  { icon: FaCalendarCheck, title: "Volunteer Scheduling", desc: "Schedule teams for every service, with warnings for blackout dates, volunteer fatigue, and double-booking. Export to Excel or Word." },
  { icon: FaQrcode, title: "Events & QR Check-In", desc: "Event registration with custom forms, signed QR codes, and self check-in stations for events and services." },
  { icon: FaChild, title: "Sunday School", desc: "Admin, teacher, parent, and student portals with lessons, attendance, gradebooks, and guardian records." },
  { icon: FaBullhorn, title: "Communications", desc: "Announcements, push notifications to groups, and SMS so the right people hear the right news." },
  { icon: FaDoorOpen, title: "Room Booking", desc: "Reserve rooms and equipment with approvals and double-booking protection, right from the church calendar." },
  { icon: FaWpforms, title: "Form Builder", desc: "Build forms for sign-ups, requests, and event registration, and collect responses in one place." },
  { icon: FaHandHoldingHeart, title: "Online Giving", desc: "Accept gifts online through Stripe, record offline gifts, track funds, and send giving statements." },
  { icon: FaExchangeAlt, title: "Switch from Planning Center", desc: "A 4-step import wizard brings over people, households, teams, services, groups, giving, attendance, and events." },
];

export default function ChurchBuddy() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden pt-20 section-cb">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(11,114,97,0.25)_0%,_transparent_60%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <AnimatedSection>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white mb-6 leading-tight">
              <span className="block font-mono text-[11px] sm:text-[13px] font-medium uppercase tracking-widest text-[#CCE9E4] mb-6">
                ChurchBuddy · Free church management software
              </span>
              Church management,{" "}
              <span className="text-[#CCE9E4]">simplified.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#CCE9E4]/70 mb-10 max-w-2xl mx-auto">
              Coordinate schedules, manage ministries and teams, and ensure smooth
              service transitions. Keep everyone organized and informed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <a href="https://church.worshipbuddy.org/login" target="_blank" rel="noopener noreferrer" className="btn-white text-center gap-2" data-buddy-mood="happy" onClick={() => window.gtag?.('event', 'download_click', { app_name: 'ChurchBuddy', platform: 'Web' })}>
                <FaDesktop className="text-lg" /><span>Open Web App</span>
              </a>
              <a href="https://apps.apple.com/us/app/churchbuddy-app/id6747605543" target="_blank" rel="noopener noreferrer" className="btn-white text-center gap-2" data-buddy-mood="happy" onClick={() => window.gtag?.('event', 'download_click', { app_name: 'ChurchBuddy', platform: 'iOS' })}>
                <FaApple className="text-lg" /><span>Download iOS App</span>
              </a>
              <a href="https://play.google.com/store/apps/details?id=org.worshipbuddycompany.ScheduleBuddyApp&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="btn-white text-center gap-2" data-buddy-mood="happy" onClick={() => window.gtag?.('event', 'download_click', { app_name: 'ChurchBuddy', platform: 'Android' })}>
                <FaGooglePlay className="text-lg" /><span>Download Android App</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4 justify-center text-sm text-[#CCE9E4]/60">
              <span className="flex items-center gap-2" data-buddy-mood="startled"><span className="w-2 h-2 rounded-full bg-green-400" />No Ads</span>
              <span className="flex items-center gap-2" data-buddy-mood="startled"><span className="w-2 h-2 rounded-full bg-green-400" />No In-App Purchases</span>
              <span className="flex items-center gap-2" data-buddy-mood="startled"><span className="w-2 h-2 rounded-full bg-green-400" />Free Forever</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="section-light py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              See it in <span style={{ color: "#0B7261" }}>action</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              This is what your team sees — a real calendar with services, assignments, and confirmations.
            </p>
          </AnimatedSection>
          <TiltCard fitContent borderRadius="2.5rem">
            <ChurchBuddyDemo />
          </TiltCard>
          <p className="text-center text-xs text-[#94a3b8] mt-4">
            Tap the tabs to explore — accept assignments, view services, manage people & more
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="section-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              Keep your church <span style={{ color: "#0B7261" }}>organized</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">From people and volunteer schedules to check-in, Sunday school, and giving — ChurchBuddy handles it all, free.</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 0.1}>
                <div className="card-hover p-6 h-full">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: "#CCE9E4", color: "#0B7261" }}>
                    <feature.icon />
                  </div>
                  <h3 className="text-lg font-semibold font-heading text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (also emitted as FAQPage JSON-LD in layout.js) */}
      <section className="section-light py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              Frequently asked <span style={{ color: "#0B7261" }}>questions</span>
            </h2>
          </AnimatedSection>
          <dl className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {churchBuddyFaqs.map(({ q, a }) => (
              <div key={q} className="py-6">
                <dt className="text-lg font-semibold font-heading text-gray-900 mb-2">{q}</dt>
                <dd className="text-gray-500 leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden section-cb">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mb-6">
              Get started with ChurchBuddy <span className="text-[#CCE9E4]">today</span>
            </h2>
            <p className="text-[#CCE9E4]/70 text-lg mb-8 max-w-2xl mx-auto">Free for every church. Available on the web, iOS, and Android.</p>
            <a href="https://church.worshipbuddy.org/login" target="_blank" rel="noopener noreferrer" className="btn-white inline-flex items-center gap-2">
              <span>Launch ChurchBuddy</span>
            </a>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
