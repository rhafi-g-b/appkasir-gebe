<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\TransactionItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function index()
    {
        $transactions = Transaction::with('items')->latest()->get()->map(function ($trx) {
            return [
                'id' => $trx->transaction_code,
                'date' => $trx->created_at->timezone('Asia/Jakarta')->format('d M Y'),
                'time' => $trx->created_at->timezone('Asia/Jakarta')->format('H:i'),
                'totalItems' => $trx->total_items,
                'totalPrice' => $trx->total_price,
                'paymentMethod' => $trx->payment_method,
                'status' => $trx->status,
                'cashier' => $trx->cashier_name,
                'items' => $trx->items->map(function ($item) {
                    return [
                        'name' => $item->product_name,
                        'price' => $item->price,
                        'qty' => $item->quantity,
                        'note' => $item->note,
                    ];
                }),
            ];
        });

        return Inertia::render('History/Index', [
            'initialTransactions' => $transactions
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'total_items' => 'required|integer',
            'total_price' => 'required|integer',
            'payment_method' => 'required|string',
            'cashier_name' => 'required|string',
            'items' => 'required|array',
        ]);

        DB::beginTransaction();

        try {
            $transaction = Transaction::create([
                'transaction_code' => 'TRX-' . date('Ymd') . '-' . rand(1000, 9999),
                'total_items' => $request->total_items,
                'total_price' => $request->total_price,
                'payment_method' => $request->payment_method,
                'cashier_name' => $request->cashier_name,
                'status' => 'Selesai',
            ]);

            foreach ($request->items as $item) {
                TransactionItem::create([
                    'transaction_id' => $transaction->id,
                    'product_id' => $item['id'],
                    'product_name' => $item['name'],
                    'price' => $item['price'],
                    'quantity' => $item['qty'],
                    'note' => $item['note'] ?? null,
                ]);
            }

            DB::commit();
            return redirect()->back();
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Transaksi gagal disimpan']);
        }
    }

    public function print($id)
    {
        $transaction = Transaction::with('items')->where('transaction_code', $id)->firstOrFail();

        return Inertia::render('Print/Receipt', [
            'transaction' => [
                'id' => $transaction->transaction_code,
                'date' => $transaction->created_at->timezone('Asia/Jakarta')->format('d M Y'),
                'time' => $transaction->created_at->timezone('Asia/Jakarta')->format('H:i'),
                'totalItems' => $transaction->total_items,
                'totalPrice' => $transaction->total_price,
                'paymentMethod' => $transaction->payment_method,
                'cashier' => $transaction->cashier_name,
                'items' => $transaction->items->map(function ($item) {
                    return [
                        'name' => $item->product_name,
                        'price' => $item->price,
                        'qty' => $item->quantity,
                    ];
                }),
            ]
        ]);
    }
}