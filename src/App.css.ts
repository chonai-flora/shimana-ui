import { style } from "@vanilla-extract/css";
import { vars } from "./theme/contract.css";

const compact = "(max-width: 54rem)";
const narrow = "(max-width: 34rem)";

export const root = style({
  minHeight: "100vh",
  background: vars.color.background,
  color: vars.color.foreground,
});

export const skipLink = style({
  position: "fixed",
  zIndex: vars.zIndex.modal,
  top: vars.space[3],
  left: vars.space[3],
  transform: "translateY(-200%)",
  borderRadius: vars.radius.md,
  background: vars.color.foreground,
  color: vars.color.background,
  padding: `${vars.space[2]} ${vars.space[4]}`,
  selectors: { "&:focus": { transform: "translateY(0)" } },
});

export const header = style({
  position: "sticky",
  zIndex: vars.zIndex.header,
  top: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.space[4],
  minHeight: "3.5rem",
  borderBottom: `${vars.border.width} solid ${vars.color.border}`,
  background: vars.color.surface,
  paddingInline: vars.layout.gutter,
});

export const title = style({
  margin: 0,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.semibold,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const controls = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  gap: vars.space[2],
});

export const shell = style({
  display: "grid",
  gridTemplateColumns: "12rem minmax(0, 1fr)",
  maxWidth: "92rem",
  minHeight: "calc(100vh - 3.5rem)",
  marginInline: "auto",
  "@media": { [compact]: { display: "block" } },
});

export const nav = style({
  position: "sticky",
  top: "3.5rem",
  alignSelf: "start",
  display: "grid",
  gap: vars.space[1],
  padding: `${vars.space[8]} ${vars.space[3]}`,
  "@media": {
    [compact]: {
      zIndex: vars.zIndex.header,
      display: "flex",
      overflowX: "auto",
      borderBottom: `${vars.border.width} solid ${vars.color.border}`,
      background: vars.color.surface,
      padding: `${vars.space[1]} ${vars.layout.gutter}`,
      scrollbarWidth: "none",
    },
  },
});

export const navLink = style({
  display: "flex",
  alignItems: "center",
  minHeight: vars.size.touch,
  borderRadius: vars.radius.md,
  color: vars.color.foregroundMuted,
  padding: `0 ${vars.space[3]}`,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: `background-color ${vars.motion.fast} ${vars.motion.easeOut}, color ${vars.motion.fast} ${vars.motion.easeOut}`,
  selectors: {
    "&:hover": { background: vars.color.surfaceSubtle, color: vars.color.foreground },
    "&[aria-current='page']": { background: vars.color.secondary, color: vars.color.secondaryForeground },
    "&[data-group-start]": { marginTop: vars.space[4] },
  },
  "@media": {
    [compact]: {
      selectors: { "&[data-group-start]": { marginTop: 0, marginInlineStart: vars.space[3] } },
    },
  },
});

export const main = style({
  minWidth: 0,
  padding: `${vars.space[10]} ${vars.layout.gutterWide} ${vars.space[20]}`,
  "@media": { "(max-width: 40rem)": { paddingBlock: `${vars.space[8]} ${vars.space[16]}` } },
});

// display: noneにするとアクセシブルネームまで消えるため、視覚的にだけ隠す。
export const visuallyHiddenOnMobile = style({
  "@media": {
    [narrow]: {
      position: "absolute",
      width: "1px",
      height: "1px",
      overflow: "hidden",
      clipPath: "inset(50%)",
      whiteSpace: "nowrap",
    },
  },
});
