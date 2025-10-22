
import EcommerceMetrics from "../../ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../ecommerce/MonthlySalesChart";
import MonthlyTarget from "../../ecommerce/MonthlyTarget";
const Home = () => {
    return (
        <div className="grid grid-cols-12 gap-4 p-4">
            <div className="col-span-12 xl:col-span-7 space-y-6">
                <EcommerceMetrics />
                <MonthlySalesChart />
            </div>
            <div className="col-span-12 xl:col-span-5 rounded-2xl bg-gray-200 border border-gray-200 shadow-md">
                <MonthlyTarget />
            </div>

        </div>
    )
}
export default Home;