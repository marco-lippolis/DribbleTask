import { FaCheck, FaRunning, FaBiking} from "react-icons/fa"
import { GiNightSleep } from "react-icons/gi";


const days = [
    { day: "L", completed: true, active: false, icon: <FaCheck/> },
    { day: "M", completed: true, active: false, icon: <FaCheck/>  },
    { day: "M", completed: true, active: false, icon: <FaCheck/>  },
    { day: "G", completed: true, active: true, icon: <FaRunning/>},
    { day: "V", completed: false, active: false, icon: <FaBiking/>},
    { day: "S", completed: false, active: false, icon: <FaRunning/> },
    { day: "D" , completed: false , active: false, icon: <GiNightSleep/> }
]

export default function TodayActivity() {
    return (
        <div className="d-flex justify-content-center align-content-end mt-5 gap-3 ">
            {days.map((days, index) => (
                <div key={index} className="d-flex flex-column align-items-center gap-1">
                    <small className="fw-semibold">{days.day}</small>
                    <div className={`dot-activity
                        ${days.completed ? "dot-completed" : ""}
                        ${days.active ? "dot-active" : ""}`}>
                        {days.icon}
                    </div>


                </div>
            ))}

        </div>
    )
}