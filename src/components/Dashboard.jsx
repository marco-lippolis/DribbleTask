
import MainContent from "../Layout/MainContent";
import Sidebar from "./sidebar/Sidebar";

export default function Dashboard() {
    return (
        <>
            <div className="row dashboardDiv mt-4">
                <div className=" col-1">
                    <Sidebar />

                </div>

                <div className="col-11">
                    <MainContent/>
                </div>
            </div>
        </>
    )
}