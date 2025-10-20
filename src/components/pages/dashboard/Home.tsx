
import EcommerceMetrics from "../../ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../ecommerce/MonthlySalesChart";
import MonthlyTarget from "../../ecommerce/MonthlyTarget";
const Home=()=>{
    return(
        <div className="grid grid-cols-12 gap-4 p-4">
            <div className="col-span-12 md:col-span-7 space-y-4">
               <EcommerceMetrics/>
               <MonthlySalesChart/>
            </div>
            <div className="col-span-12 md:col-span-5 bg-gray-300 rounded-2xl">
                <MonthlyTarget/>
            </div>

        </div>
    )
}
export default Home;