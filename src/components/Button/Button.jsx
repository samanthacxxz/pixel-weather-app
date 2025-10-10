import { useState } from "react";
import '../Button/Button.css';

function Button() {
    const [query, setQuery] = useState(0);

    function handleSearch(e){
        e.preventDefault();
    }

    return(
    <>
        <form className="form" onSubmit={handleSearch}>
            <input
                className="searchBar"
                type="text"
                value="query"
                onChange={(e)=> setQuery(e.target.value)}
                placeholder = "Put a city here!"
             />
            <button className="btn">
                <img src="/assets/images/react.svg" alt="" />
            </button>
        </form>
    </>
    )
}

export default Button