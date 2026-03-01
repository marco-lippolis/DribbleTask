// export default function UpcomingWorkout() {
//     return (
//         <>
//             <small className="">UPCOMING WORKOUTS</small>

//             <div className="card bg-secondary-subtle mb-3">
//             <div className="row g-0">
//                 <div className="imgWorkout col-4">
//                 <img src="./images/stretching.webp" className="img-fluid rounded" alt="..."/>
//                 </div>
//                 <div className="col-8">
//                 <div className="card-body">
//                     <h5 className="card-title">Stretching</h5>
//                     <p className="card-text">30 minutes</p>
//                     <p className="card-text"><small className="text-body-secondary">Today</small></p>
//                 </div>
//                 </div>
//             </div>
//             </div>
//         </>
//     )
// }


export default function UpcomingWorkout() {
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-2">
                <small className="fw-semibold">UPCOMING WORKOUTS</small>
                <small className="text-muted fw-semibold">View All</small>
            </div>

            <div className="d-flex flex-column gap-2">
                <WorkoutItem image="./images/stretching.webp" name="Stretching"     duration="30 minutes" date="Today"  />
                <WorkoutItem image="./images/pushup.jpg"    name="Push-ups"       duration="25 minutes" date="Aug 11" />
                <WorkoutItem image="./images/strenght.webp"   name="Strength Training" duration="45 minutes" date="Aug 12" />
            </div>
        </div>
    )
}

function WorkoutItem({ image, name, duration, date }) {
    return (
        <div className="d-flex align-items-center justify-content-between p-2 rounded-4 bg-light">

            <div className="d-flex align-items-center gap-3">

                <img src={image} alt={name} className="workout-img" />

                <div>
                    <p className="mb-0 fw-semibold">{name}</p>
                    <small className="text-muted">{duration}</small>
                </div>
            </div>

            <small className="text-muted">{date}</small>
        </div>
    )
}