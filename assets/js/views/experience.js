export const experienceView = `<section
      id="experience"
      class="py-20 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span
              class="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold"
              >Career Journey</span
            >
            <h2 class="text-2xl sm:text-4xl font-extrabold mt-1">
              Pengalaman Profesional
            </h2>
          </div>

          <div
            class="inline-flex flex-wrap p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            <button
              @click="expFilter = 'all'"
              :class="expFilter === 'all' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
              class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all"
            >
              Semua (8)
            </button>
            <button
              @click="expFilter = 'Backend'"
              :class="expFilter === 'Backend' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
              class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all"
            >
              Backend
            </button>
            <button
              @click="expFilter = 'Fullstack'"
              :class="expFilter === 'Fullstack' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
              class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all"
            >
              Fullstack
            </button>
            <button
              @click="expFilter = 'Frontend'"
              :class="expFilter === 'Frontend' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
              class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all"
            >
              Frontend
            </button>
          </div>
        </div>

        <div
          class="relative border-l-2 border-indigo-500/30 ml-3 sm:ml-6 space-y-8"
        >
          <template x-for="(exp, index) in filteredExperiences" :key="index">
            <div class="relative pl-6 sm:pl-10">
              <span
                :class="exp.current ? 'bg-emerald-500 ring-4 ring-emerald-500/20' : 'bg-indigo-600 ring-4 ring-indigo-500/20'"
                class="absolute -left-[9px] top-6 w-4 h-4 rounded-full"
              ></span>

              <div
                class="rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 transition-colors"
              >
                <div
                  class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3"
                >
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <h3
                        class="text-lg sm:text-xl font-bold"
                        x-text="exp.company"
                      ></h3>
                      <span
                        x-show="exp.current"
                        class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      >
                        Present
                      </span>
                    </div>
                    <p
                      class="text-sm font-semibold text-indigo-600 dark:text-indigo-400"
                      x-text="exp.role"
                    ></p>
                  </div>
                  <span
                    class="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 self-start sm:self-center"
                    x-text="exp.period"
                  ></span>
                </div>

                <ul
                  class="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 list-disc list-inside mb-4"
                >
                  <template x-for="point in exp.highlights" :key="point">
                    <li x-text="point"></li>
                  </template>
                </ul>

                <div
                  class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800"
                >
                  <template x-for="tech in exp.stack" :key="tech">
                    <span
                      class="text-xs font-mono px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                      x-text="tech"
                    ></span>
                  </template>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </section>`;
