export function projectFeature() {
  return {
    openModal(project) {
      this.selectedProject = project;
    },
  };
}
export function clipboardFeature() {
  return {
    async copyText(text, msg) {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const el = document.createElement("textarea");
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        el.remove();
      }
      this.toast.message = msg;
      this.toast.show = true;
      setTimeout(() => {
        this.toast.show = false;
      }, 3000);
    },
  };
}
