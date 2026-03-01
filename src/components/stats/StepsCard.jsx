export default function StepsCard() {
    return (
        <>
            <div className="card rounded-5">

                <div className="card-body">
                    <div className="d-flex justify-content-between">
                        <small className="fw-semibold">STEPS</small>

                        <div className="d-flex flex-column align-items-end">
                            <small className="">Daily Goal</small>
                            <small><b>15.000</b>/steps</small>
                        </div>
                    </div>

                    <div className="d-flex align-items-end">
                        <h1 className="h1-progress">11.000</h1>
                        <p className="">/steps</p>
                    </div>
                    {/* barra progressione */}
                    <div className="progress-container" role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" >
                        <div className="progress-bar bg-warning" style={{ width: "75%"}}></div>
                    </div>
                </div>
            </div>
        </>
    )
}