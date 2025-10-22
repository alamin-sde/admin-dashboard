import { useEffect, useRef } from "react";
import { DropDownPropsType } from "./types/dropdown-type";

const Dropdown: React.FC<DropDownPropsType> = ({
    isOpen = false,
    children,
    className = "",
    onClose = () => { }
}) => {
    const dropdownRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!(event.target as HTMLElement).closest(".dropdown-toggle")) {
                onClose();
            }

        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    if (!isOpen) return null
    return (
        <div className={className} ref={dropdownRef}>
            {children}
        </div>
    )
}
export default Dropdown;