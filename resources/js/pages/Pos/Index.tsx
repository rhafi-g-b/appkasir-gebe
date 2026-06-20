import { useState } from 'react';
import PosLayout from '@/Layouts/PosLayout';
import CartSidebar from '@/Components/Pos/CartSidebar';
import ProductCard from '@/Components/Pos/ProductCard';
import PaymentModal from '@/Components/Pos/PaymentModal';
import Toast from '@/Components/Pos/Toast';
import { router } from '@inertiajs/react';

export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

export interface CartItem extends Product {
    qty: number;
    note?: string;
}

interface Props {
    initialProducts: Product[];
}

export default function Index({ initialProducts }: Props) {
    const [products] = useState<Product[]>(initialProducts);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [activeCategory, setActiveCategory] = useState<string>('Semua');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isMobileCartOpen, setIsMobileCartOpen] = useState<boolean>(false);
    
    const [toastMessage, setToastMessage] = useState<string>('');
    const [isToastVisible, setIsToastVisible] = useState<boolean>(false);

    const categories = ['Semua', 'Makanan', 'Minuman'];

    const filteredProducts = products.filter(product => {
        const matchesCategory = activeCategory === 'Semua' || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const showToast = (message: string) => {
        setToastMessage(message);
        setIsToastVisible(true);
    };

    const addToCart = (product: Product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...prevCart, { ...product, qty: 1, note: '' }];
        });
        showToast(`${product.name} ditambahkan!`);
    };

    const updateQty = (id: number, amount: number) => {
        setCart((prevCart) => {
            return prevCart
                .map((item) => {
                    if (item.id === id) {
                        return { ...item, qty: item.qty + amount };
                    }
                    return item;
                })
                .filter((item) => item.qty > 0);
        });
    };

    const updateNote = (id: number, note: string) => {
        setCart((prevCart) => 
            prevCart.map((item) => (item.id === id ? { ...item, note } : item))
        );
    };

    const removeItem = (id: number) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
        showToast('Item dihapus dari pesanan');
    };

    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    const handleCheckoutSuccess = (paymentMethod: string) => {
        router.post('/checkout', {
            total_items: totalItems,
            total_price: cartTotal,
            payment_method: paymentMethod,
            cashier_name: 'Rhafi Gunawan Bijaksana',
            items: cart
        }, {
            onSuccess: () => {
                setCart([]);
                setIsModalOpen(false);
                showToast('Transaksi berhasil disimpan!');
            }
        });
    };

    return (
        <PosLayout>
            <Toast 
                message={toastMessage} 
                isVisible={isToastVisible} 
                onClose={() => setIsToastVisible(false)} 
            />

            <div className="flex h-full w-full relative bg-gray-50/30">
                <div className="flex-1 flex flex-col h-full lg:w-8/12 w-full">
                    <div className="p-4 lg:p-8 flex flex-col h-full">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <div>
                                <h1 className="text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight">Katalog Menu</h1>
                                <p className="text-sm lg:text-base text-gray-500 font-medium mt-1">Pilih menu untuk ditambahkan ke pesanan</p>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                                <input 
                                    type="text"
                                    placeholder="Cari menu..."
                                    className="w-full sm:w-56 px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all shadow-sm text-sm"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <div className="flex gap-2 bg-white border border-gray-200 p-1.5 rounded-xl w-full sm:w-auto overflow-x-auto hide-scrollbar shadow-sm">
                                    {categories.map(category => (
                                        <button
                                            key={category}
                                            onClick={() => setActiveCategory(category)}
                                            className={`px-4 lg:px-5 py-2 rounded-lg font-bold transition-all whitespace-nowrap text-sm ${
                                                activeCategory === category 
                                                    ? 'bg-gray-100 text-blue-600' 
                                                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                            }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto pb-24 lg:pb-0 pr-1 lg:pr-2">
                            {filteredProducts.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                                    <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                    <span className="font-semibold text-lg">Menu tidak ditemukan</span>
                                    <span className="text-sm mt-1">Coba kata kunci atau kategori lain</span>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-6">
                                    {filteredProducts.map((product) => (
                                        <ProductCard 
                                            key={product.id} 
                                            product={product} 
                                            onAdd={addToCart} 
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="hidden lg:block lg:w-4/12 h-full z-10">
                    <CartSidebar 
                        cart={cart} 
                        onUpdateQty={updateQty}
                        onUpdateNote={updateNote}
                        onRemove={removeItem} 
                        onCheckout={() => setIsModalOpen(true)}
                        isMobileOpen={true}
                        onCloseMobile={() => {}}
                    />
                </div>
            </div>

            {totalItems > 0 && (
                <div className="lg:hidden fixed bottom-6 left-4 right-4 z-30">
                    <button 
                        onClick={() => setIsMobileCartOpen(true)}
                        className="w-full bg-gray-900 text-white rounded-2xl p-4 shadow-2xl flex justify-between items-center font-bold active:scale-95 transition-transform"
                    >
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center text-sm">
                                {totalItems}
                            </div>
                            <span>Lihat Pesanan</span>
                        </div>
                        <span className="text-lg">Rp {cartTotal.toLocaleString('id-ID')}</span>
                    </button>
                </div>
            )}

            <div className="lg:hidden">
                <CartSidebar 
                    cart={cart} 
                    onUpdateQty={updateQty}
                    onUpdateNote={updateNote}
                    onRemove={removeItem} 
                    onCheckout={() => {
                        setIsMobileCartOpen(false);
                        setIsModalOpen(true);
                    }}
                    isMobileOpen={isMobileCartOpen}
                    onCloseMobile={() => setIsMobileCartOpen(false)}
                />
            </div>

            <PaymentModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                total={cartTotal}
                onCheckoutSuccess={handleCheckoutSuccess}
            />
        </PosLayout>
    );
}