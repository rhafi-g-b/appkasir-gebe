<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            ['name' => 'Mie Dok Dok Spesial', 'price' => 15000, 'category' => 'Makanan'],
            ['name' => 'Es Kopi Susu Gula Aren', 'price' => 18000, 'category' => 'Minuman'],
            ['name' => 'Seblak Kerupuk Tulang', 'price' => 12000, 'category' => 'Makanan'],
            ['name' => 'Chicken Katsu Bento', 'price' => 25000, 'category' => 'Makanan'],
            ['name' => 'Ayam Geprek Nasi', 'price' => 20000, 'category' => 'Makanan'],
            ['name' => 'Teh Manis Dingin', 'price' => 5000, 'category' => 'Minuman'],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}