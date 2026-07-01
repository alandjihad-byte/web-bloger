import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // No token check here - browsing is open to everyone, no login required
        axios.get('http://localhost:5000/items')
            .then(res => setItems(res.data))
            .catch(err => console.error("Failed to load items:", err));
    }, []);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    // Global dashboard styles for a sleek dark/neutral aesthetic
    const styles = {
        container: {
            backgroundColor: '#121214',
            color: '#f4f4f5',
            minHeight: '100vh',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            padding: '24px 40px',
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
        },
        title: {
            fontSize: '28px',
            fontWeight: '700',
            margin: 0,
            letterSpacing: '-0.5px',
        },
        actionsContainer: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
        },
        profileBtn: {
            backgroundColor: '#cb63bb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 20px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
        },
        searchInput: {
            backgroundColor: '#1e1e24',
            width: '260px',
            borderRadius: '8px',
            color: '#ffffff',
            border: '1px solid #2d2d34',
            padding: '10px 16px',
            fontSize: '14px',
            outline: 'none',
            transition: 'border-color 0.2s ease',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
            maxWidth: '1200px',
            margin: '0 auto',
        },
        card: {
            backgroundColor: '#1e1e24',
            border: '1px solid #2d2d34',
            borderRadius: '12px',
            overflow: 'hidden',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
        },
        imageContainer: {
            width: '100%',
            height: '200px',
            backgroundColor: '#141416',
            overflow: 'hidden',
        },
        image: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
        },
        cardContent: {
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            flexGrow: 1,
        },
        itemNameRow: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            margin: 0,
        },
        itemName: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#ffffff',
            margin: 0,
        },
        itemPrice: {
            fontSize: '16px',
            fontWeight: '700',
            color: '#cb63bb',
            margin: 0,
        },
        itemDescription: {
            fontSize: '14px',
            color: '#a1a1aa',
            lineHeight: '1.4',
            margin: 0,
        }
    };

    return (
        <div style={styles.container}>
            {/* Top Navigation Bar */}
            <header style={styles.header}>
                <h1 style={styles.title}>Our Items</h1>
                
                <div style={styles.actionsContainer}>
                    <button 
                        onClick={() => navigate(localStorage.getItem('user') ? '/profile' : '/Login')} 
                        style={styles.profileBtn}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b552a5'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#cb63bb'}
                    >
                        Profile
                    </button>
                    
                    <input
                        placeholder="Search items..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={styles.searchInput}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#cb63bb'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#2d2d34'}
                    />
                </div>
            </header>

            {/* Product Display Grid */}
            <div style={styles.grid}>
                {filteredItems.map(item => (
                    <div 
                        key={item.id}
                        onClick={() => navigate(`/item/${item.id}`)}
                        style={styles.card}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {item.image && (
                            <div style={styles.imageContainer}>
                                <img
                                    src={`http://localhost:5000/uploads/${item.image}`}
                                    alt={item.name}
                                    style={styles.image}
                                />
                            </div>
                        )}
                        
                        <div style={styles.cardContent}>
                            <div style={styles.itemNameRow}>
                                <h3 style={styles.itemName}>{item.name}</h3>
                                <span style={styles.itemPrice}>${item.price}</span>
                            </div>
                            <p style={styles.itemDescription}>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;