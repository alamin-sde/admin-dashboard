import { BadgePropsType } from "../../../types/badge-type";


const Badge = ({ 
variant="light",
color="primary",
size="md",
startIcon,
endIcon,
children
}: BadgePropsType) => {
    return (
        <span className="flex text-sm items-center gap-1 px-2 py-0.5 rounded-full font-medium bg-green-500">
            {children}
        </span>
    )

}
export default Badge;