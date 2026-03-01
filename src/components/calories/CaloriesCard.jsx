import LegendCalories from "./LegendCalories";
import PieChart from "./PieChart";



export default function CaloriesCard() {
    return (
        <>
            <div className="card w-50 rounded-5 d-flex">
                <div className="card-body">
                    <div className="d-flex justify-content-between">
                        <small className="fw-semibold">CALORIES</small>

                        <div className="d-flex flex-column align-items-end">
                            <small className="">Daily Goal</small>
                            <small><b>2.000</b>/kcal</small>
                        </div>
                    </div>
                    <div className="d-flex flex-column justify-content-center align-items-center" >
                    {/* componente react google chart */}
                    <PieChart />
                    <LegendCalories/>
                    </div>
                </div>
            </div>
        </>
    )
}
