export default function Searchbar() {

    return (
        <>
            <div className="search-bar d-flex justify-content-center">
                <form className="input-group d-flex" role="search">
                    <button className="iconSearch rounded-start-3 btn" type="submit"><i className="bi bi-search"></i></button>
                    <input className="rounded-end-3 form-control" type="search" placeholder="Type here to search..." aria-label="Search" />
                </form>
            </div>
        </>
    )
}