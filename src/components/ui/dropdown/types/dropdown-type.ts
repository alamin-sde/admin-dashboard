import React, { SetStateAction } from "react"

export type DropDownPropsType={
    isOpen?:boolean,
    children?:React.ReactNode,
    className?:string,
    onClose?:()=>void

}