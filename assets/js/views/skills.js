export const skillsView = `<section id="skills" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-8 space-y-6">
            <div>
              <span
                class="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold"
                >Tech Stack</span
              >
              <h2 class="text-2xl sm:text-3xl font-extrabold mt-1">
                Keahlian & Teknologi
              </h2>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <template x-for="group in skillGroups" :key="group.title">
                <div
                  class="rounded-2xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <h3
                    class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2"
                  >
                    <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
                    <span x-text="group.title"></span>
                  </h3>
                  <div class="flex flex-wrap gap-2">
                    <template x-for="skill in group.items" :key="skill">
                      <span
                        class="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                        x-text="skill"
                      ></span>
                    </template>
                  </div>
                </div>
              </template>
            </div>
          </div>

          <div id="about" class="lg:col-span-4 space-y-6">
            <div>
              <span
                class="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold"
                >Background</span
              >
              <h2 class="text-2xl sm:text-3xl font-extrabold mt-1">
                Pendidikan
              </h2>
            </div>

            <div
              class="rounded-2xl p-6 bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-lg"
            >
              <span class="text-xs font-mono px-2.5 py-1 rounded-md bg-white/15"
                >2010 - 2014</span
              >
              <h3 class="text-xl font-bold mt-4">
                Bachelor of Computer Science (S.Kom)
              </h3>
              <p class="text-indigo-100 text-sm mt-1">STMIK Adhi Guna Palu</p>
              <hr class="my-4 border-white/20" />
              <p class="text-xs sm:text-sm text-indigo-100 leading-relaxed">
                Memulai perjalanan pemrograman sejak masa kuliah dengan
                membangun sistem informasi akademik kampus, hingga berkembang
                menjadi Software Engineer yang menangani sistem skala
                enterprise, perbankan/fintech, dan kesehatan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>`;
