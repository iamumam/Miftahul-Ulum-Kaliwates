import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Heart, BookOpen, Users, Award, Clock } from 'lucide-react';
import Pengasuh from '../assets/pengasuh.jpg'
import Hero from '../assets/hero1.png'

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const testimonials = [
    {
      name: 'Mohamad Khotibul Umam',
      text: 'Pondok Pesantren Miftahul Ulum memberikan pendidikan yang seimbang antara ilmu agama dan umum. Saya sangat bersyukur bisa belajar di sini.',
      role: 'Santri Angkatan 2022',
    },
    {
      name: 'Miftakhun Nikmah',
      text: 'Lingkungan belajar yang kondusif dan pembimbing yang sangat perhatian membuat saya berkembang baik secara spiritual maupun intelektual.',
      role: 'Santri Angkatan 2023',
    },
    {
      name: 'Ali Yafi',
      text: 'Nilai-nilai yang diajarkan relevan dengan kondisi masyarakat yang mengalami krisis moral, menekankan akhlak dan tanggung jawab.',
      role: 'Santri Angkatan 2022',
    },
  ];

  const features = [
    {
      icon: <BookOpen className="text-[#064420]" size={40} />,
      title: 'Kurikulum Terintegrasi',
      description: 'Menggabungkan pendidikan agama dan umum secara seimbang',
    },
    {
      icon: <Users className="text-[#064420]" size={40} />,
      title: 'Pembimbing Berpengalaman',
      description: 'Didampingi oleh ustadz dan ustadzah yang kompeten',
    },
    {
      icon: <Award className="text-[#064420]" size={40} />,
      title: 'Alumni Berprestasi',
      description: 'Banyak alumni yang yang berhasil menjadi tokoh besar diluaran sana',
    },
    {
      icon: <Clock className="text-[#064420]" size={40} />,
      title: 'Jadwal Terstruktur',
      description: 'Program harian yang terorganisir dengan baik',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* HERO SECTION (HANYA BAGIAN INI YANG DIUBAH) */}
      <motion.section
        className="relative bg-gradient-to-br from-[#064420] to-[#0a5c2e] text-white pt-32 pb-20 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Gambar di kiri */}
          <motion.div
            className="w-full md:w-1/2 flex justify-center md:justify-start"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={Hero} // taruh gambar di public/pondok.jpg atau ubah path sesuai file-mu
              alt="Pondok Pesantren Miftahul Ulum"
              className="rounded-2xl shadow-2xl w-full max-w-md md:max-w-lg object-cover"
            />
          </motion.div>

          {/* Teks di kanan */}
          <motion.div
            className="w-full md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              {...fadeIn}
            >
              Pondok Pesantren Miftahul Ulum
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-4 text-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              "Menuntut Ilmu adalah Kunci Pembuka Pintu Kebahagiaan"
            </motion.p>
            <motion.p
              className="text-lg md:text-xl mb-8 text-gray-300 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Membentuk generasi Qur'ani yang berilmu, berakhlak mulia, dan berprestasi.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to="/pendaftaran"
                className="inline-block bg-white text-[#064420] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Daftar Sekarang
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION: Keunggulan Kami */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
              Keunggulan Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Fasilitas dan program unggulan yang mendukung perkembangan santri secara optimal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#064420] mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Visi & Misi */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
              Visi & Misi
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <Target className="text-[#064420] mr-3" size={36} />
                <h3 className="text-2xl font-bold text-[#064420]">Visi</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Menjadi lembaga pendidikan Islam terkemuka yang mencetak generasi Qur'ani, berakhlak mulia, berprestasi, dan siap menghadapi tantangan zaman dengan tetap berpegang teguh pada nilai-nilai Islam.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <Heart className="text-[#064420] mr-3" size={36} />
                <h3 className="text-2xl font-bold text-[#064420]">Misi</h3>
              </div>
              <ul className="space-y-3 text-gray-700 text-lg">
                <li className="flex items-start">
                  <span className="text-[#064420] mr-2">•</span>
                  <span>Menyelenggarakan pendidikan Islam yang berkualitas dan komprehensif</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#064420] mr-2">•</span>
                  <span>Membina santri berakhlakul karimah dan bertaqwa kepada Allah SWT</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#064420] mr-2">•</span>
                  <span>Mengembangkan potensi santri secara optimal dalam bidang akademik dan non-akademik</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#064420] mr-2">•</span>
                  <span>Membangun lingkungan belajar yang kondusif dan Islami</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION: Profil Pengasuh */}
      <section className="py-16 px-4 bg-gray-50">
  <div className="max-w-7xl mx-auto">
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
        Profil Pengasuh
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Pemimpin spiritual yang membimbing santri menuju kemuliaan
      </p>
    </motion.div>

    <motion.div
      className="max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3 bg-gradient-to-br from-[#064420] to-[#0a5c2e] p-8 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg">
              <img
                src={Pengasuh} // ubah sesuai path fotomu
                alt="Gus Saiful Rijal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:w-2/3 p-8">
            <h3 className="text-2xl font-bold text-[#064420] mb-2">
              Gus Saiful Rijal
            </h3>
            <p className="text-gray-600 mb-4">
              Pengasuh Pondok Pesantren Miftahul Ulum
            </p>
            <div className="space-y-3 text-gray-700">
              <p>
                Beliau adalah Dosen Sejarah Peradaban Islam di UIN Khas Jember
                yang memiliki pengalaman puluhan tahun dalam dunia pendidikan Islam.
                Selain mengajar, beliau aktif mendidik santri di pondok pesantren dengan
                menanamkan ilmu sekaligus akhlak mulia, serta sering menjadi narasumber 
                dalam berbagai forum kajian Islam di tingkat nasional.
              </p>
              <p>
                Selain itu, beliau juga menjabat sebagai Ketua Alumni IKASUKA Jogja,
                di mana beliau berkontribusi dalam membangun jaringan dan program pengembangan
                bagi para alumni untuk mendukung kemajuan pendidikan dan dakwah Islam di wilayah tersebut.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  </div>
</section>


      {/* SECTION: Testimoni Santri */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
              Testimoni Santri
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dengarkan pengalaman para santri yang telah merasakan pembelajaran di Miftahul Ulum
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-[#064420]">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BOTTOM */}
      <section className="py-16 px-4 bg-gradient-to-br from-[#064420] to-[#0a5c2e] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Bergabunglah Bersama Kami
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Wujudkan impian menjadi generasi Qur'ani yang berilmu dan berakhlak mulia
            </p>
            <Link
              to="/pendaftaran"
              className="inline-block bg-white text-[#064420] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Informasi Pendaftaran
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
