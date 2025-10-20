import { DropDownPropsType } from "./types/dropdown-type";

const Dropdown:React.FC<DropDownPropsType>=({
    isOpen=false,
    children,
    className=""
})=>{
    if(!isOpen)return null
    return(
        <div className={className}>
            {children}
        </div>
    )
}
export default Dropdown;