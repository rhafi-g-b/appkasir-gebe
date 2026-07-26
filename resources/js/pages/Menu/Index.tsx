import { useState } from 'react';
import PosLayout from '@/Layouts/PosLayout';
import { useForm } from '@inertiajs/react';
import Toast from '@/Components/Pos/Toast';

export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string | null;
}

interface Props {
    products: Product[];
}

export default function Index({ products }: Props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    
    const [toastMessage, setToastMessage] = useState<string>('');
    const [isToastVisible, setIsToastVisible] = useState<boolean>(false);

    const { data, setData, post, delete: destroy, reset, clearErrors, processing, errors } = useForm({
        name: '',
        price: '',
        category: 'Makanan',
        image: null as File | null,
        _method: 'post'
    });

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const showToast = (message: string) => {
        setToastMessage(message);
        setIsToastVisible(true);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const openAddModal = () => {
        setModalMode('add');
        setEditingId(null);
        setPreviewImage(null);
        reset();
        setData('_method', 'post');
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (product: Product) => {
        setModalMode('edit');
        setEditingId(product.id);
        setPreviewImage(product.image);
        setData({
            name: product.name,
            price: product.price.toString(),
            category: product.category,
            image: null,
            _method: 'put'
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setPreviewImage(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (modalMode === 'add') {
            post('/menu', { 
                forceFormData: true,
                onSuccess: () => {
                    closeModal();
                    showToast('Menu baru berhasil ditambahkan!');
                } 
            });
        } else {
            post(`/menu/${editingId}`, { 
                forceFormData: true,
                onSuccess: () => {
                    closeModal();
                    showToast('Data menu berhasil diperbarui!');
                } 
            });
        }
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (itemToDelete !== null) {
            destroy(`/menu/${itemToDelete}`, {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setItemToDelete(null);
                    showToast('Menu berhasil dihapus dari daftar!');
                }
            });
        }
    };

    const cancelDelete = () => {
        setIsDeleteModalOpen(false);
        setItemToDelete(null);
    };

    return (
        <PosLayout>
            <Toast 
                message={toastMessage} 
                isVisible={isToastVisible} 
                onClose={() => setIsToastVisible(false)} 
            />

            <div className="p-4 lg:p-8 h-full flex flex-col bg-gray-50/30 items-center relative">
                <div className="w-full max-w-7xl flex flex-col h-full overflow-hidden">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Manajemen Menu</h1>
                            <p className="text-sm text-gray-500 mt-1">Kelola daftar produk, harga, dan foto katalog</p>
                        </div>
                        
                        <div className="w-full sm:w-auto flex gap-3">
                            <input 
                                type="text"
                                placeholder="Cari menu atau kategori..."
                                className="flex-1 sm:w-72 px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button 
                                onClick={openAddModal}
                                className="w-11 h-11 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-black transition-all shadow-sm hover:shadow-lg hover:shadow-gray-900/20 active:scale-95 flex items-center justify-center gap-2 shrink-0"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
                                <span className="hidden sm:block">Tambah Menu</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto w-full pr-1 pb-16 lg:pb-0 hide-scrollbar">
                        <div className="md:hidden space-y-3.5">
                            {filteredProducts.map(product => (
                                <div key={product.id} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-3">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-16 h-16 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center">
                                            {product.image ? (
                                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-gray-900 text-sm leading-tight mb-1">{product.name}</div>
                                            <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px] font-bold uppercase tracking-wider mb-1">
                                                {product.category}
                                            </span>
                                            <div className="font-black text-gray-900 text-sm">Rp {product.price.toLocaleString('id-ID')}</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 border-t border-gray-100 pt-3 mt-1">
                                        <button onClick={() => openEditModal(product)} className="flex-1 py-2 bg-white text-gray-700 text-xs font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                            Edit
                                        </button>
                                        <button onClick={() => handleDeleteClick(product.id)} className="flex-1 py-2 bg-white text-red-600 text-xs font-bold rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-200 transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {filteredProducts.length === 0 && (
                                <div className="text-center py-10 text-gray-500 text-sm font-medium">
                                    Menu tidak ditemukan.
                                </div>
                            )}
                        </div>

                        <div className="hidden md:flex bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex-col">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse whitespace-nowrap">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-[11px] uppercase tracking-widest">
                                            <th className="px-6 py-5 font-bold w-20 text-center">Foto</th>
                                            <th className="px-6 py-5 font-bold">Nama Produk</th>
                                            <th className="px-6 py-5 font-bold text-center">Kategori</th>
                                            <th className="px-6 py-5 font-bold text-right">Harga</th>
                                            <th className="px-6 py-5 font-bold text-center w-32">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-sm">
                                        {filteredProducts.map((product) => (
                                            <tr key={product.id} className="hover:bg-blue-50/50 transition-colors group">
                                                <td className="px-6 py-3 text-center">
                                                    <div className="w-12 h-12 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden mx-auto flex items-center justify-center">
                                                        {product.image ? (
                                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-gray-900">{product.name}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gray-100 text-gray-700">
                                                        {product.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-black text-gray-900 text-right text-base">Rp {product.price.toLocaleString('id-ID')}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button onClick={() => openEditModal(product)} className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                                        </button>
                                                        <button onClick={() => handleDeleteClick(product.id)} className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        
                                        {filteredProducts.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-16 text-center text-gray-500 font-medium">
                                                    <div className="flex flex-col items-center justify-center">
                                                        <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                                        <span>Menu tidak ditemukan.</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={closeModal}></div>
                    <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl z-10 overflow-hidden transform transition-all max-h-[90vh] flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
                            <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
                                {modalMode === 'add' ? 'Tambah Menu Baru' : 'Edit Menu'}
                            </h3>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-xl transition-colors bg-gray-50">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-gray-50/30 overflow-y-auto flex-1">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Foto Produk (Opsional)</label>
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 rounded-2xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center relative group">
                                        {previewImage ? (
                                            <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <label className="cursor-pointer px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm inline-block">
                                            Pilih Gambar
                                            <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                        </label>
                                        <p className="text-[11px] text-gray-400 mt-1.5">Format: JPG, PNG, WEBP. Maks 2MB.</p>
                                        {errors.image && <p className="text-red-500 text-xs mt-1 font-bold">{errors.image}</p>}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Nama Produk</label>
                                <input 
                                    type="text" 
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-gray-900 focus:border-gray-900'} focus:ring-2 focus:outline-none transition-all shadow-sm text-sm`}
                                    placeholder="Contoh: Nasi Goreng Spesial"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1.5 font-bold">{errors.name}</p>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Kategori</label>
                                <div className="relative">
                                    <select 
                                        className={`w-full px-4 py-3 appearance-none rounded-xl border ${errors.category ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-gray-900 focus:border-gray-900'} focus:ring-2 focus:outline-none transition-all shadow-sm text-sm bg-white cursor-pointer`}
                                        value={data.category}
                                        onChange={e => setData('category', e.target.value)}
                                    >
                                        <option value="Makanan">Makanan</option>
                                        <option value="Minuman">Minuman</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                                {errors.category && <p className="text-red-500 text-xs mt-1.5 font-bold">{errors.category}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Harga (Rp)</label>
                                <input 
                                    type="number" 
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.price ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-gray-900 focus:border-gray-900'} focus:ring-2 focus:outline-none transition-all shadow-sm text-sm`}
                                    placeholder="Contoh: 15000"
                                    value={data.price}
                                    onChange={e => setData('price', e.target.value)}
                                />
                                {errors.price && <p className="text-red-500 text-xs mt-1.5 font-bold">{errors.price}</p>}
                            </div>

                            <div className="pt-2 flex gap-3">
                                <button type="button" onClick={closeModal} className="flex-1 px-4 py-3.5 bg-white text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm text-sm">Batal</button>
                                <button type="submit" disabled={processing} className="flex-1 px-4 py-3.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors disabled:opacity-50 shadow-sm text-sm active:scale-[0.98]">
                                    {processing ? 'Menyimpan...' : 'Simpan Menu'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-70 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={cancelDelete}></div>
                    <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl z-10 overflow-hidden transform transition-all p-7 text-center">
                        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-2">Hapus Menu?</h3>
                        <p className="text-sm text-gray-500 font-medium mb-7">Tindakan ini tidak bisa dibatalkan. Menu akan dihapus secara permanen dari sistem.</p>
                        <div className="flex gap-3">
                            <button onClick={cancelDelete} className="flex-1 px-4 py-3.5 bg-gray-50 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-colors border border-gray-200 text-sm shadow-sm">
                                Batal
                            </button>
                            <button onClick={confirmDelete} className="flex-1 px-4 py-3.5 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors shadow-sm shadow-red-500/30 text-sm active:scale-[0.98]">
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PosLayout>
    );
}