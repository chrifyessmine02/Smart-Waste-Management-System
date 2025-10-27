import React, {useState} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AdminDashboard from './components/AdminDashboard';

import LoginAdmin from './components/LoginAdmin';
import LoginUser from './components/LoginUser';
import CollectorDashboard from "./components/CollectorDashboard";
import Home from "./components/Home";
import './App.css';

function App() {
    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
    const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);

    return (
        <Router>
            <div className="app-container">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route
                        path="/login-admin"
                        element={<LoginAdmin setIsAuthenticated={setIsAdminAuthenticated}/>}
                    />
                    <Route
                        path="/login-user"
                        element={<LoginUser setIsAuthenticated={setIsUserAuthenticated}/>}
                    />
                    <Route
                        path="/admin"
                        element={
                            isAdminAuthenticated ? (
                                <AdminDashboard setIsAdminAuthenticated={setIsAdminAuthenticated} />
                            ) : (
                                <LoginAdmin setIsAuthenticated={setIsAdminAuthenticated} />
                            )
                        }
                    />
                    <Route
                        path="/user"
                        element={
                            isUserAuthenticated ? (
                                <CollectorDashboard setIsUserAuthenticated={setIsUserAuthenticated} />
                            ) : (
                                <LoginUser setIsUserAuthenticated={setIsUserAuthenticated} />
                            )

                        }
                    />
                </Routes>
            </div>
        </Router>
    );
}


export default App;