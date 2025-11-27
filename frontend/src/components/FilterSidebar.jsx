import React from 'react';
import { Filter, X } from 'lucide-react';

const FilterSidebar = ({ filters, setFilters }) => {
    const categories = ['Wellness', 'Home Decor', 'Fashion', 'Travel', 'Accessories', 'Art', 'Tech'];

    const handleCategoryChange = (category) => {
        setFilters(prev => ({ ...prev, category: prev.category === category ? '' : category }));
    };

    const handlePriceChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="glass" style={{
            padding: '2rem',
            borderRadius: 'var(--radius)',
            position: 'sticky',
            top: '100px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Filter size={20} color="var(--primary)" />
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em' }}>Filters</h2>
                </div>
                {(filters.category || filters.minPrice || filters.maxPrice) && (
                    <button
                        onClick={() => setFilters({})}
                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
                <h3 className="label" style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Category</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {categories.map(cat => (
                        <label key={cat} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            cursor: 'pointer',
                            color: filters.category === cat ? 'var(--primary)' : 'var(--text-secondary)',
                            transition: 'color 0.2s'
                        }}>
                            <div style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '4px',
                                border: `2px solid ${filters.category === cat ? 'var(--primary)' : 'var(--border)'}`,
                                background: filters.category === cat ? 'var(--primary)' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.2s'
                            }}>
                                {filters.category === cat && <div style={{ width: '8px', height: '8px', background: '#000', borderRadius: '2px' }} />}
                            </div>
                            <input
                                type="checkbox"
                                checked={filters.category === cat}
                                onChange={() => handleCategoryChange(cat)}
                                style={{ display: 'none' }}
                            />
                            <span style={{ fontWeight: filters.category === cat ? 500 : 400 }}>{cat}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="label" style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Price Range</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                        <input
                            type="number"
                            name="minPrice"
                            value={filters.minPrice || ''}
                            onChange={handlePriceChange}
                            className="input"
                            placeholder="Min"
                            style={{ textAlign: 'center' }}
                        />
                    </div>
                    <div className="input-group" style={{ marginBottom: 0 }}>
                        <input
                            type="number"
                            name="maxPrice"
                            value={filters.maxPrice || ''}
                            onChange={handlePriceChange}
                            className="input"
                            placeholder="Max"
                            style={{ textAlign: 'center' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterSidebar;
