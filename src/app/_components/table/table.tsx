import classNames from "classnames";
import { TableBodyProps, TableHeaderProps, TableProps, TableRowProps,TableCellProps } from "./table.types";


export const Table: React.FC<TableProps> = ({
    variant = "primary",
    className,
    children,
    ...rest
}: TableProps) => {
    const classes = classNames(
        "table",
        className,
        { [`table-${variant}`]: variant },
    )
    return (
        <table {...rest} className={classes}>{children}</table>
    )
}
export const TableHeader: React.FC<TableHeaderProps> = ({ children }: TableHeaderProps) => {
    return (
        <thead>
            <tr>{children}</tr>
        </thead>
    )
}
export const TableBody: React.FC<TableBodyProps> = ({ children }: TableBodyProps) => {
    return (
        <tbody>
            {children}
        </tbody>
    )
}
export const TableRow:React.FC<TableRowProps> = ({ children }:TableRowProps) => {
    return (
        <tr>{children}</tr>
    )
}
export const TableCell:React.FC<TableCellProps> = ({ children,className }:TableCellProps) => {
    return (
        <td className={className}>{children}</td>
    )
}
export const TableTH:React.FC<TableCellProps> = ({ children,className }:TableCellProps) => {
    return (
        <th className={className}>{children}</th>
    )
}



