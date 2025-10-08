'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import SharePopup from './SharePopup';
interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [showSharePopup, setShowSharePopup] = useState(false);

  const openSharePopup = () => {
    setShowSharePopup(true);
    document.body.style.overflow = 'hidden';
  };

  const closeSharePopup = () => {
    setShowSharePopup(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <div className="product-link-row">
        <div className="link-btn link-btn-with-dots">
          <a 
            href={product.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 flex-1 text-decoration-none text-inherit no-underline pr-3"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={72}
              height={72}
              className="w-18 h-18 object-cover rounded-lg flex-shrink-0"
              style={{ width: '72px', height: '72px' }}
            />
            <span className="text-left leading-tight overflow-hidden">{product.name}</span>
          </a>
          <button 
            className="dots-btn"
            onClick={openSharePopup}
            type="button"
          >
            <span className="dots-icon">&#8942;</span>
          </button>
        </div>
      </div>
      
      <SharePopup 
        product={product}
        isOpen={showSharePopup}
        onClose={closeSharePopup}
      />
    </>
  );
}