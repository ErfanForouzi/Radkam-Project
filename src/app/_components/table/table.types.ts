import { ComponentBase } from "../types/component-base-type"

export type TableProps = Omit<ComponentBase, 'size'|'isDiabled'> & {
    children: React.ReactNode,
}

export type TableHeaderProps =  {
    children?: React.ReactNode,
}
export type TableBodyProps =  {
    children?: React.ReactNode,
}
export type TableRowProps =  {
    children?: React.ReactNode,
}
export type TableCellProps =  {
    children?: React.ReactNode,
    className?:string
}
