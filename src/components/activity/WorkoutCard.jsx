import TodayActivity from "./TodayActivity";
import UpcomingWorkout from "./UpcomingWorkout";

export default function WorkoutCard() {
    return (
        <>
            <div className="card h-75 rounded-5">
                <div className="card-body">
                    <small className="fw-semibold">TODAY'S ACTIVITY</small>
                </div>
                <div>
                    <TodayActivity/>
                </div>

                <div className="card-body d-flex flex-column justify-content-end">
                    <UpcomingWorkout/>
                </div>
            </div>
        </>
    )
}