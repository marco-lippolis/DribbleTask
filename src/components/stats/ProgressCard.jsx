export default function ProgressCard() {

    const progressDots = [
        true, true, true, true, true,
        true, true, true, true, false,
        false, false, false, false, false,
        false, false, false, false, false,
    ];

    return (
        <div className="card w-50 rounded-5 bg-dark">
            <div className="card-body">
                <small className="text-light fw-semibold">PROGRESS STATISTICS</small>

                <div className="d-flex align-items-end gap-4 mt-4">
                    <h1 className="h1-progress text-light">84%</h1>
                    <p className="text-light">of the weekly <br /> plan completed</p>
                </div>


                <div className="d-flex flex-wrap gap-2 mt-3">
                    {progressDots.map((filled, index) => (
                        <div key={index} className={`progress-dot ${filled ? "progress-dot--filled" : "progress-dot--empty"}`}>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}