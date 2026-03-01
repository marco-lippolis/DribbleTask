export default function LegendCalories () {
    return (
        <div>
            <div className="row">
                <div className="col-4">
                    <small className="d-flex" >118/gram</small>
                    <div className="d-flex align-items-center gap-1">
                        <span className="legend-dot" style={{ backgroundColor: "#FFD642" }}></span>
                        <small className="fw-semibold">Protein</small>
                    </div>
                </div>
                <div className="col-4">
                    <small className="d-flex" >220/gram</small>
                    <div className="d-flex align-items-center gap-1">
                        <span className="legend-dot" style={{ backgroundColor: "#F85B4E" }}></span>
                        <small className="fw-semibold">Carbs</small>
                    </div>
                </div>
                <div className="col-4">
                    <small className="d-flex" >90/gram</small>
                    <div className="d-flex align-items-center gap-1">
                        <span className="legend-dot" style={{ backgroundColor: "#222222" }}></span>
                        <small className="fw-semibold">Fat</small>
                    </div>
                </div>
            </div>
        </div>
    )
}