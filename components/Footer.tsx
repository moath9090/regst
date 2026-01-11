
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-12 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-blue-700 mb-2">فريق نحن متميزون</h2>
        <p className="text-gray-600 mb-6">نصنع التميز، ونبني المستقبل معاً.</p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
          <a href="mailto:info@wearedistinguished.com" className="text-gray-600 hover:text-blue-600 flex items-center gap-2 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            تواصل معنا عبر البريد
          </a>
          <span className="hidden md:block text-gray-300">|</span>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-200 cursor-pointer">
              <span className="font-bold">f</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-200 cursor-pointer">
              <span className="font-bold">in</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-200 cursor-pointer">
              <span className="font-bold">X</span>
            </div>
          </div>
        </div>

        <p className="text-gray-400 text-sm">
          جميع الحقوق محفوظة &copy; {currentYear} لفريق نحن متميزون
        </p>
      </div>
    </footer>
  );
};

export default Footer;
