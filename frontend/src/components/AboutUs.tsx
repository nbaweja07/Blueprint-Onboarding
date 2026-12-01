import Chatbot from "./Chatbot";
import pod from "../data/pod.json";
import DevCard from "./DevCard";
export default function AboutUs() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5"
          aria-label="Main navigation"
        >
          <a href="#about" className="text-xl font-bold text-blue-800">
            {pod.name}
          </a>

        </nav>
      </header>

      <main>
        <section
            id="about"
            className="w-full bg-slate-950 bg-cover bg-center bg-no-repeat text-white"
            style={{
                backgroundImage:
                "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/images/images.jpg')",
            }}
            >
            <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
                <p className="mb-4 text-sm font-semibold tracking-widest text-white/90">
                ABOUT US
                </p>

                <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
                Meet {pod.name}.
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
                {pod.mission}
                </p>

                <a
                href="#team"
                className="mt-8 inline-block rounded-xl bg-white px-5 py-3 font-semibold text-blue-900 hover:bg-blue-50"
                >
                Meet the team
                </a>
            </div>
        </section>

        <section id="team"
        className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Our team:
          </h2>

          {pod.isSample && (
            <p className="mt-5 rounded-lg bg-blue-100 p-4 text-sm text-blue-950">
              Sample content: replace the pod name, mission, and profiles
              before submitting.
            </p>
          )}

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pod.members.map((member) => (
              <DevCard key={member.id} member={member} />
            ))}
          </div>
        </section>
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <Chatbot  />
      </div>
      </main>

    </div>
  );
}