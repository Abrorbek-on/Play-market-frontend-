import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Page/Home";
import "./i18n/i18n"
import Register from "./Auth/Register";
import LoginForm from "./Auth/Login";
import SendPage from "./Auth/Send";
import VerifyPage from "./Auth/Verify";
import Apps from "./Page/App";
import Books from "./Page/Books";
import Kids from "./Page/Kids";
import AppDetail from "./Install/install";
import LastGameDetail from "./Install/lastgame";
import Charts_install from "./Install/charts_install";
import AppInstall from "./Install/app.install";
import BookInstall from "./Install/BookInstall";
import KidsInstall from "./Install/KidsInstall";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/app" element={<Apps />} />
                <Route path="/books" element={<Books />} />
                <Route path="/kids" element={<Kids />} />
                <Route path="/install/:id" element={<AppDetail />} />
                <Route path="/installl/:id" element={<LastGameDetail />} />
                <Route path="/instal/:id" element={<Charts_install />} />
                <Route path="/app/install/:id" element={<AppInstall />} />
                <Route path="/books/install/:id" element={<BookInstall />} />
                <Route path="/kids/install/:id" element={<KidsInstall />} />

                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<LoginForm />} />
                <Route path="/send" element={<SendPage />} />
                <Route path="/verify" element={<VerifyPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

