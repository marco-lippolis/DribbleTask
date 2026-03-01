
import Alerts from "./header/Alerts";
import Avatar from "./header/Avatar";
import Searchbar from "./header/Searchbar";

export default function Header() {
    return (
        <>
            <nav className="navbar d-flex justify-content-between align-items-center">
                <div className="">
                    <a className="navbar-brand fw-semibold">dynamy</a>
                </div>

                <div className="d-flex align-items-center gap-3">
                    <Searchbar />
                    <Alerts/>
                    <Avatar/>
                </div>
            </nav>
        </>
    )
}