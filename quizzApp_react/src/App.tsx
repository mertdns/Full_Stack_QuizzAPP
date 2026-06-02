import { BrowserRouter, Route, Routes } from "react-router"
import Question from "./components/Question"
import CreateQuestion from "./components/CreateQuestion"


function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Question />} />
        <Route path="/create" element={<CreateQuestion />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App
