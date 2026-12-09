import { useState, useEffect } from 'react';
import {
  BookOpen,
  Users,
  Award,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Star,
  CheckCircle,
  MessageCircle,
  Image as ImageIcon,
  HelpCircle,
  Quote,
  Clock,
  FileText,
  CheckSquare,
  HeartHandshake,
  Package,
  Sparkles,
  GraduationCap,
  ShieldCheck,
  Search,
  Printer,
  ArrowUp,
} from 'lucide-react';
import Reveal from './components/Reveal';
import PortraitAvatar from './components/PortraitAvatar';
import LightboxModal from './components/LightboxModal';
import {
  listGaleri,
  heroSlides,
  listPembina,
  listPenggagas,
  listUstadz,
  listTestimoni,
  ekstrakurikulerList,
  pilarKurikulum,
  kompetensiGeneral,
  kompetensiManagement,
  alurPendaftaran,
  jadwalHarian,
  jadwalAhad,
  perlengkapanSantri,
  biayaMasuk,
  biayaBulanan,
  contactPersons,
  faqItems,
} from './data/pondokData';

const NAV_LINKS = [
  { href: '#beranda', id: 'beranda', label: 'Beranda' },
  { href: '#tentang', id: 'tentang', label: 'Tentang' },
  { href: '#program', id: 'program', label: 'Program' },
  { href: '#brosur', id: 'brosur', label: 'Info Brosur' },
  { href: '#kegiatan', id: 'kegiatan', label: 'Jadwal' },
  { href: '#ustadz', id: 'ustadz', label: 'Asatidz' },
  { href: '#galeri', id: 'galeri', label: 'Galeri' },
  { href: '#biaya', id: 'biaya', label: 'Biaya' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    nama: '',
    gender: 'Santriwan (Putra)',
    asal: '',
    program: 'Program Reguler (6 Tahun)',
    jalur: 'Reguler (Umum)',
    noHp: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [checkedPerlengkapan, setCheckedPerlengkapan] = useState({});
  const [activeTabGaleri, setActiveTabGaleri] = useState('Semua');
  const [activeJadwalTab, setActiveJadwalTab] = useState('harian');
  const [biayaMode, setBiayaMode] = useState('reguler');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [ustadzQuery, setUstadzQuery] = useState('');
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [activeSection, setActiveSection] = useState('beranda');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Typewriter effect on Hero
  const [typedText, setTypedText] = useState('');
  const fullText = 'Membangun Generasi Qurani,';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 85);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate Hero showcase slides
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(slideTimer);
  }, []);

  // Track active navigation section and scroll-to-top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 520);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const galeriFiltered =
    activeTabGaleri === 'Semua'
      ? listGaleri
      : listGaleri.filter((item) => item.kategori === activeTabGaleri);

  const ustadzFiltered = ustadzQuery.trim()
    ? listUstadz.filter(
        (u) =>
          u.nama.toLowerCase().includes(ustadzQuery.toLowerCase()) ||
          u.jabatan.toLowerCase().includes(ustadzQuery.toLowerCase())
      )
    : listUstadz;

  const togglePerlengkapan = (idx) => {
    setCheckedPerlengkapan((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nama && formData.noHp) {
      const nomorWa = '6285956151322';
      const pesan =
        `Assalamu'alaikum, saya ingin mendaftarkan calon santri baru:%0A` +
        `- Nama: ${formData.nama}%0A` +
        `- Kategori: ${formData.gender}%0A` +
        `- Asal Sekolah: ${formData.asal}%0A` +
        `- Pilihan Program: ${formData.program}%0A` +
        `- Jalur Pendaftaran: ${formData.jalur}%0A` +
        `- No. HP Wali: ${formData.noHp}`;
      window.open(`https://wa.me/${nomorWa}?text=${pesan}`, '_blank');
      setSubmitted(true);
    }
  };

  const scheduleRows = activeJadwalTab === 'harian' ? jadwalHarian : jadwalAhad;
  const currentHeroSlide = heroSlides[heroSlideIdx];

  return (
    <div className="min-h-screen bg-[#faf8f4] font-sans text-slate-800 relative">
      {/* Floating Action Buttons: Scroll to Top + WhatsApp Concierge */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 no-print">
        {showScrollTop && (
          <button
            type="button"
            aria-label="Kembali ke atas"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-white/95 hover:bg-amber-50 text-emerald-950 p-3 rounded-full shadow-lg border border-amber-300/70 transition transform hover:-translate-y-0.5"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        <a
          href="https://wa.me/6285956151322"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white px-4 py-3.5 rounded-full shadow-[0_12px_35px_rgba(6,78,59,0.45)] border border-amber-300/60 transition-all duration-300 hover:-translate-y-1"
          title="Chat WhatsApp Panitia PPSB"
        >
          <MessageCircle className="w-6 h-6 text-amber-300" />
          <span className="hidden sm:inline text-xs font-bold tracking-wide pr-1">Tanya Panitia PPSB</span>
        </a>
      </div>

      {/* Top Royal Announcement Bar */}
      <div className="bg-gradient-to-r from-[#02231b] via-[#064e3b] to-[#02231b] text-amber-200 text-xs sm:text-sm font-medium py-2.5 px-4 text-center border-b border-amber-400/30 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="text-amber-300 font-bold">PSB Tahun Ajaran 2027/2028 Dibuka!</strong> Pendaftaran Online &amp; Offline hingga kuota terpenuhi.
          </span>
          <a
            href="#pendaftaran"
            className="inline-flex items-center gap-1 text-emerald-950 bg-amber-300 hover:bg-amber-200 font-bold text-[11px] px-3 py-0.5 rounded-full transition"
          >
            Daftar Sekarang <ChevronRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Glassmorphic Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl text-slate-800 shadow-[0_4px_30px_rgba(0,0,0,0.04)] border-b border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <a href="#beranda" className="flex items-center space-x-3.5 group">
            <div className="bg-gradient-to-br from-emerald-50 to-amber-50 p-1.5 rounded-2xl border border-amber-300/70 shadow-sm w-12 h-12 flex items-center justify-center overflow-hidden group-hover:shadow-md transition">
              <img src="/logo.png" alt="Logo Pondok" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-serif font-extrabold text-base sm:text-lg block tracking-wide text-emerald-950 leading-tight">
                PONPES MODERN
              </span>
              <span className="text-[10px] sm:text-xs text-amber-700 tracking-[0.18em] font-bold uppercase">
                Daar el Ilmi Ibnu Titi Hamzah
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex space-x-5 items-center font-semibold text-sm text-slate-600">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`transition relative py-1 ${
                    isActive ? 'text-emerald-900 font-bold' : 'hover:text-emerald-800'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-amber-500 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
            <a
              href="#pendaftaran"
              className="bg-gradient-to-r from-emerald-900 to-emerald-700 hover:from-emerald-800 hover:to-emerald-600 text-amber-100 font-bold px-6 py-2.5 rounded-full shadow-md border border-amber-400/40 transition transform hover:-translate-y-0.5"
            >
              Daftar Santri
            </a>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 transition"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-amber-200/70 px-6 py-5 space-y-2 font-semibold text-slate-700 shadow-2xl">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 px-3 rounded-xl transition ${
                  activeSection === link.id
                    ? 'bg-emerald-50 text-emerald-900 font-bold'
                    : 'hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pendaftaran"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-center bg-gradient-to-r from-emerald-900 to-emerald-700 text-amber-100 font-bold rounded-xl shadow mt-3"
            >
              Daftar Santri Sekarang
            </a>
          </div>
        )}
      </header>

      {/* Grand Royal Emerald Hero Section */}
      <section
        id="beranda"
        className="relative bg-gradient-to-br from-[#02231b] via-[#064334] to-[#032a20] text-white py-20 lg:py-28 px-4 overflow-hidden"
      >
        <div className="absolute inset-0 islamic-pattern pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 bg-white/10 backdrop-blur-md border border-amber-300/35 px-4 py-2 rounded-full shadow-lg">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-amber-200 text-xs sm:text-sm font-semibold tracking-wide">
                  Merawat Tradisi, Merespons Modernisasi • Education For All
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.15]">
                {typedText}
                <span className="border-r-4 border-amber-400 animate-pulse mr-2" />
                <br className="hidden sm:block" />
                <span className="gold-gradient-text drop-shadow-sm">Berilmu &amp; Berakhlak Mulia</span>
              </h1>

              <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                <strong className="font-semibold text-white">
                  Pondok Pesantren Modern Daar el-Ilmi Ibnu Titi Hamzah
                </strong>{' '}
                di bawah Yayasan Daar el-Ilmi Nusantara. Memadukan sistem Pondok Modern Darussalam Gontor, Kementerian Agama, Tahfidz Al-Qur&apos;an 30 Juz, dan kajian kitab salafi.
              </p>

              {/* Arabic Principle Pill */}
              <div className="inline-block bg-emerald-950/60 border border-amber-400/30 rounded-2xl px-5 py-3 shadow-inner">
                <p className="font-arabic text-xl sm:text-2xl text-amber-200 tracking-wide" dir="rtl" lang="ar">
                  المحافظة على القديم الصالح والأخذ بالجديد الأصلح
                </p>
              </div>

              <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3.5 no-print">
                <a
                  href="#pendaftaran"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 font-extrabold px-7 py-4 rounded-2xl shadow-[0_12px_30px_rgba(245,158,11,0.35)] transition transform hover:-translate-y-1"
                >
                  <span>Daftar Santri Baru</span>
                  <ChevronRight className="w-5 h-5" />
                </a>
                <a
                  href="#brosur"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-bold px-7 py-4 rounded-2xl border border-amber-200/30 shadow-lg transition transform hover:-translate-y-1"
                >
                  <FileText className="w-5 h-5 text-amber-300" />
                  <span>Lihat Info Brosur</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 bg-emerald-950/70 hover:bg-emerald-950 text-amber-200 font-bold px-5 py-4 rounded-2xl border border-amber-300/30 shadow-lg transition transform hover:-translate-y-1"
                  title="Simpan atau cetak ringkasan info PSB ke PDF"
                >
                  <Printer className="w-4 h-4" />
                  <span className="text-sm">Cetak / PDF</span>
                </button>
              </div>
            </div>

            {/* Hero Interactive Photo Carousel Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-[2rem] overflow-hidden border-2 border-amber-300/40 shadow-[0_25px_70px_rgba(0,0,0,0.45)] bg-emerald-950/60 p-2.5 backdrop-blur-md">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="col-span-2 h-60 sm:h-64 rounded-2xl overflow-hidden relative">
                      <img
                        key={currentHeroSlide.foto}
                        src={currentHeroSlide.foto}
                        alt={currentHeroSlide.label}
                        className="w-full h-full object-cover transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                        <div>
                          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-emerald-950 px-2.5 py-0.5 rounded-full mb-1">
                            {currentHeroSlide.tag}
                          </span>
                          <p className="font-serif font-bold text-white text-base leading-tight">
                            {currentHeroSlide.label}
                          </p>
                        </div>
                        <div className="flex gap-1.5 no-print">
                          {heroSlides.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`Slide ${idx + 1}`}
                              onClick={() => setHeroSlideIdx(idx)}
                              className={`h-2 rounded-full transition-all ${
                                heroSlideIdx === idx ? 'w-6 bg-amber-400' : 'w-2 bg-white/50 hover:bg-white'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="h-32 sm:h-36 rounded-2xl overflow-hidden">
                      <img
                        src="kegiatan/akademik2.jpg"
                        alt="Pembelajaran Akademik"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="h-32 sm:h-36 rounded-2xl overflow-hidden">
                      <img
                        src="kegiatan/olahraga1.jpg"
                        alt="Kegiatan Olahraga Santri"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Crest Badge (Desktop & Mobile) */}
                <div className="animate-float-slow hidden sm:flex items-center gap-3 bg-white text-slate-900 px-4 py-3 rounded-2xl shadow-2xl border border-amber-300 absolute -bottom-5 -left-6">
                  <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                      Khodimul Ma&apos;had
                    </p>
                    <p className="text-xs font-bold text-emerald-950">
                      Dr. Syarifudin Hamzah, S.Pd.I., M.Pd.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex sm:hidden items-center gap-3 bg-white/95 text-slate-900 px-4 py-3 rounded-2xl shadow-lg border border-amber-300">
                  <img src="/logo.png" alt="Logo" className="w-9 h-9 object-contain" />
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                      Khodimul Ma&apos;had
                    </p>
                    <p className="text-xs font-bold text-emerald-950">
                      Dr. Syarifudin Hamzah, S.Pd.I., M.Pd.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Prestige Highlight Strip */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Operasional Resmi', nilai: 'Sejak Des 2018', ket: 'Yayasan Daar el-Ilmi Nusantara' },
              { label: 'Program Pendidikan', nilai: '6 Thn & 3 Thn', ket: 'MTs & MA Wajib Mukim' },
              { label: 'Integrasi Kurikulum', nilai: 'Gontor & Kemenag', ket: 'Tahfidz 30 Juz & Kitab Salafi' },
              { label: 'Program Sosial', nilai: 'Beasiswa Penuh', ket: 'Gratis Yatim Piatu & Dhuafa' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md border border-amber-200/20 rounded-2xl p-4 sm:p-5 text-left hover:bg-white/15 transition"
              >
                <p className="text-[11px] uppercase tracking-widest text-amber-300 font-bold">{stat.label}</p>
                <p className="font-serif text-lg sm:text-xl font-bold text-white mt-1">{stat.nilai}</p>
                <p className="text-xs text-emerald-100/80 mt-0.5">{stat.ket}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sekilas Tentang Pesantren */}
      <section id="tentang" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                Sekilas Tentang Pesantren
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-emerald-950 leading-tight">
                Mendidik dengan Hati, Mencetak Saintis yang Hafal Al-Qur&apos;an
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-emerald-700 rounded-full" />
              <p className="text-slate-600 leading-relaxed text-justify text-sm sm:text-base">
                Pondok Pesantren Daar el-Ilmi Ibnu Titi Hamzah di bawah Yayasan Daar el-Ilmi Nusantara beroperasional izin sejak Desember 2018, dipimpin oleh Al-Ustadz Dr. Syarifudin Hamzah, S.Pd.I., M.Pd. (Alumni Pondok Pesantren Daar el Qolam 2 Gintung Jayanti Tangerang), dengan salah satu Dewan Pembina Pesantren KH. Embay Mulya Syarief dan Drs. KH. Jarkasih, M.Pd.
              </p>
              <p className="text-slate-600 leading-relaxed text-justify text-sm sm:text-base">
                Bermula dari pengajian ibu-ibu dan masyarakat, pada tahun 2021 didirikanlah Pesantren Daar el-Ilmi ITH di Kp. Karang Jahe, Pancanegara, Pabuaran, Serang. Dalam kegiatan belajar mengajar, sistem modernisasi memadukan Pondok Modern Darussalam Gontor dan Kementerian Agama serta mengintegrasikan program Tahfidz Al-Qur&apos;an 30 Juz dan kajian kitab salafi guna menciptakan generasi muda Islam yang <em>mu&apos;min</em>, <em>muttaqin</em>, dan <em>rasikh fil &apos;ilmi</em> yang siap menghadapi tantangan kehidupan pada masanya.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative bg-gradient-to-br from-[#032a20] via-emerald-900 to-[#043629] rounded-[2rem] p-8 sm:p-10 text-white shadow-2xl border border-amber-400/35 space-y-6 overflow-hidden">
                <div className="absolute inset-0 islamic-pattern opacity-60 pointer-events-none" />
                <div className="relative z-10 space-y-5">
                  <div className="border-b border-amber-300/25 pb-4 space-y-2">
                    <p className="font-arabic text-2xl text-amber-300 text-right leading-relaxed" dir="rtl" lang="ar">
                      المحافظة على القديم الصالح والأخذ بالجديد الأصلح
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-white">Visi &amp; Karakter Utama</h3>
                  </div>
                  <ul className="space-y-4 text-emerald-50 text-sm">
                    <li className="flex items-start space-x-3">
                      <Star className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 fill-amber-400/30" />
                      <span>
                        <strong>Khodimul Ma&apos;had:</strong> Dr. Syarifudin Hamzah, S.Pd.I., M.Pd.
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Star className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 fill-amber-400/30" />
                      <span>
                        <strong>Dewan Pembina:</strong> KH. Embay Mulya Syarief &amp; Drs. H. Jarkasih, M.Pd.
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Star className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 fill-amber-400/30" />
                      <span>Mencetak santri yang menguasai sains, teknologi, serta bahasa Arab &amp; Inggris.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Star className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 fill-amber-400/30" />
                      <span>
                        Siap menghadapi tantangan kehidupan pada masanya serta berorientasi ke perguruan tinggi agama &amp; umum.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Program Khusus Yatim Piatu & Dhuafa */}
        <Reveal delay={100}>
          <div className="bg-gradient-to-r from-emerald-50 via-amber-50/60 to-emerald-50 border border-amber-300/70 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center gap-6 shadow-md">
            <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-amber-300 p-4 rounded-2xl shadow-lg border border-amber-400/40 shrink-0">
              <HeartHandshake className="w-10 h-10" />
            </div>
            <div className="space-y-2 text-center md:text-left flex-1">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700">
                Kepedulian &amp; Pendidikan Untuk Semua
              </span>
              <h3 className="font-serif text-2xl font-bold text-emerald-950">
                Program Khusus Gratis Yatim Piatu &amp; Dhuafa
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Pesantren Daar el-Ilmi ITH Serang Banten memiliki <strong>program gratis beasiswa</strong> bagi santriwan dan santriwati yatim piatu serta dhuafa yang memenuhi syarat yang ditentukan oleh yayasan.
              </p>
            </div>
            <a
              href="#pendaftaran"
              className="shrink-0 inline-flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-amber-200 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow transition no-print"
            >
              <span>Konsultasi Beasiswa</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Program, Sistem Pendidikan & Kompetensi */}
      <section id="program" className="py-24 bg-white border-y border-amber-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                Kurikulum Unggulan
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Program, Sistem &amp; Kompetensi Lulusan
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Pola pendidikan mengacu pada Pondok Modern Darussalam Gontor dengan pendidikan formal MTs &amp; MA berorientasi lanjut ke perguruan tinggi agama dan umum.
              </p>
            </div>
          </Reveal>

          {/* 3 Pilar Kurikulum Terpadu */}
          <Reveal delay={50}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {pilarKurikulum.map((pilar, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-emerald-50/80 to-amber-50/40 p-6 rounded-2xl border border-amber-200/70 space-y-2"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700">
                    Pilar 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-emerald-950">{pilar.judul}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pilar.desk}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* 2 Jenjang Pendidikan */}
          <Reveal delay={80}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#faf8f4] p-8 sm:p-10 rounded-3xl shadow-sm hover:shadow-xl border border-amber-200/70 transition space-y-5">
                <div className="flex items-center justify-between">
                  <div className="bg-emerald-900 text-amber-300 w-16 h-16 rounded-2xl flex items-center justify-center shadow-md">
                    <BookOpen className="h-8 w-8" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-900 px-3.5 py-1.5 rounded-full">
                    Lulusan SD / MI
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-emerald-950">1. Program Reguler (6 Tahun)</h3>
                  <p className="text-slate-600 text-sm mt-1">Masa belajar enam tahun wajib mukim:</p>
                </div>
                <ul className="space-y-2.5 text-slate-700 text-sm font-medium">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Madrasah Tsanawiyah (MTs) — Masa tempuh 3 tahun</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Madrasah Aliyah (MA) — Masa tempuh 3 tahun</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#faf8f4] p-8 sm:p-10 rounded-3xl shadow-sm hover:shadow-xl border border-amber-200/70 transition space-y-5">
                <div className="flex items-center justify-between">
                  <div className="bg-amber-500 text-emerald-950 w-16 h-16 rounded-2xl flex items-center justify-center shadow-md">
                    <Award className="h-8 w-8" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider bg-amber-100 text-amber-900 px-3.5 py-1.5 rounded-full">
                    Lulusan MTs / SMP
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-emerald-950">
                    2. Program Takhasus / Extension (3 Tahun)
                  </h3>
                  <p className="text-slate-600 text-sm mt-1">
                    Pesantren tingkat Aliyah diawali Takhasus (matrikulasi) wajib mukim:
                  </p>
                </div>
                <ul className="space-y-2.5 text-slate-700 text-sm font-medium">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Program Madrasah Aliyah (MA) ditempuh selama 3 tahun</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>1 Semester fokus penyetaraan Bahasa Arab, Inggris &amp; Tahsin Al-Qur&apos;an</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Sistem Pendidikan & Kompetensi */}
          <Reveal delay={120}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
                <div className="flex items-center space-x-3.5">
                  <div className="bg-emerald-900 text-amber-300 w-12 h-12 rounded-2xl flex items-center justify-center shadow">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-emerald-950">Sistem Pendidikan</h3>
                    <p className="text-xs text-slate-500">Keseimbangan akademik klasikal &amp; kecakapan hidup</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm space-y-1.5">
                  <h4 className="font-bold text-emerald-900 text-sm uppercase tracking-wide">1. Intrakurikuler</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Diberikan secara klasikal dengan alokasi waktu belajar pukul <strong>07.00 WIB s.d. 12.00 WIB</strong> dan pukul <strong>14.00 WIB s.d. 15.00 WIB</strong>.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm space-y-3">
                  <div>
                    <h4 className="font-bold text-emerald-900 text-sm uppercase tracking-wide">
                      2. Ekstrakurikuler &amp; Praktik
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Bekal pengetahuan praktis agar para lulusan siap mempraktikkannya di masyarakat:
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ekstrakurikulerList.map((ekskul, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium bg-emerald-50 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full"
                      >
                        {ekskul}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-gradient-to-br from-[#032a20] to-emerald-900 text-white p-8 sm:p-10 rounded-3xl shadow-xl border border-amber-400/30 space-y-6 relative overflow-hidden">
                <div className="absolute inset-0 islamic-pattern opacity-40 pointer-events-none" />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center space-x-3.5">
                    <div className="bg-amber-400 text-emerald-950 w-12 h-12 rounded-2xl flex items-center justify-center shadow">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white">Kompetensi Lulusan</h3>
                      <p className="text-xs text-emerald-200">Standar penguasaan keilmuan &amp; manajerial santri</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-amber-300/25 space-y-3">
                      <h4 className="font-bold text-amber-300 text-xs uppercase tracking-wider">
                        A. General Competency
                      </h4>
                      <ol className="space-y-2 text-emerald-50 text-xs sm:text-sm">
                        {kompetensiGeneral.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-bold text-amber-300">{i + 1}.</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-amber-300/25 space-y-3">
                      <h4 className="font-bold text-amber-300 text-xs uppercase tracking-wider">
                        B. Management &amp; Skill
                      </h4>
                      <ol className="space-y-2 text-emerald-50 text-xs sm:text-sm">
                        {kompetensiManagement.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-bold text-amber-300">{i + 1}.</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Informasi Resmi Brosur PSB */}
      <section id="brosur" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
              Informasi Resmi Brosur
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950">
              Penerimaan Santri Baru, Seleksi &amp; Fasilitas
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Pendaftaran dibuka secara <strong>online dan offline</strong> di kantor sekretariat pondok mulai awal tahun hingga kuota terpenuhi. Kami juga menerima <strong>santri pindahan</strong> dari lembaga pendidikan dengan sistem ajar dan kurikulum yang sama.
            </p>
          </div>
        </Reveal>

        {/* 4-Step Alur Pendaftaran Visual Stepper */}
        <Reveal delay={60}>
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-amber-200/70 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-emerald-950">
                Alur Pendaftaran Santri Baru
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                4 Langkah Mudah
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {alurPendaftaran.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-[#faf8f4] p-5 rounded-2xl border border-amber-200/60 relative flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl font-extrabold text-amber-600">{step.langkah}</span>
                    {idx < alurPendaftaran.length - 1 && (
                      <ChevronRight className="hidden lg:block w-5 h-5 text-amber-500/70" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950 text-base">{step.judul}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{step.desk}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Fasilitas */}
            <div className="bg-white p-7 rounded-3xl shadow-sm hover:shadow-xl border border-amber-200/60 transition space-y-4">
              <div className="bg-emerald-50 text-emerald-800 w-14 h-14 rounded-2xl flex items-center justify-center border border-emerald-200">
                <MapPin className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-emerald-950">Fasilitas Pesantren</h3>
              <ul className="text-slate-600 text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Asrama dengan kamar mandi di dalam</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Musholla &amp; Gedung Sekolah</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Ruang Perkantoran &amp; Saung</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Lapangan Olahraga</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Koperasi/Kantin, Wartel, dll.</span>
                </li>
              </ul>
            </div>

            {/* Card 2: Proses & Berkas */}
            <div className="bg-white p-7 rounded-3xl shadow-sm hover:shadow-xl border border-amber-200/60 transition space-y-4">
              <div className="bg-amber-50 text-amber-700 w-14 h-14 rounded-2xl flex items-center justify-center border border-amber-200">
                <FileText className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-emerald-950">Proses &amp; Berkas Masuk</h3>
              <ol className="text-slate-600 text-sm space-y-2 list-decimal list-inside">
                <li>Mendaftar bersama orang tua/wali</li>
                <li>Tes/seleksi (tulisan &amp; praktek)</li>
                <li>
                  Setelah lulus, lengkapi berkas:
                  <ul className="pl-4 pt-1.5 space-y-1 text-xs text-slate-600">
                    <li>a) Formulir data diri yang telah diisi</li>
                    <li>b) 3 lbr salinan ijazah dilegalisir*</li>
                    <li>c) 1 lbr SKL &amp; NISN*</li>
                    <li>d) 5 lbr foto hitam putih 3x4 (seragam putih, berjilbab putih bagi putri)</li>
                    <li>e) 1 lbr salinan akta kelahiran</li>
                  </ul>
                </li>
              </ol>
              <p className="text-[11px] text-slate-500 italic">*Menyusul jika belum didapat.</p>
            </div>

            {/* Card 3: Materi, Waktu & Hasil Seleksi */}
            <div className="bg-white p-7 rounded-3xl shadow-sm hover:shadow-xl border border-amber-200/60 transition space-y-4">
              <div className="bg-emerald-50 text-emerald-800 w-14 h-14 rounded-2xl flex items-center justify-center border border-emerald-200">
                <CheckSquare className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-emerald-950">Materi &amp; Jadwal Seleksi</h3>
              <div className="text-slate-600 text-sm space-y-3">
                <div>
                  <p className="font-bold text-emerald-900 text-xs uppercase tracking-wider mb-1">
                    Materi Tes (6 Bidang):
                  </p>
                  <p className="leading-relaxed">
                    Membaca Al-Qur&apos;an, Praktek Shalat, Bahasa Inggris, Menulis Arab, Matematika &amp; Psikotes.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="font-bold text-emerald-900 text-xs uppercase tracking-wider mb-0.5">
                    Waktu Seleksi:
                  </p>
                  <p>
                    Setiap hari <strong>Sabtu</strong> atau disesuaikan dengan kesepakatan panitia.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="font-bold text-emerald-900 text-xs uppercase tracking-wider mb-0.5">
                    Pengumuman Hasil:
                  </p>
                  <p>
                    Diumumkan pada <strong>hari yang sama</strong> setelah tes dilaksanakan.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4: Contact Person PPSB */}
            <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-7 rounded-3xl shadow-lg border border-amber-400/35 space-y-4">
              <div className="bg-amber-400 text-emerald-950 w-14 h-14 rounded-2xl flex items-center justify-center shadow">
                <Users className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-amber-200">Contact Person PPSB</h3>
              <div className="space-y-3 text-sm">
                {contactPersons.map((cp, idx) => (
                  <div key={idx} className="bg-white/10 rounded-2xl p-3 border border-white/10">
                    <p className="font-semibold text-white text-xs leading-snug">{cp.nama}</p>
                    <p className="text-[11px] text-emerald-200 mb-1">{cp.peran}</p>
                    <a
                      href={`https://wa.me/${cp.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-bold text-xs"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{cp.nomorDisplay}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Perlengkapan Wajib Santri */}
        <Reveal delay={120}>
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-amber-200/70 space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-900 text-amber-300 p-3.5 rounded-2xl shadow">
                  <Package className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-emerald-950">Perlengkapan Wajib Santri</h3>
                  <p className="text-slate-500 text-xs sm:text-sm">
                    Klik item di bawah untuk menandai perlengkapan yang sudah siap.
                  </p>
                </div>
              </div>
              <span className="self-start sm:self-center text-xs font-bold bg-amber-100 text-amber-900 px-3.5 py-1.5 rounded-full">
                {Object.values(checkedPerlengkapan).filter(Boolean).length} / {perlengkapanSantri.length} Ditandai
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
              {perlengkapanSantri.map((item, idx) => {
                const checked = Boolean(checkedPerlengkapan[idx]);
                return (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => togglePerlengkapan(idx)}
                    className={`flex items-start space-x-3 p-4 rounded-2xl border text-left transition ${
                      checked
                        ? 'bg-emerald-50 border-emerald-400 shadow-sm'
                        : 'bg-[#faf8f4] border-slate-200/70 hover:border-amber-300'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition ${
                        checked ? 'bg-emerald-700 text-white' : 'bg-emerald-900 text-amber-300'
                      }`}
                    >
                      {checked ? '✓' : idx + 1}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`font-bold ${checked ? 'text-emerald-900 line-through' : 'text-emerald-950'}`}>
                          {item.judul}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white border border-amber-200 text-amber-800 px-2 py-0.5 rounded-full">
                          {item.sumber}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600">{item.ket}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Jadwal Kegiatan Harian Santri */}
      <section
        id="kegiatan"
        className="py-24 bg-gradient-to-br from-[#02231b] via-[#064334] to-[#02231b] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 islamic-pattern pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-amber-300 font-bold uppercase text-xs tracking-[0.2em] bg-white/10 border border-amber-300/30 px-4 py-1.5 rounded-full">
                Disiplin &amp; Keteraturan Pesantren
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
                Program Pengembangan &amp; Kegiatan Harian
              </h2>
              <p className="text-emerald-100/85 text-sm sm:text-base">
                Rutinitas santri mukim dari sepertiga malam terakhir hingga istirahat malam.
              </p>
            </div>
          </Reveal>

          {/* Toggle Tab: Hari Aktif vs Hari Ahad */}
          <div className="flex justify-center no-print">
            <div className="inline-flex bg-emerald-950/80 p-1.5 rounded-full border border-amber-300/30 shadow-lg">
              <button
                type="button"
                onClick={() => setActiveJadwalTab('harian')}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  activeJadwalTab === 'harian'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-emerald-950 shadow'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                Hari Aktif (Senin – Sabtu)
              </button>
              <button
                type="button"
                onClick={() => setActiveJadwalTab('ahad')}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  activeJadwalTab === 'ahad'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-emerald-950 shadow'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                Hari Ahad (Hari Libur)
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-amber-300/25 p-5 sm:p-10 space-y-3 text-sm text-emerald-50">
            <div className="hidden sm:grid grid-cols-12 gap-4 pb-3 border-b border-amber-300/25 font-bold text-amber-300 text-xs uppercase tracking-wider px-3">
              <div className="col-span-3 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Waktu
              </div>
              <div className="col-span-7">Agenda Kegiatan</div>
              <div className="col-span-2 text-right">Fokus</div>
            </div>

            {scheduleRows.map((jadwal, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-3.5 px-3 border-b border-emerald-700/40 items-center hover:bg-white/10 rounded-2xl transition-colors"
              >
                <div className="sm:col-span-3 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <span className="font-bold text-amber-300 tabular-nums">{jadwal.jam}</span>
                </div>
                <div className="sm:col-span-7 text-emerald-50">{jadwal.kegiatan}</div>
                <div className="sm:col-span-2 sm:text-right">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-emerald-950/70 text-amber-200 border border-amber-400/25 px-2.5 py-1 rounded-full">
                    {jadwal.kategori}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Kelembagaan, Pembina, Penggagas & Pengajar */}
      <section id="ustadz" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Dewan Pembina */}
        <Reveal>
          <div>
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-amber-800 font-bold uppercase text-xs tracking-[0.2em] bg-amber-100/80 px-4 py-1.5 rounded-full border border-amber-200">
                Struktur Kelembagaan
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Dewan Pembina Pesantren
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {listPembina.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-amber-200/70 text-center transition flex flex-col group"
                >
                  <div className="h-48 bg-gradient-to-br from-[#032a20] to-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
                    <div className="absolute inset-0 islamic-pattern opacity-40 pointer-events-none" />
                    <div className="relative z-10">
                      <PortraitAvatar src={item.foto} alt={item.nama} sizeClass="w-32 h-32" />
                    </div>
                  </div>
                  <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <h3 className="font-serif font-bold text-emerald-950 text-lg leading-snug">{item.nama}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700 pt-2 border-t border-slate-100">
                      {item.jabatan}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 2. Penggagas Pesantren */}
        <Reveal delay={60}>
          <div>
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Penggagas Pesantren
              </h3>
              <p className="text-sm text-slate-500">Para tokoh perintis berdirinya Pondok Pesantren Daar el-Ilmi ITH</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {listPenggagas.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-amber-200/70 text-center transition flex flex-col group"
                >
                  <div className="h-40 bg-gradient-to-br from-[#032a20] to-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
                    <div className="absolute inset-0 islamic-pattern opacity-40 pointer-events-none" />
                    <div className="relative z-10">
                      <PortraitAvatar src={item.foto} alt={item.nama} sizeClass="w-28 h-28" />
                    </div>
                  </div>
                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <h4 className="font-bold text-emerald-950 text-sm sm:text-base leading-snug">{item.nama}</h4>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700 pt-2 border-t border-slate-100">
                      {item.jabatan}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 3. Khodimul Ma'had & Dewan Pengajar */}
        <Reveal delay={80}>
          <div>
            <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
              <span className="text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                Asatidz &amp; Pengasuh
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Khodimul Ma&apos;had &amp; Dewan Pengajar
              </h3>
              <p className="text-slate-600 text-sm">
                Dibimbing langsung oleh pimpinan pondok dan jajaran ustadz/ustadzah pengajar.
              </p>
            </div>

            <div className="max-w-md mx-auto mb-10 relative no-print">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={ustadzQuery}
                onChange={(e) => setUstadzQuery(e.target.value)}
                placeholder="Cari nama ustadz/ustadzah..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-amber-200/80 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {ustadzFiltered.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-amber-200/60 text-center transition flex flex-col group"
                >
                  <div className="h-44 bg-gradient-to-br from-[#032a20] to-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
                    <div className="absolute inset-0 islamic-pattern opacity-35 pointer-events-none" />
                    <div className="relative z-10">
                      <PortraitAvatar src={item.foto} alt={item.nama} sizeClass="w-28 h-28" />
                    </div>
                  </div>
                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <h4 className="font-bold text-emerald-950 text-sm sm:text-base leading-snug">{item.nama}</h4>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700 pt-2 border-t border-slate-100">
                      {item.jabatan}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Galeri Kegiatan Santri + Interactive Lightbox */}
      <section id="galeri" className="py-24 bg-white border-y border-amber-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <Reveal>
            <div className="space-y-3 max-w-3xl mx-auto">
              <span className="text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                Dokumentasi Pesantren
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Galeri Kegiatan Santri
              </h2>
              <p className="text-slate-600 text-sm">Klik foto mana saja untuk melihat tampilan penuh.</p>
            </div>
          </Reveal>

          <div className="flex justify-center gap-2 flex-wrap no-print">
            {['Semua', 'Pramuka', 'Akademik', 'Ekstrakurikuler', 'Bersama'].map((kat) => (
              <button
                type="button"
                key={kat}
                onClick={() => {
                  setActiveTabGaleri(kat);
                  setLightboxIndex(null);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition shadow-sm ${
                  activeTabGaleri === kat
                    ? 'bg-emerald-900 text-amber-200 shadow-md border border-amber-400/40'
                    : 'bg-[#faf8f4] border border-slate-200 text-slate-700 hover:bg-emerald-50'
                }`}
              >
                {kat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 text-left">
            {galeriFiltered.map((item, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setLightboxIndex(index)}
                className="bg-[#faf8f4] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-amber-200/60 transition flex flex-col group text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <div className="h-60 w-full bg-slate-100 relative overflow-hidden">
                  {item.foto ? (
                    <img
                      src={item.foto}
                      alt={item.judul}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 bg-emerald-50">
                      <ImageIcon className="w-14 h-14 opacity-40 text-emerald-800" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-5">
                    <span className="text-xs font-bold text-amber-200 bg-emerald-950/80 px-3 py-1 rounded-full border border-amber-300/30">
                      Perbesar Foto
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-2 w-full">
                  <span className="text-[10px] uppercase font-extrabold tracking-widest bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                    {item.kategori}
                  </span>
                  <h3 className="font-serif font-bold text-emerald-950 text-lg">{item.judul}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={galeriFiltered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      {/* Testimoni Wali Santri & FAQ */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <Reveal>
          <div>
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                Kepercayaan Wali Santri
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Apa Kata Mereka?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {listTestimoni.map((testi, index) => (
                <div
                  key={index}
                  className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm hover:shadow-xl border border-amber-200/70 flex flex-col justify-between relative overflow-hidden transition"
                >
                  <Quote className="absolute top-5 right-5 w-16 h-16 text-amber-200/60 pointer-events-none" />
                  <div className="space-y-4 relative z-10">
                    <div className="flex space-x-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                      &ldquo;{testi.pesan}&rdquo;
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-100 relative z-10">
                    <h4 className="font-bold text-emerald-950 text-base">{testi.nama}</h4>
                    <p className="text-xs text-amber-700 font-semibold">{testi.sebagai}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* FAQ Accordion */}
        <Reveal delay={80}>
          <div id="faq" className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                <HelpCircle className="w-3.5 h-3.5" /> Tanya Jawab PSB
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Pertanyaan yang Sering Diajukan
              </h3>
            </div>

            <div className="space-y-3">
              {faqItems.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-amber-200/70 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-emerald-50/40 transition"
                    >
                      <span className="font-bold text-emerald-950 text-sm sm:text-base">{faq.tanya}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-amber-700 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                        {faq.jawab}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Rincian Biaya + Simulasi Jalur */}
      <section id="biaya" className="py-24 bg-white border-y border-amber-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
              <span className="text-emerald-800 font-bold uppercase text-xs tracking-[0.2em] bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
                Informasi Resmi PSB 2027/2028
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Rincian Biaya Masuk &amp; Bulanan Santri
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Transparan dan sesuai rincian resmi brosur Pesantren Daar el-Ilmi ITH Serang Banten.
              </p>
            </div>
          </Reveal>

          {/* Toggle Jalur Biaya: Reguler vs Beasiswa Yatim & Dhuafa */}
          <div className="flex justify-center mb-12 no-print">
            <div className="inline-flex bg-[#faf8f4] p-1.5 rounded-full border border-amber-300/70 shadow-sm">
              <button
                type="button"
                onClick={() => setBiayaMode('reguler')}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  biayaMode === 'reguler'
                    ? 'bg-emerald-900 text-amber-200 shadow'
                    : 'text-slate-700 hover:text-emerald-900'
                }`}
              >
                Jalur Reguler (Umum)
              </button>
              <button
                type="button"
                onClick={() => setBiayaMode('beasiswa')}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  biayaMode === 'beasiswa'
                    ? 'bg-amber-400 text-emerald-950 shadow'
                    : 'text-slate-700 hover:text-emerald-900'
                }`}
              >
                Program Beasiswa (Yatim &amp; Dhuafa)
              </button>
            </div>
          </div>

          {biayaMode === 'reguler' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Biaya Masuk */}
              <div className="bg-[#faf8f4] p-8 sm:p-10 rounded-3xl shadow-md border-2 border-emerald-800/20 space-y-6 relative overflow-hidden">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3.5 py-1 rounded-full uppercase tracking-wider">
                    Dibayarkan Setelah Dinyatakan Lulus
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-emerald-950 mt-3">
                    Biaya Masuk Santri Baru
                  </h3>
                </div>
                <ul className="space-y-3.5 text-slate-700 text-sm">
                  {biayaMasuk.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex justify-between gap-4 py-1.5 border-b border-dashed border-slate-300"
                    >
                      <span>{item.uraian}</span>
                      <span className="font-bold text-emerald-950 tabular-nums shrink-0">{item.nominal}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 flex justify-between items-center bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-5 rounded-2xl shadow-lg">
                  <span className="font-bold">Total Biaya Masuk</span>
                  <span className="font-serif font-extrabold text-2xl text-amber-300 tabular-nums">
                    Rp 2.995.000
                  </span>
                </div>
              </div>

              {/* Biaya Bulanan */}
              <div className="bg-[#faf8f4] p-8 sm:p-10 rounded-3xl shadow-md border-2 border-amber-300/60 space-y-6 flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full uppercase tracking-wider">
                      Rutinitas Bulanan
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-emerald-950 mt-3">
                      Biaya Bulanan Santri
                    </h3>
                  </div>
                  <ul className="space-y-3.5 text-slate-700 text-sm">
                    {biayaBulanan.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex justify-between gap-4 py-1.5 border-b border-dashed border-slate-300"
                      >
                        <span>{item.uraian}</span>
                        <span className="font-bold text-emerald-950 tabular-nums shrink-0">{item.nominal}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex justify-between items-center bg-gradient-to-r from-amber-400 to-yellow-400 text-emerald-950 p-5 rounded-2xl shadow-md">
                    <span className="font-bold">Total Per Bulan</span>
                    <span className="font-serif font-extrabold text-2xl tabular-nums">Rp 500.000</span>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-xs sm:text-sm text-emerald-950 leading-relaxed flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <p>
                    <strong>Catatan:</strong> Biaya masuk sudah mencakup SPP Bulan Juli 2027 sebesar Rp 500.000, buku paket 1 tahun, baju olahraga, serta ID Card &amp; Cashless santri.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#032a20] to-emerald-900 text-white rounded-[2rem] p-8 sm:p-12 shadow-2xl border border-amber-400/40 relative overflow-hidden">
              <div className="absolute inset-0 islamic-pattern opacity-45 pointer-events-none" />
              <div className="relative z-10 space-y-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center shadow-lg">
                  <HeartHandshake className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                    Program Kepedulian Pesantren
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold">
                    Gratis Beasiswa Yatim Piatu &amp; Dhuafa
                  </h3>
                </div>
                <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                  Pesantren Daar el-Ilmi ITH Serang Banten memiliki <strong>program gratis beasiswa</strong> bagi santriwan dan santriwati yatim piatu serta dhuafa yang memenuhi syarat yang ditetapkan oleh yayasan.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href="https://wa.me/6285956151322?text=Assalamu'alaikum,%20saya%20ingin%20bertanya%20mengenai%20syarat%20program%20gratis%20beasiswa%20Yatim%20Piatu%20dan%20Dhuafa."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-7 py-3.5 rounded-2xl shadow-lg transition"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Tanya Syarat Beasiswa via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Form Pra-Pendaftaran WhatsApp */}
      <section
        id="pendaftaran"
        className="py-24 bg-gradient-to-br from-[#02231b] via-[#064334] to-[#02231b] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 islamic-pattern pointer-events-none" />
        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <Reveal>
            <div className="text-center mb-10 space-y-3">
              <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block shadow">
                Pendaftaran Online
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold">Formulir Pra-Pendaftaran</h2>
              <p className="text-emerald-100/90 text-sm sm:text-base">
                Isi data singkat di bawah ini untuk langsung terhubung ke WhatsApp Panitia PPSB.
              </p>
            </div>
          </Reveal>

          <div className="bg-white text-slate-800 p-8 sm:p-10 rounded-[2rem] shadow-2xl border-2 border-amber-300/60">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle className="w-16 h-16 text-emerald-700 mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-emerald-950">Alhamdulillah, Berhasil!</h3>
                <p className="text-slate-600 text-sm">
                  WhatsApp panitia pondok telah terbuka otomatis untuk calon santri <strong>{formData.nama}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-emerald-900 text-amber-200 px-8 py-3 rounded-xl text-sm font-bold shadow hover:bg-emerald-800 transition"
                >
                  Isi Data Lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-emerald-950 mb-1.5">Nama Calon Santri</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad"
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none transition shadow-sm text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-emerald-950 mb-1.5">Kategori Santri</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none transition shadow-sm text-slate-800"
                    >
                      <option value="Santriwan (Putra)">Santriwan (Putra)</option>
                      <option value="Santriwati (Putri)">Santriwati (Putri)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-emerald-950 mb-1.5">Jalur Pendaftaran</label>
                    <select
                      value={formData.jalur}
                      onChange={(e) => setFormData({ ...formData, jalur: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none transition shadow-sm text-slate-800"
                    >
                      <option value="Reguler (Umum)">Reguler (Umum)</option>
                      <option value="Beasiswa Yatim Piatu / Dhuafa">Beasiswa Yatim Piatu / Dhuafa</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-emerald-950 mb-1.5">Asal Sekolah</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: SDN 1 / MTsN 1"
                    value={formData.asal}
                    onChange={(e) => setFormData({ ...formData, asal: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none transition shadow-sm text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-emerald-950 mb-1.5">Pilihan Program</label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none transition shadow-sm text-slate-800"
                  >
                    <option value="Program Reguler (6 Tahun)">Program Reguler (6 Tahun — MTs &amp; MA)</option>
                    <option value="Program Takhasus / Extension (3 Tahun)">
                      Program Takhasus / Extension (3 Tahun — Lulusan SMP/MTs)
                    </option>
                    <option value="Santri Pindahan">Santri Pindahan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-emerald-950 mb-1.5">Nomor WhatsApp Wali</label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 08123456789"
                    value={formData.noHp}
                    onChange={(e) => setFormData({ ...formData, noHp: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none transition shadow-sm text-slate-800"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 font-extrabold py-4 rounded-2xl shadow-lg transition transform hover:scale-[1.01]"
                >
                  Kirim Pendaftaran via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Luxury Footer */}
      <footer className="bg-[#081512] text-slate-200 py-16 border-t border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-slate-800 pb-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-3.5">
              <div className="bg-emerald-900 p-1.5 rounded-2xl border border-amber-400/40 w-12 h-12 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-serif font-extrabold text-lg text-white tracking-wide block">
                  PONPES DAAR EL ILMI
                </span>
                <span className="text-xs text-amber-300 tracking-wider font-semibold">
                  Ibnu Titi Hamzah • Serang, Banten
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-sm text-slate-300">
                <MapPin className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <span>Kp. Karang Jahe, Pancanegara, Pabuaran, Serang - Provinsi Banten</span>
              </div>
              <div className="pt-1 no-print">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Pondok+Pesantren+Modern+Daar+El+Ilmi+Ibnu+Titi+Hamzah+2+Pancanegara+Serang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-4 py-2.5 rounded-xl shadow transition text-xs"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Buka Titik Lokasi di Google Maps</span>
                </a>
              </div>
              <div className="flex items-start space-x-3 text-sm text-slate-300 pt-2">
                <Phone className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  0859-5615-1322 (Panitia PPSB) / 0812-8486-7512 (Ust. Dr. Syarifudin) / 0813-8577-7063 (Ustdz. Intan Fajri)
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-300">
                <Mail className="h-5 w-5 text-amber-400 shrink-0" />
                <span>info@daarelilmi.sch.id</span>
              </div>
            </div>

            <div className="pt-2 space-y-2.5 no-print">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Ikuti Media Sosial Resmi Kami:
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://youtube.com/@elilmiith2337?si=8NbF1fFnumlzNYjw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow transition"
                >
                  YouTube Resmi
                </a>
                <a
                  href="https://www.instagram.com/daarelilmi_ith?xtok=MTUxbms3bThub3Yx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white text-xs font-bold px-4 py-2 rounded-xl shadow transition"
                >
                  Instagram Resmi
                </a>
                <a
                  href="https://www.tiktok.com/@daar_elilmi_ith?_r=1&_t=ZS-9BJkyJaFAZB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow transition border border-slate-700"
                >
                  TikTok Resmi
                </a>
              </div>
            </div>
          </div>

          <div className="w-full h-64 md:h-full min-h-[260px] rounded-3xl overflow-hidden shadow-2xl border border-amber-400/25">
            <iframe
              title="Lokasi Pondok Pesantren Modern Daar El Ilmi Ibnu Titi Hamzah"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.866042456455!2d106.0931374!3d-6.177003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e41f954e76a2613%3A0x457f6fde8f72ec33!2sPondok%20Pesantren%20Modern%20Daar%20El%20Ilmi%20Ibnu%20Titi%20Hamzah%202!5e1!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="text-center pt-8 text-xs text-slate-400 font-medium">
          <p>&copy; 2026 Pondok Pesantren Modern Daar el-Ilmi Ibnu Titi Hamzah. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
