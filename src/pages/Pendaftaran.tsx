import { motion } from 'framer-motion';
import { CheckCircle, FileText, AlertCircle } from 'lucide-react';

export default function Pendaftaran() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const requirements = [
    'Beragama Islam dan berakhlak baik',
    'Berusia 12-18 tahun untuk tingkat SMP/SMA',
    // 'Sehat jasmani dan rohani',
    'Sanggup mengikuti seluruh peraturan pesantren',
    'Mendapat izin dari orang tua/wali',
    //  
  ];

  const documents = [
    'Fotokopi Kartu Keluarga (1 lembar)',
    'Fotokopi Akta Kelahiran (1 lembar)',
    'Fotokopi Ijazah/SKHUN terakhir (1 lembar)',
    'Pas foto ukuran 3x4 (4 lembar)',
    // 'Surat keterangan sehat dari dokter',
    // 'Surat kelakuan baik dari sekolah sebelumnya',
  ];


  const costs = [
    { item: 'Biaya Pendaftaran', amount: 'Rp 1.000.000' },
    // { item: 'Biaya Gedung (sekali bayar)', amount: 'Rp 3.000.000' },
    { item: 'SPP per Bulan', amount: 'Rp 500.000' },
    // { item: 'Seragam & Perlengkapan', amount: 'Rp 1.500.000' },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-to-br from-[#064420] to-[#0a5c2e] text-white py-20 px-4">
        <motion.div
          className="max-w-7xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Informasi Pendaftaran
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Bergabunglah dengan keluarga besar Pondok Pesantren Miftahul Ulum
          </p>
        </motion.div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div {...fadeIn}>
              <div className="flex items-center mb-6">
                <CheckCircle className="text-[#064420] mr-3" size={36} />
                <h2 className="text-3xl font-bold text-[#064420]">
                  Syarat Pendaftaran
                </h2>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                <ul className="space-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-[#064420] mr-3 mt-1">✓</span>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center mb-6">
                <FileText className="text-[#064420] mr-3" size={36} />
                <h2 className="text-3xl font-bold text-[#064420]">
                  Berkas yang Diperlukan
                </h2>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                <ul className="space-y-3">
                  {documents.map((doc, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-[#064420] mr-3 mt-1">📄</span>
                      <span className="text-gray-700">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-12" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
              Biaya Pendidikan
            </h2>
            <p className="text-gray-600">
              Investasi terbaik untuk masa depan putra-putri Anda
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-50 rounded-lg shadow-lg overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#064420] text-white p-6">
              <h3 className="text-2xl font-bold text-center">
                Rincian Biaya Tahun Ajaran 2025/2026
              </h3>
            </div>
            <div className="p-6">
              {costs.map((cost, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-4 border-b last:border-0"
                >
                  <span className="text-gray-700 font-medium">{cost.item}</span>
                  <span className="text-[#064420] font-bold text-lg">
                    {cost.amount}
                  </span>
                </div>
              ))}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start">
                  <AlertCircle className="text-green-600 mr-3 mt-1 flex-shrink-0" size={20} />
                  <div className="text-sm text-gray-700">
                    <p className="font-semibold mb-1">Catatan:</p>
                    <ul className="space-y-1 ml-4">
                      <li>• Biaya sudah termasuk makan, asrama, dan kegiatan belajar</li>
                      {/* <li>• Tersedia program beasiswa bagi santri berprestasi dan kurang mampu</li>
                      <li>• Diskon 10% untuk pendaftar gelombang 1</li> */}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-br from-[#064420] to-[#0a5c2e] text-white">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Mendaftar?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Segera daftarkan putra-putri Anda dan wujudkan impian menjadi generasi Qur'ani
          </p>
          <a
            href="https://wa.me/6285385594952?text=Assalamu%27alaikum%2C%20saya%20ingin%20bertanya%20tentang%20pendaftaran%20santri%20baru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#064420] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Hubungi Pengurus via WhatsApp
          </a>
          <p className="mt-6 text-gray-300">
            Atau kunjungi langsung kantor kami untuk konsultasi lebih lanjut
          </p>
        </motion.div>
      </section>
    </div>
  );
}
