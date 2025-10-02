import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { profileData } from "@/data/profile";

export default function Home() {
  return (
    <div className="container">
      <Image
        src="/petvizo-logo.jpg"
        alt="Petvizo Logo"
        width={96}
        height={96}
        className="avatar"
        priority
      />
      <div className="username-with-tick">
        <h1>{profileData.username}</h1>
        <Image
          src="/blue-tick.png"
          alt="Verified"
          width={20}
          height={20}
          className="blue-tick-inline"
        />
      </div>
      <p>{profileData.bio}</p>

      {/* Product Section */}
      <div className="product-section">
        <div className="links">
          {profileData.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="socials">
        <a href="https://instagram.com/petvizo" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="mailto:support@petvizo.com" target="_blank" rel="noopener noreferrer">
          <i className="fas fa-envelope"></i>
        </a>
      </div>

      {/* Copyright Section */}
      <div className="copyright">
        <p>&copy; 2025 Petvizo. All rights reserved.</p>
        <p className="powered-by">Powered by Petvizo Pet Shop</p>
      </div>
    </div>
  );
}
