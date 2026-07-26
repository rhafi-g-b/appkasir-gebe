<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'transaction_code',
        'total_items',
        'total_price',
        'payment_method',
        'cashier_name',
        'status',
        'snap_token',
    ];

    public function items()
    {
        return $this->hasMany(TransactionItem::class);
    }
}