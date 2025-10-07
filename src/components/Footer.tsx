import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#064420] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Pondok Pesantren Miftahul Ulum Kaliwates</h3>
            <p className="text-gray-300">
              Lembaga pendidikan Islam yang mengintegrasikan ilmu agama dan pengetahuan umum untuk membentuk generasi berakhlak mulia.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Kontak</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Jl. Imam Bonjol No. 48 Kaliwates, Jember, Jawa Timur 68131
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} className="flex-shrink-0" />
                <a href="ppmu.kaliwates@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  ppmu.kaliwates@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} className="flex-shrink-0" />
                <a href="https://wa.me/6285385594952" className="text-gray-300 hover:text-white transition-colors">
                  +62 853-8559-4952
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Jam Operasional</h3>
            <div className="text-gray-300 space-y-2">
              <p>Senin - Kamis: 07:00 - 16:00</p>
              <p>Jumat: 07:00 - 11:30</p>
              <p>Sabtu: 07:00 - 14:00</p>
              <p>Minggu: Libur</p>
            </div>
          </div>
        </div>

        <div className="border-t border-green-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} Pondok Pesantren Miftahul Ulum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
