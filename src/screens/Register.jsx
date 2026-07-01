import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [image, setImage] = useState(null);

    const handleRegister = async () => {
        const formData = new FormData();
        formData.append('email', email);
        formData.append('password', password);
        if (image) formData.append('image', image);

        const res = await axios.post('http://localhost:5000/users/register', formData);
        if (res.data.success) {
            alert('Account created ! You can now Login');
            navigate('/Login');
        } else {
            alert(res.data.message);
        }
    };

    // Premium UI matching dark theme styles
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
        fileContainer: {
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
        },
        label: {
            fontSize: '14px',
            fontWeight: '500',
            color: '#a1a1aa',
        },
        fileInput: {
            color: '#a1a1aa',
            fontSize: '14px',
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
            transition: 'background-color 0.2s ease',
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
                <h1 style={styles.title}>Create Account</h1>
                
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
                        autoComplete="new-password"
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
                    
                    <div style={styles.fileContainer}>
                        <label style={styles.label}>Profile picture (optional):</label>
                        <input 
                            type="file" 
                            onChange={(e) => setImage(e.target.files[0])}
                            style={styles.fileInput}
                        />
                    </div>
                </div>

                <button 
                    onClick={handleRegister}
                    style={styles.button}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b552a5'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#cb63bb'}
                >
                    Create Account
                </button>
                
                <p style={styles.footerText}>
                    Already have an account?{' '}
                    <span 
                        style={styles.link} 
                        onClick={() => navigate('/login')}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        Log in
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Register;