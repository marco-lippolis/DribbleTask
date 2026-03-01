import WorkoutCard from "../components/activity/WorkoutCard";
import ChallengeCard from "../components/challenge/ChallengeCard";
import CaloriesCard from "../components/calories/CaloriesCard";
import ProgressCard from "../components/stats/ProgressCard";
import StepsCard from "../components/stats/StepsCard";

// export default function MainContent() {
//     return (
//         <>
//             <div className="row h-100">
//                 <div className="col-5">
//                     <WorkoutCard />

//                     <div className="mt-3">
//                         <StepsCard />
//                     </div>

//                 </div>

//                 <div className="col-7">
//                     <div className="h-50">
//                         <div className="d-flex h-100 gap-3">
//                             <ProgressCard />
//                             <CaloriesCard/>
//                         </div>
//                     </div>
//                     <div className="h-50 mt-3">
//                         <div className="h-100">
//                             <ChallengeCard />
//                         </div>
//                     </div>
//                 </div>

//                 {/* <div className="col-3 bg-warning">

//                 </div> */}
//             </div>
//         </>
//     )
// }

export default function MainContent() {
    return (
        <div className="row align-items-start h-100">

            {/* Colonna sinistra */}
            <div className="col-5 d-flex flex-column gap-3 h-100">
                <WorkoutCard />
                <StepsCard />
            </div>

            {/* Colonna destra */}
            <div className="col-7 d-flex flex-column gap-3 h-50">
                <div className="d-flex gap-3 flex-grow-1">
                    <ProgressCard />
                    <CaloriesCard />
                </div>
                <div className="flex-grow-1">
                    <ChallengeCard />
                </div>
            </div>

        </div>
    )
}