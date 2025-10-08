import { UseState } from "react";
import './Header.css';

function Header() {

    return(
        <>
        <header className="header">
            <div className="welcome-text">
            <p className="timed-text">Good morning,</p>
            <p className="username">User!</p>
            </div>
        </header>

        </>
    )
}

export default Header;