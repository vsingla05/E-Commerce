import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import Pagination from '../components/Pagination';
import { ShoppingBag, Search, User } from 'lucide-react';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filters, setFilters] = useState({});

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                const data = await fetchProducts(page, 20, filters);
                setProducts(data.products);
                setTotalPages(data.pages);
            } catch (error) {
                console.error('Failed to fetch products', error);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, [page, filters]);

    // Reset page when filters change
    useEffect(() => {
        setPage(1);
    }, [filters]);

    return (
        <>
            <header className="header">
                <div className="container header-content">
                    <a href="/" className="logo">
                        <ShoppingBag size={28} />
                        LuxeMarket
                    </a>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <button className="btn btn-outline" style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px' }}>
                            <Search size={20} />
                        </button>
                        <button className="btn btn-primary">
                            <User size={18} />
                            Sign In
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <div style={{
                height: '400px',
                background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                marginBottom: '2rem'
            }}>
                <div className="container">
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        marginBottom: '1rem',
                        background: 'linear-gradient(to right, #fff, #ccc)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Elevate Your Lifestyle
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: '#ccc', maxWidth: '600px', margin: '0 auto' }}>
                        Discover a curated collection of premium products designed for the modern connoisseur.
                    </p>
                </div>
            </div>

            <main className="container layout-main">
                <aside className="sidebar">
                    <FilterSidebar filters={filters} setFilters={setFilters} />
                </aside>

                <section className="content">
                    <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                        <div>
                            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>New Arrivals</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Explore our latest additions</p>
                        </div>
                        <span style={{
                            color: 'var(--primary)',
                            fontWeight: 600,
                            background: 'rgba(212, 175, 55, 0.1)',
                            padding: '0.5rem 1rem',
                            borderRadius: '100px'
                        }}>
                            {products.length} Items
                        </span>
                    </div>

                    {loading ? (
                        <div className="loading-spinner"></div>
                    ) : (
                        <>
                            {products.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '6rem', color: 'var(--text-secondary)', background: 'var(--surface)', borderRadius: 'var(--radius)' }}>
                                    <Search size={48} style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>No matches found</h3>
                                    <p>Try adjusting your filters to find what you're looking for.</p>
                                </div>
                            ) : (
                                <div className="grid-products">
                                    {products.map(product => (
                                        <ProductCard key={product._id} product={product} />
                                    ))}
                                </div>
                            )}

                            {products.length > 0 && (
                                <Pagination page={page} totalPages={totalPages} setPage={setPage} />
                            )}
                        </>
                    )}
                </section>
            </main>

            <footer style={{ borderTop: '1px solid var(--border)', padding: '4rem 0', marginTop: '4rem', background: 'var(--surface)' }}>
                <div className="container" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <p>&copy; 2024 LuxeMarket. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
};

export default Home;
