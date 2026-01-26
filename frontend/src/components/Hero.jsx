import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#5b2ad1] to-[#1db6ff] pointer-events-none" />
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_55%)] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 py-20">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-lg">
          <span className="text-xs font-semibold tracking-wide">
            Bright City Platform
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-white text-4xl md:text-6xl font-extrabold leading-tight">
          Easily Report & Track <br />
          City Problems Online
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-white/80 text-base md:text-lg max-w-2xl">
          A Smart Urban Development platform where citizens can upload issues
          like streetlight failures, potholes, waste problems with photos and
          location. Officers resolve complaints and admins monitor yearly
          analytics.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/create"
            className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:scale-[1.02] transition shadow-lg"
          >
            Raise Issue 🚀
          </Link>

          <Link
            to="/register"
            className="px-6 py-3 rounded-xl bg-white/10 text-white border border-white/30 font-semibold hover:bg-white/20 transition backdrop-blur-lg"
          >
            Create Account
          </Link>
        </div>

        {/* Showcase Cards */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-lg text-white">
            <h3 className="font-bold text-lg">📸 Upload Photos</h3>
            <p className="text-sm text-white/70 mt-2">
              Citizens can upload problem images & details for faster resolution.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-lg text-white">
            <h3 className="font-bold text-lg">🗺️ Live Map Location</h3>
            <p className="text-sm text-white/70 mt-2">
              Add accurate location to complaints using interactive maps.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-lg text-white">
            <h3 className="font-bold text-lg">📊 Yearly Analytics</h3>
            <p className="text-sm text-white/70 mt-2">
              Admin dashboard shows statistics & charts for better planning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}