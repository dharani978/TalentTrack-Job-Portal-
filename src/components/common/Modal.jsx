import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, title, children, size = 'md' }) {
    const overlayRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const modalContent = (
        <div className="modal-overlay" ref={overlayRef} onClick={onClose}>
            <div
                className="modal-content-custom"
                style={{ maxWidth: size === 'sm' ? '400px' : size === 'lg' ? '700px' : size === 'xl' ? '900px' : '500px' }}
                onClick={e => e.stopPropagation()}
            >
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="mb-0 fw-bold" style={{ color: 'var(--text-primary)' }}>{title}</h4>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-circle border-0"
                        style={{ background: 'var(--bg-secondary)', cursor: 'pointer' }}
                    >
                        <X size={20} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );

    // Use Portal to render modal at document body level
    return createPortal(modalContent, document.body);
}

export default Modal;

