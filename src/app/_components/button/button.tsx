import classNames from "classnames";
import { Size } from "../types/size.type";
import { ButtonProps, ButtonShape } from "./button.types"

const sizeClasses: Record<Size, string> = {
    tiny: "btn-xs",
    small: "btn-sm",
    normal: "",
    large: "btn-lg",
}


const shapeClasses: Record<ButtonShape, string> = {
    default: "",
    wide: "btn-wide",
    full: "btn-block",
    square: "btn-square",
}

export const Button: React.FC<ButtonProps> = ({
    variant,
    size = "normal",
    isDisabled = false,
    isOutline = false,
    shape = "default",
    type = "button",
    isLink = false,
    children,
    className,
    ...rest
}: ButtonProps) => {
    const classes = classNames(
        "btn",
        className,
        { "btn-outline": isOutline },
        { "btn-link": isLink },
        { [`btn-${variant}`]: variant },
        { [`${sizeClasses[size]}`]: size },
        { [`${shapeClasses[shape]}`]: shape },
    )
    return (
        <button type={type} disabled={isDisabled} {...rest} className={classes}>
            {children}
        </button>
    )
}