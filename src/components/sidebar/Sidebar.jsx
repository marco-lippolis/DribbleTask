export default function Sidebar() {
    return (
        <>
            <div className="h-75 d-flex flex-column">
                <div>
                    <button className="sidebarSlot btn mb-3 active"><i className="fs-5 bi bi-house-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn mb-3"><i className="fs-5 bi bi-bar-chart-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn mb-3"><i className="fs-5 bi bi-chat-dots-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn mb-3"><i className="fs-5 bi bi-people-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn mb-3"><i className="fs-5 bi bi-heart-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn mb-3"><i className="fs-5 bi bi-calendar-date-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn"><i className="fs-5 bi bi-pie-chart-fill"></i></button>
                </div>
            </div>

            <div className="h-25 mt-3 d-flex flex-column justify-content-end">
                <div>
                    <button className="sidebarSlot btn mb-3"><i className="fs-5 bi bi-gear-fill"></i></button>
                </div>
                <div>
                    <button className="sidebarSlot btn"><i className="fs-5 bi bi-door-open-fill"></i></button>
                </div>
            </div>
        </>
    )
}
