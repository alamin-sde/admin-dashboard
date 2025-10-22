import { DropdownItemPropsType } from "./types/dropdown-item-type";

const DropdownItem: React.FC<DropdownItemPropsType> = ({
    className = "",
    children
}) => {
    return (
        <div className={className}>
            {children}
        </div>
    )
}
export default DropdownItem;