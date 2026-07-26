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
        $transactions = Transaction::with('items')
            ->where('status', '!=', 'Pending')
            ->latest()
            ->get()
            ->map(function ($trx) {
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
            $transactionCode = 'TRX-' . date('Ymd') . '-' . rand(1000, 9999);
            $status = $request->payment_method === 'Tunai' ? 'Selesai' : 'Pending';

            $transaction = Transaction::create([
                'transaction_code' => $transactionCode,
                'total_items' => $request->total_items,
                'total_price' => $request->total_price,
                'payment_method' => $request->payment_method,
                'cashier_name' => $request->cashier_name,
                'status' => $status,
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

            $snapToken = null;

            if ($request->payment_method !== 'Tunai') {
                \Midtrans\Config::$serverKey = config('midtrans.server_key');
                \Midtrans\Config::$isProduction = config('midtrans.is_production');
                \Midtrans\Config::$isSanitized = config('midtrans.is_sanitized');
                \Midtrans\Config::$is3ds = config('midtrans.is_3ds');

                $params = [
                    'transaction_details' => [
                        'order_id' => $transactionCode,
                        'gross_amount' => (int) $request->total_price,
                    ],
                    'customer_details' => [
                        'first_name' => 'Pelanggan',
                        'last_name' => $request->cashier_name,
                    ],
                ];

                $snapToken = \Midtrans\Snap::getSnapToken($params);
                $transaction->update(['snap_token' => $snapToken]);
            }

            DB::commit();

            if ($request->wantsJson()) {
                return response()->json([
                    'status' => 'success',
                    'snap_token' => $snapToken,
                    'transaction_code' => $transactionCode
                ]);
            }

            return redirect()->back();
        } catch (\Exception $e) {
            DB::rollBack();
            if ($request->wantsJson()) {
                return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
            }
            return redirect()->back()->withErrors(['error' => 'Transaksi gagal disimpan']);
        }
    }

    public function destroy($id)
    {
        $transaction = Transaction::where('transaction_code', $id)->first();
        
        if ($transaction) {
            $transaction->items()->delete();
            $transaction->delete();
        }

        return redirect()->back();
    }

    public function destroyPending($id)
    {
        $transaction = Transaction::where('transaction_code', $id)->where('status', 'Pending')->first();
        
        if ($transaction) {
            $transaction->items()->delete();
            $transaction->delete();
        }

        return response()->json(['status' => 'deleted']);
    }

    public function callback(Request $request)
    {
        $serverKey = config('midtrans.server_key');
        $hashed = hash("sha512", $request->order_id . $request->status_code . $request->gross_amount . $serverKey);

        if ($hashed == $request->signature_key) {
            $transaction = Transaction::where('transaction_code', $request->order_id)->first();

            if ($transaction) {
                if ($request->transaction_status == 'capture' || $request->transaction_status == 'settlement') {
                    $transaction->update(['status' => 'Selesai']);
                } elseif ($request->transaction_status == 'cancel' || $request->transaction_status == 'deny' || $request->transaction_status == 'expire') {
                    $transaction->update(['status' => 'Batal']);
                }
            }
        }

        return response()->json(['status' => 'OK']);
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