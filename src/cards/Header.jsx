import React from "react";
import { navLinks } from "../data/nav";
import { Link } from "react-router-dom";
const Header = () => {
    return (
        <header>
            <div className="logo">
                <Link to ="/">
                    <img src="https://hw2l96z9d4lmwrzcpyznvzxnw.js.wpenginepowered.com/img/cgh-logo.svg" alt="logo"/>
                </Link>
            </div>
           <div className="nav">
                <ul>
                    {navLinks.map((item) => (
                        <li key={item.id}>{item.title}</li>))}
                </ul>
           </div>
        </header>
    )
}

export default Header