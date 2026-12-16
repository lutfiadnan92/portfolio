export const contactView = `<section id="contact" class="py-20 bg-slate-900 text-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span
          class="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold"
          >Get In Touch</span
        >
        <h2 class="text-3xl sm:text-4xl font-extrabold mt-2">
          Mari Berdiskusi & Berkolaborasi
        </h2>
        <p class="text-slate-400 mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Tertarik mendiskusikan proyek pengembangan aplikasi backend,
          fullstack, atau peluang kerja sama? Jangan ragu untuk menghubungi saya
          langsung.
        </p>

        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 text-left"
        >
          <div
            class="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between"
          >
            <div>
              <span class="text-xs font-mono text-indigo-400">Email</span>
              <p class="font-semibold text-sm mt-1 break-all">
                adnanlutfi92@gmail.com
              </p>
            </div>
            <button
              @click="copyText('adnanlutfi92@gmail.com', 'Email berhasil disalin!')"
              class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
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
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                ></path>
              </svg>
              Salin Email
            </button>
          </div>

          <div
            class="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between"
          >
            <div>
              <span class="text-xs font-mono text-emerald-400"
                >Phone / WhatsApp</span
              >
              <p class="font-semibold text-sm mt-1">0812 9260 2641</p>
            </div>
            <button
              @click="copyText('081292602641', 'Nomor telepon berhasil disalin!')"
              class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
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
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                ></path>
              </svg>
              Salin Nomor
            </button>
          </div>

          <a
            href="https://github.com/lutfiadnan92"
            target="_blank"
            rel="noopener noreferrer"
            class="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-indigo-500 transition-colors flex flex-col justify-between"
          >
            <div>
              <span class="text-xs font-mono text-sky-400">GitHub</span>
              <p class="font-semibold text-sm mt-1">github.com/lutfiadnan92</p>
            </div>
            <span
              class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-400"
            >
              Kunjungi Profil →
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/adnan-lutfi-120992"
            target="_blank"
            rel="noopener noreferrer"
            class="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-indigo-500 transition-colors flex flex-col justify-between"
          >
            <div>
              <span class="text-xs font-mono text-blue-400">LinkedIn</span>
              <p class="font-semibold text-sm mt-1">in/adnan-lutfi-120992</p>
            </div>
            <span
              class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-400"
            >
              Terhubung →
            </span>
          </a>
        </div>

        <footer
          class="mt-16 pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2"
        >
          <p>
            © <span x-text="new Date().getFullYear()"></span> Adnan Lutfi. All
            rights reserved.
          </p>
          <p>Dibangun dengan Tailwind CSS & Alpine.js • Bekasi, Indonesia</p>
        </footer>
      </div>
    </section>`;
