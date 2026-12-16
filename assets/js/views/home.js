export const homeView = `<section
      id="home"
      class="relative overflow-hidden bg-grid-slate pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div class="lg:col-span-7 space-y-6">
            <div
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs sm:text-sm font-medium"
            >
              <span class="relative flex h-2.5 w-2.5">
                <span
                  class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                ></span>
                <span
                  class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"
                ></span>
              </span>
              Bekasi, Indonesia • Available for Collaboration
            </div>

            <h1
              class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              Halo, saya
              <span
                class="bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent"
                >Adnan Lutfi</span
              >
            </h1>

            <p
              class="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200"
            >
              Software Engineer
              <span class="text-indigo-600 dark:text-indigo-400"
                >(Fullstack & Backend Focus)</span
              >
            </p>

            <p
              class="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              Berpengalaman membangun arsitektur backend berperforma tinggi
              dengan <strong>Node.js, NestJS, dan Express.js</strong> serta
              pengembangan aplikasi fullstack modern menggunakan
              <strong>Vue.js, React, dan Angular</strong>. Fokus pada optimasi
              database, manajemen cache (Redis), dan arsitektur kode yang
              scalable.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="{{projects}}"
                :aria-current="activePage === 'projects' ? 'page' : null"
                :class="activePage === 'projects' ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : ''"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all"
              >
                Lihat Portofolio
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </a>
              <a
                href="https://github.com/lutfiadnan92"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold transition-all"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fill-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
                GitHub (@lutfiadnan92)
              </a>
              <a
                href="https://www.linkedin.com/in/adnan-lutfi-120992"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold transition-all"
              >
                <svg
                  class="w-5 h-5 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                  />
                </svg>
                LinkedIn
              </a>
            </div>

            <div
              class="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 max-w-lg"
            >
              <div>
                <div
                  class="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400"
                >
                  8+
                </div>
                <div
                  class="text-xs sm:text-sm text-slate-500 dark:text-slate-400"
                >
                  Tahun Berkarya
                </div>
              </div>
              <div>
                <div
                  class="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400"
                >
                  37+
                </div>
                <div
                  class="text-xs sm:text-sm text-slate-500 dark:text-slate-400"
                >
                  GitHub Repos
                </div>
              </div>
              <div>
                <div
                  class="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400"
                >
                  8
                </div>
                <div
                  class="text-xs sm:text-sm text-slate-500 dark:text-slate-400"
                >
                  Perusahaan & Proyek
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div
              class="relative rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl"
            >
              <div class="flex items-center gap-4 mb-6">
                <div class="relative">
                  <img
                    src="https://avatars.githubusercontent.com/u/lutfiadnan92"
                    onerror="
                      this.onerror = null;
                      this.src =
                        'https://placehold.co/160x160/4f46e5/ffffff?text=AL';
                    "
                    alt="Foto Profil Adnan Lutfi"
                    class="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-500 shadow-md"
                  />
                  <span
                    class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"
                    title="Online / Active"
                  ></span>
                </div>
                <div>
                  <h2 class="text-xl font-bold">Adnan Lutfi</h2>
                  <p
                    class="text-sm text-slate-500 dark:text-slate-400 font-mono"
                  >
                    @lutfiadnan92
                  </p>
                  <span
                    class="inline-block mt-1.5 text-xs px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                  >
                    S.Kom • STMIK Adhi Guna Palu
                  </span>
                </div>
              </div>

              <div
                class="rounded-2xl bg-slate-950 text-slate-200 p-4 font-mono text-xs sm:text-sm overflow-x-auto border border-slate-800"
              >
                <div
                  class="flex items-center gap-1.5 mb-3 pb-2 border-b border-slate-800"
                >
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span class="ml-2 text-[11px] text-slate-400"
                    >engineer.profile.ts</span
                  >
                </div>
                <pre
                  class="leading-relaxed"
                ><code><span class="text-indigo-400">const</span> <span class="text-sky-300">adnan</span> = {
  role: <span class="text-emerald-400">'Fullstack & Backend Engineer'</span>,
  location: <span class="text-emerald-400">'Bekasi, Indonesia'</span>,
  coreStack: [
    <span class="text-amber-300">'Node.js'</span>, <span class="text-amber-300">'NestJS'</span>, <span class="text-amber-300">'Express.js'</span>,
    <span class="text-amber-300">'PostgreSQL'</span>, <span class="text-amber-300">'Redis'</span>, <span class="text-amber-300">'Vue/React'</span>
  ],
  focus: <span class="text-emerald-400">'Scalable APIs & Clean Architecture'</span>
};</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
