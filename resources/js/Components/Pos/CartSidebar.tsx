import { CartItem } from '@/Pages/Pos/Index';

interface CartSidebarProps {
    cart: CartItem[];
    onUpdateQty: (id: number, amount: number) => void;
    onUpdateNote: (id: number, note: string) => void;
    onRemove: (id: number) => void;
    onCheckout: () => void;
    isMobileOpen: boolean;
    onCloseMobile: () => void;
}

export default function CartSidebar({ cart, onUpdateQty, onUpdateNote, onRemove, onCheckout, isMobileOpen, onCloseMobile }: CartSidebarProps) {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <>
            {isMobileOpen && (
                <div 
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                    onClick={onCloseMobile}
                ></div>
            )}
            
            <div className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out lg:static lg:w-full lg:h-full lg:shadow-none lg:border-l lg:border-gray-100 ${isMobileOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white/90 backdrop-blur-md">
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Pesanan Saat Ini</h2>
                        <p className="text-sm text-gray-500 font-medium mt-1">{cart.length} Item terpilih</p>
                    </div>
                    <button onClick={onCloseMobile} className="lg:hidden p-2 text-gray-400 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            </div>
                            <span className="font-semibold text-gray-500">Keranjang masih kosong</span>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cart.map((item) => (
                                <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 hover:border-blue-200 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div className="pr-4 w-full">
                                            <h4 className="font-bold text-gray-800 leading-tight">{item.name}</h4>
                                            <p className="text-sm font-semibold text-blue-600 mt-1 mb-3">
                                                Rp {item.price.toLocaleString('id-ID')}
                                            </p>
                                            
                                            <div className="flex items-center bg-gray-50 rounded-xl px-3 py-2 border border-gray-100 focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-300 transition-all">
                                                <svg className="w-4 h-4 text-gray-400 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                                <input 
                                                    type="text" 
                                                    placeholder="Catatan opsional..." 
                                                    value={item.note || ''}
                                                    onChange={(e) => onUpdateNote(item.id, e.target.value)}
                                                    className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
                                                />
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => onRemove(item.id)}
                                            className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors shrink-0"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </div>
                                    
                                    <div className="flex justify-between items-center mt-1">
                                        <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 p-1">
                                            <button 
                                                onClick={() => onUpdateQty(item.id, -1)}
                                                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-lg transition-all font-bold"
                                            >
                                                -
                                            </button>
                                            <span className="w-10 text-center font-bold text-gray-900">
                                                {item.qty}
                                            </span>
                                            <button 
                                                onClick={() => onUpdateQty(item.id, 1)}
                                                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-lg transition-all font-bold"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <div className="font-black text-gray-900">
                                            Rp {(item.price * item.qty).toLocaleString('id-ID')}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-6 bg-white border-t border-gray-100 z-10">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-gray-500 font-semibold">Total Pembayaran</span>
                        <span className="text-2xl font-black text-blue-600">Rp {total.toLocaleString('id-ID')}</span>
                    </div>
                    <button 
                        disabled={cart.length === 0}
                        onClick={onCheckout}
                        className="w-full py-4 bg-gray-900 disabled:bg-gray-100 disabled:text-gray-400 text-white rounded-2xl font-bold hover:bg-black hover:shadow-xl hover:shadow-gray-900/20 active:scale-[0.98] transition-all flex justify-center items-center gap-2"
                    >
                        <span>Proses Pembayaran</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </button>
                </div>
            </div>
        </>
    );
}