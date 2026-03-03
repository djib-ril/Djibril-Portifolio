import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-8 px-6 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-400 flex items-center justify-center gap-2">
          Built with <Heart className="w-4 h-4 text-green-500 fill-green-500" /> by Djibril Mugisha
        </p>
        <p className="text-gray-500 text-sm mt-2">© 2025 All rights reserved</p>
      </div>
    </footer>
  );
}
