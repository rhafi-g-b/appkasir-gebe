import { Product } from '@/Pages/Pos/Index';

interface ProductCardProps {
    product: Product;
    onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
    return (
        <div 
            onClick={() => onAdd(product)}
            className="group bg-white p-2.5 lg:p-3 rounded-2xl lg:rounded-3xl shadow-sm hover:shadow-xl hover:shadow-blue-500/10 border border-gray-100 cursor-pointer transform lg:hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col active:scale-95 lg:active:scale-100"
        >
            <div className="h-28 lg:h-36 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl lg:rounded-2xl mb-3 lg:mb-4 relative overflow-hidden flex items-center justify-center">
                <span className="text-gray-400 font-semibold text-xs lg:text-sm group-hover:scale-110 transition-transform duration-500">Gambar Menu</span>
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            </div>
            
            <div className="px-1 lg:px-2 pb-1 lg:pb-2 flex-1 flex flex-col justify-between">
                <h3 className="font-bold text-gray-800 text-sm lg:text-base line-clamp-2 leading-snug">{product.name}</h3>
                <div className="flex justify-between items-end mt-3 lg:mt-4">
                    <p className="text-blue-600 font-black text-sm lg:text-lg">
                        Rp {product.price.toLocaleString('id-ID')}
                    </p>
                    <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transform translate-y-0 lg:translate-y-2 lg:group-hover:translate-y-0 transition-all duration-300">
                        <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
                    </div>
                </div>
            </div>
        </div>
    );
}