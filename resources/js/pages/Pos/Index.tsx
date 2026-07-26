import { useState, useEffect } from 'react';
import PosLayout from '@/Layouts/PosLayout';
import { useForm } from '@inertiajs/react';
import Toast from '@/Components/Pos/Toast';
import axios from 'axios';

export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string | null;
}

export interface CartItem {
    id: number;
    name: string;
    price: number;
    qty: number;
    image: string | null;
    note?: string;
    [key: string]: any;
}

interface CheckoutForm {
    total_items: number;
    total_price: number;
    payment_method: string;
    cashier_name: string;
    items: CartItem[];
    [key: string]: any;
}

interface Props {
    products: Product[];
}

export default function Index({ products }: Props) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
    const [cashierName, setCashierName] = useState<string>('Kasir 1');
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    
    const [toastMessage, setToastMessage] = useState<string>('');
    const [isToastVisible, setIsToastVisible] = useState<boolean>(false);

    const { data, setData, reset } = useForm<CheckoutForm>({
        total_items: 0,
        total_price: 0,
        payment_method: 'Tunai',
        cashier_name: cashierName,
        items: [],
    });

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
        script.setAttribute('data-client-key', import.meta.env.VITE_MIDTRANS_CLIENT_KEY || '');
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const showToast = (message: string) => {
        setToastMessage(message);
        setIsToastVisible(true);
    };

    const categories = ['Semua', 'Makanan', 'Minuman'];

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const addToCart = (product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...prevCart, { id: product.id, name: product.name, price: product.price, qty: 1, image: product.image }];
        });
        showToast(`${product.name} masuk ke keranjang!`);
    };

    const removeFromCart = (id: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    const updateQty = (id: number, delta: number) => {
        setCart(prevCart =>
            prevCart
                .map(item => (item.id === id ? { ...item, qty: item.qty + delta } : item))
                .filter(item => item.qty > 0)
        );
    };

    const updateNote = (id: number, note: string) => {
        setCart(prevCart =>
            prevCart.map(item => (item.id === id ? { ...item, note } : item))
        );
    };

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const openCheckout = () => {
        if (cart.length === 0) return;
        setData({
            total_items: totalItems,
            total_price: totalPrice,
            payment_method: 'Tunai',
            cashier_name: cashierName,
            items: cart,
        });
        setIsCheckoutModalOpen(true);
    };

    const handleCheckoutSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            const response = await axios.post('/checkout', data);
            setIsProcessing(false);

            if (response.data.status === 'success') {
                setIsCheckoutModalOpen(false);

                if (data.payment_method !== 'Tunai' && response.data.snap_token) {
                    (window as any).snap.pay(response.data.snap_token, {
                        onSuccess: function () {
                            setCart([]);
                            reset();
                            showToast('Pembayaran Transfer Berhasil!');
                        },
                        onPending: function () {
                            setCart([]);
                            reset();
                            showToast('Transaksi Transfer tertunda, menunggu pembayaran.');
                        },
                        onError: function () {
                            axios.delete(`/checkout/${response.data.transaction_code}`);
                            showToast('Pembayaran gagal diproses!');
                        },
                        onClose: function () {
                            axios.delete(`/checkout/${response.data.transaction_code}`);
                            showToast('Pembayaran dibatalkan. Keranjang pesanan tetap tersimpan.');
                        }
                    });
                } else {
                    setCart([]);
                    reset();
                    showToast('Transaksi Tunai berhasil disimpan!');
                }
            }
        } catch (error) {
            setIsProcessing(false);
            showToast('Gagal memproses transaksi ke server!');
        }
    };

    return (
        <PosLayout>
            <Toast 
                message={toastMessage} 
                isVisible={isToastVisible} 
                onClose={() => setIsToastVisible(false)} 
            />

            <div className="flex flex-col lg:flex-row h-full overflow-hidden bg-gray-50/30">
                <div className="flex-1 flex flex-col h-full overflow-hidden p-4 lg:p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Katalog Pesanan</h1>
                            <p className="text-sm text-gray-500 mt-0.5">Pilih menu untuk ditambahkan ke keranjang</p>
                        </div>

                        <div className="w-full sm:w-auto flex gap-2">
                            <input
                                type="text"
                                placeholder="Cari menu..."
                                className="w-full sm:w-64 px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all shadow-sm bg-white"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex gap-2 mb-6 overflow-x-auto pb-1 shrink-0 hide-scrollbar">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shadow-sm ${
                                    selectedCategory === category
                                        ? 'bg-gray-900 text-white shadow-gray-900/10'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1 pb-20 lg:pb-0 hide-scrollbar">
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                            {filteredProducts.map(product => (
                                <div
                                    key={product.id}
                                    onClick={() => addToCart(product)}
                                    className="bg-white rounded-2xl border border-gray-200 p-3.5 shadow-sm hover:shadow-md hover:border-blue-500/30 transition-all cursor-pointer flex flex-col justify-between group active:scale-[0.98]"
                                >
                                    <div>
                                        <div className="w-full aspect-square rounded-xl bg-gray-100 mb-3 overflow-hidden border border-gray-100 flex items-center justify-center relative">
                                            {product.image ? (
                                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                            ) : (
                                                <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            )}
                                            <span className="absolute top-2 right-2 px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[9px] font-extrabold text-gray-700 uppercase tracking-wider shadow-sm">
                                                {product.category}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-gray-900 text-sm leading-tight line-clamp-2 mb-1">{product.name}</h3>
                                    </div>
                                    <div className="pt-2 flex items-center justify-between border-t border-gray-50 mt-2">
                                        <span className="font-black text-gray-900 text-sm">Rp {product.price.toLocaleString('id-ID')}</span>
                                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-16 text-gray-400 text-sm font-medium">
                                Menu tidak ditemukan.
                            </div>
                        )}
                    </div>
                </div>

                <div className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col h-1/3 lg:h-full z-20 shadow-xl lg:shadow-none">
                    <div className="p-4 lg:p-5 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
                        <div className="flex items-center gap-2">
                            <h2 className="font-extrabold text-gray-900 text-base">Keranjang Pesanan</h2>
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 font-black text-xs rounded-full">
                                {totalItems}
                            </span>
                        </div>
                        {cart.length > 0 && (
                            <button 
                                onClick={() => setCart([])}
                                className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
                            >
                                Kosongkan
                            </button>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-gray-50 hide-scrollbar">
                        {cart.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-2 py-12">
                                <svg className="w-12 h-12 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                                <span className="text-xs font-medium">Belum ada pesanan dipilih</span>
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.id} className="pt-3 first:pt-0 flex flex-col gap-2">
                                    <div className="flex justify-between items-start gap-2.5">
                                        <div className="w-11 h-11 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-900 text-sm leading-tight truncate">{item.name}</div>
                                            <div className="text-xs font-black text-gray-500 mt-0.5">Rp {item.price.toLocaleString('id-ID')}</div>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-lg p-1 shrink-0">
                                            <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 bg-white rounded flex items-center justify-center text-gray-600 hover:bg-gray-200 font-bold text-xs shadow-sm">-</button>
                                            <span className="w-5 text-center font-bold text-xs text-gray-900">{item.qty}</span>
                                            <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 bg-white rounded flex items-center justify-center text-gray-600 hover:bg-gray-200 font-bold text-xs shadow-sm">+</button>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder="+ Catatan pesanan..."
                                            value={item.note || ''}
                                            onChange={e => updateNote(item.id, e.target.value)}
                                            className="w-full text-[11px] px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-md focus:bg-white focus:outline-none focus:border-gray-400 text-gray-600"
                                        />
                                        <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 p-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="p-4 lg:p-5 bg-white border-t border-gray-100 space-y-3 shrink-0">
                        <div className="flex justify-between items-center text-sm font-bold text-gray-500">
                            <span>Total Item</span>
                            <span className="text-gray-900">{totalItems} pesanan</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                            <span className="font-extrabold text-gray-900 text-base">Total Tagihan</span>
                            <span className="font-black text-blue-600 text-xl">Rp {totalPrice.toLocaleString('id-ID')}</span>
                        </div>
                        <button
                            disabled={cart.length === 0}
                            onClick={openCheckout}
                            className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-gray-900/10 active:scale-[0.99] flex items-center justify-center gap-2 text-sm"
                        >
                            <span>Proses Pembayaran</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </button>
                    </div>
                </div>
            </div>

            {isCheckoutModalOpen && (
                <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setIsCheckoutModalOpen(false)}></div>
                    <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl z-10 overflow-hidden transform transition-all border border-gray-100">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <h3 className="font-extrabold text-gray-900 text-lg">Konfirmasi Pembayaran</h3>
                            <button onClick={() => setIsCheckoutModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-xl transition-colors bg-white border border-gray-200 shadow-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-5">
                            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex justify-between items-center">
                                <div>
                                    <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">Total Harus Dibayar</div>
                                    <div className="text-2xl font-black text-gray-900 mt-0.5">Rp {totalPrice.toLocaleString('id-ID')}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-medium text-gray-500">Jumlah Item</div>
                                    <div className="text-sm font-bold text-gray-800">{totalItems} pcs</div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Metode Pembayaran</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Tunai', 'Transfer'].map(method => (
                                        <button
                                            type="button"
                                            key={method}
                                            onClick={() => setData('payment_method', method)}
                                            className={`py-3.5 rounded-xl font-bold text-sm border transition-all ${
                                                data.payment_method === method
                                                    ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                                                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                            }`}
                                        >
                                            {method}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Nama Kasir Bertugas</label>
                                <input
                                    type="text"
                                    value={data.cashier_name}
                                    onChange={e => {
                                        setData('cashier_name', e.target.value);
                                        setCashierName(e.target.value);
                                    }}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all"
                                    required
                                />
                            </div>

                            <div className="pt-2 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsCheckoutModalOpen(false)}
                                    className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isProcessing}
                                    className="flex-1 py-3.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 shadow-lg shadow-blue-500/20 active:scale-[0.99]"
                                >
                                    {isProcessing ? 'Memproses...' : 'Selesaikan Transaksi'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </PosLayout>
    );
}