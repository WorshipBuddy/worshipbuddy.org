"use client";

import Image from "next/image";
import { FaApple, FaCheck } from "react-icons/fa";
import { FaWindows } from "react-icons/fa6";
import AnimatedSection from "@/components/shared/AnimatedSection";
import Footer from "@/components/Footer";
import { captionBuddyFaqs } from "@/lib/seo";

const CAP = "#5B3FB0";
const CAP_LIGHT = "#E5DEF7";
const CAP_DARK = "#3F2B82";

const BASE = "https://github.com/WorshipBuddy/CaptionBuddy-Downloads/releases/download/desktop-latest";
const MAC_URL = `${BASE}/CaptionBuddy-macOS-AppleSilicon.dmg`;
const WIN_URL = `${BASE}/CaptionBuddy-Windows-Setup.exe`;

const stats = [
  { value: "108", label: "Languages recognized" },
  { value: "10", label: "Translations at once" },
  { value: "~1 sec", label: "For a fix to reach every screen" },
  { value: "On-device", label: "Speech recognition & translation" },
];

// Each feature leads with the thing a church actually gets.
const features = [
  {
    tag: "Listen",
    title: "Plug in what you already have",
    body: "Take the feed from your mixer, a USB interface, or a microphone. Or caption whatever is playing on the Mac — a livestream, a video call, a guest speaker. Dante (AES67) and NDI audio work too.",
  },
  {
    tag: "Recognize",
    title: "Captions as the words are spoken",
    body: "Words appear within a fraction of a second and firm up as the sentence finishes. Only settled words reach the audience screens, so what people read doesn't flicker and rewrite itself.",
  },
  {
    tag: "Translate",
    title: "Ten languages, side by side",
    body: "Translate into up to 10 languages at the same time, all on your own computer. Give each screen, phone or stream the language its audience needs.",
  },
  {
    tag: "Languages",
    title: "Built for the whole congregation",
    body: "108 languages recognized, with dedicated models for Malayalam and for Indian languages like Odia, Maithili, and Santali that general tools tend to miss. Tell it which languages your church speaks, or let it detect them.",
  },
  {
    tag: "Correct",
    title: "A human in the loop, live",
    body: "Fix a line and the caption screen, lower third, every phone and every translation update within about a second. Add a glossary of names and terms. Let a second person correct captions from another computer on your network.",
  },
  {
    tag: "Know",
    title: "Speakers, kept apart",
    body: "CaptionBuddy tells voices apart, so the pastor, the worship leader, and the person reading scripture are labeled in the transcript and in exports.",
  },
];

// Where speech is recognized: the choice setup offers.
const listenModes = [
  {
    tag: "Default · Free",
    name: "On this computer",
    body: "Recognition and translation run on the captioning computer. Nothing to sign up for, and nothing to pay.",
    points: [
      "Download the models once: about 0.5 GB for speech, 1.9 GB for translation",
      "Works offline once they're downloaded",
      "108 languages, including Malayalam, Tamil and Telugu",
      "Best on an Apple Silicon Mac or a PC with a graphics card",
    ],
  },
  {
    tag: "Cloud captions · Optional",
    name: "With your church's AssemblyAI account",
    body: "For a laptop that can't keep up on its own. AssemblyAI recognizes the speech, and can translate it too, with an API key your church creates.",
    points: [
      "No speech model to download, so a lighter laptop can caption",
      "About $0.30 an hour of speech at AssemblyAI's list price; the connection closes during songs and silence, so that time isn't billed",
      "If the internet drops mid-service, captions carry on with the computer's own model, if it's downloaded",
      "32 languages; not Malayalam, Tamil or Telugu",
    ],
  },
];

const outputs = [
  { name: "Caption screen", desc: "Full-screen captions on any display, in dark, light, or a green/magenta key color. Adjust size, lines, and language." },
  { name: "Lower third", desc: "A click-through overlay with a transparent or bar look, placed where you want it on screen." },
  { name: "NDI", desc: "Publish the lower third as an NDI source your video switcher can pick up, with transparency intact." },
  { name: "Phones, by QR code", desc: "Anyone on the church Wi-Fi scans a code and reads captions in their own language. Nothing to install." },
  { name: "OBS", desc: "Send captions into your OBS livestream as real closed captions." },
  { name: "YouTube Live", desc: "Post captions straight to a YouTube stream, no OBS needed." },
  { name: "ChurchBuddy app", desc: "Captions in the Transcription & Translation tab of your church's ChurchBuddy app, using your church's pairing code." },
  { name: "Files", desc: "Export any service as text, CSV with speakers, timed text, SRT, or VTT. Record the whole service as 48 kHz audio beside its transcript." },
];

const suite = [
  {
    name: "PresenterBuddy",
    color: "#1E6B8A",
    title: "Lyrics and Scripture, word for word",
    body: "During a song, the captions show the lyrics on the projector instead of a guess at them. When a passage on screen is read aloud, it is replaced by the exact Bible text. Pastor's asides are never swapped for Scripture.",
  },
  {
    name: "ChurchBuddy",
    color: "#0B7261",
    title: "Captions in your church's app",
    body: "Pair CaptionBuddy with your church once. Members follow along live in the ChurchBuddy app, wherever they are.",
  },
];

const steps = [
  { step: "01", title: "Download & open", desc: "Install CaptionBuddy on your Mac or Windows PC. A short setup asks for audio access, your languages, and your input." },
  { step: "02", title: "Choose how it listens", desc: "Download the models once (about 0.5 GB for speech, 1.9 GB for translation) and captions work offline. Or paste your church's AssemblyAI key and skip the downloads." },
  { step: "03", title: "Press Start captions", desc: "Open the caption screen on your projector, add the lower third, or share the QR code with the room." },
];

// Mock of the caption output. Static, flat, and built to match the real screen.
function CaptionMock() {
  const lines = [
    { lang: "EN", text: "For God so loved the world that he gave his one and only Son.", main: true },
    { lang: "ES", text: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito." },
    { lang: "ML", text: "ദൈവം തന്റെ ഏകജാതനായ പുത്രനെ നല്കുവാന്തക്കവണ്ണം ലോകത്തെ സ്നേഹിച്ചു." },
  ];
  return (
    <div className="rounded-xl overflow-hidden ring-1 ring-white/15 shadow-2xl" style={{ background: "#000" }} role="img" aria-label="Example of CaptionBuddy captions in English, Spanish and Malayalam">
      <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "#0F172A" }}>
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#EF4444" }} />
        <span className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.65)" }}>Live · 3 languages</span>
      </div>
      <div className="px-6 py-8 sm:px-10 sm:py-12 space-y-5 text-left">
        {lines.map((l) => (
          <p key={l.lang} className={`flex gap-4 items-baseline ${l.main ? "text-white text-xl sm:text-2xl" : "text-base sm:text-lg"}`} style={l.main ? undefined : { color: "rgba(255,255,255,0.7)" }}>
            <span className="font-mono text-[11px] font-medium tracking-widest shrink-0 w-6" style={{ color: CAP_LIGHT }}>{l.lang}</span>
            <span>{l.text}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

const DownloadButtons = ({ where }) => (
  <div className="flex flex-col items-center gap-3">
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href={MAC_URL}
        className="btn-capb btn btn-lg gap-2"
        data-buddy-mood="happy"
        onClick={() => window.gtag?.("event", "download_click", { app_name: "CaptionBuddy", platform: "macOS_AppleSilicon", location: where })}
      >
        <FaApple className="text-xl" />
        <span>Download for Mac</span>
      </a>
      <a
        href={WIN_URL}
        className="btn-capb btn btn-lg gap-2"
        data-buddy-mood="happy"
        onClick={() => window.gtag?.("event", "download_click", { app_name: "CaptionBuddy", platform: "Windows", location: where })}
      >
        <FaWindows className="text-lg" />
        <span>Download for Windows</span>
      </a>
    </div>
    <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
      Mac (Apple Silicon, macOS 13.3+) · Windows 64-bit · Free
    </span>
  </div>
);

export default function CaptionBuddyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden pt-20 section-light">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <AnimatedSection className="text-center">
            <div className="flex justify-center mb-8">
              <div className="rounded-[22px] overflow-hidden">
                <Image src="/app-icons/caption-buddy.png" alt="CaptionBuddy app icon" width={96} height={96} className="w-24 h-24 object-cover" priority />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-ink mb-6 leading-tight">
              <span className="block font-mono text-[11px] sm:text-[13px] font-medium uppercase tracking-widest mb-6" style={{ color: CAP }}>
                CaptionBuddy · Free live captions for church
              </span>
              Every word, <span style={{ color: CAP }}>in every language.</span>
            </h1>
            <p className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto text-gray-600">
              CaptionBuddy captions your service as it happens and translates it into up to 10 languages at once.
              Recognition and translation run on your own computer, so your service audio stays in the room. On a lighter
              laptop, your church&apos;s own AssemblyAI account can do the listening instead. Free forever.
            </p>

            <DownloadButtons where="hero" />

            <div className="flex flex-wrap gap-4 justify-center text-sm mt-10 text-muted">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" />No Ads</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" />No Subscription</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" />Works Offline</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" />Free Forever</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-surface-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <AnimatedSection key={s.label} delay={i * 0.06} className="text-center">
              <div className="font-heading text-4xl sm:text-5xl" style={{ color: CAP }}>{s.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-gray-500 mt-2">{s.label}</div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Privacy: the headline differentiator */}
      <section className="section-light py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase mb-3 block" style={{ color: CAP }}>
              Private by design
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-6">
              Your service stays <span style={{ color: CAP }}>in your building</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Out of the box, speech recognition, translation, and training all run on the captioning computer. There is
              no cloud service to pay for, no per-minute fee, and your service audio is never uploaded.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4">
              Caption text goes only where you point it: your screens, phones on your Wi-Fi, your stream, or, if you
              turn it on, WorshipBuddy&apos;s servers so your church&apos;s ChurchBuddy app can show it.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Two features send more, and only after you agree to it. Cloud captions stream the audio to AssemblyAI
              under your church&apos;s own account. Remote review uploads short clips of the lines CaptionBuddy
              wasn&apos;t sure of, so people at your church can check them; each clip is deleted once it&apos;s checked,
              or after 14 days.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface-card py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase mb-3 block" style={{ color: CAP }}>
              What&apos;s inside
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              From the sound booth to <span style={{ color: CAP }}>every seat</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Built for churches that caption every week, in more than one language.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-x-12">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={(i % 2) * 0.08}>
                <div className="py-8 border-t border-border">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest" style={{ color: CAP }}>{f.tag}</span>
                  <h3 className="text-xl font-semibold font-heading text-gray-900 mt-2 mb-2">{f.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{f.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Two ways to recognize speech */}
      <section className="section-light py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase mb-3 block" style={{ color: CAP }}>
              Runs on the computer you have
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              Two ways to <span style={{ color: CAP }}>listen</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Setup asks which one you want, and recommends cloud captions when your computer is too light to keep up.
              You can switch any time between services.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {listenModes.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * 0.1}>
                <div className="card-hover p-8 h-full">
                  <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: CAP }}>{m.tag}</span>
                  <h3 className="text-xl font-semibold font-heading text-gray-900 mt-2 mb-2">{m.name}</h3>
                  <p className="text-gray-500 leading-relaxed mb-4">{m.body}</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {m.points.map((t) => (
                      <li key={t} className="flex gap-3"><FaCheck className="mt-1 shrink-0" style={{ color: CAP }} /><span>{t}</span></li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6 max-w-2xl mx-auto">
            AssemblyAI bills your church directly, at its own prices. WorshipBuddy charges nothing and never sees the audio or your key.
          </p>
        </div>
      </section>

      {/* Caption output demo (dark, per the design guide's page rhythm) */}
      <section className="section-dark py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase mb-3 block" style={{ color: CAP_LIGHT }}>
              Send it anywhere
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mb-4">
              One transcript, <span style={{ color: CAP_LIGHT }}>every screen in sync</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Every output reads the same live transcript, so the projector, the stream, and the phones always agree.
              A correction made once shows up everywhere.
            </p>
          </AnimatedSection>

          <AnimatedSection className="max-w-3xl mx-auto mb-16">
            <CaptionMock />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outputs.map((o, i) => (
              <AnimatedSection key={o.name} delay={i * 0.05}>
                <div className="rounded-xl border p-6 h-full" style={{ borderColor: "rgba(255,255,255,0.08)", background: "#162032" }}>
                  <h3 className="font-mono text-[13px] font-medium mb-2" style={{ color: CAP_LIGHT }}>{o.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{o.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Suite integrations */}
      <section className="section-light py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase mb-3 block" style={{ color: CAP }}>
              Better together
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              Wired into the rest of <span style={{ color: CAP }}>your Sunday</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Captions are most accurate when CaptionBuddy knows what is already on screen.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {suite.map((item, i) => (
              <AnimatedSection key={item.name} delay={i * 0.1}>
                <div className="card-hover p-8 h-full">
                  <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: item.color }}>{item.name}</span>
                  <h3 className="text-lg font-semibold font-heading text-gray-900 mt-2 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6 max-w-2xl mx-auto">
            Song lyrics are sent to streams and the ChurchBuddy app only if you turn that on, because it needs a license that covers streaming (such as CCLI Streaming).
          </p>
        </div>
      </section>

      {/* Learns your church */}
      <section className="bg-surface-card py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase mb-3 block" style={{ color: CAP }}>
              Gets better every week
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-6">
              It learns <span style={{ color: CAP }}>your church&apos;s voices</span>
            </h2>
            <p className="text-lg leading-relaxed mb-4 text-gray-600">
              Every correction you make is kept with its audio. After the service, review it. When the computer is idle,
              CaptionBuddy can train on your corrections, right on that machine.
            </p>
            <p className="leading-relaxed mb-4 text-gray-500">
              A new model only goes live if it measures better than the one you have, tested on services it has never trained on.
            </p>
            <p className="leading-relaxed text-gray-500">
              The whole church can help. Turn on remote review, and the lines CaptionBuddy wasn&apos;t sure of show up
              in ChurchBuddy on the web for anyone you give permission to. They listen to a short clip, fix the text,
              and the correction goes back to the captioning computer, even if it was switched off in the meantime.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* How it works */}
      <section className="section-light py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
              Ready for this <span style={{ color: CAP }}>Sunday</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">There is a demo mode, so you can see captions before you plug anything in.</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.15}>
                <div className="card-hover p-8 h-full text-center">
                  <div className="text-5xl font-bold mb-4 opacity-30" style={{ color: CAP }}>{item.step}</div>
                  <h3 className="text-xl font-semibold font-heading text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.2}>
            <div className="mt-12 max-w-2xl mx-auto card p-6">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest mb-3" style={{ color: CAP }}>What you need</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  "Mac: Apple Silicon (M1 or newer), macOS 13.3 or later. Intel Macs are not supported.",
                  "Windows: a 64-bit PC. A graphics card (NVIDIA, AMD or Intel) makes captions on the computer faster.",
                  "16 GB of memory recommended to caption on the computer. A lighter laptop can use cloud captions instead.",
                  "A feed from your sound system or a microphone.",
                ].map((t) => (
                  <li key={t} className="flex gap-3"><FaCheck className="mt-1 shrink-0" style={{ color: CAP }} /><span>{t}</span></li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface-card py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900">Questions</h2>
          </AnimatedSection>
          <div>
            {captionBuddyFaqs.map((f) => (
              <AnimatedSection key={f.q}>
                <div className="py-6 border-t border-border">
                  <h3 className="text-lg font-semibold font-heading text-gray-900 mb-2">{f.q}</h3>
                  <p className="text-gray-500 leading-relaxed">{f.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="section-light py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="flex justify-center mb-6">
              <div className="rounded-[18px] overflow-hidden">
                <Image src="/app-icons/caption-buddy.png" alt="CaptionBuddy" width={72} height={72} className="w-[72px] h-[72px] object-cover" />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-6">
              Let everyone <span style={{ color: CAP }}>follow along</span>
            </h2>
            <p className="text-lg mb-10 max-w-2xl mx-auto text-gray-600">
              CaptionBuddy is free for every church. No ads, no subscription, and the app updates itself.
            </p>
            <DownloadButtons where="footer" />
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
