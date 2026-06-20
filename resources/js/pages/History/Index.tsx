import { useState } from 'react';
import PosLayout from '@/Layouts/PosLayout';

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
    const [transactions] = useState<Transaction[]>(initialTransactions);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedTrx, setSelectedTrx] = useState<Transaction | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const filteredTransactions = transactions.filter(trx => 
        trx.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const openDetail = (trx: Transaction) => {
        setSelectedTrx(trx);
        setIsModalOpen(true);
    };

    return (
        <PosLayout>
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
                            <div key={trx.id} onClick={() => openDetail(trx)} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-3 active:scale-[0.99] transition-transform">
                                <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                                    <div>
                                        <div className="font-bold text-blue-600 text-sm">{trx.id}</div>
                                        <div className="text-xs font-medium text-gray-500 mt-0.5">{trx.date} • {trx.time}</div>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                        trx.status === 'Selesai' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                        {trx.status}
                                    </span>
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
                                        <th className="px-6 py-5 font-bold text-center w-24">Aksi</th>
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
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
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
                                            <td className="px-6 py-4 text-center">
                                                <button onClick={() => openDetail(trx)} className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                                    <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && selectedTrx && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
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
                            
                            <a 
                                href={`/print/${selectedTrx.id}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors shadow-sm active:scale-[0.98]"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                                Cetak Struk
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </PosLayout>
    );
}