import './App.css'
import ToDoPage from "./components/ToDoPage.tsx";
import {Route, Routes} from "react-router-dom";
import NavBar from "./components/NavBar.tsx";

function App() {

    return (
        <>
            <NavBar/>
            <Routes>
                <Route path={"/"} element={<ToDoPage/>}/>
                <Route path="/open"/>
                <Route path="/in_progress"/>
                <Route path="/done"/>
            </Routes>
        </>
    )
}

export default App
