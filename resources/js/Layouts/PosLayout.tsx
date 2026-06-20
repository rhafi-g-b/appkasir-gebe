import { ReactNode, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function PosLayout({ children }: { children: ReactNode }) {
    const { url } = usePage();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50/50 overflow-hidden font-sans selection:bg-blue-100">
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 w-24 bg-white border-r border-gray-100 flex flex-col items-center py-8 gap-6 transform transition-transform duration-300 ease-out lg:translate-x-0 lg:static shadow-2xl lg:shadow-none ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md border border-gray-200 mb-2 overflow-hidden bg-white flex-shrink-0">
                    <img src="/logo.png" alt="Logo Kasir" className="w-full h-full object-cover" />
                </div>
                
                <nav className="flex flex-col gap-3 w-full px-3">
                    <Link 
                        href="/" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all duration-300 ${url === '/' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-700 hover:scale-105'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                        <span className="text-[10px] font-bold tracking-wide">Ringkasan</span>
                    </Link>

                    <Link 
                        href="/pos" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all duration-300 ${url.startsWith('/pos') ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-700 hover:scale-105'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                        <span className="text-[10px] font-bold tracking-wide">Kasir POS</span>
                    </Link>

                    <Link 
                        href="/menu" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all duration-300 ${url.startsWith('/menu') ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-700 hover:scale-105'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                        <span className="text-[10px] font-bold tracking-wide">Menu</span>
                    </Link>

                    <Link 
                        href="/history" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all duration-300 ${url.startsWith('/history') ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-700 hover:scale-105'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        <span className="text-[10px] font-bold tracking-wide">Riwayat</span>
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                <div className="lg:hidden flex items-center justify-between bg-white/80 backdrop-blur-md p-4 border-b border-gray-100 z-30 sticky top-0">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h8"></path></svg>
                    </button>
                    <span className="font-extrabold text-gray-900 tracking-tight">App Kasir</span>
                    <div className="w-10"></div>
                </div>
                {children}
            </main>
        </div>
    );
}