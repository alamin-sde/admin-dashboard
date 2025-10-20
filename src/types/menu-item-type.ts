import { LucideProps } from "lucide-react";

export type MenuItemType={
    name:string,
    icon:React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>,
    path?:string,
    subItems?:{name: string; path: string; pro?: boolean; new?: boolean }[]
}