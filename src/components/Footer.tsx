import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      toast.success('Thanks for subscribing to our newsletter!');
      setEmail('');
    } else {
      toast.error('Please enter a valid email address');
    }
  };

  return (
    <footer className="bg-footer-pattern text-brand-cream">
      {/* Social & Newsletter */}
      <div className="border-b border-brand-cream/20 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="font-semibold">Connect with Us</span>
            <div className="flex gap-2">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 border border-brand-cream/50 rounded-full hover:bg-brand-cream/10 transition text-sm flex items-center gap-1"
              >
                <span>FB</span>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 border border-brand-cream/50 rounded-full hover:bg-brand-cream/10 transition text-sm flex items-center gap-1"
              >
                <span>IG</span>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 border border-brand-cream/50 rounded-full hover:bg-brand-cream/10 transition text-sm flex items-center gap-1"
              >
                <span>YT</span>
              </a>
              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 border border-brand-cream/50 rounded-full hover:bg-brand-cream/10 transition text-sm flex items-center gap-1"
              >
                <span>X</span>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <form onSubmit={handleSubscribe} className="flex items-center gap-2">
            <span className="font-semibold">Newsletter:</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="px-3 py-1.5 rounded bg-brand-cream/10 border border-brand-cream/30 text-brand-cream placeholder-brand-cream/50 focus:outline-none focus:border-brand-red"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-brand-red hover:bg-brand-red-dark rounded font-medium transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-center font-bold mb-4">Helpful Links</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/products" className="hover:text-brand-red transition">Shop</Link>
            <Link to="/categories" className="hover:text-brand-red transition">Categories</Link>
            <Link to="/series" className="hover:text-brand-red transition">Series</Link>
            <Link to="/articles" className="hover:text-brand-red transition">News</Link>
            <Link to="/about" className="hover:text-brand-red transition">About Us</Link>
            <Link to="/shipping" className="hover:text-brand-red transition">Shipping Info</Link>
            <Link to="/contact" className="hover:text-brand-red transition">Customer Service</Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-brand-cream/20 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>©2023 AnimeZuki Merch Co. All Rights Reserved.</p>
          <p className="text-brand-cream/60 mt-1">
            Vercel-ready port of{' '}
            <a
              href="https://github.com/sceiiya/animazoooki"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand-red"
            >
              sceiiya/animazoooki
            </a>
            {' '}| Designed and Developed by Jayfourth and Sceiiya
          </p>
        </div>
      </div>
    </footer>
  );
}
