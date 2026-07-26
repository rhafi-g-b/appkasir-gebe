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
        weekday: 'long',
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

    const maxSold = topMenus.length > 0 ? Math.max(...topMenus.map(m => m.total_sold)) : 1;

    return (
        <PosLayout>
            <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto bg-gray-50/40">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm">
                    <div>
                        <div className="flex items-center gap-2.5 mb-1">
                            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Ringkasan Operasional</h1>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-green-50 text-green-600 border border-green-200/60">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                Toko Buka
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Cabang Singaparna • <span className="text-gray-700 font-semibold">{currentDate}</span></p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
                    <div className="bg-linear-to-br from-gray-900 via-gray-800 to-black p-6 rounded-2xl shadow-xl shadow-gray-900/10 flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-all"></div>
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Pendapatan</span>
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400 backdrop-blur-md">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">Rp {metrics.totalPendapatan.toLocaleString('id-ID')}</div>
                            <div className="text-[11px] text-gray-400 font-medium mt-1">Omzet penjualan hari ini</div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Transaksi Berhasil</span>
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{metrics.totalTransaksi}</span>
                                <span className="text-xs text-gray-500 font-bold uppercase">Struk</span>
                            </div>
                            <div className="text-[11px] text-gray-400 font-medium mt-1">Total pesanan selesai</div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Produk Terjual</span>
                            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{metrics.produkTerjual}</span>
                                <span className="text-xs text-gray-500 font-bold uppercase">Item</span>
                            </div>
                            <div className="text-[11px] text-gray-400 font-medium mt-1">Total menu keluar dapur</div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Rata-rata Pesanan</span>
                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                            </div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Rp {metrics.rataRata.toLocaleString('id-ID')}</div>
                            <div className="text-[11px] text-gray-400 font-medium mt-1">Nilai belanja per struk</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
                    <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col">
                        <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                            <div>
                                <h2 className="text-base font-extrabold text-gray-900 tracking-tight">Proporsi Penjualan Waktu</h2>
                                <p className="text-xs text-gray-500 mt-0.5">Sebaran jam transaksi ramai hari ini</p>
                            </div>
                            <span className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">Real-time</span>
                        </div>
                        
                        <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 py-4">
                            <div className="relative flex items-center justify-center">
                                <div 
                                    className="w-52 h-52 rounded-full shadow-lg border-8 border-white drop-shadow-md flex items-center justify-center"
                                    style={{ background: `conic-gradient(${pieGradient})` }}
                                >
                                    <div className="w-32 h-32 bg-white rounded-full shadow-inner flex flex-col items-center justify-center z-10 p-2 text-center">
                                        <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Transaksi</span>
                                        <span className="text-2xl font-black text-gray-900 mt-0.5">{metrics.totalTransaksi}</span>
                                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md mt-1">100% Selesai</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3.5 w-full sm:w-64">
                                {chartData.map((data, index) => {
                                    const percentage = totalChartValue > 0 ? Math.round((data.value / totalChartValue) * 100) : 0;
                                    return (
                                        <div key={index} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50/80 transition-colors border border-transparent hover:border-gray-100">
                                            <div className="flex items-center gap-3">
                                                <div className="w-3.5 h-3.5 rounded-md shadow-sm shrink-0" style={{ backgroundColor: data.color }}></div>
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800 leading-none">{data.period}</div>
                                                    <div className="text-[11px] font-semibold text-gray-400 mt-1">Rp {data.value.toLocaleString('id-ID')}</div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs font-black text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg inline-block">
                                                    {percentage}%
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                                <div>
                                    <h2 className="text-base font-extrabold text-gray-900 tracking-tight">Menu Terlaris</h2>
                                    <p className="text-xs text-gray-500 mt-0.5">Peringkat produk favorit pelanggan</p>
                                </div>
                                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Top 4</span>
                            </div>

                            <div className="space-y-4">
                                {topMenus.length === 0 ? (
                                    <div className="text-center py-16 flex flex-col items-center justify-center gap-3">
                                        <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                                        </div>
                                        <div className="text-xs font-bold text-gray-400">Belum ada data penjualan hari ini</div>
                                    </div>
                                ) : (
                                    topMenus.map((menu, index) => {
                                        const volumePercent = Math.round((menu.total_sold / maxSold) * 100);
                                        const badgeColors = [
                                            'bg-amber-100 text-amber-800 border-amber-300',
                                            'bg-slate-100 text-slate-700 border-slate-300',
                                            'bg-orange-100 text-orange-800 border-orange-200',
                                            'bg-gray-100 text-gray-600 border-gray-200'
                                        ];

                                        return (
                                            <div key={index} className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-md hover:border-gray-200 transition-all">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center border shadow-2xs ${badgeColors[index] || badgeColors[3]}`}>
                                                            {index + 1}
                                                        </span>
                                                        <div>
                                                            <div className="text-sm font-extrabold text-gray-900 leading-tight">{menu.product_name}</div>
                                                            <div className="text-xs font-semibold text-gray-500 mt-0.5">Rp {menu.price.toLocaleString('id-ID')}</div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-sm font-black text-gray-900">{menu.total_sold}</span>
                                                        <span className="text-[11px] font-bold text-gray-400 ml-1">terjual</span>
                                                    </div>
                                                </div>
                                                <div className="w-full bg-gray-200/70 h-1.5 rounded-full overflow-hidden">
                                                    <div 
                                                        className="bg-gray-900 h-full rounded-full transition-all duration-500" 
                                                        style={{ width: `${volumePercent}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PosLayout>
    );
}