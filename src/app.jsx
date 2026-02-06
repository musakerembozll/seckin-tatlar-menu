import React from 'react';
import { Leaf, Info, ShieldCheck } from 'lucide-react';

const App = () => {
    // Ürün Verileri - Kullanıcı taleplerine göre güncellendi
    const products = [
        {
            id: 1,
            name: 'Antep Fıstıklı Baklava',
            category: 'baklava',
            description: 'Gaziantep\'in birinci sınıf boz fıstıkları ve geleneksel yöntemlerle hazırlanan eşsiz lezzet.',
            ingredients: 'Su, buğday unu, %100 pancar şekeri, mısır nişastası, tereyağı, yumurta, Antep fıstığı, buğday ürünü.',
            note: 'Şerbetimizde %100 pancar şekeri kullanılmaktadır.',
            image: '/images/fistikli-baklava.jpg',
            tags: ['Tereyağlı', 'Pancar Şekeri']
        },
        {
            id: 2,
            name: 'Cevizli Baklava',
            category: 'baklava',
            description: 'Özenle seçilmiş yerli cevizler ve incecik açılmış yufka katmanlarının buluşması.',
            ingredients: 'Su, buğday unu, %100 pancar şekeri, mısır nişastası, tereyağı, yumurta, ceviz, buğday ürünü.',
            note: 'Şerbetimizde %100 pancar şekeri kullanılmaktadır.',
            image: '/images/cevizli-baklava.jpg',
            tags: ['Tereyağlı', 'Pancar Şekeri']
        }
    ];

    return (
        <div className="min-h-screen bg-[#0f0f0f] text-white font-sans pb-12">
            {/* Basit ve Şık Header */}
            <header className="relative h-48 flex items-center justify-center overflow-hidden border-b border-[#c5a059]/30 bg-[#f5f0e1]">
                <div className="relative z-20 text-center px-4">
                    <div className="w-20 h-20 bg-[#0f0f0f]/10 rounded-full border border-[#0f0f0f]/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl font-serif text-[#0f0f0f]">SE</span>
                    </div>
                    <h1 className="text-2xl font-serif font-bold tracking-widest text-[#0f0f0f]">SEÇKİN TATLAR</h1>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#0f0f0f]/60 mt-1">Ürün İçerik Bilgi Sistemi</p>
                </div>
            </header>

            <main className="max-w-xl mx-auto px-4 py-6">

                {/* Kalite ve Doğallık Bilgi Kartı */}
                <div className="bg-[#1a1a1a] border border-[#c5a059]/30 p-4 rounded-xl mb-8 flex items-start gap-4 shadow-lg">
                    <div className="bg-[#c5a059]/10 p-2 rounded-lg">
                        <ShieldCheck className="text-[#c5a059]" size={24} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-[#c5a059] uppercase tracking-wide">Doğallık Sözümüz</h3>
                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                            Tüm tatlılarımızda sadece <strong>tereyağı</strong> ve <strong>%100 pancar şekeri</strong> kullanılmaktadır. Ürünlerimizde glikoz şurubu veya yapay tatlandırıcı bulunmaz.
                        </p>
                    </div>
                </div>

                {/* Ürün Listesi */}
                <div className="space-y-12">
                    {products.map((product) => (
                        <div key={product.id} className="relative group">
                            {/* Ürün Başlığı */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c5a059]/30"></div>
                                <h2 className="text-xl font-serif text-[#f3f3f3] whitespace-nowrap">{product.name}</h2>
                                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c5a059]/30"></div>
                            </div>

                            {/* İçerik Kartı */}
                            <div className="bg-[#161616] rounded-2xl overflow-hidden border border-white/5">
                                <div className="relative h-48">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#161616] to-transparent h-20"></div>
                                </div>

                                <div className="p-5">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Info size={16} className="text-[#c5a059]" />
                                        <span className="text-xs font-bold uppercase text-[#c5a059] tracking-widest">İçindekiler</span>
                                    </div>

                                    <div className="bg-black/40 rounded-xl p-4 border border-white/5 mb-4">
                                        <p className="text-sm text-gray-300 leading-relaxed italic">
                                            {product.ingredients}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between text-[11px]">
                                        <div className="flex gap-2">
                                            {product.tags.map(tag => (
                                                <span key={tag} className="text-gray-500 border border-gray-800 px-2 py-0.5 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <span className="text-[#c5a059] font-medium italic">{product.note}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bilgilendirme Notu */}
                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                        <Leaf size={14} className="text-green-500" />
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest">Sağlıklı ve Doğal İçerik</span>
                    </div>
                </div>
            </main>

            <footer className="mt-8 pb-8 text-center px-4">
                <p className="text-gray-700 text-[10px] uppercase tracking-[0.2em]">
                    SEÇKİN TATLAR - Bilgilendirme Sayfasıdır
                </p>
            </footer>
        </div>
    );
};

export default App;