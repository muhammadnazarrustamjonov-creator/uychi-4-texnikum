import React from 'react';

const App = () => {
  // Texnikumdagi 8 ta asosiy yo'nalish ro'yxati
  const yonalishlar = [
    { 
      title: "Axborot texnologiyalari", 
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80", 
      desc: "Kompyuter savodxonligi, dasturlash va tarmoq administratorligi bo'yicha zamonaviy bilimlar." 
    },
    { 
      title: "Buxgalteriya va moliya", 
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&q=80", 
      desc: "Hisob-kitob, moliya va bank ishlarini mukammal egallashni xohlovchilar uchun." 
    },
    { 
      title: "Tikuvchilik va dizayn", 
      img: "https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?w=500&q=80", 
      desc: "Liboslar dizayni va zamonaviy tikuvchilik sirlarini amaliy o'rganish." 
    },
    { 
      title: "Avtomobillarga xizmat", 
      img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500&q=80", 
      desc: "Avtomobillarni ta'mirlash va ularga texnik xizmat ko'rsatish ustaxonasi." 
    },
    { 
      title: "Oshpazlik san'ati", 
      img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&q=80", 
      desc: "Pazandachilik mahorati va xalqaro oshxona standartlarini o'rganish." 
    },
    { 
      title: "Elektrotexnika", 
      img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=80", 
      desc: "Elektr tizimlari va jihozlarini o'rnatish hamda xizmat ko'rsatish yo'nalishi." 
    },
    { 
      title: "Parrandachilik", 
      img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=500&q=80", 
      desc: "Parrandalarni parvarishlash va inkubatsiya jarayonlari bo'yicha bilimlar." 
    },
    { 
      title: "Payvandlash ishlari", 
      img: "https://images.unsplash.com/photo-1504328332780-fe4d749d63d0?w=500&q=80", 
      desc: "Elektr-yoyli, argon va yarim avtomat payvandlash qurilmalarida ishlash mahorati." 
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* 1. NAVIGATSIYA */}
      <nav className="bg-blue-900 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">4-Texnikum</h1>
          <ul className="flex gap-6 text-sm md:text-base">
            <li className="hover:text-yellow-400 cursor-pointer transition">Bosh sahifa</li>
            <li className="hover:text-yellow-400 cursor-pointer transition">Yo'nalishlar</li>
            <li className="hover:text-yellow-400 cursor-pointer transition">Bog'lanish</li>
          </ul>
        </div>
      </nav>

      {/* 2. QAHRAMON BO'LIMI (HERO) */}
      <header className="bg-blue-700 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 animate-fade-in">
            Namangan viloyati Uychi tumani <br/> 
            <span className="text-yellow-400">4-sonli kasb-hunar texnikumi</span>
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Zamonaviy kasblarni biz bilan egallang! Nazariya va amaliyot uyg'unligi — muvaffaqiyat garovi.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
            Batafsil ma'lumot
          </button>
        </div>
      </header>

      {/* 3. YO'NALISHLAR SETKASI */}
      <section className="container mx-auto py-16 px-4">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-12 relative">
          Bizning yo'nalishlar
          <span className="block w-20 h-1 bg-blue-600 mx-auto mt-2"></span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {yonalishlar.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 group border border-gray-100">
              <div className="relative overflow-hidden h-48">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all"></div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-3 text-blue-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  {item.desc}
                </p>
                <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all">
                  Batafsil
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FOOTER (PASTKI QISM) */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-400">Manzil</h4>
            <p className="text-gray-400">Namangan viloyati, Uychi tumani, <br/> Markaziy ko'cha 4-uy</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-400">Aloqa</h4>
            <p className="text-gray-400">Tel: +998 (69) 482-12-34</p>
            <p className="text-gray-400">Email: info@uychi4-texnikum.uz</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-400">Ish vaqti</h4>
            <p className="text-gray-400">Dushanba - Shanba: 08:00 - 17:00</p>
            <p className="text-gray-400">Yakshanba: Dam olish kuni</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} 4-sonli kasb-hunar texnikumi. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    </div>
  );
};

export default App;