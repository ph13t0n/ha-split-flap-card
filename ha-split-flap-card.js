const SPLIT_FLAP_CARD_VERSION = "1.0.0";
const SFC_REPO_URL = "https://github.com/ph13t0n/ha-split-flap-card";
const SFC_ISSUE_URL = `${SFC_REPO_URL}/issues/new`;
const SFC_DEFAULT_TEXT = "SPLIT-FLAP";

const SFC_THEMES = {
  mechanical_gold: { label: "Default / Mechanical Gold", description: "Dark mechanical split-flap style with warm gold text.", bg: "#101010", top: "#252525", bottom: "#080808", line: "#010101", border: "#313131", text: "#ffc02e", font: "Roboto Condensed, Arial Narrow, sans-serif", weight: 900 },
  kiosk_gold: { label: "Kiosk Gold", description: "High-contrast kiosk display with gold lettering.", bg: "#101010", top: "#252525", bottom: "#080808", line: "#010101", border: "#313131", text: "#ffc02e", font: "Roboto Condensed, Arial Narrow, sans-serif", weight: 900 },
  classic_airport: { label: "Classic Airport", description: "Dark airport wayfinding sign style with clear yellow lettering.", bg: "#152228", top: "#213239", bottom: "#091216", line: "#05090c", border: "#32454d", text: "#f3d54e", font: "Barlow Condensed, Arial Narrow, sans-serif", weight: 900 },
  arlanda_express: { label: "Arlanda Express", description: "Dark blue airport rail display with yellow lettering.", bg: "#061b3d", top: "#0b2f67", bottom: "#020d24", line: "#020716", border: "#143766", text: "#f4cf3f", font: "Barlow Condensed, Arial Narrow, sans-serif", weight: 900 },
  terminal_amber: { label: "Terminal Amber", description: "Amber terminal style with dark glyphs on bright flaps.", bg: "#f2cf4b", top: "#f7dc74", bottom: "#d6b02b", line: "#8b7013", border: "#aa8c19", text: "#13212b", font: "Roboto Mono, monospace", weight: 900 },
  monochrome: { label: "Monochrome", description: "Minimal black-and-white display style.", bg: "#080808", top: "#151515", bottom: "#000000", line: "#000000", border: "#262626", text: "#ffffff", font: "Roboto Mono, monospace", weight: 900 },
  home_assistant_blue: { label: "Home Assistant Blue", description: "Dark display using Home Assistant blue as the main text color.", bg: "#0b1118", top: "#172430", bottom: "#05090d", line: "#020406", border: "#1d3444", text: "#03a9f4", font: "Roboto Condensed, Arial Narrow, sans-serif", weight: 900 },
  sweden_delight: { label: "Nordic Wayfinding", description: "Swedish blue/yellow high-contrast wayfinding style.", bg: "#005293", top: "#006aa7", bottom: "#003f73", line: "#002f56", border: "#0a5f91", text: "#fecb00", font: "Sweden Sans, Noto Sans, Arial, sans-serif", weight: 900 },
  terminal_blue_orange: { label: "Terminal Blue / Orange", description: "Retro terminal signage with deep blue panels and orange information color.", bg: "#06173a", top: "#0d2b63", bottom: "#020b20", line: "#010614", border: "#17366e", text: "#f59b2e", font: "Barlow Condensed, Arial Narrow, sans-serif", weight: 900 },
  gate_orange: { label: "Gate Orange", description: "Orange gate-board inspired display with dark navy lettering.", bg: "#e88d2d", top: "#f5a64c", bottom: "#b96517", line: "#8a4710", border: "#986522", text: "#071a3a", font: "Barlow Condensed, Arial Narrow, sans-serif", weight: 900 }
};

const SFC_FONT_PRESETS = {
  theme_default: { label: "Theme default", description: "Uses the selected card theme typography.", family: null, weight: null, sample: "THEME" },
  mechanical: { label: "Mechanical", description: "Classic split-flap / mechanical display look.", family: "Roboto Condensed, Arial Narrow, sans-serif", weight: 900, sample: "MECH" },
  transit: { label: "Transit", description: "Airport, railway station and departure board style.", family: "Barlow Condensed, Arial Narrow, sans-serif", weight: 900, sample: "GATE" },
  clean: { label: "Clean", description: "Modern dashboard-friendly UI typography.", family: "Inter, system-ui, sans-serif", weight: 800, sample: "INFO" },
  mono: { label: "Mono", description: "Technical terminal / monospace display style.", family: "Roboto Mono, monospace", weight: 800, sample: "MONO" },
  custom: { label: "Custom", description: "Enter your CSS font-family in Advanced styling → Font family. Example: Bitter, serif.", family: "system-ui, sans-serif", weight: 800, sample: "CSTM" }
};

const SFC_CHARSETS = {
  en: " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?'-/()",
  sv: " ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789.,:!?'-/()",
  nordic: " ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖÆØ0123456789.,:!?'-/()",
  western: " ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖÜÆØßÉÈÑÇ0123456789.,:!?'-/()",
  weather: " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789°%.,:!?+-/↗↘↑↓",
  weather_sv: " ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789°%.,:!?+-/↗↘↑↓",
  extended: " ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖÆØÜÉÈÑÇ0123456789.,:!?'-/()[]{}+%°@#&*_=↗↘↑↓",
  custom: ""
};

const SFC_DEFAULTS = {
  source: "text", text: SFC_DEFAULT_TEXT, entity: "", attribute: "", segments_mode: "auto", segments: 16,
  theme: "mechanical_gold", font_preset: "theme_default", font_size: 60, font_style: "normal", letter_spacing: -1,
  letter_vertical_offset: -9, text_transform: "uppercase", text_glow: "off", align: "center", language: "sv", charset: "sv",
  pad_character: " ", pad_mode: "end", clock_format: "HH:mm:ss", clock_tick_interval: 1000,
  animation: true, initial_animation: true, cycle_chars: true, segment_width: 48, segment_height: 78, segment_gap: 6,
  segment_radius: 7, frame_style: "classic", decorative_screws: true, display_depth: "raised",
  card_background: "#030303", frame_background: "#050505",
  overflow_mode: "truncate", page_wrap: "word", page_interval: 3500, page_loop: true,
  flip_duration: 460, flip_stagger: 25, step_interval: 55,
  cycle_mode: "random", cycle_duration: "00:00:01:000", cycle_count: 8
};

class HASplitFlapCard extends HTMLElement {
  static getStubConfig() {
    return { source: "text", text: SFC_DEFAULT_TEXT, segments_mode: "auto", theme: "mechanical_gold", font_preset: "theme_default", clock_format: "HH:mm:ss", frame_style: "classic", decorative_screws: true, display_depth: "raised", letter_vertical_offset: -9 };
  }
  static getConfigElement() { return document.createElement("split-flap-card-editor"); }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._timer = null;
    this._pageTimer = null;
    this._cycleTimers = new Map();
    this._lastDisplayText = null;
    this._lastRawText = null;
    this._renderedSignature = null;
    this._paginationSignature = null;
    this._pageIndex = 0;
  }
  connectedCallback() {
    if (Object.keys(this._config).length) {
      this._paginationSignature = null;
      this._restartClock();
      this._render();
    }
  }
  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration.");
    const source = this._inferSource(config);
    const theme = SFC_THEMES[config.theme] || SFC_THEMES.mechanical_gold;
    const preset = SFC_FONT_PRESETS[config.font_preset || "theme_default"] || SFC_FONT_PRESETS.theme_default;
    const previousSignature = this._renderSignature(this._config);
    this._config = {
      ...SFC_DEFAULTS,
      segment_background: theme.bg,
      segment_background_top: theme.top,
      segment_background_bottom: theme.bottom,
      segment_separator_color: theme.line,
      segment_border_color: theme.border,
      text_color: theme.text,
      font_family: preset.family || theme.font,
      font_weight: preset.weight || theme.weight,
      ...config,
      source: source,
      text: config.text === undefined || config.text === null || config.text === "" ? SFC_DEFAULT_TEXT : config.text,
      clock_format: config.clock_format || "HH:mm:ss",
      segments_mode: config.segments_mode || "auto",
      frame_style: config.frame_style || "classic",
      decorative_screws: config.frame_style === "none" ? false : config.decorative_screws !== false,
      display_depth: config.display_depth || "raised",
      overflow_mode: config.overflow_mode || "truncate",
      page_wrap: config.page_wrap || "word",
      page_interval: config.page_interval ?? 3500,
      page_loop: config.page_loop !== false,
      flip_duration: config.flip_duration ?? 460,
      flip_stagger: config.flip_stagger ?? 25,
      step_interval: config.step_interval ?? 55,
      cycle_mode: config.cycle_mode || "random",
      cycle_duration: config.cycle_duration ?? "00:00:01:000",
      cycle_count: config.cycle_count ?? 8
    };
    if (this._config.font_preset === "theme_default" && !config.font_family) {
      this._config.font_family = theme.font;
      this._config.font_weight = theme.weight;
    }
    const nextSignature = this._renderSignature(this._config);
    if (previousSignature && previousSignature !== nextSignature) this._lastDisplayText = null;
    this._restartClock();
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    if (this._config.source === "entity") this._render();
  }
  disconnectedCallback() {
    if (this._timer) clearInterval(this._timer);
    if (this._pageTimer) clearInterval(this._pageTimer);
    this._timer = null;
    this._pageTimer = null;
    this._clearCycleTimers();
  }
  getCardSize() { return 2; }
  _renderSignature(c) {
    return [
      c.theme, c.font_preset, c.font_family, c.font_size, c.font_weight, c.font_style,
      c.segment_width, c.segment_height, c.segment_gap, c.segment_radius,
      c.letter_spacing, c.letter_vertical_offset, c.text_color, c.text_glow,
      c.segments_mode, c.segments, c.frame_style, c.decorative_screws,
      c.display_depth, c.card_background, c.frame_background, c.segment_background,
      c.segment_background_top, c.segment_background_bottom, c.segment_separator_color,
      c.segment_border_color, c.align, c.animation, c.initial_animation, c.cycle_chars,
      c.flip_duration, c.flip_stagger, c.step_interval, c.cycle_mode, c.cycle_duration, c.cycle_count
    ].join("|");
  }
  _inferSource(c) {
    return c.source || (c.entity ? "entity" : (c.clock || (c.clock_format && !c.text) ? "clock" : "text"));
  }
  _restartClock() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    if (this._config.source === "clock") {
      this._timer = setInterval(() => this._render(), this._num(this._config.clock_tick_interval, 1000, 250, 60000));
    }
  }
  _raw() {
    const c = this._config;
    if (c.source === "clock") return this._clock(c.clock_format);
    if (c.source === "entity") {
      const state = c.entity ? this._hass?.states?.[c.entity] : null;
      if (!c.entity) return "";
      if (!state) return "ENTITY NOT FOUND";
      return c.attribute ? String(state.attributes?.[c.attribute] ?? "") : String(state.state);
    }
    return String(c.text ?? SFC_DEFAULT_TEXT);
  }
  _normalizedText() {
    let text = this._raw();
    if (this._config.text_transform === "uppercase") text = text.toLocaleUpperCase("sv-SE");
    if (this._config.text_transform === "lowercase") text = text.toLocaleLowerCase("sv-SE");
    return String(text);
  }
  _clock(format) {
    const now = new Date();
    const h = now.getHours();
    const h12 = h % 12 || 12;
    const values = {
      HH: String(h).padStart(2, "0"), H: String(h),
      hh: String(h12).padStart(2, "0"), h: String(h12),
      mm: String(now.getMinutes()).padStart(2, "0"),
      ss: String(now.getSeconds()).padStart(2, "0"),
      A: h >= 12 ? "PM" : "AM"
    };
    return String(format || "HH:mm:ss").replaceAll("HH", values.HH).replaceAll("hh", values.hh).replaceAll("H", values.H).replaceAll("h", values.h).replaceAll("mm", values.mm).replaceAll("ss", values.ss).replaceAll("A", values.A);
  }
  _segmentCount(text) {
    if (this._config.segments_mode === "auto") return Math.max(Array.from(text).length, 1);
    return this._num(this._config.segments, Math.max(Array.from(text).length, 1), 1, 160);
  }
  _pages(text, count) {
    const chars = Array.from(text);
    if (this._config.segments_mode !== "manual" || this._config.overflow_mode !== "paginate" || chars.length <= count) {
      return [chars.slice(0, count).join("")];
    }
    if (this._config.page_wrap === "char") {
      const pages = [];
      for (let i = 0; i < chars.length; i += count) pages.push(chars.slice(i, i + count).join(""));
      return pages.length ? pages : [""];
    }
    const words = text.trim().split(/\s+/).filter(Boolean);
    const pages = [];
    let current = [];
    for (const word of words) {
      const wordChars = Array.from(word);
      if (wordChars.length > count) {
        if (current.length) { pages.push(current.join("")); current = []; }
        while (wordChars.length > count) {
          if (count === 1) pages.push(wordChars.shift());
          else pages.push(wordChars.splice(0, count - 1).join("") + "-");
        }
        current = wordChars;
        continue;
      }
      const required = wordChars.length + (current.length ? 1 : 0);
      if (current.length + required <= count) {
        if (current.length) current.push(" ");
        current.push(...wordChars);
      } else {
        if (current.length) pages.push(current.join(""));
        current = [...wordChars];
      }
    }
    if (current.length) pages.push(current.join(""));
    return pages.length ? pages : [""];
  }
  _padText(text, count) {
    const chars = Array.from(text).slice(0, count);
    const pad = this._first(this._config.pad_character, " ");
    const padding = Array(Math.max(0, count - chars.length)).fill(pad);
    return this._config.pad_mode === "start" ? padding.concat(chars).join("") : chars.concat(padding).join("");
  }
  _restartPagination(pages, text, count) {
    const signature = [text, count, this._config.overflow_mode, this._config.page_wrap, this._config.page_interval, this._config.page_loop].join("|");
    if (signature === this._paginationSignature) return;
    if (this._pageTimer) clearInterval(this._pageTimer);
    this._pageTimer = null;
    this._paginationSignature = signature;
    this._pageIndex = 0;
    if (pages.length > 1) {
      this._pageTimer = setInterval(() => {
        if (this._pageIndex < pages.length - 1) this._pageIndex += 1;
        else if (this._config.page_loop !== false) this._pageIndex = 0;
        else {
          clearInterval(this._pageTimer);
          this._pageTimer = null;
          return;
        }
        this._render();
      }, this._num(this._config.page_interval, 3500, 500, 60000));
    }
  }
  _cycleType(character) {
    const value = String(character ?? "");
    if (/^\\p{L}$/u.test(value)) return "letter";
    if (/^[0-9]$/.test(value)) return "digit";
    if (/^[\\p{P}\\p{S}]$/u.test(value)) return "symbol";
    return "other";
  }
  _cyclePool(character) {
    const key = this._config.charset || this._config.language || "sv";
    const source = key === "custom" ? String(this._config.custom_charset || "") : (SFC_CHARSETS[key] || SFC_CHARSETS.sv);
    const chars = Array.from(source);
    const type = this._cycleType(character);
    if (type === "letter") return chars.filter(ch => /^\\p{L}$/u.test(ch));
    if (type === "digit") return Array.from("0123456789");
    if (type === "symbol") return chars.filter(ch => /^[\\p{P}\\p{S}]$/u.test(ch));
    return [];
  }
  _cycleSequence(from, to) {
    if (from === to) return [to];
    const pool = this._cyclePool(to);
    if (!pool.length) return [to];
    const target = String(to).toLocaleUpperCase("sv-SE");
    const startValue = String(from ?? "").toLocaleUpperCase("sv-SE");
    const end = pool.indexOf(target);
    const start = pool.indexOf(startValue);
    if (this._config.cycle_mode === "ordered") {
      if (start < 0 || end < 0) return [to];
      const outputLower = String(to) !== target;
      const sequence = [];
      let index = start;
      while (index !== end && sequence.length < pool.length) {
        index = (index + 1) % pool.length;
        sequence.push(outputLower ? pool[index].toLocaleLowerCase("sv-SE") : pool[index]);
      }
      return sequence.length ? sequence : [to];
    }
    const count = this._num(this._config.cycle_count, 8, 0, 40);
    const candidates = pool.filter(ch => ch.toLocaleUpperCase("sv-SE") !== target);
    const outputLower = String(to) !== target;
    const sequence = [];
    for (let i = 0; i < count && candidates.length; i++) {
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      sequence.push(outputLower ? chosen.toLocaleLowerCase("sv-SE") : chosen);
    }
    sequence.push(to);
    return sequence;
  }
  _cycleDurationMs() {
    const value = this._config.cycle_duration ?? "00:00:01:000";
    if (typeof value === "number" && Number.isFinite(value)) return Math.min(60000, Math.max(100, value));
    const match = String(value).trim().match(/^(\\d{1,2}):(\\d{2}):(\\d{2}):(\\d{1,3})$/);
    if (!match) return 1000;
    const [, hours, minutes, seconds, milliseconds] = match;
    const total = Number(hours) * 3600000 + Number(minutes) * 60000 + Number(seconds) * 1000 + Number(milliseconds.padStart(3, "0"));
    return Math.min(60000, Math.max(100, total));
  }
  _clearCycleTimers(index = null) {
    if (index !== null) {
      (this._cycleTimers.get(index) || []).forEach(timer => clearTimeout(timer));
      this._cycleTimers.delete(index);
      return;
    }
    for (const timers of this._cycleTimers.values()) timers.forEach(timer => clearTimeout(timer));
    this._cycleTimers.clear();
  }
  _setTileChar(tile, character, animate) {
    tile.querySelectorAll(".flap span").forEach(span => { span.textContent = character; });
    tile.classList.remove("flip");
    if (animate) {
      void tile.offsetWidth;
      tile.classList.add("flip");
    }
  }
  _animateTile(tile, previous, next, index) {
    this._clearCycleTimers(index);
    const sequence = this._config.cycle_chars === false ? [next] : this._cycleSequence(previous, next);
    const stagger = this._num(this._config.flip_stagger, 25, 0, 250) * index;
    const duration = this._cycleDurationMs();
    const step = sequence.length > 1 ? duration / sequence.length : duration;
    const flapDuration = Math.max(80, Math.min(this._num(this._config.flip_duration, 460, 120, 2000), step));
    tile.style.setProperty("--sfc-flip-duration", flapDuration + "ms");
    tile.style.setProperty("--sfc-flip-delay", "0ms");
    const timers = [];
    sequence.forEach((character, stepIndex) => {
      const timer = setTimeout(() => {
        this._setTileChar(tile, character, this._config.animation !== false);
        const active = this._cycleTimers.get(index) || [];
        this._cycleTimers.set(index, active.filter(item => item !== timer));
      }, stagger + Math.round((stepIndex + 1) * step));
      timers.push(timer);
    });
    this._cycleTimers.set(index, timers);
  }
  _render() {
    const text = this._normalizedText();
    const count = this._segmentCount(text);
    const pages = this._pages(text, count);
    this._restartPagination(pages, text, count);
    const page = pages[Math.min(this._pageIndex, pages.length - 1)] || "";
    const displayText = this._padText(page, count);
    const signature = this._renderSignature(this._config);
    const frame = this._safeClass(this._config.frame_style, "classic");
    const depth = this._safeClass(this._config.display_depth, "raised");
    if (!this.shadowRoot.querySelector(".display") || this._renderedSignature !== signature) {
      this._clearCycleTimers();
      const screws = frame !== "none" && this._config.decorative_screws !== false ? this._screws() : "";
      this.shadowRoot.innerHTML = this._styles() + '<ha-card class="' + (frame === "none" ? "frame-none" : "") + '"><div class="display-shell frame-' + frame + ' depth-' + depth + '">' + screws + '<div class="display" style="justify-content:' + this._align(this._config.align) + '"></div></div></ha-card>';
      this._renderedSignature = signature;
      this._lastDisplayText = null;
    }
    const display = this.shadowRoot.querySelector(".display");
    if (!display) return;
    const chars = Array.from(displayText);
    if (display.children.length !== chars.length) {
      display.innerHTML = chars.map((character, index) => this._tile(character, false, index)).join("");
      this._lastDisplayText = null;
    }
    const previousChars = this._lastDisplayText === null ? [] : Array.from(this._lastDisplayText);
    const tiles = Array.from(display.children);
    const animationEnabled = this._config.animation !== false;
    const initialEnabled = this._config.initial_animation !== false;
    chars.forEach((character, index) => {
      const tile = tiles[index];
      const previous = previousChars[index];
      if (previous === character) return;
      const shouldAnimate = animationEnabled && ((previous === undefined && initialEnabled && character !== " ") || (previous !== undefined && previous !== character));
      if (shouldAnimate) this._animateTile(tile, previous === undefined ? " " : previous, character, index);
      else {
        this._clearCycleTimers(index);
        this._setTileChar(tile, character, false);
      }
    });
    this._lastDisplayText = displayText;
    this._lastRawText = text;
  }
  _tile(character, changed = false, index = 0) {
    const escaped = this._e(character);
    const classes = ["tile", character === " " ? "space" : "", changed ? "flip" : ""].filter(Boolean).join(" ");
    const duration = this._num(this._config.flip_duration, 460, 120, 2000);
    return '<div class="' + classes + '" style="--sfc-flip-duration:' + duration + 'ms;--sfc-flip-delay:0ms"><div class="flap top"><span>' + escaped + '</span></div><div class="flap bottom"><span>' + escaped + '</span></div><div class="hinge"></div><div class="pin left"></div><div class="pin right"></div></div>';
  }
  _screws() {
    return '<span class="screw screw-tl"></span><span class="screw screw-tr"></span><span class="screw screw-bl"></span><span class="screw screw-br"></span>';
  }
  _styles() {
    const c = this._config;
    const width = this._num(c.segment_width, 48, 8, 180);
    const height = this._num(c.segment_height, 78, 16, 240);
    const radius = this._num(c.segment_radius, 7, 0, 40);
    const gap = this._num(c.segment_gap, 6, 0, 80);
    const fontSize = this._num(c.font_size, 60, 6, 220);
    const verticalOffset = this._num(c.letter_vertical_offset, -9, -80, 80);
    const letterSpacing = this._num(c.letter_spacing, -1, -20, 40);
    const frame = c.frame_style || "classic";
    const shellPadding = frame === "none" ? 0 : frame === "heavy" ? Math.max(16, Math.round(gap * 3)) : Math.max(12, Math.round(gap * 2.25));
    const shellBorder = frame === "none" ? 0 : frame === "heavy" ? 2 : 1;
    const shellHeight = height + shellPadding * 2 + shellBorder * 2;
    const glow = c.text_glow && c.text_glow !== "off" ? "text-shadow:0 0 8px " + this._css(c.text_color, "#ffc02e") + ";" : "";
    const css = [
      ":host{display:block}",
      "ha-card{box-sizing:border-box;overflow:hidden;border-radius:16px;background:" + this._css(c.card_background, "#030303") + ";padding:16px}",
      "ha-card.frame-none{background:transparent!important;padding:0!important;border:0!important;box-shadow:none!important;border-radius:0!important;overflow:visible}",
      ".display-shell{position:relative;box-sizing:border-box;width:100%;height:" + shellHeight + "px;min-height:" + shellHeight + "px;border-radius:" + Math.max(radius + 8, 12) + "px;background:" + this._css(c.frame_background, "#050505") + ";border:" + shellBorder + "px solid rgba(255,255,255,.10);padding:" + shellPadding + "px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.8),0 14px 30px rgba(0,0,0,.45)}",
      ".frame-none{border:0!important;border-radius:0!important;background:transparent!important;padding:0!important;box-shadow:none!important}",
      ".frame-heavy{border-width:2px;padding:" + shellPadding + "px}",
      ".frame-heavy:before{content:'';position:absolute;inset:7px;border:1px solid rgba(255,255,255,.07);border-radius:" + Math.max(radius + 4, 10) + "px;pointer-events:none}",
      ".display-shell.frame-none.depth-flat,.display-shell.frame-none.depth-raised,.display-shell.frame-none.depth-recessed{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}",
      ".depth-flat{box-shadow:none}",
      ".depth-raised{box-shadow:inset 0 0 0 1px rgba(0,0,0,.82),0 14px 30px rgba(0,0,0,.45)}",
      ".depth-recessed{box-shadow:inset 0 18px 32px rgba(0,0,0,.78),inset 0 0 0 1px rgba(255,255,255,.05);background:linear-gradient(180deg,#020202,#0b0b0b)}",
      ".screw{position:absolute;z-index:12;width:7px;height:7px;border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(255,255,255,.45),rgba(255,255,255,.12) 38%,rgba(0,0,0,.78) 70%);box-shadow:inset 0 0 0 1px rgba(0,0,0,.55)}",
      ".screw-tl{top:7px;left:7px}.screw-tr{top:7px;right:7px}.screw-bl{bottom:7px;left:7px}.screw-br{bottom:7px;right:7px}",
      ".display{display:flex;align-items:center;gap:" + gap + "px;min-width:0;overflow:hidden;perspective:1100px;transform:" + (c.display_depth === "recessed" ? "translateY(1px)" : "none") + "}",
      ".tile{position:relative;flex:0 0 " + width + "px;width:" + width + "px;height:" + height + "px;border-radius:" + radius + "px;overflow:hidden;background:" + this._css(c.segment_background, "#101010") + ";border:1px solid " + this._css(c.segment_border_color, "#313131") + ";box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 -12px 18px rgba(0,0,0,.42),0 4px 10px rgba(0,0,0,.62);transform-style:preserve-3d}",
      ".space{opacity:.82}",
      ".flap{position:absolute;left:0;right:0;height:50%;overflow:hidden;display:flex;justify-content:center;color:" + this._css(c.text_color, "#ffc02e") + ";font-family:" + this._font(c.font_family) + ";font-size:" + fontSize + "px;font-weight:" + this._weight(c.font_weight) + ";font-style:" + (c.font_style === "italic" ? "italic" : "normal") + ";letter-spacing:" + letterSpacing + "px;line-height:1;backface-visibility:hidden;transform-style:preserve-3d;" + glow + "}",
      ".top{top:0;z-index:5;align-items:flex-end;transform-origin:bottom center;background:linear-gradient(180deg," + this._css(c.segment_background_top, "#252525") + "," + this._css(c.segment_background, "#101010") + ")}",
      ".bottom{bottom:0;z-index:4;align-items:flex-start;transform-origin:top center;background:linear-gradient(180deg," + this._css(c.segment_background, "#101010") + "," + this._css(c.segment_background_bottom, "#080808") + ")}",
      ".top span{transform:translateY(calc(50% + " + verticalOffset + "px))}.bottom span{transform:translateY(calc(-50% + " + verticalOffset + "px))}",
      ".hinge{position:absolute;left:0;right:0;top:calc(50% - 1px);height:2px;background:" + this._css(c.segment_separator_color, "#010101") + ";z-index:8;box-shadow:0 -1px 0 rgba(255,255,255,.04),0 1px 0 rgba(0,0,0,.8)}",
      ".pin{position:absolute;z-index:9;top:calc(50% - 2px);width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.17)}.left{left:4px}.right{right:4px}",
      ".tile.flip .top{animation:sfcFlipTop var(--sfc-flip-duration,460ms) cubic-bezier(.18,.78,.22,1) var(--sfc-flip-delay,0ms)}",
      ".tile.flip .bottom{animation:sfcFlipBottom var(--sfc-flip-duration,460ms) cubic-bezier(.18,.78,.22,1) calc(var(--sfc-flip-delay,0ms) + 80ms) both}",
      ".tile.flip .hinge{animation:sfcHingePulse var(--sfc-flip-duration,460ms) ease-out var(--sfc-flip-delay,0ms)}",
      "@keyframes sfcFlipTop{0%{transform:rotateX(0deg);filter:brightness(1.15);box-shadow:0 0 0 rgba(0,0,0,0)}38%{transform:rotateX(-86deg);filter:brightness(.72);box-shadow:0 11px 16px rgba(0,0,0,.55)}60%{transform:rotateX(-105deg);filter:brightness(.55)}100%{transform:rotateX(0deg);filter:brightness(1);box-shadow:0 0 0 rgba(0,0,0,0)}}",
      "@keyframes sfcFlipBottom{0%{transform:rotateX(88deg);filter:brightness(.58)}45%{transform:rotateX(18deg);filter:brightness(1.08)}100%{transform:rotateX(0deg);filter:brightness(1)}}",
      "@keyframes sfcHingePulse{0%,100%{opacity:1}50%{opacity:.55}}"
    ].join("");
    return "<style>" + css + "</style>";
  }
  _align(value) { return value === "left" ? "flex-start" : value === "right" ? "flex-end" : "center"; }
  _num(value, fallback, min, max) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
  }
  _first(value, fallback) {
    const chars = Array.from(String(value ?? ""));
    return chars.length ? chars[0] : fallback;
  }
  _css(value, fallback) { return String(value || fallback).replace(/[;{}<>]/g, ""); }
  _font(value) { return String(value || "Roboto Mono,monospace").replace(/[;{}<>]/g, ""); }
  _weight(value) { return /^[0-9a-zA-Z\s-]+$/.test(String(value || "800")) ? String(value || "800") : "800"; }
  _safeClass(value, fallback) { return /^[a-z0-9_-]+$/i.test(String(value || "")) ? String(value) : fallback; }
  _e(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }
}
class SplitFlapCardEditor extends HTMLElement {
  constructor(){super();this.attachShadow({mode:"open"});this._config={};this._hass=null;this._advanced=false;this._supportOpen=false;this._issueFields={description:"",expected:"",actual:"",console_errors:""}}
  set hass(hass){this._hass=hass;this._updateSummary();this._updateDiagnostics()}
  setConfig(config){this._config={...(config||{})};if(!this._config.text&&!this._config.entity)this._config.text=SFC_DEFAULT_TEXT;if(!this._config.clock_format)this._config.clock_format="HH:mm:ss";if(!this._config.frame_style)this._config.frame_style="classic";if(!this._config.display_depth)this._config.display_depth="raised";if(this._config.frame_style==="none")this._config.decorative_screws=false;this._render()}
  _v(k,f=""){return this._config[k]??f} _source(){return this._v("source",this._config.entity?"entity":(this._config.clock||(this._config.clock_format&&!this._config.text)?"clock":"text"))} _segmentsMode(){return this._v("segments_mode","auto")}
  _set(k,v,render=true){const n={...this._config,[k]:v};if(v===""&&!["text","entity","attribute","font_family","font_stylesheet","clock_format"].includes(k))delete n[k];if(k==="source"){if(v==="text"){delete n.entity;delete n.attribute;if(!n.text)n.text=SFC_DEFAULT_TEXT}if(v==="entity")delete n.text;if(v==="clock"){delete n.entity;delete n.attribute;if(!n.text)n.text=SFC_DEFAULT_TEXT;if(!n.clock_format)n.clock_format="HH:mm:ss";if(!n.segments_mode)n.segments_mode="auto"}}if(k==="frame_style"&&v==="none")n.decorative_screws=false;if(k==="segments_mode"&&v==="auto")delete n.segments;this._config=n;this._fire();render?this._render():(this._updateSummary(),this._updateDiagnostics())}
  _setDraft(k,v){this._config={...this._config,[k]:v};this._updateSummary();this._updateDiagnostics()} _numDraft(k,v){const n={...this._config};if(v==="")delete n[k];else{const x=Number(v);n[k]=Number.isFinite(x)?x:v}this._config=n;this._updateSummary();this._updateDiagnostics()} _num(k,v,render=false){const n={...this._config};if(v==="")delete n[k];else{const x=Number(v);if(Number.isFinite(x))n[k]=x}this._config=n;this._fire();render?this._render():(this._updateSummary(),this._updateDiagnostics())}
  _fire(){this.dispatchEvent(new CustomEvent("config-changed",{bubbles:true,composed:true,detail:{config:this._config}}))}
  _render(){const source=this._source(),theme=this._v("theme","mechanical_gold"),preset=this._v("font_preset","theme_default"),segmentsMode=this._segmentsMode(),frameStyle=this._v("frame_style","classic");this.shadowRoot.innerHTML=`${this._styles()}<div class="editor"><div class="hero"><div class="hero-title"><strong>Split-Flap Card</strong><span>${SPLIT_FLAP_CARD_VERSION}</span></div><div class="hint">Feature release v0.2.0: fixed-segment pagination, configurable page and flap timing, and frameless display support.</div></div><section class="section"><div class="section-title">Content</div><div class="body"><div class="grid">${this._select("source","Source",source,{text:"Text",entity:"Entity / Sensor",clock:"Clock"})}${this._select("segments_mode","Segments mode",segmentsMode,{auto:"Auto — follows output length",manual:"Manual — fixed segment count"})}</div>${segmentsMode==="manual"?this._number("segments","Segments",this._v("segments",16),1,160,"Default: 16"):this._info("Auto segments",`Current output length: ${this._effectivePreviewLength()}`)}${segmentsMode==="manual"?`<div class="grid">${this._select("overflow_mode","Overflow",this._v("overflow_mode","truncate"),{truncate:"Truncate",paginate:"Paginate"})}${this._select("page_wrap","Page wrapping",this._v("page_wrap","word"),{word:"Word-aware",char:"Character chunks"})}</div>${this._v("overflow_mode","truncate")==="paginate"?`<div class="grid">${this._number("page_interval","Page interval",this._v("page_interval",3500),500,60000,"Default: 3500 ms")}${this._check("page_loop","Loop pages",this._v("page_loop",true))}</div>${this._info("Pagination","Requires Manual segments. Long words are hyphenated when word wrapping is selected.")}`:""}`:""}${source==="text"?this._input("text","Text",this._v("text",SFC_DEFAULT_TEXT),"Text to show on the split-flap display"):""}${source==="entity"?this._input("entity","Entity",this._v("entity",""),"input_text.split_flap_message")+this._input("attribute","Attribute",this._v("attribute",""),"Optional attribute"):""}${source==="clock"?`<div class="grid">${this._input("clock_format","Clock format",this._v("clock_format","HH:mm:ss"),"HH:mm, HH:mm:ss, h:mm A")}${this._number("clock_tick_interval","Clock tick interval",this._v("clock_tick_interval",1000),250,60000,"Default: 1000")}</div>${this._info("Supported clock formats","Examples: HH:mm, HH:mm:ss, h:mm A. HH/H = 24-hour, h/hh = 12-hour, mm = minutes, ss = seconds, A = AM/PM.")}`:""}<div class="grid">${this._select("language","Language",this._v("language","sv"),{en:"English",sv:"Swedish",nordic:"Nordic",western:"Western"})}${this._select("charset","Charset",this._v("charset",this._v("language","sv")),{en:"English",sv:"Swedish",nordic:"Nordic",western:"Western",weather:"Weather",weather_sv:"Weather Swedish",extended:"Extended",custom:"Custom"})}${this._v("charset",this._v("language","sv"))==="custom"?this._input("custom_charset","Custom character set",this._v("custom_charset",""),"Characters in flap order"):""}</div></div></section><section class="section"><div class="section-title">Appearance</div><div class="body"><div class="grid">${this._select("theme","Theme",theme,Object.fromEntries(Object.entries(SFC_THEMES).map(([k,v])=>[k,v.label])))}${this._select("align","Align",this._v("align","center"),{left:"Left",center:"Center",right:"Right"})}</div><div class="grid">${this._select("text_transform","Text transform",this._v("text_transform","uppercase"),{uppercase:"Uppercase",lowercase:"Lowercase",none:"None"})}${this._number("font_size","Font size",this._v("font_size",""),6,220,"Default: 60")}</div>${this._select("font_preset","Font preset",preset,Object.fromEntries(Object.entries(SFC_FONT_PRESETS).map(([k,v])=>[k,v.label])))}<div class="compact-hint" data-preset-description></div>${this._themePreview(preset,theme)}<div class="grid">${this._select("frame_style","Display frame",frameStyle,{none:"None",classic:"Classic frame",heavy:"Heavy frame"})}${this._select("display_depth","Split-flap layer",this._v("display_depth","raised"),{flat:"Flat",raised:"Raised / above frame",recessed:"Recessed / behind frame"})}</div>${this._check("decorative_screws","Decorative screws",frameStyle!=="none"&&this._v("decorative_screws",true),frameStyle==="none")}${frameStyle==="none"?this._info("Screws disabled","Decorative screws are only available when a display frame is active."):""}</div></section><section class="section"><div class="section-title">Motion</div><div class="body"><div class="checks">${this._check("animation","Animation",this._v("animation",true))}${this._check("initial_animation","Initial animation",this._v("initial_animation",true))}${this._check("cycle_chars","Cycle intermediate characters",this._v("cycle_chars",true))}</div><div class="grid">${this._select("cycle_mode","Intermediate sequence",this._v("cycle_mode","random"),{random:"Random",ordered:"Charset order"})}${this._number("cycle_count","Random intermediate flips",this._v("cycle_count",8),0,40,"Default: 8")}</div><div class="grid">${this._input("cycle_duration","Total cycle time (HH:MM:SS:MS)",this._v("cycle_duration","00:00:01:000"),"00:00:01:000")}${this._number("flip_duration","Maximum flap duration",this._v("flip_duration",460),120,2000,"Default: 460 ms")}</div><div class="grid">${this._number("flip_stagger","Segment cascade delay",this._v("flip_stagger",25),0,250,"Default: 25 ms")}</div>${this._info("Mechanical timing","The total cycle time is shared across intermediate flips and the final target. Letters cycle only through letters, digits through digits, and punctuation/symbols through the selected symbol set. Random is the default.")}</div></section><details ${this._advanced?"open":""}><summary>Advanced styling</summary><div class="body"><div class="grid">${this._number("segment_width","Segment width",this._v("segment_width",""),8,180,"Default: 48")}${this._number("segment_height","Segment height",this._v("segment_height",""),16,240,"Default: 78")}</div><div class="grid">${this._number("segment_gap","Segment gap",this._v("segment_gap",""),0,80,"Default: 6")}${this._number("segment_radius","Segment radius",this._v("segment_radius",""),0,40,"Default: 7")}</div><div class="grid">${this._number("letter_spacing","Letter spacing",this._v("letter_spacing",""),-20,40,"Default: -1")}${this._number("letter_vertical_offset","Letter vertical offset",this._v("letter_vertical_offset",""),-80,80,"Default: -9")}</div><div class="grid">${this._input("font_family","Font family",this._v("font_family",""),"Example: Bitter, serif")}${this._input("text_color","Text color",this._v("text_color",""),"Theme default")}</div></div></details><section class="section summary-section"><div class="section-title">Preview status</div><div class="body"><div class="compact-hint" data-preview-summary></div></div></section><section class="section support-section"><div class="section-title">Support</div><div class="body"><div class="diagnostics" data-diagnostics></div><div class="links"><button type="button" data-url="${SFC_REPO_URL}/blob/main/docs/UI_EDITOR_MANUAL.md">Manual</button><button type="button" data-url="${SFC_REPO_URL}/blob/main/SUPPORT.md">Support docs</button><button type="button" data-report>Report issue</button></div></div></section></div>${this._supportOpen?this._reportModal():""}`;this._bind();this._updateSummary();this._updateDiagnostics()}
  _bind(){this.shadowRoot.querySelectorAll("select[data-k]").forEach(e=>e.onchange=()=>this._set(e.dataset.k,e.value,true));this.shadowRoot.querySelectorAll("input[data-k]").forEach(e=>{e.oninput=()=>this._setDraft(e.dataset.k,e.value);e.onchange=()=>this._set(e.dataset.k,e.value,false);e.onblur=()=>this._set(e.dataset.k,e.value,false)});this.shadowRoot.querySelectorAll("input[data-n]").forEach(e=>{e.oninput=()=>this._numDraft(e.dataset.n,e.value);e.onchange=()=>this._num(e.dataset.n,e.value,false);e.onblur=()=>this._num(e.dataset.n,e.value,false)});this.shadowRoot.querySelectorAll("input[data-b]").forEach(e=>e.onchange=()=>this._set(e.dataset.b,e.checked,false));this.shadowRoot.querySelectorAll("[data-url]").forEach(e=>e.onclick=()=>this._openUrl(e.dataset.url));this.shadowRoot.querySelector("[data-report]")?.addEventListener("click",()=>{this._supportOpen=true;this._render()});this.shadowRoot.querySelector("[data-close-report]")?.addEventListener("click",()=>{this._supportOpen=false;this._render()});this.shadowRoot.querySelector("[data-clear-issue]")?.addEventListener("click",()=>{this._issueFields={description:"",expected:"",actual:"",console_errors:""};this._render()});this.shadowRoot.querySelector("[data-copy-issue]")?.addEventListener("click",async()=>{const text=this._issueText(),button=this.shadowRoot.querySelector("[data-copy-issue]");try{await navigator.clipboard?.writeText(text);if(button)button.textContent="Copied"}catch(error){const output=this.shadowRoot.querySelector("[data-issue-output]");if(output)output.value=text;if(button)button.textContent="Select and copy"}});this.shadowRoot.querySelector("[data-open-issue]")?.addEventListener("click",()=>{this._openUrl(`${SFC_ISSUE_URL}?title=${encodeURIComponent(`Split-Flap Card issue: ${this._source()} editor/report`)}&body=${encodeURIComponent(this._issueText())}`)});this.shadowRoot.querySelectorAll("[data-issue-field]").forEach(e=>e.oninput=()=>{this._issueFields[e.dataset.issueField]=e.value;const o=this.shadowRoot.querySelector("[data-issue-output]");if(o)o.value=this._issueText()});const d=this.shadowRoot.querySelector("details");if(d)d.ontoggle=()=>{this._advanced=d.open}}
  _updateSummary(){const s=this.shadowRoot?.querySelector("[data-preview-summary]");if(s)s.textContent=this._previewSummary();const p=this.shadowRoot?.querySelector("[data-preset-description]");if(p)p.textContent=this._presetDescription(this._v("font_preset","theme_default"))} _updateDiagnostics(){const d=this.shadowRoot?.querySelector("[data-diagnostics]");if(d)d.textContent=this._diagnosticsHtml();const o=this.shadowRoot?.querySelector("[data-issue-output]");if(o)o.value=this._issueText()}
  _previewSummary(){const mode=this._segmentsMode(),seg=mode==="auto"?`auto (${this._effectivePreviewLength()})`:String(this._v("segments",16));return `Source: ${this._source()} · Segments: ${seg} · Frame: ${this._v("frame_style","classic")} · Layer: ${this._v("display_depth","raised")}`} _presetDescription(k){return (SFC_FONT_PRESETS[k]||SFC_FONT_PRESETS.theme_default).description}
  _themePreview(presetKey,themeKey){const preset=SFC_FONT_PRESETS[presetKey]||SFC_FONT_PRESETS.theme_default,theme=SFC_THEMES[themeKey]||SFC_THEMES.mechanical_gold,family=preset.family||theme.font,weight=preset.weight||theme.weight,chars=Array.from(preset.sample||"THEME").slice(0,6);const tiles=chars.map(ch=>`<span class="preview-tile"><span>${this._e(ch)}</span></span>`).join("");return `<div class="theme-preview-wrap"><div class="theme-preview-label">Theme preview</div><div class="theme-preview" style="--preview-bg:${this._css(theme.bg,"#101010")};--preview-top:${this._css(theme.top,"#252525")};--preview-bottom:${this._css(theme.bottom,"#080808")};--preview-line:${this._css(theme.line,"#010101")};--preview-border:${this._css(theme.border,"#313131")};--preview-text:${this._css(theme.text,"#ffc02e")};--preview-font:${this._font(family)};--preview-weight:${this._weight(weight)};">${tiles}</div></div>`}
  _effectivePreviewText(){const source=this._source();if(source==="clock")return this._clockPreview(this._v("clock_format","HH:mm:ss"));if(source==="entity"){const entity=this._v("entity",""),attribute=this._v("attribute",""),state=entity?this._hass?.states?.[entity]:null;if(!entity)return"";if(!state)return"ENTITY NOT FOUND";return attribute?String(state.attributes?.[attribute]??""):String(state.state)}return String(this._v("text",SFC_DEFAULT_TEXT))} _effectivePreviewLength(){return Math.max(1,Array.from(this._effectivePreviewText()).length)} _clockPreview(f){const n=new Date(),h=n.getHours(),h12=h%12||12,v={HH:String(h).padStart(2,"0"),H:String(h),hh:String(h12).padStart(2,"0"),h:String(h12),mm:String(n.getMinutes()).padStart(2,"0"),ss:String(n.getSeconds()).padStart(2,"0"),A:h>=12?"PM":"AM"};return String(f||"HH:mm:ss").replaceAll("HH",v.HH).replaceAll("hh",v.hh).replaceAll("H",v.H).replaceAll("h",v.h).replaceAll("mm",v.mm).replaceAll("ss",v.ss).replaceAll("A",v.A)}
  _diagnostics() {
    const themeKey = this._v("theme", "mechanical_gold");
    const cardTheme = SFC_THEMES[themeKey] || SFC_THEMES.mechanical_gold;
    const haTheme = this._hass?.themes?.theme || this._hass?.selectedTheme || "unknown";
    const isDark = this._hass?.themes?.darkMode ?? document.documentElement.classList.contains("dark") ?? null;
    return {
      card_version: SPLIT_FLAP_CARD_VERSION,
      card_type: "custom:split-flap-card",
      source: this._source(),
      segments_mode: this._segmentsMode(),
      segments: this._segmentsMode() === "auto" ? "auto (" + this._effectivePreviewLength() + ")" : String(this._v("segments", 16)),
      overflow_mode: this._v("overflow_mode", "truncate"),
      page_wrap: this._v("page_wrap", "word"),
      page_interval: this._v("page_interval", 3500),
      page_loop: this._v("page_loop", true),
      flip_duration: this._v("flip_duration", 460),
      flip_stagger: this._v("flip_stagger", 25),
      step_interval: this._v("step_interval", 55),
      card_theme_key: themeKey,
      card_theme_label: cardTheme.label,
      ha_theme: String(haTheme || "unknown"),
      color_mode: isDark === true ? "dark" : isDark === false ? "light" : "unknown mode",
      ha_version: this._hass?.config?.version || "unknown",
      resource_url: this._resourceUrl(),
      browser: navigator.userAgent || "unknown"
    };
  }
  _diagnosticsHtml() {
    const d = this._diagnostics();
    return "Card: " + d.card_version +
      "\nSource: " + d.source +
      "\nSegments: " + d.segments +
      "\nOverflow: " + d.overflow_mode +
      "\nPage wrap: " + d.page_wrap +
      "\nPage interval: " + d.page_interval + " ms" +
      "\nPage loop: " + d.page_loop +
      "\nFlap duration: " + d.flip_duration + " ms" +
      "\nCascade delay: " + d.flip_stagger + " ms" +
      "\nCharacter step: " + d.step_interval + " ms" +
      "\nCard theme: " + d.card_theme_label +
      "\nFrame: " + this._v("frame_style", "classic") +
      "\nLayer: " + this._v("display_depth", "raised") +
      "\nHA theme: " + d.ha_theme + " · " + d.color_mode;
  }
_resourceUrl(){try{return Array.from(document.querySelectorAll("script[src]")).map(s=>s.src).find(src=>src.includes("ha-split-flap-card.js"))||"unknown"}catch(e){return"unknown"}}
  _issueText(){const d=this._diagnostics(),yaml=this._safeYaml();return`## Description\n\n${this._issueFields.description||"_Describe the issue here._"}\n\n## Expected behavior\n\n${this._issueFields.expected||"_What did you expect to happen?_"}\n\n## Actual behavior\n\n${this._issueFields.actual||"_What actually happened?_"}\n\n## Browser console errors\n\n${this._issueFields.console_errors||"_Paste console errors here, if any._"}\n\n## Diagnostics\n\n- Card version: ${d.card_version}\n- Card type: ${d.card_type}\n- Source: ${d.source}\n- Segments mode: ${d.segments_mode}\n- Segments: ${d.segments}\n- Overflow: ${d.overflow_mode}\n- Page wrap: ${d.page_wrap}\n- Page interval: ${d.page_interval} ms\n- Page loop: ${d.page_loop}\n- Flap duration: ${d.flip_duration} ms\n- Cascade delay: ${d.flip_stagger} ms\n- Character step: ${d.step_interval} ms\n- Card theme: ${d.card_theme_label} (${d.card_theme_key})\n- Frame: ${this._v("frame_style","classic")}\n- Layer: ${this._v("display_depth","raised")}\n- Home Assistant theme: ${d.ha_theme}\n- Color mode: ${d.color_mode}\n- Home Assistant version: ${d.ha_version}\n- Resource URL: ${d.resource_url}\n- Browser: ${d.browser}\n\n## Card YAML\n\n\`\`\`yaml\n${yaml}\n\`\`\`\n`} _safeYaml(){const l=["type: custom:split-flap-card"];Object.entries(this._config||{}).forEach(([k,v])=>{if(v===undefined||v===null||v===""||typeof v==="object")return;l.push(`${k}: ${JSON.stringify(v)}`)});return l.join("\n")}
  _reportModal(){const t=this._issueText();return`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="Report issue"><div class="modal-head"><div><h2>Report issue</h2><p>Diagnostics are generated locally. Review the text before opening GitHub.</p></div><button type="button" class="icon-button" data-close-report>Close</button></div><div class="modal-grid">${this._textarea("description","Description",this._issueFields.description,"Describe the issue.")}${this._textarea("expected","Expected behavior",this._issueFields.expected,"What did you expect to happen?")}${this._textarea("actual","Actual behavior",this._issueFields.actual,"What actually happened?")}${this._textarea("console_errors","Browser console errors",this._issueFields.console_errors,"Paste console errors here, if any.")}</div><label class="issue-output-label">Generated issue text</label><textarea class="issue-output" data-issue-output readonly>${this._e(t)}</textarea><div class="modal-actions"><button type="button" data-copy-issue>Copy issue text</button><button type="button" data-clear-issue>Clear form</button><button type="button" data-open-issue>Send to GitHub</button></div></div></div>`}
  _textarea(k,l,v,p){return`<label class="field"><span>${this._e(l)}</span><textarea data-issue-field="${this._e(k)}" placeholder="${this._e(p)}">${this._e(v)}</textarea></label>`} _select(k,l,v,o){return`<div class="row"><label>${this._e(l)}</label><select data-k="${this._e(k)}">${Object.entries(o).map(([ov,ol])=>`<option value="${this._e(ov)}"${ov===v?" selected":""}>${this._e(ol)}</option>`).join("")}</select></div>`} _input(k,l,v,p=""){return`<div class="row"><label>${this._e(l)}</label><input data-k="${this._e(k)}" placeholder="${this._e(p)}" value="${this._e(v)}"></div>`} _number(k,l,v,min,max,p=""){return`<div class="row"><label>${this._e(l)}</label><input data-n="${this._e(k)}" type="number" min="${min}" max="${max}" placeholder="${this._e(p)}" value="${this._e(v)}"></div>`} _check(k,l,v,disabled=false){return`<label class="check${disabled?" disabled":""}"><input data-b="${this._e(k)}" type="checkbox"${v?" checked":""}${disabled?" disabled":""}>${this._e(l)}</label>`} _info(l,v){return`<div class="info"><b>${this._e(l)}</b><span>${this._e(v)}</span></div>`} _openUrl(url){const w=window.open(url,"_blank","noopener,noreferrer");if(!w)location.href=url}
  _styles(){return`<style>:host{display:block;color:var(--primary-text-color)}.editor{display:grid;gap:16px;padding:6px 2px 14px}.hero,.section,details{border:1px solid rgba(255,255,255,.10);border-radius:16px;background:rgba(255,255,255,.025);overflow:hidden}.hero{padding:14px;background:linear-gradient(145deg,rgba(4,18,22,.95),rgba(4,4,4,.98))}.hero-title,.section-title{display:flex;justify-content:space-between;gap:10px}.hero-title strong{font-size:15px;text-transform:uppercase;letter-spacing:.06em}.hero-title span,summary{color:#f7d53b}.hint{color:var(--secondary-text-color);font-size:12px;margin-top:6px;line-height:1.45}.section-title{padding:12px 14px;background:rgba(255,255,255,.035);font-weight:800;letter-spacing:.02em}.body{display:grid;gap:13px;padding:14px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.row{display:grid;gap:6px}label{color:var(--secondary-text-color);font-size:12px;font-weight:700}input,select,textarea{box-sizing:border-box;width:100%;min-height:42px;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:9px 11px;background:rgba(0,0,0,.35);color:var(--primary-text-color,#fff);font:inherit;outline:none}textarea{min-height:84px;resize:vertical;line-height:1.4}input:focus,select:focus,textarea:focus{border-color:#f7d53b;box-shadow:0 0 0 1px rgba(247,213,59,.25)}.checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.check{display:flex;align-items:center;gap:10px;min-height:42px;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.10);background:rgba(0,0,0,.22);color:var(--primary-text-color)}.check.disabled{opacity:.55}.check input{width:auto;min-height:auto;accent-color:#f7d53b}summary{cursor:pointer;padding:12px 14px;font-weight:800;letter-spacing:.02em}.links,.modal-actions{display:flex;flex-wrap:wrap;gap:8px}.links button,.modal-actions button,.icon-button{color:#f7d53b;background:transparent;border:1px solid rgba(247,213,59,.35);border-radius:999px;padding:7px 10px;font-size:12px;cursor:pointer}.compact-hint{border:1px solid rgba(255,255,255,.10);border-radius:10px;padding:8px 10px;background:rgba(0,0,0,.14);font-size:12px;color:var(--secondary-text-color);line-height:1.35}.theme-preview-wrap{display:grid;gap:6px;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;background:rgba(0,0,0,.22)}.theme-preview-label{font-size:11px;font-weight:800;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.06em}.theme-preview{display:flex;justify-content:center;gap:5px;padding:10px;border-radius:10px;background:rgba(0,0,0,.35);overflow:hidden}.preview-tile{position:relative;display:grid;place-items:center;width:28px;height:42px;border-radius:7px;overflow:hidden;border:1px solid var(--preview-border);background:var(--preview-bg);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 -8px 12px rgba(0,0,0,.36),0 3px 8px rgba(0,0,0,.45);color:var(--preview-text);font-family:var(--preview-font);font-weight:var(--preview-weight);font-size:22px;line-height:1}.preview-tile:before{content:"";position:absolute;inset:0 0 50%;background:linear-gradient(180deg,var(--preview-top),var(--preview-bg));z-index:0}.preview-tile:after{content:"";position:absolute;left:0;right:0;top:calc(50% - 1px);height:2px;background:var(--preview-line);z-index:2;box-shadow:0 -1px 0 rgba(255,255,255,.04),0 1px 0 rgba(0,0,0,.75)}.preview-tile span{position:relative;z-index:1;transform:translateY(-1px)}.info{display:grid;gap:3px;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;background:rgba(0,0,0,.18)}.info b{font-size:12px;color:var(--primary-text-color)}.info span{font-size:12px;color:var(--secondary-text-color);line-height:1.35}.diagnostics{white-space:pre-line;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;background:rgba(0,0,0,.18);font-size:12px;color:var(--secondary-text-color);line-height:1.45}.modal-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.68);padding:18px;overflow:auto}.modal{max-width:780px;margin:0 auto;background:var(--card-background-color,#111);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,.55)}.modal-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.modal-head h2{margin:0;color:var(--primary-text-color);font-size:20px}.modal-head p{margin:6px 0 0;color:var(--secondary-text-color);font-size:12px;line-height:1.4}.modal-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}.field{display:grid;gap:6px}.field span,.issue-output-label{color:var(--secondary-text-color);font-size:12px;font-weight:700}.issue-output{min-height:220px;margin:12px 0;font-family:Roboto Mono,monospace;font-size:12px}@media(max-width:560px){.grid,.checks,.modal-grid{grid-template-columns:1fr}.hero,.section,details{border-radius:14px}.body{padding:12px}.modal-backdrop{padding:10px}.modal{border-radius:18px;padding:14px}.modal-head{display:grid}.links button,.modal-actions button,.icon-button{min-height:38px}}</style>`}
  _font(v){return String(v||"Roboto Mono,monospace").replace(/[;{}<>]/g,"")} _weight(v){return /^[0-9a-zA-Z\s-]+$/.test(String(v||"800"))?String(v||"800"):"800"} _css(v,f){return String(v||f).replace(/[;{}<>]/g,"")} _e(v){return String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}
}

if (!customElements.get("split-flap-card")) customElements.define("split-flap-card", HASplitFlapCard);
if (!customElements.get("split-flap-card-editor")) customElements.define("split-flap-card-editor", SplitFlapCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({ type: "split-flap-card", name: "Split-Flap Card", preview: true, description: `Feature release ${SPLIT_FLAP_CARD_VERSION}`, documentationURL: SFC_REPO_URL });
