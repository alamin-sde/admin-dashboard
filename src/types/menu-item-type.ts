import type { LucideProps } from "lucide-react"

export type MenuItemType={
    icon:React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>,
    label:string,
    id:string,
    gradient:string
}