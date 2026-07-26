import { useEffect } from 'react';

interface ItemDetail {
    name: string;
    price: number;
    qty: number;
}

interface Transaction {
    id: string;
    date: string;
    time: string;
    totalItems: number;
    totalPrice: number;
    paymentMethod: string;
    cashier: string;
    items: ItemDetail[];
}

interface Props {
    transaction: Transaction;
}

export default function Receipt({ transaction }: Props) {
    useEffect(() => {
        window.print();
    }, []);

    return (
        <div className="w-[58mm] bg-white text-black font-mono text-[11px] p-2 mx-auto selection:bg-transparent">
            <div className="text-center mb-4">
                <h1 className="font-bold text-sm uppercase tracking-widest">App Kasir</h1>
                <p className="text-[10px] mt-1">Cabang Singaparna</p>
            </div>

            <div className="border-b border-black border-dashed pb-2 mb-2 space-y-0.5">
                <div className="flex justify-between">
                    <span>{transaction.date}</span>
                    <span>{transaction.time}</span>
                </div>
                <div className="flex justify-between">
                    <span>No:</span>
                    <span>{transaction.id}</span>
                </div>
                <div className="flex justify-between">
                    <span>Kasir:</span>
                    <span>{transaction.cashier}</span>
                </div>
            </div>

            <div className="border-b border-black border-dashed pb-2 mb-2 space-y-2">
                {transaction.items.map((item, idx) => (
                    <div key={idx}>
                        <div className="font-bold uppercase wrap-break-words leading-tight mb-0.5">{item.name}</div>
                        <div className="flex justify-between">
                            <span>{item.qty} x {item.price.toLocaleString('id-ID')}</span>
                            <span>{(item.qty * item.price).toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-0.5 mb-4 border-b border-black border-dashed pb-2">
                <div className="flex justify-between font-bold text-[12px]">
                    <span>Total:</span>
                    <span>Rp {transaction.totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                    <span>Metode:</span>
                    <span className="uppercase">{transaction.paymentMethod}</span>
                </div>
            </div>

            <div className="text-center space-y-0.5">
                <p className="font-bold">Terima Kasih!</p>
                <p>Barang yang sudah dibeli</p>
                <p>tidak dapat dikembalikan.</p>
            </div>
        </div>
    );
}