import { ButtonHTMLAttributes } from "react";
import { ComponentBase } from "../types/component-base-type";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ComponentBase  & {
    isOutline?: boolean,
    isLink?: boolean,
    shape?: ButtonShape,
}

export type ButtonShape = "default" | "wide" | "full" | "square"