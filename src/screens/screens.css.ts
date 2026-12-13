import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "../theme/contract.css";

export const screen = style({
  width: "100%",
  maxWidth: vars.size.content,
  marginInline: "auto",
});

export const narrowScreen = style([screen, { maxWidth: "54rem" }]);

export const pageHeader = style({
  display: "grid",
  gap: vars.space[2],
  marginBottom: vars.space[8],
});

export const heading = style({
  margin: 0,
  fontSize: vars.fontSize["2xl"],
  fontWeight: vars.fontWeight.bold,
  lineHeight: vars.lineHeight.tight,
  textWrap: "balance",
});

export const lead = style({
  maxWidth: vars.size.reading,
  margin: 0,
  color: vars.color.foregroundMuted,
  fontSize: vars.fontSize.md,
});

export const sectionHeading = style({
  margin: 0,
  fontSize: vars.fontSize.lg,
  fontWeight: vars.fontWeight.semibold,
  lineHeight: vars.lineHeight.heading,
});

export const toolbar = style({
  display: "grid",
  gridTemplateColumns: "minmax(14rem, 28rem) 12rem auto",
  justifyContent: "start",
  alignItems: "end",
  gap: vars.space[3],
  marginBottom: vars.space[8],
  '@media': { '(max-width: 44rem)': { gridTemplateColumns: "1fr" } },
});


export const resultSummary = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: vars.space[4],
  marginBottom: vars.space[3],
  color: vars.color.foregroundMuted,
  fontSize: vars.fontSize.sm,
});

export const count = style({ color: vars.color.foreground, fontVariantNumeric: "tabular-nums" });

export const empty = style({
  display: "grid",
  gap: vars.space[1],
  borderTop: `${vars.border.width} solid ${vars.color.border}`,
  paddingBlock: vars.space[10],
});
export const emptyTitle = style({ margin: 0, fontWeight: vars.fontWeight.semibold });

export const resultList = style({
  margin: 0,
  padding: 0,
  borderTop: `${vars.border.width} solid ${vars.color.border}`,
  listStyle: "none",
});

export const resultItem = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 9rem",
  gap: vars.space[6],
  alignItems: "start",
  borderBottom: `${vars.border.width} solid ${vars.color.border}`,
  paddingBlock: vars.space[5],
  '@media': { '(max-width: 34rem)': { gridTemplateColumns: "1fr", gap: vars.space[3] } },
});

export const resultBody = style({ display: "grid", gap: vars.space[1] });
export const resultTitle = style({ margin: 0, fontSize: vars.fontSize.md, fontWeight: vars.fontWeight.semibold });
export const resultMeta = style({ margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.sm });
export const resultNote = style({ margin: 0, fontSize: vars.fontSize.sm });
export const status = style({
  display: "grid",
  justifyItems: "end",
  gap: vars.space[1],
  margin: 0,
  fontSize: vars.fontSize.sm,
  '@media': { '(max-width: 34rem)': { display: "flex", alignItems: "baseline", gap: vars.space[3] } },
});
export const statusLabel = style({
  display: "inline-flex",
  alignItems: "center",
  gap: vars.space[2],
  fontWeight: vars.fontWeight.semibold,
  selectors: { "&::before": { content: "", width: "0.5rem", height: "0.5rem", borderRadius: vars.radius.round, background: "currentColor" } },
});
export const statusHours = style({ color: vars.color.foregroundMuted, fontVariantNumeric: "tabular-nums" });

globalStyle(`${status}[data-availability='open'] ${statusLabel}`, { color: vars.color.success });
globalStyle(`${status}[data-availability='closingSoon'] ${statusLabel}`, { color: vars.color.warning });
globalStyle(`${status}[data-availability='closed'] ${statusLabel}`, { color: vars.color.foregroundMuted });
globalStyle(`${status}[data-availability='closed'] ${statusLabel}::before`, { background: "transparent", boxShadow: `inset 0 0 0 ${vars.border.strongWidth} currentColor` });

export const weekNav = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space[2],
  marginBottom: vars.space[6],
});
export const weekLabel = style({ minWidth: "9em", margin: 0, fontSize: vars.fontSize.lg, fontWeight: vars.fontWeight.semibold, textAlign: "center", fontVariantNumeric: "tabular-nums" });
export const plannerLayout = style({ display: "grid", gridTemplateColumns: "minmax(0, 1.8fr) minmax(15rem, 0.8fr)", gap: vars.space[12], '@media': { '(max-width: 48rem)': { gridTemplateColumns: "1fr", gap: vars.space[10] } } });
export const mealList = style({ margin: `${vars.space[3]} 0 0`, padding: 0, borderTop: `${vars.border.width} solid ${vars.color.border}`, listStyle: "none" });
export const mealRow = style({ display: "grid", gridTemplateColumns: "5rem minmax(0, 1fr) auto", gap: vars.space[5], alignItems: "center", minHeight: "5.75rem", borderBottom: `${vars.border.width} solid ${vars.color.border}`, paddingBlock: vars.space[4], '@media': { '(max-width: 34rem)': { gridTemplateColumns: "4rem minmax(0, 1fr)", gap: vars.space[3] } } });
export const mealDay = style({ display: "grid", gap: vars.space[1], margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.xs });
export const mealDate = style({ color: vars.color.foreground, fontSize: vars.fontSize.lg, fontWeight: vars.fontWeight.semibold, fontVariantNumeric: "tabular-nums", lineHeight: vars.lineHeight.tight });
export const mealName = style({ margin: 0, fontWeight: vars.fontWeight.semibold });
globalStyle(`[data-undecided] ${mealName}`, { color: vars.color.foregroundMuted, fontWeight: vars.fontWeight.regular });
export const mealDetail = style({ margin: `${vars.space[1]} 0 0`, color: vars.color.foregroundMuted, fontSize: vars.fontSize.sm });
export const rowAction = style({ '@media': { '(max-width: 34rem)': { gridColumn: "2", justifySelf: "start" } } });
export const afterList = style({ marginTop: vars.space[4] });
export const shopping = style({ alignSelf: "start", borderLeft: `${vars.border.width} solid ${vars.color.border}`, paddingLeft: vars.space[6], '@media': { '(max-width: 48rem)': { borderTop: `${vars.border.width} solid ${vars.color.border}`, borderLeft: 0, paddingTop: vars.space[6], paddingLeft: 0 } } });
export const shoppingList = style({ display: "grid", margin: `${vars.space[3]} 0 0`, padding: 0, listStyle: "none" });
export const shoppingItem = style({ display: "flex", alignItems: "center", gap: vars.space[3], minHeight: vars.size.touch, cursor: "pointer", fontSize: vars.fontSize.sm });
export const checkbox = style({ width: "1.125rem", height: "1.125rem", accentColor: vars.color.primary });

export const settingsForm = style({ display: "grid" });
export const settingsSection = style({ display: "grid", gridTemplateColumns: "14rem minmax(0, 1fr)", gap: vars.space[10], borderTop: `${vars.border.width} solid ${vars.color.border}`, paddingBlock: vars.space[8], '@media': { '(max-width: 40rem)': { gridTemplateColumns: "1fr", gap: vars.space[5], paddingBlock: vars.space[6] } } });
export const settingsIntro = style({ display: "grid", alignContent: "start", gap: vars.space[2] });
export const settingsDescription = style({ margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.sm });
export const fields = style({ display: "grid", gap: vars.space[6] });
export const actionBar = style({ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: vars.space[4], borderTop: `${vars.border.width} solid ${vars.color.border}`, paddingTop: vars.space[6] });
export const saved = style({ display: "inline-flex", alignItems: "center", gap: vars.space[1], color: vars.color.success, fontSize: vars.fontSize.sm, fontWeight: vars.fontWeight.semibold });

export const festival = style({
  position: "relative",
  isolation: "isolate",
  overflow: "hidden",
  minHeight: "calc(100vh - 10rem)",
  margin: `calc(${vars.space[10]} * -1) calc(${vars.layout.gutterWide} * -1) calc(${vars.space[20]} * -1)`,
  background: vars.color.background,
  color: vars.color.foreground,
  padding: `${vars.space[16]} ${vars.layout.gutterWide} ${vars.space[20]}`,
  selectors: {
    "&::before": {
      content: "",
      position: "absolute",
      zIndex: -1,
      inset: 0,
      opacity: 0.25,
      backgroundImage: `repeating-linear-gradient(115deg, transparent 0 46px, ${vars.color.border} 47px 48px)`,
      maskImage: "linear-gradient(to bottom, black, transparent 70%)",
    },
  },
  '@media': { '(max-width: 40rem)': { marginTop: `calc(${vars.space[8]} * -1)`, paddingTop: vars.space[12] } },
});
export const festivalInner = style({ width: "100%", maxWidth: vars.size.content, marginInline: "auto" });
export const festivalMeta = style({ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: vars.space[4], borderTop: `${vars.border.strongWidth} solid ${vars.color.primary}`, paddingTop: vars.space[4], fontSize: vars.fontSize.sm, fontVariantNumeric: "tabular-nums" });
export const festivalTitle = style({ maxWidth: "9ch", margin: `${vars.space[12]} 0 ${vars.space[8]}`, fontSize: vars.fontSize.display, fontWeight: vars.fontWeight.bold, lineHeight: 0.96, letterSpacing: "-0.055em", textWrap: "balance" }); // token-exception: 表現テーマの大見出しは字間と行間を独自に詰める
export const festivalLead = style({ maxWidth: "36rem", margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.lg });
export const festivalActions = style({ display: "flex", flexWrap: "wrap", gap: vars.space[3], marginBlock: vars.space[8] });
export const schedule = style({ display: "grid", marginTop: vars.space[16], paddingTop: vars.space[8], borderTop: `${vars.border.width} solid ${vars.color.border}` });
export const scheduleRow = style({ display: "grid", gridTemplateColumns: "6rem minmax(0, 1fr) auto", gap: vars.space[6], alignItems: "baseline", borderBottom: `${vars.border.width} solid ${vars.color.border}`, paddingBlock: vars.space[5], '@media': { '(max-width: 34rem)': { gridTemplateColumns: "4rem minmax(0, 1fr)" } } });
export const scheduleTime = style({ fontVariantNumeric: "tabular-nums", fontSize: vars.fontSize.sm, fontWeight: vars.fontWeight.bold });
export const artist = style({ margin: 0, fontSize: vars.fontSize.xl, fontWeight: vars.fontWeight.semibold, letterSpacing: vars.letterSpacing.tight });
export const stage = style({ color: vars.color.foregroundMuted, fontSize: vars.fontSize.sm, '@media': { '(max-width: 34rem)': { gridColumn: "2" } } });
