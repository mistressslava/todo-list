import './App.css'
import ToDoPage from "./components/ToDoPage.tsx";
import {Route, Routes} from "react-router-dom";

function App() {

    return (
        <>
            <Routes>
                <Route path={"/"} element={<ToDoPage/>}/>
            </Routes>
        </>
    )
}

export default App
