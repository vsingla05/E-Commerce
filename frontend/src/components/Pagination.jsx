import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, totalPages, setPage }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '3rem' }}>
            <button
                className="btn btn-outline"
                disabled={page <= 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                style={{ opacity: page <= 1 ? 0.5 : 1, cursor: page <= 1 ? 'not-allowed' : 'pointer' }}
            >
                <ChevronLeft size={20} />
                Previous
            </button>

            <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
                Page <span style={{ color: 'var(--text-primary)' }}>{page}</span> of {totalPages}
            </span>

            <button
                className="btn btn-outline"
                disabled={page >= totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                style={{ opacity: page >= totalPages ? 0.5 : 1, cursor: page >= totalPages ? 'not-allowed' : 'pointer' }}
            >
                Next
                <ChevronRight size={20} />
            </button>
        </div>
    );
};

export default Pagination;
