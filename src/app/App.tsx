import React, { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';

type Page = 'dashboard' | 'profile' | 'news' | 'events' | 'media' | 'admissions' | 'settings';
type Profile = {
    name: string;
    tagline: string;
    address: string;
    phone: string;
    email: string;
    established: string;
    students: string;
    teachers: string;
    about: string;
    vision: string;
    mission: string;
    welcomeMessage: string;
    principalName: string;
    principalTitle: string;
    principalBio: string;
    teacherProfiles: TeacherProfile[];
};
type TeacherProfile = { id: number; name: string; subject: string; bio: string };
type MediaItem = { id: number; name: string; type: string; data: string; isDemo?: boolean };
type NewsPost = { id: number; title: string; category: string; summary: string; status: 'Draft' | 'Terbit'; date: string };
type SchoolEvent = { id: number; title: string; date: string; location: string; description: string };
type Admissions = { title: string; period: string; quota: string; requirements: string; contact: string };
type ApplicantStatus = 'Baru' | 'Diverifikasi' | 'Diterima' | 'Cadangan' | 'Ditolak';
type Applicant = {
    id: string;
    fullName: string;
    nisn: string;
    birthDate: string;
    gender: string;
    previousSchool: string;
    address: string;
    guardian: string;
    phone: string;
    path: string;
    registeredAt: string;
    status: ApplicantStatus;
};
type SiteSettings = { title: string; description: string; email: string; isPublic: boolean };

const defaultProfile: Profile = {
    name: 'SMA Negeri 01 Nusantara',
    tagline: 'Tumbuh, berkarya, dan memberi arti.',
    address: 'Jl. Pendidikan No. 12, Tangerang Selatan',
    phone: '(021) 555 0182',
    email: 'halo@smanusantara.sch.id',
    established: '1987',
    students: '842',
    teachers: '56',
    about: 'SMA Negeri 01 Nusantara adalah ruang belajar yang mendorong setiap siswa untuk berpikir kritis, berani mencoba, dan tumbuh bersama. Kami memadukan pembelajaran yang kuat dengan pengalaman nyata di dalam dan luar kelas.',
    vision: 'Menjadi komunitas belajar yang unggul, inklusif, dan berdaya bagi masa depan.',
    mission: 'Menghadirkan pembelajaran bermakna, membangun karakter berintegritas, serta membuka ruang bagi minat dan potensi setiap siswa.',
    welcomeMessage: 'Selamat datang di website SMA Negeri 01 Nusantara. Kami percaya setiap anak memiliki potensi untuk tumbuh dan memberi arti. Bersama keluarga dan masyarakat, kami menghadirkan lingkungan belajar yang aman, inspiratif, dan mendorong siswa berani meraih masa depan.',
    principalName: 'Dra. Ratna Kusumawardani, M.Pd.',
    principalTitle: 'Kepala Sekolah',
    principalBio: 'Memimpin SMA Negeri 01 Nusantara sejak 2021. Berpengalaman lebih dari 20 tahun di bidang pendidikan dan berkomitmen membangun pembelajaran yang inklusif serta berpusat pada siswa.',
    teacherProfiles: [
        { id: 1, name: 'Ahmad Fajar, S.Pd.', subject: 'Matematika', bio: 'Pembimbing olimpiade matematika dan penggemar pembelajaran berbasis proyek.' },
        { id: 2, name: 'Dewi Lestari, M.Pd.', subject: 'Bahasa Indonesia', bio: 'Mengembangkan budaya literasi dan komunitas menulis siswa.' },
        { id: 3, name: 'Budi Santoso, S.Si.', subject: 'Fisika', bio: 'Mengajak siswa memahami sains melalui eksperimen dan observasi.' },
        { id: 4, name: 'Nadia Putri, S.Pd.', subject: 'Bahasa Inggris', bio: 'Mendampingi siswa membangun kepercayaan diri berkomunikasi global.' },
    ],
};

const demoMedia: MediaItem[] = [
    { id: -1, name: 'Suasana belajar di kelas.jpg', type: 'image/jpeg', data: '/media-demo/kelas-belajar.jpg', isDemo: true },
    { id: -2, name: 'Koleksi buku sekolah.jpg', type: 'image/jpeg', data: '/media-demo/perpustakaan.jpg', isDemo: true },
    { id: -3, name: 'Gedung sekolah.jpg', type: 'image/jpeg', data: '/media-demo/gedung-sekolah.jpg', isDemo: true },
];

const navigation: { id: Page; label: string; group: string }[] = [
    { id: 'dashboard', label: 'Ringkasan', group: 'UTAMA' },
    { id: 'profile', label: 'Profil sekolah', group: 'KONTEN WEBSITE' },
    { id: 'news', label: 'Berita & artikel', group: 'KONTEN WEBSITE' },
    { id: 'events', label: 'Agenda sekolah', group: 'KONTEN WEBSITE' },
    { id: 'media', label: 'Pustaka media', group: 'KONTEN WEBSITE' },
    { id: 'admissions', label: 'PPDB', group: 'LAYANAN' },
    { id: 'settings', label: 'Pengaturan website', group: 'KONFIGURASI' },
];

const defaultNews: NewsPost[] = [
    { id: 1, title: 'Siswa SMA Nusantara Raih Prestasi Olimpiade Sains', category: 'Prestasi', summary: 'Tim siswa membawa pulang medali dari kompetisi sains tingkat provinsi.', status: 'Terbit', date: '2026-10-12' },
    { id: 2, title: 'Pekan Literasi Kembali Hadir di Sekolah', category: 'Kegiatan', summary: 'Beragam kegiatan membaca dan berbagi cerita berlangsung sepanjang pekan.', status: 'Draft', date: '2026-10-10' },
];

const defaultEvents: SchoolEvent[] = [
    { id: 1, title: 'Pentas Seni Akhir Semester', date: '2026-10-24', location: 'Aula utama', description: 'Panggung karya dan penampilan siswa.' },
    { id: 2, title: 'Pertemuan Orang Tua Siswa', date: '2026-10-29', location: 'Ruang serbaguna', description: 'Diskusi perkembangan belajar bersama wali kelas.' },
];

const defaultAdmissions: Admissions = {
    title: 'Penerimaan Peserta Didik Baru 2027/2028',
    period: '2027-06-01',
    quota: '240',
    requirements: 'Ijazah/SKL, kartu keluarga, akta kelahiran, dan pas foto terbaru.',
    contact: 'ppdb@smanusantara.sch.id',
};

const defaultSettings: SiteSettings = {
    title: 'SMA Negeri 01 Nusantara',
    description: 'Tumbuh, berkarya, dan memberi arti.',
    email: 'halo@smanusantara.sch.id',
    isPublic: true,
};

const LOGIN_USER = 'Admin';
const LOGIN_PASSWORD = 'Admin123';

function readStored<T>(key: string, fallback: T): T {
    try {
        const saved = window.localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : fallback;
    } catch {
        return fallback;
    }
}

const App: React.FC = () => {
    const [page, setPage] = useState<Page>('dashboard');
    const [profile, setProfile] = useState<Profile>(() => ({ ...defaultProfile, ...readStored('school-profile', defaultProfile) }));
    const [media, setMedia] = useState<MediaItem[]>(() => readStored('school-media', []));
    const [news, setNews] = useState<NewsPost[]>(() => readStored('school-news', defaultNews));
    const [events, setEvents] = useState<SchoolEvent[]>(() => readStored('school-events', defaultEvents));
    const [admissions, setAdmissions] = useState<Admissions>(() => readStored('school-admissions', defaultAdmissions));
    const [applicants, setApplicants] = useState<Applicant[]>(() => readStored('school-applicants', []));
    const [settings, setSettings] = useState<SiteSettings>(() => readStored('school-settings', defaultSettings));
    const [authenticated, setAuthenticated] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loginError, setLoginError] = useState('');
    const [notice, setNotice] = useState('');
    const [helpOpen, setHelpOpen] = useState(false);

    useEffect(() => {
        window.localStorage.setItem('school-profile', JSON.stringify(profile));
    }, [profile]);

    useEffect(() => {
        try {
            window.localStorage.setItem('school-media', JSON.stringify(media));
        } catch {
            setNotice('Penyimpanan penuh. Hapus beberapa media lalu coba lagi.');
        }
    }, [media]);

    useEffect(() => {
        const demoSeedKey = 'school-media-demo-seeded';
        if (window.localStorage.getItem(demoSeedKey)) return;
        setMedia((current) => current.length > 0 ? current : demoMedia);
        window.localStorage.setItem(demoSeedKey, 'true');
    }, []);

    useEffect(() => { window.localStorage.setItem('school-news', JSON.stringify(news)); }, [news]);
    useEffect(() => { window.localStorage.setItem('school-events', JSON.stringify(events)); }, [events]);
    useEffect(() => { window.localStorage.setItem('school-admissions', JSON.stringify(admissions)); }, [admissions]);
    useEffect(() => { window.localStorage.setItem('school-applicants', JSON.stringify(applicants)); }, [applicants]);
    useEffect(() => { window.localStorage.setItem('school-settings', JSON.stringify(settings)); }, [settings]);

    useEffect(() => {
        if (!notice) return undefined;
        const timer = window.setTimeout(() => setNotice(''), 3200);
        return () => window.clearTimeout(timer);
    }, [notice]);

    const updateProfile = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.currentTarget;
        setProfile((current) => ({ ...current, [name]: value }));
    };

    const saveProfile = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        window.localStorage.setItem('school-profile', JSON.stringify(profile));
        setNotice('Profil sekolah berhasil disimpan.');
    };

    const handleLogin = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (username !== LOGIN_USER || password !== LOGIN_PASSWORD) {
            setLoginError('User atau kata sandi salah.');
            return;
        }
        setLoginError('');
        setAuthenticated(true);
    };

    const addMedia = (event: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.currentTarget.files || []);
        files.forEach((file) => {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result !== 'string') return;
                setMedia((current) => [{ id: Date.now() + Math.random(), name: file.name, type: file.type, data: reader.result as string }, ...current]);
            };
            reader.readAsDataURL(file);
        });
        event.currentTarget.value = '';
    };

    const title = navigation.find((item) => item.id === page)?.label || 'Ringkasan';

    if (!authenticated) {
        return (
            <main className="login-screen">
                <section className="login-panel">
                    <BrandMark />
                    <p className="eyebrow">RUANG KERJA SEKOLAH</p>
                    <h1>Selamat datang<br />kembali.</h1>
                    <p className="muted">Masuk untuk mengelola informasi sekolah Anda.</p>
                    <form onSubmit={handleLogin}>
                        <label>User<input type="text" value={username} onChange={(event) => { setUsername(event.currentTarget.value); setLoginError(''); }} autoComplete="username" required aria-invalid={loginError ? true : undefined} aria-describedby={loginError ? 'login-error' : undefined} /></label>
                        <label>Kata sandi
                            <span className="password-field">
                                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => { setPassword(event.currentTarget.value); setLoginError(''); }} autoComplete="current-password" required aria-invalid={loginError ? true : undefined} aria-describedby={loginError ? 'login-error' : undefined} />
                                <button type="button" className="password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>{showPassword ? 'Sembunyikan' : 'Lihat'}</button>
                            </span>
                        </label>
                        {loginError && <p id="login-error" className="login-error" role="alert">{loginError}</p>}
                        <button className="button button-primary button-wide" type="submit">Masuk <span aria-hidden="true">-&gt;</span></button>
                    </form>
                    <p className="login-note">Mode pratinjau lokal. Form ini tidak mengirim data ke server.</p>
                </section>
                <aside className="login-art"><div className="art-sun" /><div className="art-copy"><span>SEKOLAH ADALAH</span><strong>tempat masa<br />depan dimulai.</strong><small>Belajar hari ini, memberi arti esok hari.</small></div><div className="art-lines" /></aside>
            </main>
        );
    }

    return (
        <div className="workspace">
            <aside className="sidebar">
                <div className="sidebar-brand"><BrandMark /><div><strong>RuangSekolah</strong><span>CONTENT STUDIO</span></div></div>
                <div className="school-switcher"><div className="school-avatar">SN</div><div><strong>{profile.name}</strong><span>Website sekolah</span></div><span className="switch-chevron">v</span></div>
                <p className="nav-caption">NAVIGASI</p>
                <nav className="main-nav" aria-label="Navigasi utama">
                    {navigation.map((item, index) => <React.Fragment key={item.id}>
                        {(index === 0 || item.group !== navigation[index - 1].group) && <span className="nav-group-label">{item.group}</span>}
                        <button type="button" className={`nav-link nav-${item.id} ${page === item.id ? 'active' : ''}`} onClick={() => setPage(item.id)}><span className="nav-mark"><NavIcon name={item.id} /></span>{item.label}{item.id === 'media' && media.length > 0 && <span className="nav-count">{media.length}</span>}</button>
                    </React.Fragment>)}
                </nav>
                <div className="sidebar-bottom"><div className="help-panel"><span className="help-spark">+</span><strong>Butuh bantuan?</strong><p>Tim kami siap membantu pengelolaan website sekolah.</p><button type="button" onClick={() => setHelpOpen(true)}>Hubungi tim <span aria-hidden="true">-&gt;</span></button></div><div className="sidebar-user"><div className="user-avatar">AD</div><div><strong>Admin Sekolah</strong><span>Administrator</span></div><button type="button" aria-label="Keluar" title="Keluar" onClick={() => setAuthenticated(false)}>...</button></div></div>
            </aside>

            <main className="main-area">
                <header className="topbar">
                    <div className="breadcrumb"><span>Ruang kerja</span><span className="crumb-divider">/</span><strong>{title}</strong></div>
                    <div className="topbar-actions">
                        <span className="autosave"><i /> Tersimpan otomatis</span>
                        <button className="icon-button help-open-button" type="button" aria-label="Bantuan" title="Bantuan" onClick={() => setHelpOpen(true)}>
                            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.3 2.3 0 1 1 3.7 1.8c-1 .7-1.5 1.1-1.5 2.4M12 16.7h.01"/></svg>
                        </button>
                        <NotificationCenter news={news} events={events} applicants={applicants} isPublic={settings.isPublic} onNavigate={setPage} />
                        <button className="top-avatar" type="button" onClick={() => setAuthenticated(false)} aria-label="Buka akun">AD</button>
                    </div>
                </header>

                <div className="page-content">
                    {page === 'dashboard' && <Dashboard profile={profile} mediaCount={media.length} news={news} events={events} applicantCount={applicants.length} isPublic={settings.isPublic} onNavigate={setPage} />}
                    {page === 'profile' && <SchoolProfilePage profile={profile} onProfileChange={setProfile} onProfileFieldChange={updateProfile} onSave={saveProfile} onPeopleSaved={() => setNotice('Sambutan dan profil tenaga pendidik berhasil disimpan.')} media={media} news={news} events={events} />}
                    {page === 'media' && <MediaLibrary media={media} onUpload={addMedia} onDelete={(id) => setMedia((items) => items.filter((item) => item.id !== id))} />}
                    {page === 'news' && <NewsManager news={news} onChange={setNews} />}
                    {page === 'events' && <EventsManager events={events} onChange={setEvents} />}
                    {page === 'admissions' && <AdmissionsManager value={admissions} onChange={setAdmissions} applicants={applicants} onApplicantsChange={setApplicants} onNotice={setNotice} onSave={() => setNotice('Informasi PPDB berhasil disimpan.')} />}
                    {page === 'settings' && <SiteSettingsEditor value={settings} onChange={setSettings} onSave={() => setNotice('Pengaturan website berhasil disimpan.')} />}
                </div>
            </main>
            {notice && <div className="toast" role="status">{notice}</div>}
            {helpOpen && <HelpCenter schoolName={profile.name} onClose={() => setHelpOpen(false)} onNavigate={(target) => { setPage(target); setHelpOpen(false); }} onNotice={setNotice} />}
        </div>
    );
};

function HelpCenter({ schoolName, onClose, onNavigate, onNotice }: { schoolName: string; onClose: () => void; onNavigate: (page: Page) => void; onNotice: (message: string) => void }) {
    const supportEmail = 'halo@ruangsekolah.id';
    const [emailCopied, setEmailCopied] = useState(false);
    const emailSubject = encodeURIComponent(`Bantuan website - ${schoolName}`);
    const emailBody = encodeURIComponent(`Halo tim RuangSekolah,\n\nSaya membutuhkan bantuan untuk website ${schoolName}.\n\nKendala yang saya alami:\n`);

    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [onClose]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(supportEmail);
            setEmailCopied(true);
            onNotice('Email dukungan berhasil disalin.');
        } catch {
            onNotice(`Email dukungan: ${supportEmail}`);
        }
    };

    return <div className="help-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <section className="help-dialog" role="dialog" aria-modal="true" aria-labelledby="help-title">
            <header className="help-dialog-header"><div className="help-dialog-icon">?</div><div><span className="preview-kicker">RUANGSEKOLAH SUPPORT</span><h2 id="help-title">Apa yang bisa kami bantu?</h2><p>Pilih topik untuk langsung membuka bagian yang Anda perlukan.</p></div><button type="button" className="help-dialog-close" aria-label="Tutup bantuan" onClick={onClose}>×</button></header>
            <div className="help-shortcuts"><button type="button" onClick={() => onNavigate('profile')}><span className="help-shortcut-icon help-profile-icon">P</span><span><strong>Profil sekolah</strong><small>Identitas, sambutan, dan guru</small></span><b aria-hidden="true">-&gt;</b></button><button type="button" onClick={() => onNavigate('media')}><span className="help-shortcut-icon help-media-icon">M</span><span><strong>Pustaka media</strong><small>Unggah foto atau dokumen</small></span><b aria-hidden="true">-&gt;</b></button><button type="button" onClick={() => onNavigate('admissions')}><span className="help-shortcut-icon help-admission-icon">D</span><span><strong>PPDB</strong><small>Data calon siswa dan status seleksi</small></span><b aria-hidden="true">-&gt;</b></button></div>
            <div className="help-faq"><span className="preview-kicker">INFO PENTING</span><p><strong>Di mana data disimpan?</strong><span>Data demo tersimpan di browser dan perangkat ini, belum disinkronkan ke server.</span></p><p><strong>Bagaimana menghubungi tim?</strong><span>Kirim email dengan rincian kendala. Nama sekolah sudah disertakan pada subjek.</span></p></div>
            <footer className="help-dialog-footer"><div><span className="support-email-mark">@</span><span><strong>{supportEmail}</strong><small>Tim dukungan RuangSekolah</small></span></div><div><button type="button" className="button button-outline" onClick={copyEmail}>{emailCopied ? 'Email tersalin' : 'Salin email'}</button><a className="button button-dark" href={`mailto:${supportEmail}?subject=${emailSubject}&body=${emailBody}`}>Tulis email <span aria-hidden="true">-&gt;</span></a></div></footer>
        </section>
    </div>;
}

const BrandMark: React.FC = () => <div className="brand-mark" aria-hidden="true"><span /><span /><span /></div>;

function SchoolCrest() {
    return <svg className="school-crest" viewBox="0 0 48 48" role="img" aria-label="Lambang SMA Negeri 01 Nusantara">
        <defs>
            <linearGradient id="crest-fill" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse"><stop stopColor="#39845c"/><stop offset="1" stopColor="#285875"/></linearGradient>
        </defs>
        <path d="M24 3.5 41 10v12.2c0 10.1-6.9 17.7-17 22.3C13.9 39.9 7 32.3 7 22.2V10l17-6.5Z" fill="url(#crest-fill)" stroke="#fff" strokeWidth="1.5"/>
        <path d="M15.5 16.8a8.5 8.5 0 0 1 17 0" fill="none" stroke="#f4c77d" strokeLinecap="round" strokeWidth="2.4"/>
        <circle cx="24" cy="13" r="3.2" fill="#f6d38b"/>
        <path d="M13.5 22.1c4.1-1.1 7.6-.4 10.5 2.1 2.9-2.5 6.4-3.2 10.5-2.1v10.4c-4.1-1-7.6-.3-10.5 2.2-2.9-2.5-6.4-3.2-10.5-2.2V22.1Z" fill="#f8fbf2" stroke="#d5e8d9" strokeLinejoin="round" strokeWidth="1.2"/>
        <path d="M24 24.2v10.5M16.8 25.6c2.1-.2 3.7.2 5.1 1.1m9.3-1.1c-2.1-.2-3.7.2-5.1 1.1" fill="none" stroke="#77a987" strokeLinecap="round" strokeWidth="1.2"/>
    </svg>;
}

function NavIcon({ name }: { name: Page }) {
    const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
    let shape: React.ReactNode;

    switch (name) {
        case 'dashboard':
            shape = <><rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/></>;
            break;
        case 'profile':
            shape = <><circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.5-3.2 2.8-5 6.5-5s6 1.8 6.5 5"/></>;
            break;
        case 'news':
            shape = <><path d="M5 4.5h13a1.5 1.5 0 0 1 1.5 1.5v13H6.5A2.5 2.5 0 0 1 4 16.5v-10A2 2 0 0 1 5 4.5Z"/><path d="M8 8h7M8 11.5h7M8 15h4"/><path d="M4 16.5A2.5 2.5 0 0 0 6.5 19"/></>;
            break;
        case 'events':
            shape = <><rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16M8 13.5h2M14 13.5h2M8 17h2"/></>;
            break;
        case 'media':
            shape = <><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m5 17 4.5-4.5 3 3 2.5-2.5 4 4"/></>;
            break;
        case 'admissions':
            shape = <><path d="M8 4.5h8a2 2 0 0 1 2 2v14H6v-14a2 2 0 0 1 2-2Z"/><path d="M9 4.5V3h6v1.5M9 10h6M9 13.5h6M9 17h3"/></>;
            break;
        case 'settings':
            shape = <><circle cx="12" cy="12" r="3"/><path d="m19.2 13.8 1.1.9-1.5 2.6-1.4-.5a7.6 7.6 0 0 1-1.7 1l-.2 1.5h-3l-.3-1.5a7.6 7.6 0 0 1-1.7-1l-1.4.5-1.5-2.6 1.1-.9a7 7 0 0 1 0-2l-1.1-.9 1.5-2.6 1.4.5a7.6 7.6 0 0 1 1.7-1l.3-1.5h3l.2 1.5a7.6 7.6 0 0 1 1.7 1l1.4-.5 1.5 2.6-1.1.9a7 7 0 0 1 0 2Z" transform="translate(-1 -1) scale(.98)"/></>;
            break;
        default:
            shape = <circle cx="12" cy="12" r="7"/>;
    }

    return <svg aria-hidden="true" viewBox="0 0 24 24" {...common}>{shape}</svg>;
}

type NotificationKind = 'news' | 'event' | 'applicant' | 'website';
type NotificationEntry = { id: string; kind: NotificationKind; title: string; detail: string; label: string; target: Page };

function NotificationCenter({ news, events, applicants, isPublic, onNavigate }: { news: NewsPost[]; events: SchoolEvent[]; applicants: Applicant[]; isPublic: boolean; onNavigate: (page: Page) => void }) {
    const [open, setOpen] = useState(false);
    const [readIds, setReadIds] = useState<string[]>(() => readStored('school-notification-read', []));
    const rootRef = useRef<HTMLDivElement>(null);
    const today = new Date().toISOString().slice(0, 10);
    const drafts = news.filter((post) => post.status === 'Draft');
    const nextEvent = [...events].filter((event) => event.date >= today).sort((first, second) => first.date.localeCompare(second.date))[0];
    const newApplicants = applicants.filter((applicant) => applicant.status === 'Baru');
    const notifications: NotificationEntry[] = [];

    if (drafts.length > 0) {
        notifications.push({ id: `drafts-${drafts.map((post) => post.id).join('-')}`, kind: 'news', title: 'Berita menunggu tinjauan', detail: `${drafts.length} draf tersimpan, termasuk “${drafts[0].title}”.`, label: 'PUBLIKASI', target: 'news' });
    }
    if (nextEvent) {
        notifications.push({ id: `event-${nextEvent.id}`, kind: 'event', title: 'Agenda mendatang', detail: `${new Date(`${nextEvent.date}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' })} · ${nextEvent.title}`, label: 'AGENDA', target: 'events' });
    }
    if (newApplicants.length > 0) {
        notifications.push({ id: `applicants-${newApplicants.map((applicant) => applicant.id).join('-')}`, kind: 'applicant', title: 'Pendaftar baru', detail: `${newApplicants.length} calon siswa menunggu verifikasi data.`, label: 'PPDB', target: 'admissions' });
    }
    if (!isPublic) {
        notifications.push({ id: 'website-inactive', kind: 'website', title: 'Website sedang nonaktif', detail: 'Buka pengaturan untuk meninjau status website.', label: 'WEBSITE', target: 'settings' });
    }

    const unreadCount = notifications.filter((item) => !readIds.includes(item.id)).length;

    useEffect(() => {
        window.localStorage.setItem('school-notification-read', JSON.stringify(readIds));
    }, [readIds]);

    useEffect(() => {
        if (!open) return undefined;
        const closeOnOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', closeOnOutside);
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('pointerdown', closeOnOutside);
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, [open]);

    const markAllRead = () => setReadIds((current) => Array.from(new Set([...current, ...notifications.map((item) => item.id)])));
    const openNotification = (item: NotificationEntry) => {
        setReadIds((current) => current.includes(item.id) ? current : [...current, item.id]);
        setOpen(false);
        onNavigate(item.target);
    };

    return <div className="notification-wrap" ref={rootRef}>
        <button className={`icon-button notification-button ${open ? 'is-open' : ''}`} type="button" aria-label={`Notifikasi${unreadCount ? `, ${unreadCount} belum dibaca` : ''}`} aria-expanded={open} aria-controls="notification-panel" title="Notifikasi" onClick={() => setOpen((current) => !current)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>
            {unreadCount > 0 && <span className="notification-badge" aria-hidden="true">{unreadCount > 9 ? '9+' : unreadCount}</span>}
        </button>
        {open && <section className="notification-panel" id="notification-panel" aria-label="Daftar notifikasi">
            <header className="notification-panel-heading"><div><span className="preview-kicker">RUANG ADMIN</span><h2>Notifikasi</h2><p>{unreadCount ? `${unreadCount} belum dibaca` : 'Semua sudah dibaca'}</p></div><button type="button" className="notification-read-all" onClick={markAllRead} disabled={unreadCount === 0}>Tandai semua dibaca</button></header>
            {notifications.length > 0 ? <div className="notification-list">{notifications.map((item) => <button type="button" className={`notification-item ${readIds.includes(item.id) ? 'read' : 'unread'}`} key={item.id} onClick={() => openNotification(item)}><span className={`notification-kind ${item.kind}`}><NotificationGlyph kind={item.kind}/></span><span className="notification-copy"><small>{item.label}</small><strong>{item.title}</strong><span>{item.detail}</span></span>{!readIds.includes(item.id) && <i className="notification-unread-dot"/>}</button>)}</div> : <div className="notification-empty"><span>✓</span><strong>Belum ada pemberitahuan</strong><p>Aktivitas baru dari konten, agenda, dan PPDB akan muncul di sini.</p></div>}
            <footer className="notification-panel-footer">Diperbarui otomatis dari aktivitas website sekolah</footer>
        </section>}
    </div>;
}

function NotificationGlyph({ kind }: { kind: NotificationKind }) {
    let content: React.ReactNode;
    switch (kind) {
        case 'news': content = <><path d="M5 4.5h13a1.5 1.5 0 0 1 1.5 1.5v13H6.5A2.5 2.5 0 0 1 4 16.5v-10a2 2 0 0 1 1-2Z"/><path d="M8 8h7M8 11.5h7M8 15h4"/></>; break;
        case 'event': content = <><rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16M8 14h3"/></>; break;
        case 'applicant': content = <><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.4-3.1 2.2-4.7 5.5-4.7s5.1 1.6 5.5 4.7M17 8v6M14 11h6"/></>; break;
        case 'website': content = <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>; break;
    }
    return <svg aria-hidden="true" viewBox="0 0 24 24">{content}</svg>;
}

function SchoolProfilePage({ profile, onProfileChange, onProfileFieldChange, onSave, onPeopleSaved, media, news, events }: {
    profile: Profile;
    onProfileChange: React.Dispatch<React.SetStateAction<Profile>>;
    onProfileFieldChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSave: (event: FormEvent<HTMLFormElement>) => void;
    onPeopleSaved: () => void;
    media: MediaItem[];
    news: NewsPost[];
    events: SchoolEvent[];
}) {
    const [mode, setMode] = useState<'preview' | 'edit'>('preview');
    const heroImage = media.find((item) => item.type.startsWith('image/'))?.data || '/media-demo/gedung-sekolah.jpg';
    const publishedNews = news.filter((item) => item.status === 'Terbit').slice(0, 3);
    const upcomingEvents = [...events].sort((first, second) => first.date.localeCompare(second.date)).slice(0, 3);

    return <>
        <div className="profile-mode-bar"><div><p className="eyebrow">PROFIL SEKOLAH</p><strong>{mode === 'preview' ? 'Pratinjau website sekolah' : 'Editor konten profil'}</strong></div><div className="profile-mode-switch" role="tablist" aria-label="Mode profil sekolah"><button type="button" role="tab" aria-selected={mode === 'preview'} className={mode === 'preview' ? 'active' : ''} onClick={() => setMode('preview')}>Pratinjau website</button><button type="button" role="tab" aria-selected={mode === 'edit'} className={mode === 'edit' ? 'active' : ''} onClick={() => setMode('edit')}>Edit konten</button></div></div>
        {mode === 'edit' ? <><ProfileEditor profile={profile} onChange={onProfileFieldChange} onSubmit={onSave} /><ProfilePeopleEditor profile={profile} onProfileChange={onProfileChange} onSaved={onPeopleSaved} /></> : <div className="school-public-preview">
            <section className="school-profile-hero"><img src={heroImage} alt="Suasana lingkungan SMA Negeri 01 Nusantara"/><div className="school-hero-shade"/><div className="school-hero-content"><span className="school-hero-kicker"><i/> CERITA SEKOLAH KAMI</span><p className="school-hero-pretitle">SELAMAT DATANG DI</p><h1>{profile.name}</h1><p className="school-hero-tagline">{profile.tagline}</p><button className="school-hero-link" type="button" onClick={() => document.getElementById('school-story')?.scrollIntoView({ behavior: 'smooth' })}>Kenali sekolah kami <span aria-hidden="true">-&gt;</span></button></div><div className="hero-school-seal"><span>SN</span><small>EST. {profile.established}</small></div></section>
            <section className="school-facts" aria-label="Fakta sekolah"><div><strong>{profile.established || '-'}</strong><span>Tahun berdiri</span></div><div><strong>{profile.students || '0'}</strong><span>Peserta didik</span></div><div><strong>{profile.teachers || '0'}</strong><span>Tenaga pendidik</span></div><div><strong>{events.length.toString().padStart(2, '0')}</strong><span>Agenda mendatang</span></div></section>
            <section className="school-story-section" id="school-story"><div className="school-story-intro"><span className="preview-kicker">TENTANG KAMI <i>/ 01</i></span><h2>Tempat setiap potensi<br/><em>menemukan arah.</em></h2><p>{profile.about}</p><div className="school-address"><span className="address-pin">+</span><span><strong>Kunjungi kami</strong><small>{profile.address}</small></span></div></div><div className="school-values"><article><span className="value-index">A</span><div><h3>Visi</h3><p>{profile.vision}</p></div></article><article><span className="value-index value-coral">B</span><div><h3>Misi</h3><p>{profile.mission}</p></div></article></div></section>
            <section className="principal-welcome"><div className="welcome-index">PESAN<br/>KEPALA<br/>SEKOLAH</div><div className="welcome-quote"><span className="quote-mark">“</span><blockquote>{profile.welcomeMessage}</blockquote><div className="principal-signature"><span className="principal-preview-seal">{profile.principalName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'KS'}</span><span><strong>{profile.principalName}</strong><small>{profile.principalTitle}</small></span></div></div><div className="principal-bio"><span className="preview-kicker">KEPEMIMPINAN</span><h3>{profile.principalName}</h3><p>{profile.principalBio}</p><span className="bio-rule"/></div></section>
            <section className="school-teachers-section"><div className="school-section-heading"><div><span className="preview-kicker">ORANG-ORANG DI BALIK CERITA <i>/ 02</i></span><h2>Guru yang menginspirasi.</h2></div><span className="teacher-total">{profile.teacherProfiles.length.toString().padStart(2, '0')} PENDIDIK</span></div><div className="public-teacher-grid">{profile.teacherProfiles.slice(0, 4).map((teacher, index) => <article className="public-teacher-card" key={teacher.id}><div className={`public-teacher-photo teacher-tone-${index % 4}`}>{teacher.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'G'}<span>0{index + 1}</span></div><strong>{teacher.name}</strong><small>{teacher.subject}</small><p>{teacher.bio}</p></article>)}</div></section>
            <section className="school-updates-section"><div className="school-section-heading"><div><span className="preview-kicker">KABAR KOMUNITAS <i>/ 03</i></span><h2>Aktif tumbuh bersama.</h2></div><span className="teacher-total">{publishedNews.length.toString().padStart(2, '0')} KABAR TERBIT</span></div><div className="school-updates-grid"><div className="school-news-column"><h3>Berita pilihan</h3>{publishedNews.length ? publishedNews.map((item) => <article className="school-news-item" key={item.id}><span className="news-category-mark">{item.category.slice(0, 1)}</span><div><small>{item.category} <i>/</i> {item.date}</small><strong>{item.title}</strong><p>{item.summary}</p></div></article>) : <p className="preview-empty-note">Cerita terbaru dari sekolah akan hadir di sini.</p>}</div><div className="school-events-column"><h3>Agenda sekolah</h3>{upcomingEvents.length ? upcomingEvents.map((item) => <article className="school-event-item" key={item.id}><div><strong>{new Date(`${item.date}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit' })}</strong><small>{new Date(`${item.date}T00:00:00`).toLocaleDateString('id-ID', { month: 'short' })}</small></div><span><strong>{item.title}</strong><small>{item.location} <i>/</i> {item.description}</small></span></article>) : <p className="preview-empty-note">Agenda kegiatan sekolah akan hadir di sini.</p>}</div></div></section>
            <footer className="school-profile-footer"><BrandMark/><span>{profile.name}</span><small>{profile.address} <i>/</i> {profile.email} <i>/</i> {profile.phone}</small></footer>
        </div>}
    </>;
}

function Dashboard({ profile, mediaCount, news, events, applicantCount, isPublic, onNavigate }: { profile: Profile; mediaCount: number; news: NewsPost[]; events: SchoolEvent[]; applicantCount: number; isPublic: boolean; onNavigate: (page: Page) => void }) {
    const now = new Date();
    const dateLabel = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
    const upcomingEvents = [...events].filter((event) => event.date >= now.toISOString().slice(0, 10)).sort((first, second) => first.date.localeCompare(second.date)).slice(0, 3);
    const recentNews = [...news].sort((first, second) => second.date.localeCompare(first.date)).slice(0, 3);
    const draftCount = news.filter((post) => post.status === 'Draft').length;
    const welcomeComplete = Boolean(profile.welcomeMessage && profile.principalName && profile.teacherProfiles.length > 0);

    return <>
        <div className="page-heading dashboard-heading"><div><p className="eyebrow">RUANG ADMIN <span className="eyebrow-dot">/</span> {dateLabel.toLocaleUpperCase('id-ID')}</p><h1>Ringkasan aktivitas</h1><p className="heading-description">Pantau kondisi website dan lanjutkan pekerjaan terakhir Anda.</p></div><button type="button" className="button button-dark" onClick={() => onNavigate('news')}><span className="button-plus">+</span> Buat berita</button></div>
        <section className="dashboard-site-strip"><div className="site-identity-mark"><SchoolCrest /></div><div className="dashboard-site-name"><span className="preview-kicker">WEBSITE SEKOLAH</span><strong>{profile.name}</strong><small>{profile.tagline}</small></div><span className={`site-live-status ${isPublic ? 'live' : 'offline'}`}><i/>{isPublic ? 'Website aktif' : 'Website nonaktif'}</span><button type="button" className="button button-outline dashboard-profile-link" onClick={() => onNavigate('profile')}>Lihat profil <span aria-hidden="true">-&gt;</span></button></section>
        <section className="dashboard-metrics" aria-label="Status konten website"><button className="dashboard-metric metric-news" type="button" onClick={() => onNavigate('news')}><span className="metric-icon">B</span><span className="metric-label">Berita tersimpan</span><strong>{String(news.length).padStart(2,'0')}</strong><small>{draftCount ? `${draftCount} draf menunggu` : 'Semua siap ditinjau'}</small><span className="metric-arrow">-&gt;</span></button><button className="dashboard-metric metric-events" type="button" onClick={() => onNavigate('events')}><span className="metric-icon">A</span><span className="metric-label">Agenda mendatang</span><strong>{String(upcomingEvents.length).padStart(2,'0')}</strong><small>Kegiatan terjadwal</small><span className="metric-arrow">-&gt;</span></button><button className="dashboard-metric metric-media" type="button" onClick={() => onNavigate('media')}><span className="metric-icon">M</span><span className="metric-label">Aset media</span><strong>{String(mediaCount).padStart(2,'0')}</strong><small>Foto dan dokumen</small><span className="metric-arrow">-&gt;</span></button><button className="dashboard-metric metric-applicants" type="button" onClick={() => onNavigate('admissions')}><span className="metric-icon">P</span><span className="metric-label">Pendaftar PPDB</span><strong>{String(applicantCount).padStart(2,'0')}</strong><small>Data calon siswa</small><span className="metric-arrow">-&gt;</span></button></section>
        <div className="dashboard-columns"><section className="panel dashboard-work-panel"><div className="dashboard-section-heading"><div><span className="preview-kicker">RUANG KERJA</span><h2>Lanjutkan dari sini</h2><p>Tindakan yang membantu website tetap lengkap dan segar.</p></div><span className="dashboard-section-mark">01</span></div><div className="dashboard-task-list"><button type="button" onClick={() => onNavigate('profile')}><span className={`task-check ${profile.about && profile.vision ? 'done' : ''}`}>{profile.about && profile.vision ? '✓' : '1'}</span><span><strong>Periksa profil sekolah</strong><small>Identitas, visi, misi, sambutan, dan guru</small></span><b aria-hidden="true">-&gt;</b></button><button type="button" onClick={() => onNavigate('news')}><span className={`task-check ${draftCount ? 'pending' : 'done'}`}>{draftCount || '✓'}</span><span><strong>{draftCount ? 'Tinjau berita yang masih draf' : 'Kelola berita sekolah'}</strong><small>{draftCount ? `${draftCount} berita belum diterbitkan` : 'Tambahkan kabar dan prestasi terbaru'}</small></span><b aria-hidden="true">-&gt;</b></button><button type="button" onClick={() => onNavigate('media')}><span className="task-check task-media">3</span><span><strong>Perbarui galeri media</strong><small>Tambahkan foto kegiatan dan fasilitas</small></span><b aria-hidden="true">-&gt;</b></button>{!welcomeComplete && <button type="button" onClick={() => onNavigate('profile')}><span className="task-check pending">!</span><span><strong>Lengkapi sambutan dan profil guru</strong><small>Konten pengenalan sekolah belum lengkap</small></span><b aria-hidden="true">-&gt;</b></button>}</div></section>
            <section className="panel dashboard-events-panel"><div className="dashboard-section-heading"><div><span className="preview-kicker">KALENDER SEKOLAH</span><h2>Agenda terdekat</h2><p>Yang akan berlangsung berikutnya.</p></div><button className="text-button" type="button" onClick={() => onNavigate('events')}>Semua agenda <span aria-hidden="true">-&gt;</span></button></div>{upcomingEvents.length ? <div className="dashboard-event-list">{upcomingEvents.map((event) => <article key={event.id}><div className="dashboard-date-badge"><strong>{new Date(`${event.date}T00:00:00`).toLocaleDateString('id-ID',{day:'2-digit'})}</strong><small>{new Date(`${event.date}T00:00:00`).toLocaleDateString('id-ID',{month:'short'})}</small></div><div><strong>{event.title}</strong><small>{event.location || 'Lokasi belum ditentukan'}</small></div></article>)}</div> : <p className="dashboard-empty-note">Belum ada agenda mendatang. Tambahkan jadwal baru.</p>}<button className="button button-outline dashboard-add-event" type="button" onClick={() => onNavigate('events')}><span className="button-plus">+</span> Tambah agenda</button></section></div>
        <section className="panel dashboard-news-panel"><div className="dashboard-section-heading"><div><span className="preview-kicker">PUBLIKASI TERBARU</span><h2>Berita sekolah</h2></div><button className="text-button" type="button" onClick={() => onNavigate('news')}>Kelola berita <span aria-hidden="true">-&gt;</span></button></div><div className="dashboard-news-list">{recentNews.map((post) => <article key={post.id}><span className={`news-status-dot ${post.status === 'Terbit' ? 'published' : ''}`}/><div><strong>{post.title}</strong><small>{post.category} <i>/</i> {post.date}</small></div><span className={`status-tag ${post.status === 'Terbit' ? 'published' : ''}`}>{post.status}</span></article>)}{recentNews.length === 0 && <p className="dashboard-empty-note">Belum ada berita. Tulis kabar pertama sekolah Anda.</p>}</div></section>
    </>;
}

function StatCard({ label, value, note, icon, tone }: { label: string; value: string; note: string; icon: string; tone: string }) {
    return <article className={`stat-card stat-${tone}`}><div className={`stat-icon ${tone}`}>{icon}</div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-note">{note}</span></article>;
}

function ProfileEditor({ profile, onChange, onSubmit }: { profile: Profile; onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
    return <><div className="page-heading compact-heading"><div><p className="eyebrow">KONTEN WEBSITE <span className="eyebrow-dot">/</span> IDENTITAS</p><h1>Profil sekolah</h1><p className="heading-description">Ceritakan siapa Anda dan hal yang membuat sekolah ini istimewa.</p></div><span className="edit-status"><i /> Draf tersimpan otomatis</span></div><form className="editor-layout" onSubmit={onSubmit}><div className="editor-main"><section className="panel form-panel"><div className="form-section-title"><span>01</span><div><h2>Informasi dasar</h2><p>Nama dan gambaran singkat sekolah.</p></div></div><div className="form-fields"><label>Nama sekolah<input name="name" value={profile.name} onChange={onChange} required /></label><label>Kalimat utama<input name="tagline" value={profile.tagline} onChange={onChange} placeholder="Kalimat singkat tentang sekolah" /></label><label className="field-full">Tentang sekolah<textarea name="about" value={profile.about} onChange={onChange} rows={5} /></label></div></section><section className="panel form-panel"><div className="form-section-title"><span>02</span><div><h2>Visi & misi</h2><p>Nilai yang menjadi arah perjalanan sekolah.</p></div></div><div className="form-fields"><label className="field-full">Visi<textarea name="vision" value={profile.vision} onChange={onChange} rows={3} /></label><label className="field-full">Misi<textarea name="mission" value={profile.mission} onChange={onChange} rows={3} /></label></div></section><section className="panel form-panel"><div className="form-section-title"><span>03</span><div><h2>Kontak & fakta</h2><p>Detail yang membantu keluarga menghubungi sekolah.</p></div></div><div className="form-fields"><label>Alamat<input name="address" value={profile.address} onChange={onChange} /></label><label>Nomor telepon<input name="phone" value={profile.phone} onChange={onChange} /></label><label>Email<input type="email" name="email" value={profile.email} onChange={onChange} /></label><label>Tahun berdiri<input name="established" value={profile.established} onChange={onChange} /></label><label>Jumlah siswa<input name="students" value={profile.students} onChange={onChange} /></label><label>Tenaga pendidik<input name="teachers" value={profile.teachers} onChange={onChange} /></label></div></section><div className="form-actions"><span>Perubahan disimpan di perangkat ini.</span><button type="submit" className="button button-dark">Simpan perubahan <span aria-hidden="true">-&gt;</span></button></div></div><aside className="editor-aside"><div className="preview-card"><span className="preview-kicker">PRATINJAU IDENTITAS</span><div className="preview-logo">SN</div><h3>{profile.name}</h3><p>{profile.tagline}</p><div className="preview-rule"/><small>{profile.address}</small><small>{profile.email}</small><div className="preview-foot">TAMPILAN WEBSITE SEKOLAH</div></div><div className="aside-tip"><span>i</span><p>Profil yang jelas membantu siswa dan keluarga mengenal sekolah sebelum berkunjung.</p></div></aside></form></>;
}

function ProfilePeopleEditor({ profile, onProfileChange, onSaved }: { profile: Profile; onProfileChange: React.Dispatch<React.SetStateAction<Profile>>; onSaved: () => void }) {
    const updateProfileField = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.currentTarget;
        onProfileChange((current) => ({ ...current, [name]: value }));
    };
    const updateTeacher = (id: number, field: keyof Omit<TeacherProfile, 'id'>, value: string) => {
        onProfileChange((current) => ({
            ...current,
            teacherProfiles: current.teacherProfiles.map((teacher) => teacher.id === id ? { ...teacher, [field]: value } : teacher),
        }));
    };
    const addTeacher = () => {
        onProfileChange((current) => ({
            ...current,
            teacherProfiles: [...current.teacherProfiles, { id: Date.now(), name: '', subject: '', bio: '' }],
        }));
    };
    const removeTeacher = (id: number) => {
        onProfileChange((current) => ({
            ...current,
            teacherProfiles: current.teacherProfiles.filter((teacher) => teacher.id !== id),
        }));
    };

    return <section className="people-editor-section">
        <div className="page-heading compact-heading people-heading"><div><p className="eyebrow">KONTEN WEBSITE <span className="eyebrow-dot">/</span> SAMBUTAN & TENAGA PENDIDIK</p><h1>Sambutan & warga sekolah</h1><p className="heading-description">Perkenalkan pemimpin dan guru-guru yang mendampingi perjalanan belajar siswa.</p></div><span className="edit-status"><i /> Tersimpan otomatis</span></div>
        <form className="editor-main people-editor" onSubmit={(event) => { event.preventDefault(); onSaved(); }}>
            <section className="panel form-panel"><div className="form-section-title"><span>04</span><div><h2>Kata sambutan kepala sekolah</h2><p>Pesan selamat datang untuk siswa, orang tua, dan masyarakat.</p></div></div><div className="form-fields"><label className="field-full">Isi sambutan<textarea name="welcomeMessage" value={profile.welcomeMessage} onChange={updateProfileField} rows={5} placeholder="Tuliskan sambutan kepala sekolah..." /></label></div></section>
            <section className="panel form-panel"><div className="form-section-title"><span>05</span><div><h2>Profil kepala sekolah</h2><p>Kenalkan pemimpin sekolah dan pengalaman pendidikannya.</p></div></div><div className="form-fields"><label>Nama kepala sekolah<input name="principalName" value={profile.principalName} onChange={updateProfileField} placeholder="Nama dan gelar" /></label><label>Jabatan<input name="principalTitle" value={profile.principalTitle} onChange={updateProfileField} /></label><label className="field-full">Biografi singkat<textarea name="principalBio" value={profile.principalBio} onChange={updateProfileField} rows={4} placeholder="Pengalaman, fokus, dan visi kepemimpinan..." /></label></div><div className="principal-preview"><div className="principal-monogram">{profile.principalName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'KS'}</div><div><span className="preview-kicker">PRATINJAU PROFIL</span><strong>{profile.principalName || 'Nama kepala sekolah'}</strong><small>{profile.principalTitle || 'Jabatan'}</small></div></div></section>
            <section className="panel form-panel"><div className="teacher-section-heading"><div className="form-section-title"><span>06</span><div><h2>Guru-guru</h2><p>Tambahkan nama, mata pelajaran, dan perkenalan singkat.</p></div></div><button type="button" className="button button-outline teacher-add" onClick={addTeacher}><span className="button-plus">+</span> Tambah guru</button></div>
                {profile.teacherProfiles.length === 0 && <div className="teacher-empty">Belum ada profil guru. Gunakan tombol Tambah guru untuk menambahkan profil.</div>}
                <div className="teacher-grid">{profile.teacherProfiles.map((teacher, index) => <article className="teacher-card" key={teacher.id}><div className={`teacher-avatar teacher-tone-${index % 4}`}>{teacher.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'G'}</div><button type="button" className="teacher-remove" aria-label={`Hapus ${teacher.name || 'guru baru'}`} title="Hapus profil guru" onClick={() => removeTeacher(teacher.id)}>×</button><label>Nama guru<input value={teacher.name} onChange={(event) => updateTeacher(teacher.id, 'name', event.currentTarget.value)} placeholder="Nama dan gelar" /></label><label>Mata pelajaran / jabatan<input value={teacher.subject} onChange={(event) => updateTeacher(teacher.id, 'subject', event.currentTarget.value)} placeholder="Contoh: Biologi" /></label><label>Perkenalan<textarea value={teacher.bio} onChange={(event) => updateTeacher(teacher.id, 'bio', event.currentTarget.value)} rows={3} placeholder="Minat, pengalaman, atau peran di sekolah" /></label></article>)}</div>
            </section>
            <div className="form-actions"><span>Semua perubahan tersimpan di browser ini.</span><button className="button button-dark" type="submit">Simpan sambutan & profil</button></div>
        </form>
    </section>;
}

function MediaLibrary({ media, onUpload, onDelete }: { media: MediaItem[]; onUpload: (event: ChangeEvent<HTMLInputElement>) => void; onDelete: (id: number) => void }) {
    const [filter, setFilter] = useState<'all' | 'image' | 'document'>('all');
    const images = media.filter((item) => item.type.startsWith('image/'));
    const documents = media.filter((item) => !item.type.startsWith('image/'));
    const visibleMedia = filter === 'image' ? images : filter === 'document' ? documents : media;

    return <>
        <div className="page-heading compact-heading"><div><p className="eyebrow">KONTEN WEBSITE <span className="eyebrow-dot">/</span> ASET</p><h1>Pustaka media</h1><p className="heading-description">Simpan foto dan dokumen yang bercerita tentang sekolah.</p></div><label className="button button-dark upload-button"><span className="button-plus">+</span> Unggah media<input type="file" accept="image/*,.pdf" multiple onChange={onUpload} /></label></div>
        <section className="media-overview" aria-label="Kategori pustaka media">
            <button type="button" className={`media-category ${filter === 'all' ? 'selected' : ''}`} onClick={() => setFilter('all')}><span className="media-category-mark all-mark">A</span><span><strong>Semua aset</strong><small>{media.length} file tersimpan</small></span><span className="media-category-count">{media.length}</span></button>
            <button type="button" className={`media-category ${filter === 'image' ? 'selected' : ''}`} onClick={() => setFilter('image')}><span className="media-category-mark image-mark">F</span><span><strong>Foto & gambar</strong><small>Foto kegiatan dan fasilitas</small></span><span className="media-category-count">{images.length}</span></button>
            <button type="button" className={`media-category ${filter === 'document' ? 'selected' : ''}`} onClick={() => setFilter('document')}><span className="media-category-mark document-mark">D</span><span><strong>Dokumen</strong><small>PDF dan dokumen sekolah</small></span><span className="media-category-count">{documents.length}</span></button>
        </section>
        <section className="media-toolbar"><div><strong>{visibleMedia.length} file</strong><span> dalam kategori ini</span></div><span className="media-hint">Gambar dan PDF, maks. 5 MB per file</span></section>
        {visibleMedia.length === 0 ? <section className="media-empty-wrap"><div className="empty-state"><div className="empty-art"><div className="empty-frame"><span>+</span></div><i /><b /></div><h2>{filter === 'image' ? 'Belum ada foto sekolah' : filter === 'document' ? 'Belum ada dokumen' : 'Mulai isi pustaka sekolah'}</h2><p>{filter === 'image' ? 'Tambahkan foto kegiatan, ruang belajar, atau fasilitas sekolah.' : filter === 'document' ? 'Simpan brosur, formulir, atau dokumen informasi sekolah dalam format PDF.' : 'Pilih gambar untuk galeri sekolah atau dokumen PDF untuk informasi penting.'}</p><label className="button button-outline upload-button">Pilih file untuk diunggah<input type="file" accept={filter === 'image' ? 'image/*' : filter === 'document' ? '.pdf' : 'image/*,.pdf'} multiple onChange={onUpload} /></label></div>
            <aside className="media-tips"><p className="eyebrow">KOLEKSI YANG DISARANKAN</p><div><span className="tip-index">01</span><p><strong>Kegiatan siswa</strong><small>Praktikum, organisasi, dan karya kelas.</small></p></div><div><span className="tip-index">02</span><p><strong>Fasilitas sekolah</strong><small>Ruang belajar, perpustakaan, dan lapangan.</small></p></div><div><span className="tip-index">03</span><p><strong>Informasi resmi</strong><small>Brosur PPDB, kalender, dan panduan.</small></p></div></aside>
        </section> : <div className="media-grid">{visibleMedia.map((item) => <article className="media-item" key={item.id}><div className="media-preview">{item.type.startsWith('image/') ? <img src={item.data} alt={item.name} /> : <div className="pdf-preview"><span>PDF</span><strong>{item.name.slice(-12)}</strong></div>}<button type="button" className="media-delete" aria-label={`Hapus ${item.name}`} title="Hapus media" onClick={() => onDelete(item.id)}>x</button></div><div className="media-meta"><strong title={item.name}>{item.name}</strong><span className={item.isDemo ? 'demo-media-label' : ''}>{item.isDemo ? 'Contoh foto' : item.type.startsWith('image/') ? 'Gambar' : 'Dokumen'}</span></div></article>)}</div>}
    </>;
}

function NewsManager({ news, onChange }: { news: NewsPost[]; onChange: React.Dispatch<React.SetStateAction<NewsPost[]>> }) {
    const [showForm, setShowForm] = useState(false);
    const [draft, setDraft] = useState({ title: '', category: 'Kegiatan', summary: '' });
    const updateDraft = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.currentTarget;
        setDraft((current) => ({ ...current, [name]: value }));
    };
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onChange((items) => [{ ...draft, id: Date.now(), status: 'Draft', date: new Date().toISOString().slice(0, 10) }, ...items]);
        setDraft({ title: '', category: 'Kegiatan', summary: '' });
        setShowForm(false);
    };

    return <>
        <div className="page-heading compact-heading"><div><p className="eyebrow">KONTEN WEBSITE <span className="eyebrow-dot">/</span> PUBLIKASI</p><h1>Berita & artikel</h1><p className="heading-description">Bagikan kabar, prestasi, dan cerita dari lingkungan sekolah.</p></div><button className="button button-dark" type="button" onClick={() => setShowForm((open) => !open)}><span className="button-plus">+</span> Tulis berita</button></div>
        {showForm && <form className="panel form-panel management-form" onSubmit={submit}><div className="form-section-title"><span>+</span><div><h2>Artikel baru</h2><p>Artikel disimpan sebagai draf di perangkat ini.</p></div></div><div className="form-fields"><label>Judul berita<input name="title" value={draft.title} onChange={updateDraft} required /></label><label>Kategori<select name="category" value={draft.category} onChange={updateDraft}><option>Kegiatan</option><option>Prestasi</option><option>Pengumuman</option><option>Akademik</option></select></label><label className="field-full">Ringkasan<textarea name="summary" value={draft.summary} onChange={updateDraft} rows={3} required /></label></div><div className="form-actions"><button className="text-button" type="button" onClick={() => setShowForm(false)}>Batal</button><button className="button button-dark" type="submit">Simpan sebagai draf</button></div></form>}
        <div className="management-list">{news.map((item) => <article className="panel content-row" key={item.id}><div className="content-date"><span>{item.date.slice(8, 10)}</span><small>{item.date.slice(5, 7)}/{item.date.slice(0, 4)}</small></div><div className="content-copy"><div className="content-tags"><span className="category-tag">{item.category}</span><span className={`status-tag ${item.status === 'Terbit' ? 'published' : ''}`}>{item.status}</span></div><h2>{item.title}</h2><p>{item.summary}</p></div><div className="content-actions"><button type="button" className="text-button" onClick={() => onChange((items) => items.map((post) => post.id === item.id ? { ...post, status: post.status === 'Draft' ? 'Terbit' : 'Draft' } : post))}>{item.status === 'Draft' ? 'Terbitkan' : 'Jadikan draf'}</button><button type="button" className="danger-button" aria-label={`Hapus ${item.title}`} onClick={() => onChange((items) => items.filter((post) => post.id !== item.id))}>Hapus</button></div></article>)}{news.length === 0 && <EmptyManagement title="Belum ada berita" detail="Mulai tulis cerita pertama sekolah Anda." />}</div>
    </>;
}

function EventsManager({ events, onChange }: { events: SchoolEvent[]; onChange: React.Dispatch<React.SetStateAction<SchoolEvent[]>> }) {
    const [showForm, setShowForm] = useState(false);
    const [draft, setDraft] = useState({ title: '', date: '', location: '', description: '' });
    const updateDraft = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.currentTarget;
        setDraft((current) => ({ ...current, [name]: value }));
    };
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onChange((items) => [...items, { ...draft, id: Date.now() }].sort((first, second) => first.date.localeCompare(second.date)));
        setDraft({ title: '', date: '', location: '', description: '' });
        setShowForm(false);
    };

    return <>
        <div className="page-heading compact-heading"><div><p className="eyebrow">KONTEN WEBSITE <span className="eyebrow-dot">/</span> KALENDER</p><h1>Agenda sekolah</h1><p className="heading-description">Atur kegiatan mendatang agar warga sekolah selalu mendapat kabar.</p></div><button className="button button-dark" type="button" onClick={() => setShowForm((open) => !open)}><span className="button-plus">+</span> Tambah agenda</button></div>
        {showForm && <form className="panel form-panel management-form" onSubmit={submit}><div className="form-section-title"><span>+</span><div><h2>Agenda baru</h2><p>Tambahkan kegiatan ke kalender sekolah.</p></div></div><div className="form-fields"><label>Nama kegiatan<input name="title" value={draft.title} onChange={updateDraft} required /></label><label>Tanggal<input name="date" type="date" value={draft.date} onChange={updateDraft} required /></label><label>Lokasi<input name="location" value={draft.location} onChange={updateDraft} /></label><label>Deskripsi<input name="description" value={draft.description} onChange={updateDraft} /></label></div><div className="form-actions"><button className="text-button" type="button" onClick={() => setShowForm(false)}>Batal</button><button className="button button-dark" type="submit">Simpan agenda</button></div></form>}
        <div className="management-list">{events.map((item) => <article className="panel content-row event-row" key={item.id}><div className="event-date"><span>{new Date(`${item.date}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit' })}</span><small>{new Date(`${item.date}T00:00:00`).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}</small></div><div className="content-copy"><span className="category-tag">{item.location || 'Lokasi belum ditentukan'}</span><h2>{item.title}</h2><p>{item.description || 'Belum ada deskripsi kegiatan.'}</p></div><button type="button" className="danger-button" aria-label={`Hapus ${item.title}`} onClick={() => onChange((items) => items.filter((eventItem) => eventItem.id !== item.id))}>Hapus</button></article>)}{events.length === 0 && <EmptyManagement title="Agenda masih kosong" detail="Tambahkan kegiatan berikutnya dari kalender sekolah." />}</div>
    </>;
}

function AdmissionsEditor({ value, onChange, onSave }: { value: Admissions; onChange: React.Dispatch<React.SetStateAction<Admissions>>; onSave: () => void }) {
    const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value: fieldValue } = event.currentTarget;
        onChange((current) => ({ ...current, [name]: fieldValue }));
    };
    return <>
        <div className="page-heading compact-heading"><div><p className="eyebrow">LAYANAN SEKOLAH <span className="eyebrow-dot">/</span> PENERIMAAN SISWA</p><h1>Informasi PPDB</h1><p className="heading-description">Kelola informasi penerimaan peserta didik baru.</p></div><span className="edit-status"><i /> Tersimpan otomatis</span></div>
        <div className="editor-layout"><form className="panel form-panel admissions-form" onSubmit={(event) => { event.preventDefault(); onSave(); }}><div className="form-section-title"><span>01</span><div><h2>Detail penerimaan</h2><p>Informasi ini ditampilkan pada halaman PPDB website sekolah.</p></div></div><div className="form-fields"><label className="field-full">Judul penerimaan<input name="title" value={value.title} onChange={update} required /></label><label>Tanggal mulai pendaftaran<input type="date" name="period" value={value.period} onChange={update} /></label><label>Kuota siswa<input name="quota" value={value.quota} onChange={update} /></label><label className="field-full">Persyaratan<textarea name="requirements" value={value.requirements} onChange={update} rows={5} /></label><label className="field-full">Email kontak PPDB<input type="email" name="contact" value={value.contact} onChange={update} /></label></div><div className="form-actions"><span>Perubahan disimpan di perangkat ini.</span><button className="button button-dark" type="submit">Simpan informasi</button></div></form><aside className="panel admissions-preview"><span className="preview-kicker">PRATINJAU PENGUMUMAN</span><div className="admission-mark">PPDB</div><h2>{value.title}</h2><p>Pendaftaran dibuka mulai <strong>{value.period || 'tanggal belum ditentukan'}</strong>.</p><div className="admission-stat"><strong>{value.quota || '0'}</strong><span>kuota peserta didik</span></div><div className="preview-rule"/><p>{value.requirements}</p><small>Informasi: {value.contact}</small></aside></div>
        <section className="panel admission-process"><div className="panel-heading"><div><h2>Alur pendaftaran</h2><p>Informasi panduan untuk calon peserta didik dan orang tua.</p></div><span className="panel-kicker">4 TAHAP</span></div><div className="process-steps"><div><span>01</span><strong>Siapkan berkas</strong><small>Periksa dokumen persyaratan.</small></div><div><span>02</span><strong>Isi formulir</strong><small>Lengkapi data calon siswa.</small></div><div><span>03</span><strong>Verifikasi</strong><small>Tunggu pemeriksaan berkas.</small></div><div><span>04</span><strong>Pengumuman</strong><small>Cek hasil sesuai jadwal.</small></div></div></section>
    </>;
}

function AdmissionsManager({ value, onChange, applicants, onApplicantsChange, onNotice, onSave }: {
    value: Admissions;
    onChange: React.Dispatch<React.SetStateAction<Admissions>>;
    applicants: Applicant[];
    onApplicantsChange: React.Dispatch<React.SetStateAction<Applicant[]>>;
    onNotice: (message: string) => void;
    onSave: () => void;
}) {
    const [tab, setTab] = useState<'registration' | 'applicants' | 'info'>('registration');
    const newCount = applicants.filter((applicant) => applicant.status === 'Baru').length;

    return <>
        <div className="page-heading compact-heading"><div><p className="eyebrow">LAYANAN SEKOLAH <span className="eyebrow-dot">/</span> PENERIMAAN SISWA</p><h1>PPDB & pendaftaran</h1><p className="heading-description">Terima data calon siswa, pantau berkas, dan kelola informasi penerimaan.</p></div><span className="edit-status"><i /> {applicants.length} pendaftar tersimpan</span></div>
        <div className="ppdb-tabs" role="tablist" aria-label="Menu PPDB">
            <button type="button" role="tab" aria-selected={tab === 'registration'} className={tab === 'registration' ? 'active' : ''} onClick={() => setTab('registration')}>Formulir pendaftaran</button>
            <button type="button" role="tab" aria-selected={tab === 'applicants'} className={tab === 'applicants' ? 'active' : ''} onClick={() => setTab('applicants')}>Data pendaftar <span>{applicants.length}</span>{newCount > 0 && <i>{newCount} baru</i>}</button>
            <button type="button" role="tab" aria-selected={tab === 'info'} className={tab === 'info' ? 'active' : ''} onClick={() => setTab('info')}>Informasi PPDB</button>
        </div>
        {tab === 'registration' && <ApplicantRegistrationForm value={value} applicants={applicants} onAdd={onApplicantsChange} onNotice={onNotice} />}
        {tab === 'applicants' && <ApplicantList applicants={applicants} onChange={onApplicantsChange} />}
        {tab === 'info' && <AdmissionsEditor value={value} onChange={onChange} onSave={onSave} />}
    </>;
}

function ApplicantRegistrationForm({ value, applicants, onAdd, onNotice }: { value: Admissions; applicants: Applicant[]; onAdd: React.Dispatch<React.SetStateAction<Applicant[]>>; onNotice: (message: string) => void }) {
    const emptyDraft = { fullName: '', nisn: '', birthDate: '', gender: '', previousSchool: '', address: '', guardian: '', phone: '', path: 'Zonasi' };
    const [draft, setDraft] = useState(emptyDraft);
    const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.currentTarget;
        setDraft((current) => ({ ...current, [name]: value }));
    };
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const normalizedNisn = draft.nisn.trim();
        if (applicants.some((applicant) => applicant.nisn === normalizedNisn)) {
            onNotice('NISN ini sudah terdaftar. Periksa kembali data calon siswa.');
            return;
        }
        const applicant: Applicant = {
            ...draft,
            nisn: normalizedNisn,
            id: `${Date.now()}`,
            registeredAt: new Date().toISOString(),
            status: 'Baru',
        };
        onAdd((current) => [applicant, ...current]);
        setDraft(emptyDraft);
        onNotice('Data pendaftar berhasil disimpan di perangkat ini.');
    };

    return <div className="admissions-workspace">
        <form className="panel form-panel applicant-form" onSubmit={submit}>
            <div className="form-section-title"><span>01</span><div><h2>Data calon peserta didik</h2><p>Isi data dengan benar. NISN digunakan untuk mencegah pendaftaran ganda.</p></div></div>
            <div className="form-fields">
                <label>Nama lengkap calon siswa<input name="fullName" value={draft.fullName} onChange={update} autoComplete="name" required /></label>
                <label>NISN<input name="nisn" value={draft.nisn} onChange={update} inputMode="numeric" pattern="[0-9]{10}" minLength={10} maxLength={10} placeholder="10 digit" required /></label>
                <label>Tanggal lahir<input name="birthDate" type="date" value={draft.birthDate} onChange={update} required /></label>
                <label>Jenis kelamin<select name="gender" value={draft.gender} onChange={update} required><option value="">Pilih jenis kelamin</option><option value="Laki-laki">Laki-laki</option><option value="Perempuan">Perempuan</option></select></label>
                <label>Asal sekolah<input name="previousSchool" value={draft.previousSchool} onChange={update} placeholder="Nama SMP/MTs" required /></label>
                <label>Jalur pendaftaran<select name="path" value={draft.path} onChange={update}><option>Zonasi</option><option>Prestasi</option><option>Afirmasi</option><option>Perpindahan tugas orang tua</option></select></label>
                <label className="field-full">Alamat calon siswa<textarea name="address" value={draft.address} onChange={update} rows={2} required /></label>
            </div>
            <div className="form-section-title guardian-title"><span>02</span><div><h2>Kontak orang tua / wali</h2><p>Informasi untuk keperluan konfirmasi pendaftaran.</p></div></div>
            <div className="form-fields">
                <label>Nama orang tua / wali<input name="guardian" value={draft.guardian} onChange={update} autoComplete="name" required /></label>
                <label>Nomor telepon aktif<input name="phone" type="tel" value={draft.phone} onChange={update} autoComplete="tel" placeholder="08xxxxxxxxxx" required /></label>
            </div>
            <div className="form-actions"><span>Data disimpan secara lokal di browser ini.</span><button className="button button-dark" type="submit">Simpan pendaftaran <span aria-hidden="true">-&gt;</span></button></div>
        </form>
        <aside className="panel applicant-aside"><span className="preview-kicker">PENERIMAAN SISWA BARU</span><div className="admission-mark">PPDB</div><h2>{value.title}</h2><p>Pendaftaran mulai <strong>{value.period}</strong></p><div className="admission-stat"><strong>{value.quota}</strong><span>kuota tersedia</span></div><div className="preview-rule"/><h3>Yang perlu disiapkan</h3><p>{value.requirements}</p><small>Kontak panitia: {value.contact}</small><div className="local-data-note"><strong>Privasi data</strong><p>Data pendaftar tersimpan pada perangkat ini dan tidak dikirim ke server.</p></div></aside>
    </div>;
}

function ApplicantList({ applicants, onChange }: { applicants: Applicant[]; onChange: React.Dispatch<React.SetStateAction<Applicant[]>> }) {
    const [query, setQuery] = useState('');
    const visibleApplicants = applicants.filter((applicant) => `${applicant.fullName} ${applicant.nisn} ${applicant.previousSchool}`.toLowerCase().includes(query.toLowerCase()));
    const counts = {
        Baru: applicants.filter((applicant) => applicant.status === 'Baru').length,
        Diverifikasi: applicants.filter((applicant) => applicant.status === 'Diverifikasi').length,
        Diterima: applicants.filter((applicant) => applicant.status === 'Diterima').length,
    };

    return <section className="applicant-list-page">
        <div className="applicant-stats"><div className="panel applicant-stat"><span>Total pendaftar</span><strong>{applicants.length}</strong></div><div className="panel applicant-stat"><span>Perlu ditinjau</span><strong>{counts.Baru}</strong></div><div className="panel applicant-stat"><span>Diverifikasi</span><strong>{counts.Diverifikasi}</strong></div><div className="panel applicant-stat"><span>Diterima</span><strong>{counts.Diterima}</strong></div></div>
        <div className="applicant-list-heading"><div><h2>Daftar calon siswa</h2><p>Perbarui status setelah pemeriksaan berkas.</p></div><label className="applicant-search">Cari pendaftar<input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Nama, NISN, atau sekolah asal" /></label></div>
        {visibleApplicants.length === 0 ? <div className="panel applicant-empty"><span className="empty-file-mark">{applicants.length === 0 ? '0' : '?'}</span><h3>{applicants.length === 0 ? 'Belum ada data pendaftar' : 'Pendaftar tidak ditemukan'}</h3><p>{applicants.length === 0 ? 'Data yang disimpan melalui formulir akan muncul di sini.' : 'Coba kata kunci nama, NISN, atau sekolah asal yang berbeda.'}</p></div> : <div className="applicant-records">{visibleApplicants.map((applicant) => <article className="panel applicant-record" key={applicant.id}><div className="applicant-avatar">{applicant.fullName.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</div><div className="applicant-details"><h3>{applicant.fullName}</h3><p>NISN {applicant.nisn} <span>/</span> {applicant.previousSchool}</p><small>{applicant.path} <span>/</span> {applicant.phone} <span>/</span> {new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(applicant.registeredAt))}</small></div><label className="applicant-status">Status<select aria-label={`Status ${applicant.fullName}`} value={applicant.status} onChange={(event) => { const status = event.currentTarget.value as ApplicantStatus; onChange((items) => items.map((item) => item.id === applicant.id ? { ...item, status } : item)); }}><option>Baru</option><option>Diverifikasi</option><option>Diterima</option><option>Cadangan</option><option>Ditolak</option></select></label><button className="danger-button applicant-remove" type="button" aria-label={`Hapus data ${applicant.fullName}`} onClick={() => onChange((items) => items.filter((item) => item.id !== applicant.id))}>Hapus</button></article>)}</div>}
    </section>;
}

function SiteSettingsEditor({ value, onChange, onSave }: { value: SiteSettings; onChange: React.Dispatch<React.SetStateAction<SiteSettings>>; onSave: () => void }) {
    const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value: fieldValue } = event.currentTarget;
        onChange((current) => ({ ...current, [name]: fieldValue }));
    };
    return <>
        <div className="page-heading compact-heading"><div><p className="eyebrow">KONFIGURASI <span className="eyebrow-dot">/</span> WEBSITE</p><h1>Pengaturan website</h1><p className="heading-description">Atur identitas dasar dan status website sekolah.</p></div><span className="edit-status"><i /> Tersimpan otomatis</span></div>
        <form className="panel form-panel settings-form" onSubmit={(event) => { event.preventDefault(); onSave(); }}><div className="form-section-title"><span>01</span><div><h2>Identitas website</h2><p>Informasi dasar untuk tampilan publik sekolah.</p></div></div><div className="form-fields"><label>Nama website<input name="title" value={value.title} onChange={update} required /></label><label>Email kontak publik<input type="email" name="email" value={value.email} onChange={update} required /></label><label className="field-full">Deskripsi singkat<input name="description" value={value.description} onChange={update} /></label></div><label className="visibility-toggle"><input type="checkbox" checked={value.isPublic} onChange={(event) => { const isPublic = event.currentTarget.checked; onChange((current) => ({ ...current, isPublic })); }} /><span className="toggle-track" /><span><strong>Website aktif</strong><small>{value.isPublic ? 'Informasi sekolah ditandai siap ditampilkan.' : 'Website ditandai tidak aktif dalam pratinjau.'}</small></span></label><div className="form-actions"><span>Konfigurasi hanya tersimpan di browser ini.</span><button className="button button-dark" type="submit">Simpan pengaturan</button></div></form>
        <section className="panel site-status-panel"><div className="site-status-icon">{value.isPublic ? 'ON' : 'OFF'}</div><div><span className="preview-kicker">STATUS PRATINJAU</span><h2>{value.title}</h2><p>{value.description}</p><small>Kontak publik: {value.email}</small></div><span className={`status-tag ${value.isPublic ? 'published' : ''}`}>{value.isPublic ? 'Aktif' : 'Nonaktif'}</span></section>
    </>;
}

function EmptyManagement({ title, detail }: { title: string; detail: string }) {
    return <section className="empty-state"><h2>{title}</h2><p>{detail}</p></section>;
}

export default App;