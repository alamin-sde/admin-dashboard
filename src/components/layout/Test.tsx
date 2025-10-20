import reactIcon from "../../assets/bulding.jpg"

const Test = () => {

    return (
        <div>
            <div className="md:flex ">
                <div className="md:shrink-0 ml-8">
                    <img
                        src={reactIcon}
                        className="h-48 w-48 "
                    />

                </div>
                <div className="p-4" >
                    <div className="text-indigo-500 text-sm uppercase font-semibold">Company retreats</div>
                    <a className="text-lg  font-medium text-black hover:underline">Incredible accomodation for your team</a>
                    <p>
                        Looking to take your team away on a retreat to enjoy awesome food and take in some sunshine? We have a list of places to do just that.
                    </p>
                </div>
            </div>

        </div>
    )
}
export default Test;