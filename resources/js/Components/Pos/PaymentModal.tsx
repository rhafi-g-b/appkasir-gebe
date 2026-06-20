import { useState, useEffect, FormEvent } from 'react';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    total: number;
    onCheckoutSuccess: (paymentMethod: string) => void;
}

export default function PaymentModal({ isOpen, onClose, total, onCheckoutSuccess }: PaymentModalProps) {
    const [cashReceived, setCashReceived] = useState<string>('');
    const [paymentMethod, setPaymentMethod] = useState<string>('Tunai');
    const [change, setChange] = useState<number>(0);

    useEffect(() => {
        const cash = parseFloat(cashReceived) || 0;
        setChange(cash - total);
    }, [cashReceived, total]);

    if (!isOpen) return null;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (paymentMethod === 'Tunai' && (parseFloat(cashReceived) || 0) < total) {
            alert('Uang tunai yang diterima kurang!');
            return;
        }
        onCheckoutSuccess(paymentMethod);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Proses Pembayaran</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-xl transition-colors bg-gray-50">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex gap-3">
                        {['Tunai', 'QRIS'].map((method) => (
                            <button
                                type="button"
                                key={method}
                                onClick={() => {
                                    setPaymentMethod(method);
                                    if (method === 'QRIS') setCashReceived(total.toString());
                                    else setCashReceived('');
                                }}
                                className={`flex-1 py-3.5 rounded-xl font-bold border transition-all text-sm ${
                                    paymentMethod === method
                                        ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                                        : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                                }`}
                            >
                                {method}
                            </button>
                        ))}
                    </div>

                    <div className="bg-gray-50/50 border border-gray-100 p-4 rounded-xl flex justify-between items-center">
                        <span className="text-sm font-bold text-gray-500">Total Tagihan</span>
                        <span className="text-xl font-black text-blue-600">Rp {total.toLocaleString('id-ID')}</span>
                    </div>

                    {paymentMethod === 'Tunai' && (
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Uang Diterima (Rp)</label>
                            <input
                                type="number"
                                required
                                value={cashReceived}
                                onChange={(e) => setCashReceived(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all shadow-sm text-sm font-bold text-gray-900"
                                placeholder="Masukkan nominal"
                            />
                        </div>
                    )}

                    {paymentMethod === 'Tunai' && (
                        <div className="bg-gray-50/50 border border-gray-100 p-4 rounded-xl flex justify-between items-center">
                            <span className="text-sm font-bold text-gray-500">Kembalian</span>
                            <span className={`text-lg font-black ${change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                Rp {change >= 0 ? change.toLocaleString('id-ID') : '0'}
                            </span>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/30 mt-2 active:scale-[0.98]"
                    >
                        Selesaikan Transaksi
                    </button>
                </form>
            </div>
        </div>
    );
}