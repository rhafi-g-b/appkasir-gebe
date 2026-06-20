<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::all();

        return Inertia::render('Pos/Index', [
            'initialProducts' => $products
        ]);
    }

    public function manage()
    {
        return Inertia::render('Menu/Index', [
            'products' => Product::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|integer|min:0',
            'category' => 'required|string|max:255',
        ]);

        Product::create($request->all());

        return redirect()->back();
    }

    public function update(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|integer|min:0',
            'category' => 'required|string|max:255',
        ]);

        $product->update($request->all());

        return redirect()->back();
    }

    public function destroy(Product $product)
    {
        $product->delete();

        if (Product::count() === 0) {
            DB::statement('DELETE FROM sqlite_sequence WHERE name="products"');
        }

        return redirect()->back();
    }
}