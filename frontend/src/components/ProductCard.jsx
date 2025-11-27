import React, { useState } from 'react';
import { Star, ShoppingBag, Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="card"
            style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                position: 'relative',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                border: '1px solid rgba(255,255,255,0.05)',
                transform: isHovered ? 'translateY(-8px)' : 'none',
                boxShadow: isHovered ? 'var(--shadow)' : 'none'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={{ position: 'relative', paddingTop: '120%', overflow: 'hidden' }}>
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(8px)',
                        padding: '0.5rem',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateY(0)' : 'translateY(-10px)',
                        transition: 'all 0.3s',
                        color: 'white'
                    }}
                >
                    <Heart size={20} />
                </div>

                {/* Quick Add Overlay */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: '1.5rem',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                        opacity: isHovered ? 1 : 0,
                        transition: 'opacity 0.3s',
                        display: 'flex',
                        justifyContent: 'center'
                    }}
                >
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '0.9rem', padding: '0.75rem' }}
                    >
                        <ShoppingBag size={18} />
                        Quick Add
                    </button>
                </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                    <span style={{
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: 'var(--primary)',
                        fontWeight: 600
                    }}>
                        {product.category}
                    </span>
                </div>
                <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                }}>
                    {product.name}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        ${product.price}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#f59e0b' }}>
                        <Star size={16} fill="#f59e0b" />
                        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{product.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
