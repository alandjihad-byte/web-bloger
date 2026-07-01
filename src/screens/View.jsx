import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function View() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/items/${id}`).then(res => setItem(res.data));
    }, [id]);

    // Matching premium dark loading state
    if (!item) {
        return (
            <div style={{ backgroundColor: '#121214', color: '#a1a1aa', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                <p style={{ fontSize: '16px', fontWeight: '500' }}>Loading item details...</p>
            </div>
        );
    }

    const styles = {
        wrapper: {
            backgroundColor: '#121214',
            color: '#f4f4f5',
            minHeight: '100vh',
            padding: '40px 20px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
        },
        container: {
            width: '100%',
            maxWidth: '500px',
            backgroundColor: '#1e1e24',
            border: '1px solid #2d2d34',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
        },
        backBtn: {
            alignSelf: 'flex-start',
            backgroundColor: 'transparent',
            color: '#a1a1aa',
            border: '1px solid #2d2d34',
            borderRadius: '8px',
            padding: '8px 16px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            marginBottom: '20px',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
        },
        imageContainer: {
            width: '100%',
            height: '300px',
            backgroundColor: '#141416',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '24px',
        },
        image: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
        },
        title: {
            fontSize: '28px',
            fontWeight: '700',
            color: '#ffffff',
            margin: '0 0 8px 0',
            letterSpacing: '-0.5px',
        },
        price: {
            fontSize: '20px',
            fontWeight: '600',
            color: '#cb63bb',
            margin: '0 0 16px 0',
        },
        description: {
            fontSize: '15px',
            color: '#a1a1aa',
            lineHeight: '1.6',
            margin: 0,
        },
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.container}>
                
                <button 
                    onClick={() => navigate('/')} 
                    style={styles.backBtn}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.borderColor = '#cb63bb';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#a1a1aa';
                        e.currentTarget.style.borderColor = '#2d2d34';
                    }}
                >
                    ← Back
                </button>

                {item.image && (
                    <div style={styles.imageContainer}>
                        <img
                            src={`http://localhost:5000/uploads/${item.image}`}
                            alt={item.name}
                            style={styles.image}
                        />
                    </div>
                )}

                <h1 style={styles.title}>{item.name}</h1>
                <h3 style={styles.price}>Price: ${item.price}</h3>
                <p style={styles.description}>{item.description}</p>
                
            </div>
        </div>
    );
}

export default View;