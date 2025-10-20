import { ApexOptions } from "apexcharts";
import { ArrowDown, EllipsisVertical } from "lucide-react";
import Chart from "react-apexcharts"
const MonthlyTarget = () => {
    const options: ApexOptions = {
        chart: {
            height: 180,
            type: "radialBar",
        },
        plotOptions: {
            radialBar: {
                startAngle: -85,
                endAngle: 85,
                hollow: {
                    size: "80%"
                },
                dataLabels: {
                    name: {
                        show: false
                    },
                    value: {
                        fontSize: "36px",
                        fontWeight: 600,
                        offsetY: -40,
                        color: "#1D2939",

                    }
                }
            }
        },
        fill: {
            type: "solid",
            colors: ["#465FFF"],
        }
        ,
        labels: ['Progress']

    }
    const series = [70]
    return (
        <div className="bg-purple-400  h-full flex flex-col justify-between">
            <div className=" px-5 py-5 bg-yellow-300" >
                <div className="flex justify-between">
                    <div>

                        <h3>Monthly Target</h3>
                        <p className="text-sm">Target you’ve set for each month</p>
                    </div>
                    <button>
                        <EllipsisVertical />
                    </button>
                </div>
                <div className=" max-h-[200px]">
                    <Chart options={options} series={series} type="radialBar" height={330} />
                </div>
                <p
                className="text-sm  w-full max-w-[380px] mx-auto text-center"
                >
                    You earn $3287 today, it's higher than last month.Keep up your good work!
                </p>
               
            </div>
            <div className="flex justify-around  text-sm bg-green-500">

               <div className="  flex flex-col items-center">
                    <p className="text-sm">Target</p>
                    <p className="flex">$20K <ArrowDown className="h-5 w-5"/></p>
                </div>
               <div className="  flex flex-col items-center">
                    <p className="text-sm">Target</p>
                    <p className="flex">$20K <ArrowDown className="h-5 w-5"/></p>
                </div>
                <div className="  flex flex-col items-center">
                    <p className="text-sm">Target</p>
                    <p className="flex">$20K <ArrowDown className="h-5 w-5"/></p>
                </div>

            </div>
        </div>
    )
}
export default MonthlyTarget;