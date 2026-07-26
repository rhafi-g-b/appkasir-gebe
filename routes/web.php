<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\DashboardController;

Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
Route::get('/pos', [ProductController::class, 'index'])->name('pos');
Route::get('/history', [TransactionController::class, 'index'])->name('history');
Route::delete('/history/{id}', [TransactionController::class, 'destroy'])->name('history.destroy');

Route::get('/menu', [ProductController::class, 'manage'])->name('menu.index');
Route::post('/menu', [ProductController::class, 'store'])->name('menu.store');
Route::put('/menu/{product}', [ProductController::class, 'update'])->name('menu.update');
Route::delete('/menu/{product}', [ProductController::class, 'destroy'])->name('menu.destroy');

Route::post('/checkout', [TransactionController::class, 'store'])->name('checkout');
Route::delete('/checkout/{id}', [TransactionController::class, 'destroyPending'])->name('checkout.destroy');
Route::post('/midtrans/callback', [TransactionController::class, 'callback'])->name('midtrans.callback');
Route::get('/print/{id}', [TransactionController::class, 'print'])->name('print');