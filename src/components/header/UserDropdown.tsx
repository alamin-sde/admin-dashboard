import { ChevronDown } from "lucide-react"
import reactSvg from "../../assets/react.svg"
const UserDropDown = () => {
    return (
        <div>
            <button
                className="flex justify-center items-center gap-2"
            >
                <span
                    className="h-11 w-11 bg-white/70 rounded-full flex justify-center items-center"
                >
                    <img
                        src={reactSvg}
                    />
                </span>
                <span
                    className="hidden sm:block text-gray-700"
                >
                    Alamin Islam
                </span>
                <span className="hidden sm:block">
                    <ChevronDown className="text-gray-400"/>
                </span>
            </button>

        </div>
    )
}
export default UserDropDown