const SPLIT_FLAP_CARD_VERSION = "1.0.3";
const SFC_REPO_URL = "https://github.com/ph13t0n/ha-split-flap-card";
const SFC_ISSUE_URL = `${SFC_REPO_URL}/issues/new`;
const SFC_ISSUE_TEMPLATE = "1-bug-report.yml";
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

const SFC_MDI_ICONS = Object.freeze({
  "mdi:train": { label: "Train", category: "Transport", path: "M12,2C8,2 4,2.5 4,6V15.5A3.5,3.5 0 0,0 7.5,19L6,20.5V21H8.23L10.23,19H14L16,21H18V20.5L16.5,19A3.5,3.5 0 0,0 20,15.5V6C20,2.5 16.42,2 12,2M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M11,10H6V6H11V10M13,10V6H18V10H13M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17Z" },
  "mdi:tram": { label: "Tram", category: "Transport", path: "M19,16.94V8.5C19,5.71 16.39,5.1 13,5L13.75,3.5H17V2H7V3.5H11.75L11,5C7.86,5.11 5,5.73 5,8.5V16.94C5,18.39 6.19,19.6 7.59,19.91L6,21.5V22H8.23L10.23,20H14L16,22H18V21.5L16.5,20H16.42C18.11,20 19,18.63 19,16.94M12,18.5A1.5,1.5 0 0,1 10.5,17A1.5,1.5 0 0,1 12,15.5A1.5,1.5 0 0,1 13.5,17A1.5,1.5 0 0,1 12,18.5M17,14H7V9H17V14Z" },
  "mdi:subway-variant": { label: "Subway", category: "Transport", path: "M18,11H13V6H18M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17M11,11H6V6H11M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M12,2C7.58,2 4,2.5 4,6V15.5A3.5,3.5 0 0,0 7.5,19L6,20.5V21H18V20.5L16.5,19A3.5,3.5 0 0,0 20,15.5V6C20,2.5 16.42,2 12,2Z" },
  "mdi:bus": { label: "Bus", category: "Transport", path: "M18,11H6V6H18M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M4,16C4,16.88 4.39,17.67 5,18.22V20A1,1 0 0,0 6,21H7A1,1 0 0,0 8,20V19H16V20A1,1 0 0,0 17,21H18A1,1 0 0,0 19,20V18.22C19.61,17.67 20,16.88 20,16V6C20,2.5 16.42,2 12,2C7.58,2 4,2.5 4,6V16Z" },
  "mdi:taxi": { label: "Taxi", category: "Transport", path: "M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H15V3H9V5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z" },
  "mdi:car": { label: "Car", category: "Transport", path: "M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z" },
  "mdi:ferry": { label: "Ferry", category: "Transport", path: "M6,6H18V9.96L12,8L6,9.96M3.94,19H4C5.6,19 7,18.12 8,17C9,18.12 10.4,19 12,19C13.6,19 15,18.12 16,17C17,18.12 18.4,19 20,19H20.05L21.95,12.31C22.03,12.06 22,11.78 21.89,11.54C21.76,11.3 21.55,11.12 21.29,11.04L20,10.62V6C20,4.89 19.1,4 18,4H15V1H9V4H6A2,2 0 0,0 4,6V10.62L2.71,11.04C2.45,11.12 2.24,11.3 2.11,11.54C2,11.78 1.97,12.06 2.05,12.31M20,21C18.61,21 17.22,20.53 16,19.67C13.56,21.38 10.44,21.38 8,19.67C6.78,20.53 5.39,21 4,21H2V23H4C5.37,23 6.74,22.65 8,22C10.5,23.3 13.5,23.3 16,22C17.26,22.65 18.62,23 20,23H22V21H20Z" },
  "mdi:airplane": { label: "Airplane", category: "Transport", path: "M20.56 3.91C21.15 4.5 21.15 5.45 20.56 6.03L16.67 9.92L18.79 19.11L17.38 20.53L13.5 13.1L9.6 17L9.96 19.47L8.89 20.53L7.13 17.35L3.94 15.58L5 14.5L7.5 14.87L11.37 11L3.94 7.09L5.36 5.68L14.55 7.8L18.44 3.91C19 3.33 20 3.33 20.56 3.91Z" },
  "mdi:helicopter": { label: "Helicopter", category: "Transport", path: "M3,3H17V5H3V3M23,6V10.5L14.75,12.2C14.91,12.6 15,13.04 15,13.5C15,14.9 14.18,16.1 13,16.66V17L13,19H16V21H4A3,3 0 0,1 1,18V17H3V18A1,1 0 0,0 4,19H5V16.74C3.25,16.13 2,14.46 2,12.5C2,10 4,8 6.5,8H9V6H11V8H21V6H23M11,19V17H7V19H11M7.5,10C6.12,10 5,10.9 5,12C5,13.1 6.12,14 7.5,14C8.88,14 10,13.1 10,12C10,10.9 8.88,10 7.5,10Z" },
  "mdi:bicycle": { label: "Bicycle", category: "Transport", path: "M19 10C18.44 10 17.91 10.11 17.41 10.28L14.46 4.5H11V6H13.54L14.42 7.72L12 13.13L10.23 8.95C10.5 8.85 10.74 8.58 10.74 8.25C10.74 7.84 10.41 7.5 10 7.5H8C7.58 7.5 7.24 7.84 7.24 8.25S7.58 9 8 9H8.61L10.86 14.25H9.92C9.56 11.85 7.5 10 5 10C2.24 10 0 12.24 0 15S2.24 20 5 20C7.5 20 9.56 18.15 9.92 15.75H12.5L15.29 9.43L16.08 10.96C14.82 11.87 14 13.34 14 15C14 17.76 16.24 20 19 20S24 17.76 24 15 21.76 10 19 10M5 18.5C3.07 18.5 1.5 16.93 1.5 15S3.07 11.5 5 11.5C6.67 11.5 8.07 12.68 8.41 14.25H4V15.75H8.41C8.07 17.32 6.67 18.5 5 18.5M19 18.5C17.07 18.5 15.5 16.93 15.5 15C15.5 13.92 16 12.97 16.77 12.33L18.57 15.85L19.89 15.13L18.1 11.63C18.39 11.56 18.69 11.5 19 11.5C20.93 11.5 22.5 13.07 22.5 15S20.93 18.5 19 18.5Z" },
  "mdi:home-outline": { label: "Home", category: "Library", path: "M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22" },
  "mdi:folder-outline": { label: "Folder", category: "Library", path: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" },
  "mdi:folder-multiple-outline": { label: "Folders", category: "Library", path: "M22,4A2,2 0 0,1 24,6V16A2,2 0 0,1 22,18H6A2,2 0 0,1 4,16V4A2,2 0 0,1 6,2H12L14,4H22M2,6V20H20V22H2A2,2 0 0,1 0,20V11H0V6H2M6,6V16H22V6H6Z" },
  "mdi:file-outline": { label: "File", category: "Library", path: "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" },
  "mdi:file-document-outline": { label: "Document", category: "Library", path: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" },
  "mdi:file-document-multiple-outline": { label: "Documents", category: "Library", path: "M16 0H8C6.9 0 6 .9 6 2V18C6 19.1 6.9 20 8 20H20C21.1 20 22 19.1 22 18V6L16 0M20 18H8V2H15V7H20V18M4 4V22H20V24H4C2.9 24 2 23.1 2 22V4H4M10 10V12H18V10H10M10 14V16H15V14H10Z" },
  "mdi:bookshelf": { label: "Bookshelf", category: "Library", path: "M9 3V18H12V3H9M12 5L16 18L19 17L15 4L12 5M5 5V18H8V5H5M3 19V21H21V19H3Z" },
  "mdi:book-open-page-variant-outline": { label: "Open book", category: "Library", path: "M19 1L14 6V17L19 12.5V1M21 5V18.5C19.9 18.15 18.7 18 17.5 18C15.8 18 13.35 18.65 12 19.5V6C10.55 4.9 8.45 4.5 6.5 4.5C4.55 4.5 2.45 4.9 1 6V20.65C1 20.9 1.25 21.15 1.5 21.15C1.6 21.15 1.65 21.1 1.75 21.1C3.1 20.45 5.05 20 6.5 20C8.45 20 10.55 20.4 12 21.5C13.35 20.65 15.8 20 17.5 20C19.15 20 20.85 20.3 22.25 21.05C22.35 21.1 22.4 21.1 22.5 21.1C22.75 21.1 23 20.85 23 20.6V6C22.4 5.55 21.75 5.25 21 5M10 18.41C8.75 18.09 7.5 18 6.5 18C5.44 18 4.18 18.19 3 18.5V7.13C3.91 6.73 5.14 6.5 6.5 6.5C7.86 6.5 9.09 6.73 10 7.13V18.41Z" },
  "mdi:database-outline": { label: "Database", category: "Library", path: "M12 3C7.58 3 4 4.79 4 7V17C4 19.21 7.59 21 12 21S20 19.21 20 17V7C20 4.79 16.42 3 12 3M18 17C18 17.5 15.87 19 12 19S6 17.5 6 17V14.77C7.61 15.55 9.72 16 12 16S16.39 15.55 18 14.77V17M18 12.45C16.7 13.4 14.42 14 12 14C9.58 14 7.3 13.4 6 12.45V9.64C7.47 10.47 9.61 11 12 11C14.39 11 16.53 10.47 18 9.64V12.45M12 9C8.13 9 6 7.5 6 7S8.13 5 12 5C15.87 5 18 6.5 18 7S15.87 9 12 9Z" },
  "mdi:server-outline": { label: "Server", category: "Library", path: "M2 4.6V9.4C2 10.3 2.5 11 3.2 11H20.9C21.5 11 22.1 10.3 22.1 9.4V4.6C22 3.7 21.5 3 20.8 3H3.2C2.5 3 2 3.7 2 4.6M10 8V6H9V8H10M5 8H7V6H5V8M20 9H4V5H20V9M2 14.6V19.4C2 20.3 2.5 21 3.2 21H20.9C21.5 21 22.1 20.3 22.1 19.4V14.6C22.1 13.7 21.6 13 20.9 13H3.2C2.5 13 2 13.7 2 14.6M10 18V16H9V18H10M5 18H7V16H5V18M20 19H4V15H20V19Z" },
  "mdi:arrow-up-thick": { label: "Up", category: "Arrows", path: "M14,20H10V11L6.5,14.5L4.08,12.08L12,4.16L19.92,12.08L17.5,14.5L14,11V20Z" },
  "mdi:arrow-top-left-thick": { label: "Up left", category: "Arrows", path: "M9.12,11.94V16.89H5.69V5.69H16.89V9.12H11.94L18.31,15.5L15.5,18.31L9.12,11.94Z" },
  "mdi:arrow-top-right-thick": { label: "Up right", category: "Arrows", path: "M8.5,18.31L5.69,15.5L12.06,9.12H7.11V5.69H18.31V16.89H14.89V11.94L8.5,18.31Z" },
  "mdi:arrow-down-thick": { label: "Down", category: "Arrows", path: "M10,4H14V13L17.5,9.5L19.92,11.92L12,19.84L4.08,11.92L6.5,9.5L10,13V4Z" },
  "mdi:arrow-bottom-left-thick": { label: "Down left", category: "Arrows", path: "M15.5,5.69L18.31,8.5L11.94,14.89H16.89V18.31H5.69V7.11H9.12V12.06L15.5,5.69Z" },
  "mdi:arrow-bottom-right-thick": { label: "Down right", category: "Arrows", path: "M14.89,12.06V7.11H18.31V18.31H7.11V14.89H12.06L5.69,8.5L8.5,5.69L14.89,12.06Z" },
  "mdi:square-rounded": { label: "Rounded square", category: "Shapes", path: "M8 3H16C18.76 3 21 5.24 21 8V16C21 18.76 18.76 21 16 21H8C5.24 21 3 18.76 3 16V8C3 5.24 5.24 3 8 3Z" },
  "mdi:information-slab-box": { label: "Information", category: "Shapes", path: "M5 3H19C20.1 3 21 3.89 21 5V19C21 19.53 20.79 20.04 20.41 20.41C20.04 20.79 19.53 21 19 21H5C4.47 21 3.96 20.79 3.59 20.41C3.21 20.04 3 19.53 3 19V5C3 3.89 3.89 3 5 3M11 9H13V7H11V9M14 17V15H13V11H10V13H11V15H10V17H14Z" },
  "mdi:circle": { label: "Circle", category: "Shapes", path: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" },
  "mdi:circle-small": { label: "Dot", category: "Shapes", path: "M12,10A2,2 0 0,0 10,12C10,13.11 10.9,14 12,14C13.11,14 14,13.11 14,12A2,2 0 0,0 12,10Z" },
  "mdi:file-powerpoint-box": { label: "PowerPoint box", category: "Shapes", path: "M9.8,13.4H12.3C13.8,13.4 14.46,13.12 15.1,12.58C15.74,12.03 16,11.25 16,10.23C16,9.26 15.75,8.5 15.1,7.88C14.45,7.29 13.83,7 12.3,7H8V17H9.8V13.4M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5C3,3.89 3.9,3 5,3H19M9.8,12V8.4H12.1C12.76,8.4 13.27,8.65 13.6,9C13.93,9.35 14.1,9.72 14.1,10.24C14.1,10.8 13.92,11.19 13.6,11.5C13.28,11.81 12.9,12 12.22,12H9.8Z" },
  "mdi:parking": { label: "Parking", category: "Shapes", path: "M13.2,11H10V7H13.2A2,2 0 0,1 15.2,9A2,2 0 0,1 13.2,11M13,3H6V21H10V15H13A6,6 0 0,0 19,9C19,5.68 16.31,3 13,3Z" },
  "mdi:check-circle-outline": { label: "Check", category: "Shapes", path: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z" },
  "mdi:alert-circle-outline": { label: "Alert", category: "Shapes", path: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" },
  "mdi:power": { label: "Power", category: "Shapes", path: "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13" },
  "mdi:temperature-celsius": { label: "Celsius", category: "Values", path: "M16.5,5C18.05,5 19.5,5.47 20.69,6.28L19.53,9.17C18.73,8.44 17.67,8 16.5,8C14,8 12,10 12,12.5C12,15 14,17 16.5,17C17.53,17 18.47,16.66 19.23,16.08L20.37,18.93C19.24,19.61 17.92,20 16.5,20A7.5,7.5 0 0,1 9,12.5A7.5,7.5 0 0,1 16.5,5M6,3A3,3 0 0,1 9,6A3,3 0 0,1 6,9A3,3 0 0,1 3,6A3,3 0 0,1 6,3M6,5A1,1 0 0,0 5,6A1,1 0 0,0 6,7A1,1 0 0,0 7,6A1,1 0 0,0 6,5Z" },
  "mdi:temperature-fahrenheit": { label: "Fahrenheit", category: "Values", path: "M11,20V5H20V8H14V11H19V14H14V20H11M6,3A3,3 0 0,1 9,6A3,3 0 0,1 6,9A3,3 0 0,1 3,6A3,3 0 0,1 6,3M6,5A1,1 0 0,0 5,6A1,1 0 0,0 6,7A1,1 0 0,0 7,6A1,1 0 0,0 6,5Z" },
  "mdi:stretch-to-page": { label: "Stretch", category: "Values", path: "M20,2H4C2.89,2 2,2.89 2,4V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V4C22,2.89 21.11,2 20,2M9,19H5V15L6.29,16.29L7.83,14.75L9.25,16.17L7.71,17.71M7.83,9.25L6.29,7.71L5,9V5H9L7.71,6.29L9.25,7.83M19,19H15L16.29,17.71L14.75,16.17L16.17,14.75L17.71,16.29L19,15M19,9L17.71,7.71L16.17,9.25L14.75,7.83L16.29,6.29L15,5H19" },
  "mdi:clock-outline": { label: "Clock", category: "Values", path: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" },
  "mdi:calendar-month-outline": { label: "Calendar", category: "Values", path: "M7 11H9V13H7V11M21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H6V1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5M5 7H19V5H5V7M19 19V9H5V19H19M15 13V11H17V13H15M11 13V11H13V13H11M7 15H9V17H7V15M15 17V15H17V17H15M11 17V15H13V17H11Z" },
  "mdi:wifi": { label: "Wi-Fi", category: "Values", path: "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z" },
  "mdi:battery": { label: "Battery", category: "Values", path: "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z" },
  "mdi:map-marker": { label: "Map marker", category: "Values", path: "M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" }
});
const SFC_MDI_ICON_KEYS = Object.keys(SFC_MDI_ICONS);
const SFC_MDI_ICON_GROUPS = ["Transport", "Library", "Arrows", "Shapes", "Values"];

function sfcGraphemes(value) {
  const text = String(value ?? "");
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter("sv", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), item => item.segment);
  }
  const output = [];
  for (const point of Array.from(text)) {
    if (/^[\p{M}\uFE0E\uFE0F]$/u.test(point) && output.length) output[output.length - 1] += point;
    else output.push(point);
  }
  return output;
}

// Reports are public on GitHub: hide the host of every web address, for example a private Home Assistant URL.
function sfcHideHosts(value) {
  return String(value ?? "").replace(/\b(https?|wss?):\/\/[^\s/"'`<>()]+/gi, "$1://[hidden]");
}

function sfcIconSvg(key) {
  const icon = SFC_MDI_ICONS[key];
  return icon ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + icon.path + '"/></svg>' : "";
}

const SFC_DEFAULTS = {
  source: "text", data_type: "text", text: SFC_DEFAULT_TEXT, icon: "mdi:train", entity: "", attribute: "", segments_mode: "auto", segments: 16,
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

const SFC_LIBRARY_URL = "https://ph13t0n.github.io/split-flap-card-library/";
const SFC_SHARE_URL = "https://github.com/ph13t0n/split-flap-card-library/issues/new?template=preset.yml";
const SFC_LOOKS_KEY = "split-flap-card-looks";
const sfcOneOf = (...list) => value => (list.includes(value) ? value : undefined);
const sfcBool = value => (value === true || value === "true" ? true : value === false || value === "false" ? false : undefined);
const sfcRange = (min, max) => value => {
  if (typeof value !== "number" && !/^-?\d+(\.\d+)?$/.test(String(value))) return undefined;
  const n = Number(value);
  return n >= min && n <= max ? n : undefined;
};
const sfcColor = value => (/^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(rgb|hsl)a?\([0-9 ,.%\/]{5,40}\))$/i.test(String(value)) ? String(value) : undefined);
const SFC_LOOK_COLORS = ["text_color","segment_background","segment_background_top","segment_background_bottom","segment_border_color","segment_separator_color","card_background","frame_background"];
// Same allow-list as lib/preset.mjs in split-flap-card-library: look and animation, never content.
const SFC_LOOK_RULES = {
  theme: sfcOneOf(...Object.keys(SFC_THEMES)),
  font_preset: sfcOneOf("theme_default","mechanical","transit","clean","mono"),
  frame_style: sfcOneOf("none","classic","heavy"),
  display_depth: sfcOneOf("flat","raised","recessed"),
  align: sfcOneOf("left","center","right"),
  text_transform: sfcOneOf("uppercase","lowercase","none"),
  cycle_mode: sfcOneOf("random","ordered"),
  page_wrap: sfcOneOf("word","char"),
  ...Object.fromEntries(SFC_LOOK_COLORS.map(key => [key, sfcColor])),
  font_size: sfcRange(6, 220), segment_width: sfcRange(8, 180), segment_height: sfcRange(16, 240), segment_gap: sfcRange(0, 80),
  segment_radius: sfcRange(0, 40), letter_spacing: sfcRange(-20, 40), letter_vertical_offset: sfcRange(-80, 80),
  flip_duration: sfcRange(120, 2000), flip_stagger: sfcRange(0, 250), cycle_count: sfcRange(0, 40), page_interval: sfcRange(500, 60000),
  cycle_duration: value => (/^\d\d:[0-5]\d:[0-5]\d:\d{3}$/.test(String(value)) ? String(value) : undefined),
  decorative_screws: sfcBool, animation: sfcBool, initial_animation: sfcBool, cycle_chars: sfcBool, page_loop: sfcBool
};

/** Reads flat "key: value" lines. Anything that is not an allowed look setting is ignored. */
function sfcParseLook(source) {
  const look = {};
  let ignored = 0;
  for (const line of String(source || "").slice(0, 4000).split(/\r?\n/)) {
    const match = /^([a-z_]{1,40}):\s+(.*)$/.exec(line.trimEnd());
    if (!match) continue;
    const [, key, rest] = match;
    let value = rest.trim();
    const quoted = /^(["'])(.*)\1$/.exec(value);
    value = quoted ? quoted[2] : value.replace(/\s+#.*$/, "");
    const clean = Object.hasOwn(SFC_LOOK_RULES, key) ? SFC_LOOK_RULES[key](value) : undefined;
    if (clean === undefined) ignored += 1;
    else look[key] = clean;
  }
  return { look, ignored };
}

/** The shareable part of a card configuration. */
function sfcLookOf(config) {
  const look = { theme: "mechanical_gold" };
  for (const [key, rule] of Object.entries(SFC_LOOK_RULES)) {
    const clean = config?.[key] === undefined ? undefined : rule(config[key]);
    if (clean !== undefined) look[key] = clean;
  }
  return look;
}

/** Applies a look: old colors and font are replaced, content settings are kept. */
function sfcApplyLook(config, look) {
  const next = { ...config };
  for (const key of [...SFC_LOOK_COLORS, "font_preset", "font_family", "font_weight"]) delete next[key];
  return { ...next, ...look };
}

const sfcLookText = look => Object.entries(look).map(([k, v]) => `${k}: ${typeof v === "string" ? JSON.stringify(v) : v}`).join("\n");

function sfcSavedLooks() {
  try {
    const list = JSON.parse(localStorage.getItem(SFC_LOOKS_KEY) || "[]");
    return Array.isArray(list) ? list.slice(0, 20).map(item => sfcParseLook(sfcLookText(item || {})).look).filter(look => Object.keys(look).length) : [];
  } catch (error) { return []; }
}

function sfcStoreLooks(looks) {
  try { localStorage.setItem(SFC_LOOKS_KEY, JSON.stringify(looks.slice(0, 20))); return true; } catch (error) { return false; }
}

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
      cycle_count: config.cycle_count ?? 8,
      data_type: ["text", "char", "icon"].includes(config.data_type) ? config.data_type : "text",
      icon: SFC_MDI_ICONS[config.icon] ? config.icon : "mdi:train"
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
    if (this._config.source === "entity" && this._config.data_type !== "icon") this._render();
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
      c.flip_duration, c.flip_stagger, c.step_interval, c.cycle_mode, c.cycle_duration, c.cycle_count,
      c.data_type, c.icon
    ].join("|");
  }
  _inferSource(c) {
    return c.source || (c.entity ? "entity" : (c.clock || (c.clock_format && !c.text) ? "clock" : "text"));
  }
  _restartClock() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    if (this._config.source === "clock" && this._config.data_type !== "icon") {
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
    if (this._config.data_type === "char" || this._config.data_type === "icon") return 1;
    if (this._config.segments_mode === "auto") return Math.max(sfcGraphemes(text).length, 1);
    return this._num(this._config.segments, Math.max(sfcGraphemes(text).length, 1), 1, 160);
  }
  _pages(text, count) {
    const chars = sfcGraphemes(text);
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
      const wordChars = sfcGraphemes(word);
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
    const chars = sfcGraphemes(text).slice(0, count);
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
    if (SFC_MDI_ICONS[value]) return "icon";
    if (/^\p{L}[\p{M}\uFE0E\uFE0F]*$/u.test(value)) return "letter";
    if (/^[0-9]$/.test(value)) return "digit";
    if (/^[\p{P}\p{S}][\p{M}\uFE0E\uFE0F]*$/u.test(value)) return "symbol";
    return "other";
  }
  _cyclePool(character) {
    const key = this._config.charset || this._config.language || "sv";
    const source = key === "custom" ? String(this._config.custom_charset || "") : (SFC_CHARSETS[key] || SFC_CHARSETS.sv);
    const chars = sfcGraphemes(source);
    const type = this._cycleType(character);
    if (type === "icon") return SFC_MDI_ICON_KEYS;
    if (type === "letter") return chars.filter(ch => /^\p{L}/u.test(ch));
    if (type === "digit") return Array.from("0123456789");
    if (type === "symbol") return chars.filter(ch => /^[\p{P}\p{S}]/u.test(ch));
    return [];
  }
  _cycleSequence(from, to) {
    if (from === to) return [to];
    if (this._cycleType(from) !== this._cycleType(to)) return [to];
    const pool = this._cyclePool(to);
    if (!pool.length) return [to];
    const iconMode = this._cycleType(to) === "icon";
    const target = iconMode ? String(to) : String(to).toLocaleUpperCase("sv-SE");
    const startValue = iconMode ? String(from ?? "") : String(from ?? "").toLocaleUpperCase("sv-SE");
    const end = pool.indexOf(target);
    const start = pool.indexOf(startValue);
    if (this._config.cycle_mode === "ordered") {
      if (start < 0 || end < 0) return [to];
      const outputLower = !iconMode && String(to) !== target;
      const sequence = [];
      let index = start;
      while (index !== end && sequence.length < pool.length) {
        index = (index + 1) % pool.length;
        sequence.push(outputLower ? pool[index].toLocaleLowerCase("sv-SE") : pool[index]);
      }
      return sequence.length ? sequence : [to];
    }
    const count = this._num(this._config.cycle_count, 8, 0, 40);
    const candidates = pool.filter(ch => iconMode ? ch !== target : ch.toLocaleUpperCase("sv-SE") !== target);
    const outputLower = !iconMode && String(to) !== target;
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
    const match = String(value).trim().match(/^(\d{1,2}):(\d{2}):(\d{2}):(\d{1,3})$/);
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
  _iconElement(key) {
    const icon = SFC_MDI_ICONS[key];
    if (!icon) return null;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", icon.path);
    svg.appendChild(path);
    return svg;
  }
  _setTileChar(tile, character, animate) {
    const icon = SFC_MDI_ICONS[character];
    tile.querySelectorAll(".flap span").forEach(span => {
      span.replaceChildren();
      if (icon) span.appendChild(this._iconElement(character));
      else span.textContent = character;
    });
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
    const step = sequence.length > 1 ? duration / sequence.length : 0;
    const flapDuration = sequence.length > 1 ? Math.max(20, Math.min(this._num(this._config.flip_duration, 460, 120, 2000), step)) : this._num(this._config.flip_duration, 460, 120, 2000);
    tile.style.setProperty("--sfc-flip-duration", flapDuration + "ms");
    tile.style.setProperty("--sfc-flip-delay", "0ms");
    const timers = [];
    sequence.forEach((character, stepIndex) => {
      const timer = setTimeout(() => {
        this._setTileChar(tile, character, this._config.animation !== false);
        const active = this._cycleTimers.get(index) || [];
        this._cycleTimers.set(index, active.filter(item => item !== timer));
      }, stagger + (sequence.length > 1 ? Math.round((stepIndex + 1) * step) : 0));
      timers.push(timer);
    });
    this._cycleTimers.set(index, timers);
  }
  _render() {
    try {
      this._renderCard();
      this._lastError = null;
    } catch (error) {
      this._showError(error);
    }
  }
  _showError(error) {
    const message = String(error?.message || error);
    if (this._lastError === message && this.shadowRoot.querySelector(".sfc-error")) return;
    this._lastError = message;
    console.error(`Split-Flap Card ${SPLIT_FLAP_CARD_VERSION}:`, error);
    this._clearCycleTimers();
    const card = document.createElement("ha-card");
    const box = document.createElement("div");
    box.className = "sfc-error";
    box.setAttribute("role", "alert");
    box.style.cssText = "padding:16px;color:var(--primary-text-color);border-left:4px solid var(--error-color,#db4437);overflow-wrap:anywhere";
    const title = document.createElement("strong");
    title.textContent = `Split-Flap Card ${SPLIT_FLAP_CARD_VERSION} could not be displayed`;
    const detail = document.createElement("div");
    detail.textContent = message;
    const hint = document.createElement("div");
    hint.textContent = "Edit the card and choose Report issue to send a report.";
    box.append(title, detail, hint);
    card.appendChild(box);
    this.shadowRoot.replaceChildren(card);
  }
  _renderCard() {
    const dataType = this._config.data_type || "text";
    const text = dataType === "icon" ? "" : this._normalizedText();
    const count = this._segmentCount(text);
    const pages = dataType === "icon" ? [this._config.icon || "mdi:train"] : dataType === "char" ? [sfcGraphemes(text).slice(0, 1).join("")] : this._pages(text, count);
    this._restartPagination(pages, text, count);
    const page = pages[Math.min(this._pageIndex, pages.length - 1)] || "";
    const displayText = dataType === "icon" ? page : this._padText(dataType === "char" ? sfcGraphemes(text).slice(0, 1).join("") : page, count);
    const signature = this._renderSignature(this._config);
    const frame = this._safeClass(this._config.frame_style, "classic");
    const depth = this._safeClass(this._config.display_depth, "raised");
    if (!this.shadowRoot.querySelector(".display") || this._renderedSignature !== signature) {
      this._clearCycleTimers();
      const style = document.createElement("style");
      style.textContent = this._styles().replace("<style>", "").replace("</style>", "");
      const card = document.createElement("ha-card");
      if (frame === "none") card.className = "frame-none";
      const shell = document.createElement("div");
      shell.className = "display-shell frame-" + frame + " depth-" + depth;
      if (frame !== "none" && this._config.decorative_screws !== false) {
        ["tl", "tr", "bl", "br"].forEach(position => {
          const screw = document.createElement("span");
          screw.className = "screw screw-" + position;
          shell.appendChild(screw);
        });
      }
      const displayNode = document.createElement("div");
      displayNode.className = "display";
      displayNode.style.justifyContent = this._align(this._config.align);
      shell.appendChild(displayNode);
      card.appendChild(shell);
      this.shadowRoot.replaceChildren(style, card);
      this._renderedSignature = signature;
      this._lastDisplayText = null;
    }
    const display = this.shadowRoot.querySelector(".display");
    if (!display) return;
    const chars = dataType === "icon" ? [displayText] : sfcGraphemes(displayText);
    if (display.children.length !== chars.length) {
      display.replaceChildren(...chars.map((character, index) => this._tile(character, false, index)));
      this._lastDisplayText = null;
    }
    const previousChars = this._lastDisplayText === null ? [] : this._lastDisplayText.slice();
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
    this._lastDisplayText = chars.slice();
    this._lastRawText = text;
  }
  _tile(character, changed = false, index = 0) {
    const tile = document.createElement("div");
    tile.className = ["tile", character === " " ? "space" : "", changed ? "flip" : ""].filter(Boolean).join(" ");
    const duration = this._num(this._config.flip_duration, 460, 120, 2000);
    const iconSize = Math.round(this._num(this._config.segment_height, 78, 16, 240) * 0.72);
    tile.style.setProperty("--sfc-flip-duration", duration + "ms");
    tile.style.setProperty("--sfc-flip-delay", "0ms");
    tile.style.setProperty("--sfc-icon-size", iconSize + "px");
    ["top", "bottom"].forEach(position => {
      const flap = document.createElement("div");
      flap.className = "flap " + position;
      const span = document.createElement("span");
      if (SFC_MDI_ICONS[character]) span.appendChild(this._iconElement(character));
      else span.textContent = character;
      flap.appendChild(span);
      tile.appendChild(flap);
    });
    ["hinge", "pin left", "pin right"].forEach(className => {
      const detail = document.createElement("div");
      detail.className = className;
      tile.appendChild(detail);
    });
    return tile;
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
      ".flap svg{position:absolute;width:var(--sfc-icon-size);height:var(--sfc-icon-size);fill:currentColor;display:block;left:calc(var(--sfc-icon-size)*-.5)}",
      ".top svg{bottom:calc(var(--sfc-icon-size)*-.5)}.bottom svg{top:calc(var(--sfc-icon-size)*-.5)}",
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
  _v(k,f=""){return this._config[k]??f} _source(){return this._v("source",this._config.entity?"entity":(this._config.clock||(this._config.clock_format&&!this._config.text)?"clock":"text"))} _segmentsMode(){return ["char","icon"].includes(this._v("data_type","text"))?"auto":this._v("segments_mode","auto")}
  _set(k,v,render=true){const n={...this._config,[k]:v};if(v===""&&!["text","entity","attribute","font_family","font_stylesheet","clock_format"].includes(k))delete n[k];if(k==="source"){if(v==="text"){delete n.entity;delete n.attribute;if(!n.text)n.text=SFC_DEFAULT_TEXT}if(v==="entity")delete n.text;if(v==="clock"){delete n.entity;delete n.attribute;if(!n.text)n.text=SFC_DEFAULT_TEXT;if(!n.clock_format)n.clock_format="HH:mm:ss";if(!n.segments_mode)n.segments_mode="auto"}}if(k==="frame_style"&&v==="none")n.decorative_screws=false;if(k==="segments_mode"&&v==="auto")delete n.segments;this._config=n;this._fire();render?this._render():(this._updateSummary(),this._updateDiagnostics())}
  _setDraft(k,v){this._config={...this._config,[k]:v};this._updateSummary();this._updateDiagnostics()} _numDraft(k,v){const n={...this._config};if(v==="")delete n[k];else{const x=Number(v);n[k]=Number.isFinite(x)?x:v}this._config=n;this._updateSummary();this._updateDiagnostics()} _num(k,v,render=false){const n={...this._config};if(v==="")delete n[k];else{const x=Number(v);if(Number.isFinite(x))n[k]=x}this._config=n;this._fire();render?this._render():(this._updateSummary(),this._updateDiagnostics())}
  _fire(){this.dispatchEvent(new CustomEvent("config-changed",{bubbles:true,composed:true,detail:{config:this._config}}))}
  _render(){const source=this._source(),theme=this._v("theme","mechanical_gold"),preset=this._v("font_preset","theme_default"),segmentsMode=this._segmentsMode(),frameStyle=this._v("frame_style","classic");this.shadowRoot.innerHTML=`${this._styles()}<div class="editor"><div class="hero"><div class="hero-title"><strong>Split-Flap Card</strong><span>${SPLIT_FLAP_CARD_VERSION}</span></div><div class="hint">Stable release candidate v1.0.0: grapheme-safe character mode, 43 local MDI icons and configurable content-aware flap cycling.</div></div><section class="section"><div class="section-title">Content</div><div class="body"><div class="grid">${this._select("source","Source",source,{text:"Text",entity:"Entity / Sensor",clock:"Clock"})}${this._select("data_type","Data type",this._v("data_type","text"),{text:"Text",char:"Single character (char)",icon:"Pictogrammers icon"})}${this._select("segments_mode","Segments mode",segmentsMode,{auto:"Auto — follows output length",manual:"Manual — fixed segment count"})}</div>${segmentsMode==="manual"?this._number("segments","Segments",this._v("segments",16),1,160,"Default: 16"):this._info("Auto segments",`Current output length: ${this._effectivePreviewLength()}`)}${segmentsMode==="manual"?`<div class="grid">${this._select("overflow_mode","Overflow",this._v("overflow_mode","truncate"),{truncate:"Truncate",paginate:"Paginate"})}${this._select("page_wrap","Page wrapping",this._v("page_wrap","word"),{word:"Word-aware",char:"Character chunks"})}</div>${this._v("overflow_mode","truncate")==="paginate"?`<div class="grid">${this._number("page_interval","Page interval",this._v("page_interval",3500),500,60000,"Default: 3500 ms")}${this._check("page_loop","Loop pages",this._v("page_loop",true))}</div>${this._info("Pagination","Requires Manual segments. Long words are hyphenated when word wrapping is selected.")}`:""}`:""}${this._v("data_type","text")!=="icon"&&source==="text"?this._input("text",this._v("data_type","text")==="char"?"Character":"Text",this._v("text",SFC_DEFAULT_TEXT),this._v("data_type","text")==="char"?"Enter one character or grapheme":"Text to show on the split-flap display"):""}${this._v("data_type","text")==="icon"?this._iconPicker():""}${this._v("data_type","text")==="char"?this._info("Single-character mode","Only the first complete Unicode grapheme is displayed, including combined accents and emoji sequences."):""}${this._v("data_type","text")!=="icon"&&source==="entity"?this._input("entity","Entity",this._v("entity",""),"input_text.split_flap_message")+this._input("attribute","Attribute",this._v("attribute",""),"Optional attribute"):""}${this._v("data_type","text")!=="icon"&&source==="clock"?`<div class="grid">${this._input("clock_format","Clock format",this._v("clock_format","HH:mm:ss"),"HH:mm, HH:mm:ss, h:mm A")}${this._number("clock_tick_interval","Clock tick interval",this._v("clock_tick_interval",1000),250,60000,"Default: 1000")}</div>${this._info("Supported clock formats","Examples: HH:mm, HH:mm:ss, h:mm A. HH/H = 24-hour, h/hh = 12-hour, mm = minutes, ss = seconds, A = AM/PM.")}`:""}${this._v("data_type","text")!=="icon"?`<div class="grid">${this._select("language","Language",this._v("language","sv"),{en:"English",sv:"Swedish",nordic:"Nordic",western:"Western"})}${this._select("charset","Charset",this._v("charset",this._v("language","sv")),{en:"English",sv:"Swedish",nordic:"Nordic",western:"Western",weather:"Weather",weather_sv:"Weather Swedish",extended:"Extended",custom:"Custom"})}${this._v("charset",this._v("language","sv"))==="custom"?this._input("custom_charset","Custom character set",this._v("custom_charset",""),"Characters in flap order"):""}</div>`:""}</div></section><section class="section"><div class="section-title">Appearance</div><div class="body"><div class="grid">${this._select("theme","Theme",theme,Object.fromEntries(Object.entries(SFC_THEMES).map(([k,v])=>[k,v.label])))}${this._select("align","Align",this._v("align","center"),{left:"Left",center:"Center",right:"Right"})}</div><div class="grid">${this._select("text_transform","Text transform",this._v("text_transform","uppercase"),{uppercase:"Uppercase",lowercase:"Lowercase",none:"None"})}${this._number("font_size","Font size",this._v("font_size",""),6,220,"Default: 60")}</div>${this._select("font_preset","Font preset",preset,Object.fromEntries(Object.entries(SFC_FONT_PRESETS).map(([k,v])=>[k,v.label])))}<div class="compact-hint" data-preset-description></div>${this._themePreview(preset,theme)}<div class="grid">${this._select("frame_style","Display frame",frameStyle,{none:"None",classic:"Classic frame",heavy:"Heavy frame"})}${this._select("display_depth","Split-flap layer",this._v("display_depth","raised"),{flat:"Flat",raised:"Raised / above frame",recessed:"Recessed / behind frame"})}</div>${this._check("decorative_screws","Decorative screws",frameStyle!=="none"&&this._v("decorative_screws",true),frameStyle==="none")}${frameStyle==="none"?this._info("Screws disabled","Decorative screws are only available when a display frame is active."):""}</div></section>${this._librarySection()}<section class="section"><div class="section-title">Motion</div><div class="body"><div class="checks">${this._check("animation","Animation",this._v("animation",true))}${this._check("initial_animation","Initial animation",this._v("initial_animation",true))}${this._check("cycle_chars","Cycle intermediate characters",this._v("cycle_chars",true))}</div><div class="grid">${this._select("cycle_mode","Intermediate sequence",this._v("cycle_mode","random"),{random:"Random",ordered:"Charset order"})}${this._number("cycle_count","Random intermediate flips",this._v("cycle_count",8),0,40,"Default: 8")}</div><div class="grid">${this._input("cycle_duration","Total cycle time (HH:MM:SS:MS)",this._v("cycle_duration","00:00:01:000"),"00:00:01:000")}${this._number("flip_duration","Maximum flap duration",this._v("flip_duration",460),120,2000,"Default: 460 ms")}</div><div class="grid">${this._number("flip_stagger","Segment cascade delay",this._v("flip_stagger",25),0,250,"Default: 25 ms")}</div>${this._info("Mechanical timing","The total cycle time is shared across intermediate flips and the final target. Letters cycle only through letters, digits through digits, and punctuation/symbols through the selected symbol set. Random is the default.")}</div></section><details ${this._advanced?"open":""}><summary>Advanced styling</summary><div class="body"><div class="grid">${this._number("segment_width","Segment width",this._v("segment_width",""),8,180,"Default: 48")}${this._number("segment_height","Segment height",this._v("segment_height",""),16,240,"Default: 78")}</div><div class="grid">${this._number("segment_gap","Segment gap",this._v("segment_gap",""),0,80,"Default: 6")}${this._number("segment_radius","Segment radius",this._v("segment_radius",""),0,40,"Default: 7")}</div><div class="grid">${this._number("letter_spacing","Letter spacing",this._v("letter_spacing",""),-20,40,"Default: -1")}${this._number("letter_vertical_offset","Letter vertical offset",this._v("letter_vertical_offset",""),-80,80,"Default: -9")}</div><div class="grid">${this._input("font_family","Font family",this._v("font_family",""),"Example: Bitter, serif")}${this._input("text_color","Text color",this._v("text_color",""),"Theme default")}</div></div></details><section class="section summary-section"><div class="section-title">Preview status</div><div class="body"><div class="compact-hint" data-preview-summary></div></div></section><section class="section support-section"><div class="section-title">Support</div><div class="body"><div class="diagnostics" data-diagnostics></div><div class="links"><button type="button" data-url="${SFC_REPO_URL}/blob/main/docs/UI_EDITOR_MANUAL.md">Manual</button><button type="button" data-url="${SFC_REPO_URL}/blob/main/SUPPORT.md">Support docs</button><button type="button" data-report>Report issue</button></div></div></section></div>${this._supportOpen?this._reportModal():""}`;this._applyThemePreview(preset,theme);this._bind();this._updateSummary();this._updateDiagnostics()}
  _librarySection(){const saved=sfcSavedLooks();return `<section class="section"><div class="section-title">Library</div><div class="body">${this._info("Community looks","Colours and animation only. Your text and entity are never copied or changed. Saved looks stay in this browser.")}<div class="links"><button type="button" data-url="${SFC_LIBRARY_URL}">Browse gallery</button><button type="button" data-look-copy>Copy my look</button><button type="button" data-url="${SFC_SHARE_URL}">Share a look</button><button type="button" data-look-save>Save look</button></div><textarea data-look-text placeholder="Paste a look here"></textarea><div class="links"><button type="button" data-look-apply>Apply look</button></div>${saved.map((look,i)=>`<div class="links"><button type="button" data-look-use="${i}">Use look ${i+1} (${this._e(look.theme||"custom")})</button><button type="button" data-look-remove="${i}">Remove</button></div>`).join("")}<div class="compact-hint" data-look-status role="status">${this._e(this._lookStatus||"")}</div></div></section>`}
  _bindLibrary(){
    const root=this.shadowRoot,box=root.querySelector("[data-look-text]"),status=text=>{this._lookStatus=text;const node=root.querySelector("[data-look-status]");if(node)node.textContent=text};
    if(box){box.value=this._lookText||"";box.oninput=()=>{this._lookText=box.value}}
    const apply=(look,message)=>{this._config=sfcApplyLook(this._config,look);this._lookStatus=message;this._fire();this._render()};
    root.querySelector("[data-look-apply]")?.addEventListener("click",()=>{const {look,ignored}=sfcParseLook(this._lookText);if(!Object.keys(look).length){status("No look settings found.");return}this._lookText="";apply(look,`Applied ${Object.keys(look).length} settings${ignored?`, ignored ${ignored}`:""}.`)});
    root.querySelector("[data-look-copy]")?.addEventListener("click",async()=>{const text=sfcLookText(sfcLookOf(this._config));try{await navigator.clipboard.writeText(text);status("Copied. Paste it in the share form.")}catch(error){this._lookText=text;if(box){box.value=text;box.select()}status("Select the text above and copy it.")}});
    root.querySelector("[data-look-save]")?.addEventListener("click",()=>{const looks=sfcSavedLooks();if(looks.length>=20){status("Remove a saved look first (max 20).");return}this._lookStatus=sfcStoreLooks([...looks,sfcLookOf(this._config)])?"Saved in this browser.":"This browser does not allow saving.";this._render()});
    root.querySelectorAll("[data-look-use]").forEach(e=>e.onclick=()=>{const look=sfcSavedLooks()[Number(e.dataset.lookUse)];if(look)apply(look,"Saved look applied.")});
    root.querySelectorAll("[data-look-remove]").forEach(e=>e.onclick=()=>{sfcStoreLooks(sfcSavedLooks().filter((_,i)=>i!==Number(e.dataset.lookRemove)));this._lookStatus="Removed.";this._render()});
  }
  _iconPicker(){const selected=this._v("icon","mdi:train");return `<div class="icon-picker"><div class="compact-hint">Select one of the 43 bundled monochrome Material Design Icons.</div>${SFC_MDI_ICON_GROUPS.map(group=>`<div class="icon-group"><div class="icon-group-title">${this._e(group)}</div><div class="icon-grid">${Object.entries(SFC_MDI_ICONS).filter(([,icon])=>icon.category===group).map(([key,icon])=>`<button type="button" class="icon-choice${key===selected?" selected":""}" data-icon="${this._e(key)}" title="${this._e(icon.label)}" aria-label="${this._e(icon.label)}">${sfcIconSvg(key)}<span>${this._e(icon.label)}</span></button>`).join("")}</div></div>`).join("")}</div>`}
  _bind(){
    this._bindLibrary();
    this.shadowRoot.querySelectorAll("select[data-k]").forEach(e => {
      const fallback = e.options[0]?.value ?? "";
      const value = e.dataset.k === "source" ? this._source() : e.dataset.k === "segments_mode" ? this._segmentsMode() : this._v(e.dataset.k, fallback);
      e.value = String(value);
    });
    this.shadowRoot.querySelectorAll("input[data-k]").forEach(e => { e.value = String(this._v(e.dataset.k, "")); });
    this.shadowRoot.querySelectorAll("input[data-n]").forEach(e => { e.value = String(this._v(e.dataset.n, "")); });
    this.shadowRoot.querySelectorAll("input[data-b]").forEach(e => { e.checked = this._v(e.dataset.b, true) !== false; });
    this.shadowRoot.querySelectorAll("[data-issue-field]").forEach(e => { e.value = this._issueFields[e.dataset.issueField] || ""; });
    this.shadowRoot.querySelectorAll("[data-icon]").forEach(e=>e.onclick=()=>this._set("icon",e.dataset.icon,true));this.shadowRoot.querySelectorAll("select[data-k]").forEach(e=>e.onchange=()=>this._set(e.dataset.k,e.value,true));this.shadowRoot.querySelectorAll("input[data-k]").forEach(e=>{e.oninput=()=>this._setDraft(e.dataset.k,e.value);e.onchange=()=>this._set(e.dataset.k,e.value,false);e.onblur=()=>this._set(e.dataset.k,e.value,false)});this.shadowRoot.querySelectorAll("input[data-n]").forEach(e=>{e.oninput=()=>this._numDraft(e.dataset.n,e.value);e.onchange=()=>this._num(e.dataset.n,e.value,false);e.onblur=()=>this._num(e.dataset.n,e.value,false)});this.shadowRoot.querySelectorAll("input[data-b]").forEach(e=>e.onchange=()=>this._set(e.dataset.b,e.checked,false));this.shadowRoot.querySelectorAll("[data-url]").forEach(e=>e.onclick=()=>this._openUrl(e.dataset.url));this.shadowRoot.querySelector("[data-report]")?.addEventListener("click",()=>{this._supportOpen=true;this._render()});this.shadowRoot.querySelector("[data-close-report]")?.addEventListener("click",()=>{this._supportOpen=false;this._render()});this.shadowRoot.querySelector("[data-clear-issue]")?.addEventListener("click",()=>{this._issueFields={description:"",expected:"",actual:"",console_errors:""};this._render()});this.shadowRoot.querySelector("[data-copy-issue]")?.addEventListener("click",async()=>{const text=this._issueText(),button=this.shadowRoot.querySelector("[data-copy-issue]");try{await navigator.clipboard?.writeText(text);if(button)button.textContent="Copied"}catch(error){const output=this.shadowRoot.querySelector("[data-issue-output]");if(output)output.value=text;if(button)button.textContent="Select and copy"}});this.shadowRoot.querySelector("[data-open-issue]")?.addEventListener("click",()=>{this._openUrl(this._issueUrl())});this.shadowRoot.querySelectorAll("[data-issue-field]").forEach(e=>e.oninput=()=>{this._issueFields[e.dataset.issueField]=e.value;const o=this.shadowRoot.querySelector("[data-issue-output]");if(o)o.value=this._issueText()});const d=this.shadowRoot.querySelector("details");if(d)d.ontoggle=()=>{this._advanced=d.open}}
  _updateSummary(){const s=this.shadowRoot?.querySelector("[data-preview-summary]");if(s)s.textContent=this._previewSummary();const p=this.shadowRoot?.querySelector("[data-preset-description]");if(p)p.textContent=this._presetDescription(this._v("font_preset","theme_default"))} _updateDiagnostics(){const d=this.shadowRoot?.querySelector("[data-diagnostics]");if(d)d.textContent=this._diagnosticsHtml();const o=this.shadowRoot?.querySelector("[data-issue-output]");if(o)o.value=this._issueText()}
  _previewSummary(){const mode=this._segmentsMode(),seg=mode==="auto"?`auto (${this._effectivePreviewLength()})`:String(this._v("segments",16));return `Source: ${this._source()} · Type: ${this._v("data_type","text")} · Segments: ${seg} · Frame: ${this._v("frame_style","classic")} · Layer: ${this._v("display_depth","raised")}`} _presetDescription(k){return (SFC_FONT_PRESETS[k]||SFC_FONT_PRESETS.theme_default).description}
  _themePreview(presetKey,themeKey){const preset=SFC_FONT_PRESETS[presetKey]||SFC_FONT_PRESETS.theme_default,chars=Array.from(preset.sample||"THEME").slice(0,6);const tiles=chars.map(ch=>`<span class="preview-tile"><span>${this._e(ch)}</span></span>`).join("");return `<div class="theme-preview-wrap"><div class="theme-preview-label">Theme preview</div><div class="theme-preview" data-theme-preview>${tiles}</div></div>`}
  _applyThemePreview(presetKey,themeKey){const node=this.shadowRoot.querySelector("[data-theme-preview]");if(!node)return;const preset=SFC_FONT_PRESETS[presetKey]||SFC_FONT_PRESETS.theme_default,theme=SFC_THEMES[themeKey]||SFC_THEMES.mechanical_gold,family=preset.family||theme.font,weight=preset.weight||theme.weight,values={"--preview-bg":this._css(theme.bg,"#101010"),"--preview-top":this._css(theme.top,"#252525"),"--preview-bottom":this._css(theme.bottom,"#080808"),"--preview-line":this._css(theme.line,"#010101"),"--preview-border":this._css(theme.border,"#313131"),"--preview-text":this._css(theme.text,"#ffc02e"),"--preview-font":this._font(family),"--preview-weight":this._weight(weight)};Object.entries(values).forEach(([name,value])=>node.style.setProperty(name,value))}
  _effectivePreviewText(){const source=this._source();if(source==="clock")return this._clockPreview(this._v("clock_format","HH:mm:ss"));if(source==="entity"){const entity=this._v("entity",""),attribute=this._v("attribute",""),state=entity?this._hass?.states?.[entity]:null;if(!entity)return"";if(!state)return"ENTITY NOT FOUND";return attribute?String(state.attributes?.[attribute]??""):String(state.state)}return String(this._v("text",SFC_DEFAULT_TEXT))} _effectivePreviewLength(){if(this._v("data_type","text")==="char"||this._v("data_type","text")==="icon")return 1;return Math.max(1,sfcGraphemes(this._effectivePreviewText()).length)} _clockPreview(f){const n=new Date(),h=n.getHours(),h12=h%12||12,v={HH:String(h).padStart(2,"0"),H:String(h),hh:String(h12).padStart(2,"0"),h:String(h12),mm:String(n.getMinutes()).padStart(2,"0"),ss:String(n.getSeconds()).padStart(2,"0"),A:h>=12?"PM":"AM"};return String(f||"HH:mm:ss").replaceAll("HH",v.HH).replaceAll("hh",v.hh).replaceAll("H",v.H).replaceAll("h",v.h).replaceAll("mm",v.mm).replaceAll("ss",v.ss).replaceAll("A",v.A)}
  _diagnostics() {
    const themeKey = this._v("theme", "mechanical_gold");
    const cardTheme = SFC_THEMES[themeKey] || SFC_THEMES.mechanical_gold;
    const haTheme = this._hass?.themes?.theme || this._hass?.selectedTheme || "unknown";
    const isDark = this._hass?.themes?.darkMode ?? document.documentElement.classList.contains("dark") ?? null;
    return {
      card_version: SPLIT_FLAP_CARD_VERSION,
      card_type: "custom:split-flap-card",
      data_type: this._v("data_type", "text"),
      icon: this._v("data_type", "text") === "icon" ? this._v("icon", "mdi:train") : null,
      cycle_mode: this._v("cycle_mode", "random"),
      cycle_duration: this._v("cycle_duration", "00:00:01:000"),
      cycle_count: this._v("cycle_count", 8),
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
_resourceUrl(){try{return Array.from(document.querySelectorAll("script[src]")).map(s=>s.src).filter(src=>src.includes("ha-split-flap-card.js")).map(src=>{const u=new URL(src);return u.pathname+u.search})[0]||"unknown"}catch(e){return"unknown"}}
  _issueText(){const d=this._diagnostics(),yaml=this._safeYaml();return sfcHideHosts(`## Description\n\n${this._issueFields.description||"_Describe the issue here._"}\n\n## Expected behavior\n\n${this._issueFields.expected||"_What did you expect to happen?_"}\n\n## Actual behavior\n\n${this._issueFields.actual||"_What actually happened?_"}\n\n## Browser console errors\n\n${this._issueFields.console_errors||"_Paste console errors here, if any._"}\n\n## Diagnostics\n\n- Card version: ${d.card_version}\n- Card type: ${d.card_type}\n- Source: ${d.source}\n- Segments mode: ${d.segments_mode}\n- Segments: ${d.segments}\n- Overflow: ${d.overflow_mode}\n- Page wrap: ${d.page_wrap}\n- Page interval: ${d.page_interval} ms\n- Page loop: ${d.page_loop}\n- Flap duration: ${d.flip_duration} ms\n- Cascade delay: ${d.flip_stagger} ms\n- Character step: ${d.step_interval} ms\n- Card theme: ${d.card_theme_label} (${d.card_theme_key})\n- Frame: ${this._v("frame_style","classic")}\n- Layer: ${this._v("display_depth","raised")}\n- Home Assistant theme: ${d.ha_theme}\n- Color mode: ${d.color_mode}\n- Home Assistant version: ${d.ha_version}\n- Resource URL: ${d.resource_url}\n- Browser: ${d.browser}\n\n## Card YAML\n\n\`\`\`yaml\n${yaml}\n\`\`\`\n`)} _safeYaml(){const l=["type: custom:split-flap-card"];Object.entries(this._config||{}).forEach(([k,v])=>{if(v===undefined||v===null||v===""||typeof v==="object")return;l.push(`${k}: ${JSON.stringify(v)}`)});return l.join("\n")}
  // Opens the bug report form with its fields filled in. The names must match the ids in SFC_ISSUE_TEMPLATE.
  // GitHub drops a plain title/body for people outside the repository, because blank issues are disabled.
  _issueUrl() {
    const d = this._diagnostics();
    const f = this._issueFields;
    const summary = f.description.trim().split("\n")[0].slice(0, 80);
    const build = limit => {
      const fields = {
        title: `[Bug]: ${summary}`,
        description: f.description, expected: f.expected, actual: f.actual, yaml: this._safeYaml(),
        "ha-version": d.ha_version, "card-version": d.card_version, "resource-url": d.resource_url,
        "browser-device": d.browser, "console-errors": f.console_errors, "additional-context": this._diagnosticsHtml()
      };
      const query = new URLSearchParams({ template: SFC_ISSUE_TEMPLATE });
      for (const [key, value] of Object.entries(fields)) {
        const text = sfcHideHosts(value).trim();
        if (!text || text === "unknown") continue;
        const chars = Array.from(text);
        query.set(key, chars.length > limit ? chars.slice(0, limit).join("") + "\n[shortened]" : text);
      }
      return `${SFC_ISSUE_URL}?${query}`;
    };
    // GitHub refuses addresses that are too long.
    let limit = 4000;
    while (build(limit).length > 7000 && limit > 100) limit = Math.floor(limit / 2);
    return build(limit);
  }
  _reportModal(){return`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="Report issue"><div class="modal-head"><div><h2>Report issue</h2><p>Diagnostics are generated locally and nothing is sent until you submit it on GitHub. Web addresses are hidden. The report is public, so check it for names and private entities.</p></div><button type="button" class="icon-button" data-close-report>Close</button></div><div class="modal-grid">${this._textarea("description","Description",this._issueFields.description,"Describe the issue.")}${this._textarea("expected","Expected behavior",this._issueFields.expected,"What did you expect to happen?")}${this._textarea("actual","Actual behavior",this._issueFields.actual,"What actually happened?")}${this._textarea("console_errors","Browser console errors",this._issueFields.console_errors,"Paste console errors here, if any.")}</div><label class="issue-output-label">Generated issue text</label><textarea class="issue-output" data-issue-output readonly></textarea><div class="modal-actions"><button type="button" data-copy-issue>Copy issue text</button><button type="button" data-clear-issue>Clear form</button><button type="button" data-open-issue>Continue on GitHub</button></div></div></div>`}
  _textarea(k,l,v,p){return`<label class="field"><span>${this._e(l)}</span><textarea data-issue-field="${this._e(k)}" placeholder="${this._e(p)}"></textarea></label>`} _select(k,l,v,o){return`<div class="row"><label>${this._e(l)}</label><select data-k="${this._e(k)}">${Object.entries(o).map(([ov,ol])=>`<option value="${this._e(ov)}">${this._e(ol)}</option>`).join("")}</select></div>`} _input(k,l,v,p=""){return`<div class="row"><label>${this._e(l)}</label><input data-k="${this._e(k)}" placeholder="${this._e(p)}"></div>`} _number(k,l,v,min,max,p=""){return`<div class="row"><label>${this._e(l)}</label><input data-n="${this._e(k)}" type="number" min="${min}" max="${max}" placeholder="${this._e(p)}"></div>`} _check(k,l,v,disabled=false){return`<label class="check${disabled?" disabled":""}"><input data-b="${this._e(k)}" type="checkbox"${disabled?" disabled":""}>${this._e(l)}</label>`} _info(l,v){return`<div class="info"><b>${this._e(l)}</b><span>${this._e(v)}</span></div>`} _openUrl(url){const w=window.open(url,"_blank","noopener,noreferrer");if(!w)location.href=url}
  _styles(){return`<style>:host{display:block;color:var(--primary-text-color)}.editor{display:grid;gap:16px;padding:6px 2px 14px}.icon-picker{display:grid;gap:12px;margin-top:12px}.icon-group{display:grid;gap:7px}.icon-group-title{font-size:12px;font-weight:700;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.06em}.icon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:7px}.icon-choice{min-height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border:1px solid var(--divider-color);border-radius:9px;background:var(--card-background-color);color:var(--primary-text-color);cursor:pointer;padding:7px 4px;font:inherit}.icon-choice svg{width:26px;height:26px;fill:currentColor}.icon-choice span{font-size:10px;line-height:1.2;text-align:center}.icon-choice.selected{border:2px solid var(--primary-color);background:var(--secondary-background-color)}.hero,.section,details{border:1px solid rgba(255,255,255,.10);border-radius:16px;background:rgba(255,255,255,.025);overflow:hidden}.hero{padding:14px;background:linear-gradient(145deg,rgba(4,18,22,.95),rgba(4,4,4,.98))}.hero-title,.section-title{display:flex;justify-content:space-between;gap:10px}.hero-title strong{font-size:15px;text-transform:uppercase;letter-spacing:.06em}.hero-title span,summary{color:#f7d53b}.hint{color:var(--secondary-text-color);font-size:12px;margin-top:6px;line-height:1.45}.section-title{padding:12px 14px;background:rgba(255,255,255,.035);font-weight:800;letter-spacing:.02em}.body{display:grid;gap:13px;padding:14px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.row{display:grid;gap:6px}label{color:var(--secondary-text-color);font-size:12px;font-weight:700}input,select,textarea{box-sizing:border-box;width:100%;min-height:42px;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:9px 11px;background:rgba(0,0,0,.35);color:var(--primary-text-color,#fff);font:inherit;outline:none}textarea{min-height:84px;resize:vertical;line-height:1.4}input:focus,select:focus,textarea:focus{border-color:#f7d53b;box-shadow:0 0 0 1px rgba(247,213,59,.25)}.checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.check{display:flex;align-items:center;gap:10px;min-height:42px;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.10);background:rgba(0,0,0,.22);color:var(--primary-text-color)}.check.disabled{opacity:.55}.check input{width:auto;min-height:auto;accent-color:#f7d53b}summary{cursor:pointer;padding:12px 14px;font-weight:800;letter-spacing:.02em}.links,.modal-actions{display:flex;flex-wrap:wrap;gap:8px}.links button,.modal-actions button,.icon-button{color:#f7d53b;background:transparent;border:1px solid rgba(247,213,59,.35);border-radius:999px;padding:7px 10px;font-size:12px;cursor:pointer}.compact-hint{border:1px solid rgba(255,255,255,.10);border-radius:10px;padding:8px 10px;background:rgba(0,0,0,.14);font-size:12px;color:var(--secondary-text-color);line-height:1.35}.theme-preview-wrap{display:grid;gap:6px;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;background:rgba(0,0,0,.22)}.theme-preview-label{font-size:11px;font-weight:800;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.06em}.theme-preview{display:flex;justify-content:center;gap:5px;padding:10px;border-radius:10px;background:rgba(0,0,0,.35);overflow:hidden}.preview-tile{position:relative;display:grid;place-items:center;width:28px;height:42px;border-radius:7px;overflow:hidden;border:1px solid var(--preview-border);background:var(--preview-bg);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 -8px 12px rgba(0,0,0,.36),0 3px 8px rgba(0,0,0,.45);color:var(--preview-text);font-family:var(--preview-font);font-weight:var(--preview-weight);font-size:22px;line-height:1}.preview-tile:before{content:"";position:absolute;inset:0 0 50%;background:linear-gradient(180deg,var(--preview-top),var(--preview-bg));z-index:0}.preview-tile:after{content:"";position:absolute;left:0;right:0;top:calc(50% - 1px);height:2px;background:var(--preview-line);z-index:2;box-shadow:0 -1px 0 rgba(255,255,255,.04),0 1px 0 rgba(0,0,0,.75)}.preview-tile span{position:relative;z-index:1;transform:translateY(-1px)}.info{display:grid;gap:3px;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;background:rgba(0,0,0,.18)}.info b{font-size:12px;color:var(--primary-text-color)}.info span{font-size:12px;color:var(--secondary-text-color);line-height:1.35}.diagnostics{white-space:pre-line;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;background:rgba(0,0,0,.18);font-size:12px;color:var(--secondary-text-color);line-height:1.45}.modal-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.68);padding:18px;overflow:auto}.modal{max-width:780px;margin:0 auto;background:var(--card-background-color,#111);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,.55)}.modal-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.modal-head h2{margin:0;color:var(--primary-text-color);font-size:20px}.modal-head p{margin:6px 0 0;color:var(--secondary-text-color);font-size:12px;line-height:1.4}.modal-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}.field{display:grid;gap:6px}.field span,.issue-output-label{color:var(--secondary-text-color);font-size:12px;font-weight:700}.issue-output{min-height:220px;margin:12px 0;font-family:Roboto Mono,monospace;font-size:12px}@media(max-width:560px){.grid,.checks,.modal-grid{grid-template-columns:1fr}.hero,.section,details{border-radius:14px}.body{padding:12px}.modal-backdrop{padding:10px}.modal{border-radius:18px;padding:14px}.modal-head{display:grid}.links button,.modal-actions button,.icon-button{min-height:38px}}</style>`}
  _font(v){return String(v||"Roboto Mono,monospace").replace(/[;{}<>]/g,"")} _weight(v){return /^[0-9a-zA-Z\s-]+$/.test(String(v||"800"))?String(v||"800"):"800"} _css(v,f){return String(v||f).replace(/[;{}<>]/g,"")} _e(v){return String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}
}

if (!customElements.get("split-flap-card")) customElements.define("split-flap-card", HASplitFlapCard);
if (!customElements.get("split-flap-card-editor")) customElements.define("split-flap-card-editor", SplitFlapCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({ type: "split-flap-card", name: "Split-Flap Card", preview: true, description: `Feature release ${SPLIT_FLAP_CARD_VERSION}`, documentationURL: SFC_REPO_URL });
