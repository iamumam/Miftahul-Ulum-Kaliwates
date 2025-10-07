import { motion } from 'framer-motion';
import { History, BookOpen, Users, Sparkles } from 'lucide-react';

export default function About() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const values = [
    {
      icon: <BookOpen className="text-[#064420]" size={48} />,
      title: 'Ilmu',
      description: 'Mengedepankan pembelajaran Al-Qur\'an, hadits, dan ilmu-ilmu keislaman yang mendalam serta pengetahuan umum yang relevan.',
    },
    {
      icon: <Users className="text-[#064420]" size={48} />,
      title: 'Ukhuwah',
      description: 'Membangun persaudaraan yang kuat sesama santri dalam suasana penuh kasih sayang dan saling menghormati.',
    },
    {
      icon: <Sparkles className="text-[#064420]" size={48} />,
      title: 'Akhlak',
      description: 'Menanamkan akhlakul karimah dalam setiap aspek kehidupan santri, baik dalam ibadah maupun muamalah.',
    },
  ];

  const activities = [
    {
      title: 'Tahfidz Al-Qur\'an',
      description: 'Program menghafal Al-Qur\'an dengan metode yang sistematis dan bimbingan intensif dari para ustadz berpengalaman.',
    },
    {
      title: 'Kajian Kitab Kuning',
      description: 'Pembelajaran kitab-kitab klasik Islam (kitab kuning) untuk memahami warisan ulama salaf dengan mendalam.',
    },
    {
      title: 'Pendidikan Formal',
      description: 'Menyelenggarakan pendidikan formal setara SD dan SMP dengan kurikulum yang terintegrasi.',
    },
    // {
    //   title: 'Ekstrakurikuler',
    //   description: 'Berbagai kegiatan pengembangan bakat seperti kaligrafi, hadroh, pidato bahasa Arab & Inggris, dan olahraga.',
    // },
    // {
    //   title: 'Bahasa Arab & Inggris',
    //   description: 'Program percakapan harian menggunakan bahasa Arab dan Inggris untuk meningkatkan kemampuan komunikasi global.',
    // },
    // {
    //   title: 'Kegiatan Sosial',
    //   description: 'Mengajarkan kepedulian sosial melalui berbagai kegiatan bakti sosial dan pengabdian kepada masyarakat.',
    // },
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Tentang Kami</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Mengenal lebih dekat Pondok Pesantren Miftahul Ulum
          </p>
        </motion.div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <div className="flex items-center mb-6">
                <History className="text-[#064420] mr-3" size={40} />
                <h2 className="text-3xl font-bold text-[#064420]">Sejarah</h2>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Pondok Pesantren Miftahul Ulum didirikan pada tahun 1987 oleh KH. Tsufyan Tsauri dengan visi mulia untuk mencetak generasi Qur'ani yang berilmu dan berakhlak.
                </p>
                <p>
                  Berawal dari sebuah musholla sederhana dengan 15 santri pertama, kini Miftahul Ulum telah berkembang menjadi lembaga pendidikan Islam terpercaya dengan ribuan alumni dari berbagai daerah di Indonesia.
                </p>
                <p>
                  Dengan pengalaman lebih dari 38 tahun, pesantren ini telah melahirkan ribuan alumni yang tersebar di berbagai bidang, dari dai, guru, dosen, hingga profesional di berbagai sektor, yang semuanya tetap berpegang teguh pada nilai-nilai Islam.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="bg-gray-100 p-8 rounded-lg shadow-lg"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-[#064420] mb-6">Fakta & Angka</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-[#064420] pl-4">
                  <p className="text-3xl font-bold text-[#064420]">1987</p>
                  <p className="text-gray-600">Tahun Berdiri</p>
                </div>
                <div className="border-l-4 border-[#064420] pl-4">
                  <p className="text-3xl font-bold text-[#064420]">50+</p>
                  <p className="text-gray-600">Santri Aktif</p>
                </div>
                <div className="border-l-4 border-[#064420] pl-4">
                  <p className="text-3xl font-bold text-[#064420]">5000+</p>
                  <p className="text-gray-600">Alumni</p>
                </div>
                <div className="border-l-4 border-[#064420] pl-4">
                  <p className="text-3xl font-bold text-[#064420]">5+</p>
                  <p className="text-gray-600">Tenaga Pendidik</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tiga pilar utama yang menjadi fondasi pendidikan di Miftahul Ulum
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-2xl font-bold text-[#064420] mb-3 text-center">
                  {value.title}
                </h3>
                <p className="text-gray-700 text-center leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#064420] mb-4">
              Kegiatan Pesantren
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Program-program unggulan yang dirancang untuk pengembangan santri secara holistik
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3 className="text-xl font-bold text-[#064420] mb-3">
                  {activity.title}
                </h3>
                <p className="text-gray-700">{activity.description}</p>
              </motion.div>
            ))}
          </div>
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
            Komitmen Kami
          </h2>
          <p className="text-xl text-gray-200 leading-relaxed">
            Kami berkomitmen untuk terus meningkatkan kualitas pendidikan dan pengajaran, serta menyediakan lingkungan yang kondusif bagi santri untuk berkembang menjadi pribadi yang beriman, berilmu, dan berakhlak mulia. Dengan bimbingan para ustadz yang kompeten dan fasilitas yang memadai, kami siap membentuk generasi penerus Islam yang unggul.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
