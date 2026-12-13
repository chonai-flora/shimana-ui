import { style } from "@vanilla-extract/css";
import { vars } from "./shimana-ui/theme/contract.css";

export const page = style({
  maxWidth: vars.size.reading,
  margin: "0 auto",
  padding: vars.layout.gutter,
});

export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.space[4],
});

export const heading = style({
  margin: 0,
  fontSize: vars.fontSize["2xl"],
  lineHeight: vars.lineHeight.heading,
});

export const form = style({
  display: "grid",
  gap: vars.space[6],
  marginTop: vars.space[8],
});

export const status = style({
  margin: 0,
  color: vars.color.foregroundMuted,
});
