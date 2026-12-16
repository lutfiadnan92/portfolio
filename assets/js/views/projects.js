export const projectsView = `<section id="projects" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span
              class="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold"
              >Featured Repositories</span
            >
            <h2 class="text-2xl sm:text-4xl font-extrabold mt-1">
              Portofolio Proyek Pilihan
            </h2>
            <p class="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Aplikasi web interaktif dari repositori GitHub
              <code
                class="text-xs px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800"
                >lutfiadnan92</code
              >
              yang siap digunakan dan dapat diklik untuk melihat
              pratinjau/screenshot detail.
            </p>
          </div>
          <a
            href="https://github.com/lutfiadnan92?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Semua Repositori di GitHub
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
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              ></path>
            </svg>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <template x-for="project in projects" :key="project.id">
            <article
              class="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                @click="openModal(project)"
                class="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden cursor-pointer border-b border-slate-200 dark:border-slate-800"
              >
                <div
                  class="absolute top-0 inset-x-0 z-10 h-6 bg-slate-900/80 backdrop-blur-sm px-3 flex items-center justify-between"
                >
                  <div class="flex items-center gap-1">
                    <span class="w-2 h-2 rounded-full bg-rose-400"></span>
                    <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                  </div>
                  <span
                    class="text-[10px] font-mono text-slate-300 truncate max-w-[160px]"
                    x-text="project.repoPath"
                  ></span>
                </div>

                <img
                  :src="project.screenshot"
                  :alt="'Screenshot ' + project.title"
                  onerror="
                    this.onerror = null;
                    this.src =
                      'https://placehold.co/800x450/1e293b/94a3b8?text=Preview+Screenshot';
                  "
                  class="w-full h-full object-cover pt-6 group-hover:scale-105 transition-transform duration-500"
                />

                <div
                  class="absolute inset-0 bg-indigo-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <span
                    class="px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold shadow-lg flex items-center gap-1.5"
                  >
                    <svg
                      class="w-4 h-4 text-indigo-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      ></path>
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      ></path>
                    </svg>
                    Lihat Preview & Detail
                  </span>
                </div>
              </div>

              <div class="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span
                      class="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                      x-text="project.category"
                    ></span>
                    <span class="text-xs text-slate-400 font-mono"
                      >Web App</span
                    >
                  </div>
                  <h3
                    class="text-xl font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                    x-text="project.title"
                  ></h3>
                  <p
                    class="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed"
                    x-text="project.description"
                  ></p>
                </div>

                <div class="space-y-4">
                  <div class="flex flex-wrap gap-1.5">
                    <template x-for="tag in project.tags" :key="tag">
                      <span
                        class="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        x-text="tag"
                      ></span>
                    </template>
                  </div>

                  <div
                    class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2"
                  >
                    <a
                      :href="project.githubUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      <svg
                        class="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                      Source Code
                    </a>
                    <a
                      :href="project.liveDemo"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Buka Demo ↗
                    </a>
                    <button
                      @click="openModal(project)"
                      class="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                    >
                      Screenshot Preview
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </template>
        </div>
      </div>
    </section>
    <div
      x-show="selectedProject"
      x-transition.opacity
      x-cloak
      @keydown.escape.window="selectedProject = null"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
    >
      <div
        @click.outside="selectedProject = null"
        class="w-full max-w-3xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <template x-if="selectedProject">
          <div>
            <div
              class="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between"
            >
              <div>
                <span
                  class="text-xs font-mono text-indigo-600 dark:text-indigo-400"
                  x-text="selectedProject.repoPath"
                ></span>
                <h3
                  class="text-xl font-bold"
                  x-text="selectedProject.title"
                ></h3>
              </div>
              <button
                @click="selectedProject = null"
                class="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>

            <div class="bg-slate-100 dark:bg-slate-950 p-4 sm:p-6">
              <div
                class="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md"
              >
                <img
                  :src="selectedProject.screenshot"
                  :alt="selectedProject.title"
                  class="w-full max-h-[380px] object-cover"
                />
              </div>
              <p class="text-[11px] font-mono text-slate-500 mt-2 text-center">
                *Ganti URL <code class="text-indigo-500">screenshot</code> pada
                konfigurasi script dengan path gambar hasil tangkapan layar
                aplikasi Anda (misal: <code>./screenshots/motomesh.png</code>).
              </p>
            </div>

            <div class="p-6 space-y-4">
              <p
                class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                x-text="selectedProject.fullDescription"
              ></p>

              <div>
                <h4 class="text-xs font-mono uppercase text-slate-400 mb-2">
                  Fitur Utama
                </h4>
                <ul
                  class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300"
                >
                  <template
                    x-for="feat in selectedProject.features"
                    :key="feat"
                  >
                    <li class="flex items-center gap-2">
                      <svg
                        class="w-4 h-4 text-emerald-500 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                      <span x-text="feat"></span>
                    </li>
                  </template>
                </ul>
              </div>

              <div
                class="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-end gap-3"
              >
                <button
                  @click="selectedProject = null"
                  class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Tutup
                </button>
                <a
                  :href="selectedProject.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm"
                >
                  Buka Repository GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>`;
