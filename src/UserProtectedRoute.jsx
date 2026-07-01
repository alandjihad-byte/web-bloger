import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

function UserProtectedRoute({ children }) {
    const token = localStorage.getItem('token');
    const [isValid, setIsValid] = useState(null);

    useEffect(() => {
        alert('Step 1: token = ' + token);

        if (!token) {
            alert('Step 2: No token, going to login');
            setIsValid(false);
            return;
        }

        alert('Step 3: Checking with backend...');
        axios.get('http://localhost:5000/users/me', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(() => {
            alert('Step 4: Backend says token is still valid');
            setIsValid(true);
        })
        .catch((err) => {
            alert('Step 4: Backend rejected it - status: ' + err.response?.status);
            if (err.response && err.response.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setIsValid(false);
            } else {
                setIsValid(true);
            }
        });
    }, [token]);

    if (!token) return <Navigate to="/login" replace />;
    if (isValid === null) return <div>Loading...</div>;
    if (isValid === false) return <Navigate to="/login" replace />;

    return children;
}

export default UserProtectedRoute;