import { ArrowUpIcon, GroupIcon, Users } from "lucide-react";
import Badge from "../ui/badge/Badge";


const Card=()=>{
    return(
        <div >
            <div className="p-6 rounded-2xl bg-gray-400">
                <div>
                    <Users/>
                </div>
                <div className="flex justify-between items-end mt-5">
                    <div>
                        <span>Customers</span>
                        <h3 className="mt-2">3,782</h3>
                    </div>
                    <Badge>
                        <ArrowUpIcon className="w-4 h-4"/>
                        11.02%
                    </Badge>

                </div>

                
            </div>
            
        </div>
            
       
    )
}
export default Card;