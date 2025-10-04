import './App.css'
import ToDoPage from "./components/ToDoPage.tsx";
import {Route, Routes} from "react-router-dom";
import NavBar from "./components/NavBar.tsx";
import TodoOpen from "./components/TodoOpen.tsx";
import TodoInProgress from "./components/TodoInProgress.tsx";
import TodoDone from "./components/TodoDone.tsx";
import TodoDetails from "./components/TodoDetails.tsx";

function App() {

    return (
        <>
            <NavBar/>
            <Routes>
                <Route path="/" element={<ToDoPage/>}/>
                <Route path="/:id" element={<TodoDetails/>}/>
                <Route path="/open" element={<TodoOpen/>}/>
                <Route path="/in_progress" element={<TodoInProgress/>}/>
                <Route path="/done" element={<TodoDone/>}/>
            </Routes>
        </>
    )
}

export default App
