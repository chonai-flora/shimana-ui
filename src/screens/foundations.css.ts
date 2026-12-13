import { globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { vars } from "../theme/contract.css";

export const section = style({
  display: "grid",
  gap: vars.space[4],
  marginTop: vars.space[12],
  borderTop: `${vars.border.width} solid ${vars.color.border}`,
  paddingTop: vars.space[8],
});

export const sectionNote = style({
  maxWidth: vars.size.reading,
  margin: 0,
  color: vars.color.foregroundMuted,
  fontSize: vars.fontSize.sm,
});

export const comparison = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(min(17rem, 100%), 24rem))",
  gap: vars.space[6],
  marginTop: vars.space[2],
});


// ライトとダークを同じ画面に並べるため、見本の範囲を示す枠を持たせる。
export const specimen = style({
  display: "grid",
  gap: vars.space[3],
  border: `${vars.border.width} solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
  background: vars.color.background,
  color: vars.color.foreground,
  padding: vars.space[5],
});

export const specimenMode = style({ margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.xs });
export const specimenTitle = style({ margin: 0, fontWeight: vars.fontWeight.semibold });
export const specimenText = style({ margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.sm });
export const specimenActions = style({ display: "flex", flexWrap: "wrap", gap: vars.space[2] });

export const statusList = style({
  display: "flex",
  flexWrap: "wrap",
  gap: `${vars.space[1]} ${vars.space[4]}`,
  margin: 0,
  padding: 0,
  listStyle: "none",
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
});

globalStyle(`${statusList} [data-tone='success']`, { color: vars.color.success });
globalStyle(`${statusList} [data-tone='warning']`, { color: vars.color.warning });
globalStyle(`${statusList} [data-tone='destructive']`, { color: vars.color.destructive });

export const tableScroll = style({ overflowX: "auto" });

export const table = style({
  width: "100%",
  minWidth: "36rem",
  borderCollapse: "collapse",
  fontSize: vars.fontSize.sm,
});

globalStyle(`${table} th, ${table} td`, {
  borderBottom: `${vars.border.width} solid ${vars.color.border}`,
  padding: `${vars.space[3]} ${vars.space[3]} ${vars.space[3]} 0`,
  textAlign: "left",
  verticalAlign: "middle",
});

globalStyle(`${table} thead th`, { color: vars.color.foregroundMuted, fontWeight: vars.fontWeight.medium });
globalStyle(`${table} tbody th`, { fontWeight: vars.fontWeight.semibold, whiteSpace: "nowrap" });

export const swatch = style({
  display: "block",
  width: vars.space[8],
  height: vars.space[6],
  border: `${vars.border.width} solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
});

export const swatchColor = styleVariants({
  background: { background: vars.color.background },
  surface: { background: vars.color.surface },
  surfaceSubtle: { background: vars.color.surfaceSubtle },
  foreground: { background: vars.color.foreground },
  foregroundMuted: { background: vars.color.foregroundMuted },
  border: { background: vars.color.border },
  borderStrong: { background: vars.color.borderStrong },
  primary: { background: vars.color.primary },
  secondary: { background: vars.color.secondary },
  accent: { background: vars.color.accent },
  success: { background: vars.color.success },
  warning: { background: vars.color.warning },
  destructive: { background: vars.color.destructive },
  info: { background: vars.color.info },
  focus: { background: vars.color.focus },
});

export const code = style({ fontFamily: vars.font.mono, fontSize: vars.fontSize.xs, whiteSpace: "nowrap" });

export const typeList = style({ display: "grid", margin: 0 });

export const typeRow = style({
  display: "grid",
  gridTemplateColumns: "10rem minmax(0, 1fr)",
  alignItems: "baseline",
  gap: vars.space[4],
  borderBottom: `${vars.border.width} solid ${vars.color.border}`,
  paddingBlock: vars.space[3],
  "@media": { "(max-width: 40rem)": { gridTemplateColumns: "1fr", gap: vars.space[1] } },
});

export const typeMeta = style({
  display: "grid",
  color: vars.color.foregroundMuted,
  fontSize: vars.fontSize.xs,
  fontVariantNumeric: "tabular-nums",
});

const sample = style({ margin: 0, lineHeight: vars.lineHeight.heading });

export const typeSample = styleVariants({
  "2xl": [sample, { fontSize: vars.fontSize["2xl"], fontWeight: vars.fontWeight.bold, fontFeatureSettings: '"palt"' }],
  xl: [sample, { fontSize: vars.fontSize.xl, fontWeight: vars.fontWeight.semibold, fontFeatureSettings: '"palt"' }],
  lg: [sample, { fontSize: vars.fontSize.lg, fontWeight: vars.fontWeight.semibold, fontFeatureSettings: '"palt"' }],
  md: [sample, { fontSize: vars.fontSize.md }],
  sm: [sample, { fontSize: vars.fontSize.sm }],
  xs: [sample, { fontSize: vars.fontSize.xs }],
});

export const componentRow = style({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: vars.space[3] });

export const fieldGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(16rem, 1fr))",
  alignItems: "start",
  gap: vars.space[6],
  marginTop: vars.space[4],
});
