import { style } from "@vanilla-extract/css";
import { vars } from "../../theme/contract.css";

export const root = style({
  position: "relative",
  width: "2.75rem",
  height: "1.5rem",
  flexShrink: 0,
  border: `${vars.border.width} solid ${vars.color.borderStrong}`,
  borderRadius: vars.radius.round,
  background: vars.color.surfaceSubtle,
  cursor: "pointer",
  transition: `background-color ${vars.motion.fast} ${vars.motion.easeOut}, border-color ${vars.motion.fast} ${vars.motion.easeOut}`,
  selectors: {
    "&[data-state='checked']": { background: vars.color.primary, borderColor: vars.color.primary },
    "&[data-disabled]": { cursor: "not-allowed", opacity: 0.5 },
  },
});

export const thumb = style({
  display: "block",
  width: "1.125rem",
  height: "1.125rem",
  borderRadius: vars.radius.round,
  background: vars.color.surfaceRaised,
  border: `${vars.border.width} solid ${vars.color.border}`,
  transform: "translateX(0.125rem)",
  transition: `transform ${vars.motion.fast} ${vars.motion.easeOut}`,
  selectors: {
    "&[data-state='checked']": { transform: "translateX(1.25rem)" },
  },
});

export const row = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.space[6],
  minHeight: vars.size.touch,
});

export const copy = style({ display: "grid", gap: vars.space[1] });
export const label = style({ fontSize: vars.fontSize.sm, fontWeight: vars.fontWeight.semibold });
export const description = style({ margin: 0, color: vars.color.foregroundMuted, fontSize: vars.fontSize.sm });
