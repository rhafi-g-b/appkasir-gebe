import { useState, useEffect } from 'react';
import PosLayout from '@/Layouts/PosLayout';
import { router } from '@inertiajs/react';
import Toast from '@/Components/Pos/Toast';

interface ItemDetail {
    name: string;
    price: number;
    qty: number;
    note: string | null;
}

interface Transaction {
    id: string;
    date: string;
    time: string;
    totalItems: number;
    totalPrice: number;
    paymentMethod: string;
    status: string;
    cashier: string;
    items: ItemDetail[];
}

interface Props {
    initialTransactions: Transaction[];
}

export default function Index({ initialTransactions }: Props) {
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedTrx, setSelectedTrx] = useState<Transaction | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [trxToDelete, setTrxToDelete] = useState<string | null>(null);
    
    const [toastMessage, setToastMessage] = useState<string>('');
    const [isToastVisible, setIsToastVisible] = useState<boolean>(false);

    useEffect(() => {
        setTransactions(initialTransactions);
    }, [initialTransactions]);

    const filteredTransactions = transactions.filter(trx => 
        trx.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const showToast = (message: string) => {
        setToastMessage(message);
        setIsToastVisible(true);
    };

    const openDetail = (trx: Transaction) => {
        setSelectedTrx(trx);
        setIsModalOpen(true);
    };

    const handleDeleteClick = (id: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setTrxToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (trxToDelete) {
            router.delete(`/history/${trxToDelete}`, {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setTrxToDelete(null);
                    showToast('Riwayat transaksi berhasil dihapus!');
                }
            });
        }
    };

    const cancelDelete = () => {
        setIsDeleteModalOpen(false);
        setTrxToDelete(null);
    };

    return (
        <PosLayout>
            <Toast 
                message={toastMessage} 
                isVisible={isToastVisible} 
                onClose={() => setIsToastVisible(false)} 
            />

            <div className="p-4 lg:p-8 h-full flex flex-col bg-gray-50/30 items-center">
                <div className="w-full max-w-7xl flex flex-col h-full">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Riwayat Penjualan</h1>
                            <p className="text-sm text-gray-500 mt-1">Cabang Singaparna • Laporan Real-time</p>
                        </div>
                        
                        <div className="w-full sm:w-auto flex gap-3">
                            <input 
                                type="text"
                                placeholder="Cari ID Transaksi..."
                                className="w-full sm:w-72 px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="px-5 py-2.5 bg-white border border-gray-200 text-sm font-bold text-gray-700 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm hidden sm:block">
                                Filter
                            </button>
                        </div>
                    </div>

                    <div className="md:hidden space-y-3 pb-24">
                        {filteredTransactions.map(trx => (
                            <div key={trx.id} onClick={() => openDetail(trx)} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-3 active:scale-[0.99] transition-transform relative">
                                <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                                    <div>
                                        <div className="font-bold text-blue-600 text-sm">{trx.id}</div>
                                        <div className="text-xs font-medium text-gray-500 mt-0.5">{trx.date} • {trx.time}</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                            trx.status === 'Selesai' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                        }`}>
                                            {trx.status}
                                        </span>
                                        <button onClick={(e) => handleDeleteClick(trx.id, e)} className="p-1 text-gray-400 hover:text-red-600 rounded">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </div>
                                </div>
                                
                                <div className="flex justify-between items-center">
                                    <div className="text-sm font-medium text-gray-600">{trx.totalItems} Produk</div>
                                    <div className="font-bold text-gray-900">Rp {trx.totalPrice.toLocaleString('id-ID')}</div>
                                </div>
                                
                                <div className="flex justify-between items-center pt-1">
                                    <span className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                        {trx.cashier}
                                    </span>
                                    <span className="text-xs font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded-md">
                                        {trx.paymentMethod}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {filteredTransactions.length === 0 && (
                            <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center flex flex-col items-center justify-center gap-3 shadow-sm my-6">
                                <div className="w-16 h-16 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-800">Belum Ada Riwayat Transaksi</div>
                                    <div className="text-xs text-gray-400 mt-1 font-medium">Transaksi penjualan yang sukses akan muncul di halaman ini.</div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="hidden md:flex bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex-col">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse whitespace-nowrap">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-[11px] uppercase tracking-widest">
                                        <th className="px-6 py-5 font-bold w-40">ID Transaksi</th>
                                        <th className="px-6 py-5 font-bold">Tanggal & Waktu</th>
                                        <th className="px-6 py-5 font-bold">Kasir</th>
                                        <th className="px-6 py-5 font-bold text-center">Total Item</th>
                                        <th className="px-6 py-5 font-bold text-right">Total Harga</th>
                                        <th className="px-6 py-5 font-bold text-center">Metode</th>
                                        <th className="px-6 py-5 font-bold text-center">Status</th>
                                        <th className="px-6 py-5 font-bold text-center w-28">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm">
                                    {filteredTransactions.map((trx) => (
                                        <tr key={trx.id} className="hover:bg-blue-50/50 transition-colors group">
                                            <td className="px-6 py-4 font-bold text-blue-600">{trx.id}</td>
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900">{trx.date}</div>
                                                <div className="text-xs font-medium text-gray-500 mt-0.5">{trx.time}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                                        {trx.cashier.charAt(0)}
                                                    </div>
                                                    <span className="font-semibold text-gray-700">{trx.cashier}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center font-semibold text-gray-600">{trx.totalItems}</td>
                                            <td className="px-6 py-4 font-black text-gray-900 text-right text-base">Rp {trx.totalPrice.toLocaleString('id-ID')}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-gray-200 text-gray-700 shadow-sm">
                                                    {trx.paymentMethod}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                                                    trx.status === 'Selesai' ? 'bg-green-50 border border-green-100 text-green-600' : 'bg-red-50 border border-red-100 text-red-600'
                                                }`}>
                                                    {trx.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => openDetail(trx)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                                    </button>
                                                    <button onClick={() => handleDeleteClick(trx.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredTransactions.length === 0 && (
                                        <tr>
                                            <td colSpan={8} className="px-6 py-20 text-center">
                                                <div className="flex flex-col items-center justify-center gap-3">
                                                    <div className="w-16 h-16 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300">
                                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-800">Belum Ada Riwayat Transaksi</div>
                                                        <div className="text-xs text-gray-400 mt-1 font-medium">Transaksi penjualan yang sukses atau hasil filter akan muncul di sini.</div>
                                                    </div>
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

            {isModalOpen && selectedTrx && (
                <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl z-10 overflow-hidden transform transition-all border border-gray-100 flex flex-col max-h-[85vh]">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <div>
                                <h3 className="font-extrabold text-gray-900 text-base">{selectedTrx.id}</h3>
                                <p className="text-xs text-gray-500 font-medium mt-0.5">{selectedTrx.date} • {selectedTrx.time}</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-xl transition-colors bg-white border border-gray-200 shadow-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        
                        <div className="p-5 flex-1 overflow-y-auto space-y-4">
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Rincian Pembelian</div>
                            <div className="space-y-3.5">
                                {selectedTrx.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-start text-sm">
                                        <div className="pr-4">
                                            <div className="font-bold text-gray-800 leading-tight">{item.name}</div>
                                            <div className="text-xs text-gray-400 font-medium mt-0.5">{item.qty} x Rp {item.price.toLocaleString('id-ID')}</div>
                                            {item.note && (
                                                <div className="text-xs text-blue-600 bg-blue-50/70 border border-blue-100/50 px-2 py-1 rounded-md mt-1.5 font-medium inline-block">
                                                    “{item.note}”
                                                </div>
                                            )}
                                        </div>
                                        <span className="font-bold text-gray-900 text-right whitespace-nowrap">Rp {(item.qty * item.price).toLocaleString('id-ID')}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-5 bg-gray-50 border-t border-gray-100 space-y-3">
                            <div className="flex justify-between text-xs font-semibold text-gray-500">
                                <span>Metode Pembayaran</span>
                                <span className="text-gray-800 font-bold bg-white border border-gray-200 px-2 py-0.5 rounded-md shadow-sm">{selectedTrx.paymentMethod}</span>
                            </div>
                            <div className="flex justify-between text-xs font-semibold text-gray-500">
                                <span>Kasir Penanggung Jawab</span>
                                <span className="text-gray-800 font-bold">{selectedTrx.cashier}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-gray-200/60 mb-4">
                                <span className="text-sm font-bold text-gray-900">Total Pembayaran</span>
                                <span className="text-xl font-black text-blue-600">Rp {selectedTrx.totalPrice.toLocaleString('id-ID')}</span>
                            </div>
                            
                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        handleDeleteClick(selectedTrx.id);
                                    }}
                                    className="px-4 py-3 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold hover:bg-red-100 transition-colors shadow-sm active:scale-[0.98] text-sm flex items-center justify-center gap-1.5"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    Hapus
                                </button>
                                <a 
                                    href={`/print/${selectedTrx.id}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors shadow-sm active:scale-[0.98] text-sm"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                                    Cetak Struk
                                </a>
                            </div>
                        </div>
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
                        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-2">Hapus Transaksi?</h3>
                        <p className="text-sm text-gray-500 font-medium mb-7">Tindakan ini tidak bisa dibatalkan. Riwayat pesanan akan dihapus secara permanen dari laporan keuangan.</p>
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