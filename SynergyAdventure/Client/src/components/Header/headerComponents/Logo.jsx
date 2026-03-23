import "./Logo.css"
import { Link } from "react-router"

export function Logo()
{
    return (
        <Link className="logo-link" to="/">
            <h1>МойДневник</h1>
        </Link>
    )
}