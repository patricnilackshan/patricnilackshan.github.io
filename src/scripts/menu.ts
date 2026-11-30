type Mode = "menu" | "screen";
type Device = "keyboard" | "gamepad" | "pointer";

const key = (label: string) => `<span class="kbd">${label}</span>`;
const pad = (button: "A" | "B") => `<span class="btn-${button.toLowerCase()}">${button}</span>`;
const prompt = (keys: string, action: string) => `<span class="p">${keys}${action}</span>`;

export function startMenu() {
  const root = document.documentElement;
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  const prompts = document.querySelector<HTMLElement>("[data-prompts]");
  if (!menu) return;

  const tabs = Array.from(menu.querySelectorAll<HTMLAnchorElement>("[data-tab]"));
  const screens = new Map(
    Array.from(document.querySelectorAll<HTMLElement>("[data-screen]")).map((s) => [s.dataset.screen!, s]),
  );
  const wide = window.matchMedia("(min-width: 961px)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  let index = 0;
  let mode: Mode = "menu";
  let device: Device = "keyboard";

  const isTyping = () => {
    const el = document.activeElement;
    return el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
  };

  const renderPrompts = () => {
    if (!prompts) return;
    let html = "";
    if (isTyping()) {
      html = prompt(key("Esc"), "Clear search");
    } else if (device === "gamepad") {
      html =
        mode === "menu"
          ? prompt(key("D-pad"), "Choose") + prompt(pad("A"), "Open")
          : prompt(key("Stick"), "Scroll") + prompt(pad("B"), "Back");
    } else {
      html =
        mode === "menu"
          ? prompt(key("↑") + key("↓"), "Choose") + prompt(key("Enter"), "Open")
          : prompt(key("Esc"), "Back to menu") + prompt(key("Tab"), "Next link");
    }
    prompts.innerHTML = html;
  };

  const setMode = (next: Mode) => {
    mode = next;
    root.dataset.mode = next;
    renderPrompts();
  };

  const select = (next: number, { focus = false, scroll = true } = {}) => {
    index = (next + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      const screen = screens.get(tab.dataset.tab!);
      if (screen) screen.hidden = !on;
    });
    const id = tabs[index].dataset.tab!;
    if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
    const focusInMenu = menu.contains(document.activeElement);
    if (focus || focusInMenu) tabs[index].focus({ preventScroll: true });
    if (scroll) {
      if (wide.matches) window.scrollTo({ top: 0 });
      else if (menu.getBoundingClientRect().top < 0 || window.scrollY > menu.offsetTop) menu.scrollIntoView({ block: "start" });
    }
  };

  const enter = () => {
    const screen = screens.get(tabs[index].dataset.tab!);
    if (!screen) return;
    setMode("screen");
    screen.focus({ preventScroll: true });
    if (!wide.matches) menu.scrollIntoView({ block: "start" });
  };

  const back = () => {
    if (isTyping()) (document.activeElement as HTMLElement).blur();
    setMode("menu");
    tabs[index].focus({ preventScroll: true });
    if (wide.matches) window.scrollTo({ top: 0 });
    else menu.scrollIntoView({ block: "start" });
  };

  // Start on the screen named in the URL, if any.
  const start = tabs.findIndex((t) => `#${t.dataset.tab}` === location.hash);
  select(start >= 0 ? start : 0, { scroll: false });
  setMode("menu");

  // Pointer: hovering a menu item previews it after a short pause, clicking opens it.
  let hoverTimer = 0;
  tabs.forEach((tab, i) => {
    tab.addEventListener("pointerenter", () => {
      if (!finePointer.matches) return;
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => {
        if (i !== index) select(i, { scroll: false });
      }, 90);
    });
    tab.addEventListener("pointerleave", () => window.clearTimeout(hoverTimer));
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      device = "pointer";
      select(i, { scroll: !wide.matches });
      setMode("menu");
      tab.focus({ preventScroll: true });
    });
  });

  // Focus moving into a screen, by mouse or Tab, means the player is in that screen.
  document.getElementById("main")?.addEventListener("focusin", () => {
    if (mode !== "screen") setMode("screen");
    else renderPrompts();
  });
  menu.addEventListener("focusin", () => mode !== "menu" && setMode("menu"));
  document.addEventListener("focusout", () => requestAnimationFrame(renderPrompts));

  document.addEventListener("pointerdown", () => {
    device = "pointer";
  });

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    device = "keyboard";

    if (event.key === "Escape") {
      const input = document.activeElement;
      if (input instanceof HTMLInputElement && input.value) return; // the search clears itself first
      if (mode === "screen" || isTyping()) {
        event.preventDefault();
        back();
      }
      return;
    }

    if (isTyping()) return;

    if (event.key === "/") {
      event.preventDefault();
      const games = tabs.findIndex((t) => t.dataset.tab === "games");
      if (games >= 0) select(games);
      setMode("screen");
      document.getElementById("game-search")?.focus();
      renderPrompts();
      return;
    }

    const digit = Number(event.key);
    if (Number.isInteger(digit) && digit >= 1 && digit <= tabs.length) {
      event.preventDefault();
      select(digit - 1, { focus: true });
      setMode("menu");
      return;
    }

    if (mode !== "menu") return;

    switch (event.key) {
      case "ArrowDown":
      case "s":
      case "S":
        event.preventDefault();
        select(index + 1, { focus: true });
        break;
      case "ArrowUp":
      case "w":
      case "W":
        event.preventDefault();
        select(index - 1, { focus: true });
        break;
      case "Home":
        event.preventDefault();
        select(0, { focus: true });
        break;
      case "End":
        event.preventDefault();
        select(tabs.length - 1, { focus: true });
        break;
      case "Enter":
      case "ArrowRight":
      case "d":
      case "D":
      case " ":
        event.preventDefault();
        enter();
        break;
    }
    renderPrompts();
  });

  // Controller support through the Gamepad API.
  let polling = false;
  const held = new Set<string>();
  let repeatAt = 0;

  const poll = (now: number) => {
    const gamepad = navigator.getGamepads?.().find((g) => g && g.connected);
    if (!gamepad) {
      polling = false;
      return;
    }
    const pressed = (i: number) => Boolean(gamepad.buttons[i]?.pressed);
    const stickY = gamepad.axes[1] ?? 0;

    const edge = (name: string, down: boolean, action: () => void) => {
      if (down && !held.has(name)) {
        held.add(name);
        if (device !== "gamepad") {
          device = "gamepad";
          renderPrompts();
        }
        action();
      } else if (!down) held.delete(name);
    };

    if (mode === "menu") {
      const up = pressed(12) || stickY < -0.6;
      const down = pressed(13) || stickY > 0.6;
      if ((up || down) && now >= repeatAt) {
        device = "gamepad";
        select(index + (down ? 1 : -1), { focus: true });
        renderPrompts();
        repeatAt = now + (held.has("dir") ? 140 : 320);
        held.add("dir");
      } else if (!up && !down) {
        held.delete("dir");
        repeatAt = 0;
      }
      edge("a", pressed(0) || pressed(15), enter);
    } else {
      const dy = (pressed(13) ? 1 : 0) - (pressed(12) ? 1 : 0) || (Math.abs(stickY) > 0.2 ? stickY : 0);
      if (dy) {
        if (device !== "gamepad") {
          device = "gamepad";
          renderPrompts();
        }
        window.scrollBy({ top: dy * 18 });
      }
      edge("b", pressed(1) || pressed(14), back);
    }

    requestAnimationFrame(poll);
  };

  const startPolling = () => {
    if (polling) return;
    polling = true;
    requestAnimationFrame(poll);
  };

  window.addEventListener("gamepadconnected", () => {
    device = "gamepad";
    renderPrompts();
    startPolling();
  });
  if (navigator.getGamepads?.().some((g) => g && g.connected)) startPolling();

  window.addEventListener("hashchange", () => {
    const i = tabs.findIndex((t) => `#${t.dataset.tab}` === location.hash);
    if (i >= 0 && i !== index) select(i);
  });
}
