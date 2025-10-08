'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Product } from '@/types';

interface SharePopupProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function SharePopup({ product, isOpen, onClose }: SharePopupProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(product.url);
      alert('Link copied!');
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const shareTo = (platform: string) => {
    const encodedLink = encodeURIComponent(product.url);
    const encodedName = encodeURIComponent(product.name);
    let url = '';

    switch (platform) {
      case 'x':
        url = `https://twitter.com/intent/tweet?url=${encodedLink}&text=${encodedName}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodedLink}`;
        break;
      case 'whatsapp':
        url = `https://wa.me/?text=${encodedName}%20${encodedLink}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedLink}`;
        break;
      case 'messenger':
        url = `https://www.facebook.com/dialog/send?link=${encodedLink}&app_id=291494419107518&redirect_uri=${encodedLink}`;
        break;
      case 'snapchat':
        url = `https://www.snapchat.com/scan?attachmentUrl=${encodedLink}`;
        break;
      case 'email':
        url = `mailto:?subject=${encodedName}&body=${encodedLink}`;
        break;
      default:
        return;
    }
    window.open(url, '_blank');
  };

  return (
    <div className={`share-popup ${isOpen ? 'active' : ''}`}>
      <div className="share-popup-content">
        <span className="close-popup" onClick={onClose}>
          &times;
        </span>
        <div className="share-popup-title">Share Product</div>
        <div className="share-product-card">
          <Image
            src={product.image}
            alt={product.name}
            width={100}
            height={100}
            className="w-25 h-25 object-cover rounded-xl"
            style={{ width: '100px', height: '100px' }}
          />
          <div className="font-semibold mt-3 text-center">{product.name}</div>
        </div>
        <div className="share-options">
          <div className="share-option" onClick={copyLink}>
            <span className="share-icon-circle copy-link">
              <i className="fas fa-copy"></i>
            </span>
            <div className="share-label">Copy Link</div>
          </div>
          <div className="share-option" onClick={() => shareTo('x')}>
            <span className="share-icon-circle x-twitter">
              <Image
                src="/x-logo.png"
                alt="X"
                width={24}
                height={24}
                className="social-logo"
              />
            </span>
            <div className="share-label">X</div>
          </div>
          <div className="share-option" onClick={() => shareTo('facebook')}>
            <span className="share-icon-circle facebook">
              <i className="fab fa-facebook"></i>
            </span>
            <div className="share-label">Facebook</div>
          </div>
          <div className="share-option" onClick={() => shareTo('whatsapp')}>
            <span className="share-icon-circle whatsapp">
              <i className="fab fa-whatsapp"></i>
            </span>
            <div className="share-label">WhatsApp</div>
          </div>
          <div className="share-option" onClick={() => shareTo('linkedin')}>
            <span className="share-icon-circle linkedin">
              <i className="fab fa-linkedin"></i>
            </span>
            <div className="share-label">LinkedIn</div>
          </div>
          <div className="share-option" onClick={() => shareTo('messenger')}>
            <span className="share-icon-circle messenger">
              <i className="fab fa-facebook-messenger"></i>
            </span>
            <div className="share-label">Messenger</div>
          </div>
          <div className="share-option" onClick={() => shareTo('snapchat')}>
            <span className="share-icon-circle snapchat-logo">
              <Image
                src="/snap-logo.jpg"
                alt="Snapchat"
                width={24}
                height={24}
                className="social-logo"
              />
            </span>
            <div className="share-label">Snapchat</div>
          </div>
          <div className="share-option" onClick={() => shareTo('email')}>
            <span className="share-icon-circle email">
              <i className="fas fa-envelope"></i>
            </span>
            <div className="share-label">Email</div>
          </div>
        </div>
      </div>
    </div>
  );
}