const COLORS = {
  gold: "#D4AF37",
  goldLight: "#F5D76E",
  goldDark: "#A0832A",
  purple: "#4A1A7A",
  purpleLight: "#7B3FAE",
  purpleDark: "#1E0A33",
  blue: "#0D1B3E",
  blueDeep: "#060D1F",
  red: "#C0392B",
  redLight: "#E74C3C",
  redDark: "#7B241C",
  green: "#1E8449",
  greenLight: "#27AE60",
  greenDark: "#145A32",
  cyan: "#1A5276",
  cyanLight: "#2E86C1",

  bg: "#060D1F",
  bgCard: "#0D1B3E",
  bgPanel: "#0A1530",
  text: "#F0E6C8",
  textDim: "#9E8A6A",
  textGold: "#D4AF37",
  border: "#2A1A4E",
  borderGold: "#8B6914",

  gem: {
    heart: { primary: "#C0392B", highlight: "#FF6B6B", glow: "#E74C3C" },
    diamond: { primary: "#1A5276", highlight: "#5DADE2", glow: "#2E86C1" },
    triangle: { primary: "#1E8449", highlight: "#58D68D", glow: "#27AE60" },
    star: { primary: "#B7950B", highlight: "#F7DC6F", glow: "#F39C12" },
    orb: { primary: "#6C3483", highlight: "#BB8FCE", glow: "#8E44AD" },
  },
};

export default {
  light: {
    text: COLORS.text,
    background: COLORS.bg,
    tint: COLORS.gold,
    tabIconDefault: COLORS.textDim,
    tabIconSelected: COLORS.gold,
  },
  ...COLORS,
};
