
import { ApexOptions } from "apexcharts";
import { EllipsisVertical } from "lucide-react";
import Chart from "react-apexcharts";
import Dropdown from "../ui/dropdown/Dropdown";
import DropdownItem from "../ui/dropdown/DropdownItem";
import { useCallback, useState } from "react";
const MonthlySalesChart = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false)
    const options: ApexOptions = {
        chart: {
            type: 'bar',
            toolbar: {
                show: false
            }

        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: "40%",
                borderRadius: 5,
                borderRadiusApplication: "end"
            }
        }
        ,
        dataLabels: {
            enabled: false
        }
        ,
        stroke: {
            show: true,
            width: 4,
            colors: ["transparent"]
        },
        legend: {
            show: true,
            position: "top",
            horizontalAlign: "left",
            fontFamily: 'Outfit'
        }
        ,
        grid: {
            yaxis: {
                lines: {
                    show: true,
                },
            },
        },
        fill: {
            opacity: 1,
        },
        tooltip: {
            enabled: true,
            x: {
                show: false
            },
            y: {
                formatter: (val: number) => `${val}`,
            }

        },
        xaxis: {
            categories: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec"
            ],
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            }
        }

    }
    const series = [
        {
            name: "Sales",
            data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112],
        },
    ];
    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen)

    }
    const handleOnClose = () => {
        setIsDropdownOpen(false)
    }

    return (
        <div className="bg-gray-400 rounded-2xl px-5 pt-5">
            <div className="flex justify-between">
                <span>Monthly Sales</span>
                <div className="relative">
                    <button
                        className="dropdown-toggle"
                        onClick={toggleDropdown}
                    >
                        <EllipsisVertical />
                    </button>
                    <Dropdown className="bg-purple-400 w-40 p-2 space-y-1 absolute z-50 right-0 mt-2 rounded-xl" isOpen={isDropdownOpen} onClose={handleOnClose}>
                        <DropdownItem className="hover:bg-gray-400 px-2 py-2 rounded-lg">
                            View More
                        </DropdownItem>
                        <DropdownItem className="hover:bg-gray-400 px-2 py-2 rounded-lg">
                            Delete
                        </DropdownItem>
                    </Dropdown>
                </div>

            </div>
            <Chart options={options} series={series} height={180} type="bar" />
        </div>
    )
}
export default MonthlySalesChart;