import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            const res = await axios.post('http://localhost:5000/users/login', { email, password });
            
            if (res.data.success) {
                localStorage.setItem('user', JSON.stringify(res.data.user));
                localStorage.setItem('token', res.data.token);
                navigate('/', { replace: true });
            } else {
                alert('Wrong email or password');
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Something went wrong during login.");
        }
    };

    // Premium dark-mode modern card styles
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
            maxWidth: '400px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
        },
        title: {
            fontSize: '32px',
            fontWeight: '700',
            margin: '0 0 8px 0',
            textAlign: 'center',
            letterSpacing: '-0.5px',
            color: '#ffffff',
        },
        inputGroup: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
        },
        input: {
            backgroundColor: '#141416',
            borderRadius: '8px',
            color: '#ffffff',
            border: '1px solid #2d2d34',
            padding: '12px 16px',
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        },
        button: {
            backgroundColor: '#cb63bb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '14px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            marginTop: '8px',
            transition: 'background-color 0.2s ease, transform 0.1s ease',
        },
        footerText: {
            fontSize: '14px',
            color: '#a1a1aa',
            textAlign: 'center',
            margin: '8px 0 0 0',
        },
        link: {
            cursor: 'pointer',
            color: '#cb63bb',
            fontWeight: '500',
            transition: 'text-decoration 0.2s ease',
        }
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <h1 style={styles.title}>Log In</h1>
                
                <div style={styles.inputGroup}>
                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="off"
                        style={styles.input}
                        onFocus={(e) => {
                            e.currentTarget.style.borderColor = '#cb63bb';
                            e.currentTarget.style.boxShadow = '0 0 0 2px rgba(203, 99, 187, 0.2)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.borderColor = '#2d2d34';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    />
                    
                    <input
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="off"
                        style={styles.input}
                        onFocus={(e) => {
                            e.currentTarget.style.borderColor = '#cb63bb';
                            e.currentTarget.style.boxShadow = '0 0 0 2px rgba(203, 99, 187, 0.2)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.borderColor = '#2d2d34';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    />
                </div>

                <button 
                    onClick={handleLogin}
                    style={styles.button}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b552a5'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#cb63bb'}
                >
                    Log In
                </button>
                
                <p style={styles.footerText}>
                    Don't have an account?{' '}
                    <span 
                        style={styles.link} 
                        onClick={() => navigate('/register')}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        Create one
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Login;