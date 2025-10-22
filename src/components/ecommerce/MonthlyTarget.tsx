import { ApexOptions } from "apexcharts";
import { ArrowDown, ArrowUp, EllipsisVertical } from "lucide-react";
import { useEffect, useState } from "react";
import Chart from "react-apexcharts"
import Dropdown from "../ui/dropdown/Dropdown";
import DropdownItem from "../ui/dropdown/DropdownItem";
const MonthlyTarget = () => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize)
        window.addEventListener("resize", handleResize);
    }, []);
    const options: ApexOptions = {
        chart: {
            type: "radialBar"
        },
        plotOptions: {
            radialBar: {
                startAngle: -85,
                endAngle: 85,
                hollow: {
                    size: "80%",
                    margin: 100,

                },
                track: {
                    background: "#E4E7EC",
                    strokeWidth: "100%"
                },
                dataLabels: {
                    name: {
                        show: false
                    },
                    value: {
                        fontSize: "36px",
                        fontWeight: 600,
                        offsetY: -40,
                        color: "#1D2939"
                    }
                }
            }
        },
        fill: {
            type: "solid",
            colors: ["#465FFF"]
        },
        stroke: {
            lineCap: "round",
        }
        ,
        labels: ['Progress']

    }
    const series = [70.55]
    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen)

    }
    const handleOnClose = () => {
        setIsDropdownOpen(false)
    }
    return (
        <div className="rounded-2xl ">
            <div className=" px-5 pt-5 rounded-2xl  bg-gray-100 pb-11" >
                <div className="flex justify-between ">
                    <div>

                        <h3 className="font-bold">Monthly Target</h3>
                        <p className="text-sm text-gray-700">Target you’ve set for each month</p>
                    </div>
                    <div className="relative ">
                        <button
                            className="dropdown-toggle"

                            onClick={toggleDropdown}
                        >
                            <EllipsisVertical className=" text-gray-400 hover:text-gray-700" size={22} />

                        </button>
                        <Dropdown
                            className="absolute right-0 w-40 z-50 space-y-1 p-2 rounded-xl mt-6 bg-white border border-gray-200"
                            isOpen={isDropdownOpen}
                            onClose={handleOnClose}

                        >
                            <DropdownItem className="py-2 px-3 flex justify-start rounded-lg hover:bg-gray-200 text-sm">
                                View More
                            </DropdownItem>
                            <DropdownItem className="py-2 px-3 flex justify-start rounded-lg hover:bg-gray-200 text-sm">
                                Delete

                            </DropdownItem>
                        </Dropdown>
                    </div>

                </div>
                <div className="relative  flex flex-col items-center  overflow-hidden">
                    <div className="max-h-[330px]">

                        <Chart key={windowWidth} options={options} series={series} type="radialBar" height={330} />
                    </div>
                    <p className="absolute    bg-green-100 bottom-[25%] md:bottom-[20%]  xl:bottom-[20%] px-3 py-1 text-xs rounded text-green-600 font-bold">
                        +10%
                    </p>
                </div>

                <p
                    className="text-sm  w-full max-w-[380px] mx-auto text-center text-gray-700"
                >
                    You earn $3287 today, it's higher than last month.Keep up your good work!
                </p>

            </div>
            <div className="flex justify-around  text-sm py-4 mt-10">

                <div className="  flex flex-col items-center">
                    <p className="text-sm text-gray-700">Target</p>
                    <p className="flex text-base font-bold">$20K <ArrowDown className="h-4 w-4 text-red-600 ml-1 mt-[4px]" /></p>
                </div>
                <div className="  flex flex-col items-center">
                    <p className="text-sm text-gray-700">Revenue</p>
                    <p className="flex text-base font-bold">$20K <ArrowUp className="h-4 w-4 text-green-500 ml-1 mt-[4px]" /></p>
                </div>
                <div className="  flex flex-col items-center">
                    <p className="text-sm text-gray-700">Today</p>
                    <p className="flex text-base font-bold">$20K <ArrowUp className="h-4 w-4 text-green-500 ml-1 mt-[4px]" /></p>
                </div>

            </div>
        </div>
    )
}
export default MonthlyTarget;