export const headerView = `<header
  class="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800/80"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">
      <a
        href="{{home}}"
        data-route="home"
        class="flex items-center gap-2.5 group"
      >
        <div
          class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md group-hover:scale-105 transition-transform"
        >
          AL
        </div>
        <div>
          <span
            class="font-bold tracking-tight text-base sm:text-lg block leading-none"
            >Adnan Lutfi</span
          >
          <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400"
            >Software Engineer</span
          >
        </div>
      </a>

      <nav
        class="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        <a
          href="{{home}}"
          data-route="home"
          class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >Tentang</a
        >
        <a
          href="{{projects}}"
          data-route="projects"
          class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >Portofolio</a
        >
        <a
          href="{{experience}}"
          data-route="experience"
          class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >Pengalaman</a
        >
        <a
          href="{{skills}}"
          data-route="skills"
          class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >Keahlian</a
        >
        <a
          href="{{contact}}"
          data-route="contact"
          class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >Kontak</a
        >
      </nav>

      <div class="flex items-center gap-2">
        <button
          @click="toggleDarkMode()"
          aria-label="Toggle Theme"
          class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
        >
          <svg
            x-show="!darkMode"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            ></path>
          </svg>
          <svg
            x-show="darkMode"
            x-cloak
            class="w-5 h-5 text-amber-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            ></path>
          </svg>
        </button>

        <a
          href="{{contact}}"
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm transition-colors"
        >
          Hubungi Saya
        </a>

        <button
          @click="mobileMenu = !mobileMenu"
          aria-label="Menu"
          class="md:hidden p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
        >
          <svg
            x-show="!mobileMenu"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
          <svg
            x-show="mobileMenu"
            x-cloak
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
    </div>

    <div
      x-show="mobileMenu"
      x-transition
      x-cloak
      class="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 space-y-2"
    >
      <a
        @click="mobileMenu = false"
        href="{{home}}"
        data-route="home"
        class="block px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 font-medium"
        >Tentang</a
      >
      <a
        @click="mobileMenu = false"
        href="{{projects}}"
        data-route="projects"
        class="block px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 font-medium"
        >Portofolio</a
      >
      <a
        @click="mobileMenu = false"
        href="{{experience}}"
        data-route="experience"
        class="block px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 font-medium"
        >Pengalaman</a
      >
      <a
        @click="mobileMenu = false"
        href="{{skills}}"
        data-route="skills"
        class="block px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 font-medium"
        >Keahlian</a
      >
      <a
        @click="mobileMenu = false"
        href="{{contact}}"
        data-route="contact"
        class="block px-3 py-2.5 rounded-xl bg-indigo-600 text-white font-medium text-center"
        >Hubungi Saya</a
      >
    </div>
  </div>
</header>
`;
