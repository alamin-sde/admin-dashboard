import React from "react";

type BadgeVariant = "light" | "solid";
type BadgeSize = "sm" | "md";
type BadgeColor = "primary" | "success" | "error" | "warning" | "info" | "light" | "dark"
export type BadgePropsType = {
    variant?: BadgeVariant,
    size?: BadgeSize,
    color?: BadgeColor,
    startIcon?: React.ReactNode,
    endIcon?: React.ReactNode,
    children: React.ReactNode
}