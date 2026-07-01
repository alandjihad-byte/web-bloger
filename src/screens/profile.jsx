import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function profile() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        
        axios.get('http://localhost:5000/users/me', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then((res) => {
            setUser(res.data.user);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setLoading(false);
        })
        .catch((err) => {
            console.log('profile check failed :', err.response?.status, err.response?.data);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');
        });
    }, [navigate]);

    if (loading) {
        return (
            <div style={{ backgroundColor: '#121214', color: '#a1a1aa', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                <p style={{ fontSize: '16px', fontWeight: '500' }}>Loading profile...</p>
            </div>
        );
    }
    
    if (!user) return null;

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/login');
    };

    const handleUpload = async () => {
        if (!image) return;
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('image', image);
        const res = await axios.put(`http://localhost:5000/users/${user.id}/image`, formData, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.data.success) {
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setUser(res.data.user);
            setImage(null);
            alert('Profile picture updated');
        }
    };

    const styles = {
        wrapper: {
            backgroundColor: '#121214',
            color: '#f4f4f5',
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            padding: '20px',
        },
        card: {
            backgroundColor: '#1e1e24',
            border: '1px solid #2d2d34',
            borderRadius: '16px',
            padding: '40px',
            width: '100%',
            maxWidth: '380px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
        },
        title: {
            fontSize: '28px',
            fontWeight: '700',
            margin: 0,
            letterSpacing: '-0.5px',
            color: '#ffffff',
        },
        avatarContainer: {
            position: 'relative',
            width: '120px',
            height: '120px',
        },
        avatarImage: {
            width: '120px',
            height: '120px',
            objectFit: 'cover',
            borderRadius: '50%',
            border: '3px solid #cb63bb',
        },
        avatarPlaceholder: {
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: '#141416',
            border: '2px dashed #2d2d34',
            color: '#a1a1aa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontWeight: '500',
        },
        emailText: {
            fontSize: '16px',
            color: '#ffffff',
            fontWeight: '500',
            margin: 0,
            backgroundColor: '#141416',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid #2d2d34',
        },
        uploadSection: {
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '100%',
            borderTop: '1px solid #2d2d34',
            paddingTop: '20px',
        },
        fileInput: {
            color: '#a1a1aa',
            fontSize: '13px',
            width: '100%',
        },
        saveBtn: {
            backgroundColor: '#cb63bb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 16px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
        },
        logoutBtn: {
            backgroundColor: '#ff4b4b',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            width: '100%',
            transition: 'background-color 0.2s ease',
            marginTop: '8px',
        }
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <h1 style={styles.title}>Profile</h1>
                
                <div style={styles.avatarContainer}>
                    {user.image ? (
                        <img
                            src={`http://localhost:5000/uploads/${user.image}`}
                            alt={user.email}
                            style={styles.avatarImage}
                        />
                    ) : (
                        <div style={styles.avatarPlaceholder}>
                            No Image
                        </div>
                    )}
                </div>

                <p style={styles.emailText}>{user.email}</p>
                
                <div style={styles.uploadSection}>
                    <input 
                        type="file" 
                        onChange={(e) => setImage(e.target.files[0])} 
                        style={styles.fileInput}
                    />
                    <button 
                        onClick={handleUpload}
                        style={styles.saveBtn}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b552a5'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#cb63bb'}
                    >
                        Save Picture
                    </button>
                </div>
                
                <button 
                    onClick={handleLogout} 
                    style={styles.logoutBtn}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e03e3e'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ff4b4b'}
                >
                    Log Out
                </button>
            </div>
        </div>
    );
}

export default profile;