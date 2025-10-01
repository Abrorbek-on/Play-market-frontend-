import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Page/Home";
import "./i18n/i18n"
import Register from "./Auth/Register";
import LoginForm from "./Auth/Login";
import SendPage from "./Auth/Send";
import VerifyPage from "./Auth/Verify";
import Apps from "./Page/App";
import AppDetail from "./Page/install";
import Books from "./Page/Books";
import Kids from "./Page/Kids";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/app" element={<Apps />} />
                <Route path="/books" element={<Books />} />
                <Route path="/kids" element={<Kids />} />
                <Route path="/install/:id" element={<AppDetail />} />





                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<LoginForm />} />
                <Route path="/send" element={<SendPage />} />
                <Route path="/verify" element={<VerifyPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

