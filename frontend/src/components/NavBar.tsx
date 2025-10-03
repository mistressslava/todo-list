import { useNavigate } from "react-router-dom";

export default function NavBar() {

    const nav = useNavigate();

    return (
        <header className={"header-nav-bar"}>
            <nav className={"navbar"}>
                <button className="nav-btn" onClick={() => nav("/")}>Main page</button>
                <button className="nav-btn" onClick={() => nav("/open")}>Open ToDos</button>
                <button className="nav-btn" onClick={() => nav("/in_progress")}>In progress</button>
                <button className="nav-btn" onClick={() => nav("/done")}>Done</button>
            </nav>
        </header>
    )
}