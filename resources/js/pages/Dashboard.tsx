import PosLayout from '@/Layouts/PosLayout';

interface TopMenu {
    product_name: string;
    total_sold: number;
    price: number;
}

interface Metrics {
    totalPendapatan: number;
    totalTransaksi: number;
    produkTerjual: number;
    rataRata: number;
}

interface ChartData {
    period: string;
    value: number;
    color: string;
}

interface Props {
    metrics: Metrics;
    topMenus: TopMenu[];
    chartData: ChartData[];
}

export default function Dashboard({ metrics, topMenus, chartData }: Props) {
    const currentDate = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const totalChartValue = chartData.reduce((acc, curr) => acc + curr.value, 0);
    let currentPercentage = 0;
    
    const pieGradient = totalChartValue === 0 
        ? '#f3f4f6 0% 100%' 
        : chartData.map(data => {
            const percentage = (data.value / totalChartValue) * 100;
            const stop = `${data.color} ${currentPercentage}% ${currentPercentage + percentage}%`;
            currentPercentage += percentage;
            return stop;
        }).join(', ');

    return (
        <PosLayout>
            <div className="p-6 lg:p-8 h-full overflow-y-auto bg-gray-50/30">
                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Ringkasan Operasional</h1>
                    <p className="text-sm text-gray-500 mt-1">Cabang Singaparna • {currentDate}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between min-h-[110px]">
                        <span className="text-sm font-semibold text-gray-500">Total Pendapatan</span>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-gray-900">Rp {metrics.totalPendapatan.toLocaleString('id-ID')}</span>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between min-h-[110px]">
                        <span className="text-sm font-semibold text-gray-500">Transaksi Berhasil</span>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-gray-900">{metrics.totalTransaksi}</span>
                            <span className="text-sm text-gray-500 font-medium">struk</span>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between min-h-[110px]">
                        <span className="text-sm font-semibold text-gray-500">Produk Terjual</span>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-gray-900">{metrics.produkTerjual}</span>
                            <span className="text-sm text-gray-500 font-medium">item</span>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between min-h-[110px]">
                        <span className="text-sm font-semibold text-gray-500">Rata-rata Pesanan</span>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-gray-900">Rp {metrics.rataRata.toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col">
                        <h2 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Proporsi Penjualan Waktu (Hari Ini)</h2>
                        
                        <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-10 mt-2">
                            <div 
                                className="w-48 h-48 rounded-full shadow-inner border-[6px] border-white drop-shadow-md flex-shrink-0"
                                style={{ background: `conic-gradient(${pieGradient})` }}
                            ></div>

                            <div className="flex flex-col gap-4 w-full sm:w-auto">
                                {chartData.map((data, index) => (
                                    <div key={index} className="flex items-center justify-between gap-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3.5 h-3.5 rounded-sm shadow-sm" style={{ backgroundColor: data.color }}></div>
                                            <span className="text-sm font-bold text-gray-700">{data.period}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-black text-gray-900">
                                                {totalChartValue > 0 ? Math.round((data.value / totalChartValue) * 100) : 0}%
                                            </div>
                                            <div className="text-[10px] font-bold text-gray-400">Rp {data.value.toLocaleString('id-ID')}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-sm font-bold text-gray-900 mb-5 uppercase tracking-wider">Menu Terlaris</h2>
                        <div className="space-y-5">
                            {topMenus.length === 0 ? (
                                <div className="text-center text-gray-500 py-10 text-sm">Belum ada data penjualan hari ini.</div>
                            ) : (
                                topMenus.map((menu, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <span className="text-xs font-bold text-gray-400 w-3">{index + 1}</span>
                                            <div>
                                                <div className="text-sm font-bold text-gray-800">{menu.product_name}</div>
                                                <div className="text-xs font-medium text-gray-500 mt-0.5">Rp {menu.price.toLocaleString('id-ID')}</div>
                                            </div>
                                        </div>
                                        <span className="text-sm font-bold text-gray-900">{menu.total_sold}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PosLayout>
    );
}