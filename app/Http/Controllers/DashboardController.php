<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\TransactionItem;
use Carbon\Carbon;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        $today = Carbon::today('Asia/Jakarta');

        $transactionsToday = Transaction::whereDate('created_at', $today)
            ->where('status', 'Selesai')
            ->get();

        $totalPendapatan = $transactionsToday->sum('total_price');
        $totalTransaksi = $transactionsToday->count();
        $produkTerjual = $transactionsToday->sum('total_items');
        $rataRata = $totalTransaksi > 0 ? $totalPendapatan / $totalTransaksi : 0;

        $menuTerlaris = TransactionItem::whereHas('transaction', function($q) use ($today) {
            $q->whereDate('created_at', $today)->where('status', 'Selesai');
        })
        ->select('product_name', DB::raw('SUM(quantity) as total_sold'), DB::raw('MAX(price) as price'))
        ->groupBy('product_name')
        ->orderByDesc('total_sold')
        ->take(4)
        ->get();

        $chartData = [
            ['period' => 'Pagi (Buka - 12:00)', 'value' => 0, 'color' => '#60a5fa'],
            ['period' => 'Siang (12:00 - 15:00)', 'value' => 0, 'color' => '#3b82f6'],
            ['period' => 'Sore (15:00 - 18:00)', 'value' => 0, 'color' => '#1d4ed8'],
            ['period' => 'Malam (18:00 - Tutup)', 'value' => 0, 'color' => '#1e3a8a'],
        ];

        foreach ($transactionsToday as $trx) {
            $hour = (int) $trx->created_at->timezone('Asia/Jakarta')->format('H');

            if ($hour < 12) $chartData[0]['value'] += $trx->total_price;
            elseif ($hour < 15) $chartData[1]['value'] += $trx->total_price;
            elseif ($hour < 18) $chartData[2]['value'] += $trx->total_price;
            else $chartData[3]['value'] += $trx->total_price;
        }

        return Inertia::render('Dashboard', [
            'metrics' => [
                'totalPendapatan' => $totalPendapatan,
                'totalTransaksi' => $totalTransaksi,
                'produkTerjual' => $produkTerjual,
                'rataRata' => round($rataRata),
            ],
            'topMenus' => $menuTerlaris,
            'chartData' => $chartData
        ]);
    }
}