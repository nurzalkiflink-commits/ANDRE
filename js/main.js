document.addEventListener('DOMContentLoaded', () => {
  // 1. HEADER SCROLL EFFECT
  const header = document.querySelector('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // 2. MOBILE NAVIGATION TOGGLE
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. SET ACTIVE NAV LINK
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-links a');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    // Check if the current pathname ends with or matches the href
    if (
      currentPath.endsWith(href) || 
      (href === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('index.html') || currentPath === ''))
    ) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // 4. PROJECT GALLERY FILTERING & MODALS (Only on projects page)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const projectsGrid = document.querySelector('.projects-grid');

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button class
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');

        // Fade out grid effect
        if (projectsGrid) projectsGrid.style.opacity = '0';

        setTimeout(() => {
          projectCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            if (category === 'all' || cardCat.includes(category)) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          });

          // Fade in grid effect
          if (projectsGrid) projectsGrid.style.opacity = '1';
        }, 250);
      });
    });
  }

  // Project Data details for modal deep-dives
  const projectData = {
    // --- VIDEO & MOTION CATEGORY (10 Projects) ---
    'shopee-reels': {
      title: 'Shopee Short Form Commercial Reels',
      category: 'Video Editing, Advertising',
      media: 'assets/project_shopee.jpg',
      desc: 'Satu set lengkap video pendek untuk promosi flash sale Shopee di platform TikTok dan Instagram Reels. Kami menerapkan editing bertempo cepat, visual overlays, sound design dinamis, dan hook kreatif untuk meningkatkan engagement & CTR (Click-Through Rate). Hasilnya kampanye ini mendatangkan lebih dari 500k views dalam 3 hari pertama.',
      details: {
        client: 'Shopee Indonesia',
        role: 'Lead Video Editor & Designer',
        tools: 'Adobe Premiere Pro, After Effects, CapCut Pro',
        timeline: 'Juni 2026'
      }
    },
    'animated-ads': {
      title: 'Explainer Motion Graphics: Fintech App',
      category: 'Motion Graphics & Animation',
      media: 'assets/project_motion.jpg',
      desc: 'Video animasi penjelasan berdurasi 60 detik untuk aplikasi pengelolaan keuangan UMKM. Menyederhanakan fitur-fitur kompleks menjadi ilustrasi visual yang mudah dipahami, dibantu dengan transisi grafis yang dinamis, karakter animasi 2D, dan narasi profesional.',
      details: {
        client: 'KoinKita Fintech',
        role: 'Motion Designer & Animator',
        tools: 'Adobe After Effects, Illustrator',
        timeline: 'Februari 2026'
      }
    },
    'ai-trailer': {
      title: 'Cinematic AI Trailer: "Crimson Odyssey"',
      category: 'AI Video Production, Motion Graphics',
      media: 'assets/project_ai_video.jpg',
      desc: 'Eksperimen film sci-fi pendek bertema petualangan antariksa di mana seluruh aset video dan visual diciptakan menggunakan Generative AI. Melibatkan prompt engineering tingkat lanjut di Midjourney dan Runway Gen-3 Alpha, dipadukan dengan color grading profesional, VFX, dan cinematic sound design.',
      details: {
        client: 'Independent Creative Project',
        role: 'AI Prompt Engineer & Director',
        tools: 'Midjourney, Runway Gen-3, After Effects, Premiere Pro',
        timeline: 'Maret 2026'
      }
    },
    'youtube-neon': {
      title: 'Tech Channel Branding & Thumbnail System',
      category: 'YouTube Content Creation, Graphic Design',
      media: 'assets/project_youtube.jpg',
      desc: 'Restrukturisasi visual untuk salah satu Tech Channel di YouTube Indonesia. Mengembangkan formula penulisan script yang engaging, merancang visual thumbnail dengan CTR tinggi, mengoptimalkan SEO video (tag, deskripsi, title), serta menyunting video utama dengan visual effects modern.',
      details: {
        client: 'TechVibe YouTube Channel',
        role: 'YouTube Creative Partner',
        tools: 'Photoshop, Adobe Premiere, YouTube Studio SEO',
        timeline: 'Januari - Maret 2026'
      }
    },
    'travel-bali': {
      title: 'Cinematic Travel Reel: Exploring Bali',
      category: 'Video Editing, Color Grading',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Cinematic+Bali',
      desc: 'Editing video perjalanan sinematik yang menangkap esensi keindahan Bali. Fokus pada transisi yang mulus, color grading bernuansa teal-and-orange yang premium, serta sound design ambient alam yang imersif.',
      details: {
        client: 'Wonder Travel Agency',
        role: 'Video Editor & Colorist',
        tools: 'Premiere Pro, DaVinci Resolve',
        timeline: 'Desember 2025'
      }
    },
    'glowup-ad': {
      title: 'Commercial Ad: GlowUp Cosmetics',
      category: 'Video Editing, Social Media Ads',
      media: 'https://placehold.co/600x480/050508/ff003c?text=GlowUp+Commercial',
      desc: 'Kampanye iklan video vertikal 15 detik untuk peluncuran produk kecantikan terbaru. Menampilkan teknik fast-cutting, musik yang energik, serta tipografi neon untuk menarik atensi audiens wanita muda.',
      details: {
        client: 'GlowUp Beauty Group',
        role: 'Video Editor & Sound Designer',
        tools: 'Premiere Pro, After Effects',
        timeline: 'November 2025'
      }
    },
    'esports-intro': {
      title: 'Esports Tournament Intro Animation',
      category: 'Motion Graphics, 3D Animation',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Esports+Intro',
      desc: 'Animasi pembuka berdurasi 30 detik untuk turnamen tingkat nasional. Menampilkan visual efek petir, transisi logo 3D yang megah, serta intro musik orkestra yang mendebarkan.',
      details: {
        client: 'Gamer Alliance Indonesia',
        role: 'Motion Designer',
        tools: 'After Effects, Blender, Element 3D',
        timeline: 'Oktober 2025'
      }
    },
    'music-video': {
      title: 'Music Video Edit: Neon Dreams',
      category: 'Video Editing, VFX',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Neon+Dreams+MV',
      desc: 'Penyuntingan video musik bergenre Synthwave dengan visual estetik retro 80-an. Menerapkan efek glitch digital, overlay neon, dan sinkronisasi ketukan drum yang presisi.',
      details: {
        client: 'Starlight Records',
        role: 'Lead Video Editor & VFX Artist',
        tools: 'Premiere Pro, After Effects',
        timeline: 'September 2025'
      }
    },
    'corp-profile': {
      title: 'Corporate Profile Video: PT Panca Tunggal',
      category: 'Video Editing, Corporate Video',
      media: 'https://placehold.co/600x480/050508/ff003c?text=PT+Panca+Tunggal',
      desc: 'Produksi video profil perusahaan yang elegan untuk mempresentasikan fasilitas pabrik baru dan filosofi keberlanjutan. Memadukan footage drone dengan teks penjelasan dinamis.',
      details: {
        client: 'PT Panca Tunggal Bersatu',
        role: 'Video Editor',
        tools: 'Premiere Pro, After Effects',
        timeline: 'Agustus 2025'
      }
    },
    'cooking-reel': {
      title: 'Recipe Cooking Reel: Delicioso Kitchen',
      category: 'Video Editing, Social Media Content',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Delicioso+Kitchen',
      desc: 'Mengedit 15 video resep masakan cepat saji dengan gaya ASMR dan ketukan cepat. Dioptimalkan untuk konsumsi mobile dengan tambahan subtitle berwarna tebal dan sound effect yang renyah.',
      details: {
        client: 'Delicioso Food Studio',
        role: 'Video Editor',
        tools: 'Premiere Pro, CapCut',
        timeline: 'Juli 2025'
      }
    },

    // --- GRAPHIC DESIGN CATEGORY (10 Projects) ---
    'cyberpunk-branding': {
      title: 'Obsidian Esports Brand Identity',
      category: 'Graphic Design, Branding',
      media: 'assets/project_branding.jpg',
      desc: 'Mendesain ulang identitas visual lengkap dari tim esports Indonesia "Obsidian". Konsep desain memadukan estetika cyberpunk industrial dengan skema warna merah menyala dan hitam obsidian. Meliputi pembuatan logo utama, jersey pattern, banner sosial media, dan layout media cetak.',
      details: {
        client: 'Obsidian Gaming Team',
        role: 'Graphic Designer & Concept Creator',
        tools: 'Adobe Illustrator, Photoshop, Figma',
        timeline: 'April 2026'
      }
    },
    'tokopedia-ads': {
      title: 'Tokopedia Social Media & Ads Assets',
      category: 'Graphic Design, Social Media, Advertising',
      media: 'assets/project_ads.jpg',
      desc: 'Kampanye promosi bulanan untuk digital banner dan iklan berbayar (Meta & TikTok Ads) guna mendorong transaksi produk fashion lokal di Tokopedia. Desain dibuat responsif untuk mobile feed, story, dan desktop banner dengan estetika modern, layout grid dinamis, dan skema warna high-contrast.',
      details: {
        client: 'Tokopedia Merchants (Lokal)',
        role: 'Creative Designer & Visual Planner',
        tools: 'Adobe Photoshop, Figma, Illustrator',
        timeline: 'Mei 2026'
      }
    },
    'hayam-rebranding': {
      title: 'Restaurant Rebranding: Hayam Oebroeg',
      category: 'Graphic Design, Brand Identity',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Hayam+Oebroeg',
      desc: 'Rebranding menyeluruh restoran kuliner tradisional untuk menjangkau segmen pasar Gen-Z. Meliputi pembuatan maskot modern, desain menu lipat, sign board resto, dan seragam staf.',
      details: {
        client: 'Hayam Oebroeg Resto',
        role: 'Lead Graphic Designer',
        tools: 'Adobe Illustrator, Photoshop',
        timeline: 'Maret 2026'
      }
    },
    'cyber-poster': {
      title: 'Poster Series: Aesthetic Cyberpunk City',
      category: 'Graphic Design, Art',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Cyberpunk+Posters',
      desc: 'Seri 3 poster dekoratif bertema futuristik distopia dengan ilustrasi digital buatan AI dan layout tipografi ala Swiss Design. Dicetak terbatas untuk merchandise pameran seni digital.',
      details: {
        client: 'Creative Exhibition Jkt',
        role: 'Visual Artist',
        tools: 'Midjourney, Photoshop, InDesign',
        timeline: 'Februari 2026'
      }
    },
    'kopi-package': {
      title: 'Premium Package Design: Kopi Nusantara',
      category: 'Graphic Design, Packaging',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Kopi+Nusantara',
      desc: 'Desain kemasan kopi biji arabika premium bermaterial ramah lingkungan. Menampilkan ilustrasi garis batik modern berwarna emas di atas bahan matte hitam pekat.',
      details: {
        client: 'Kopi Nusantara Group',
        role: 'Packaging Designer',
        tools: 'Adobe Illustrator, Photoshop, Dimension',
        timeline: 'Januari 2026'
      }
    },
    'ecotracker-ui': {
      title: 'UI/UX Dashboard Mockup: EcoTracker',
      category: 'Graphic Design, UI/UX Design',
      media: 'https://placehold.co/600x480/050508/ff003c?text=EcoTracker+UI',
      desc: 'Desain interface aplikasi pemantau emisi karbon mandiri untuk industri manufaktur. Struktur UI minimalis dengan visualisasi data grafik yang intuitif dan dark mode dashboard.',
      details: {
        client: 'EcoTech Solutions',
        role: 'UI Designer',
        tools: 'Figma, Adobe Illustrator',
        timeline: 'Desember 2025'
      }
    },
    'annual-report': {
      title: 'Annual Report Layout Design: Astra Corp',
      category: 'Graphic Design, Editorial',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Annual+Report',
      desc: 'Perancangan tata letak dokumen laporan tahunan setebal 80 halaman. Menggunakan teknik grid yang bersih, infografis data finansial yang mudah dicerna, serta tipografi elegan.',
      details: {
        client: 'Astra Indonesia Corp',
        role: 'Layout Designer',
        tools: 'Adobe InDesign, Illustrator',
        timeline: 'November 2025'
      }
    },
    'streetwear-apparel': {
      title: 'Streetwear Brand Apparel Design: Rage & Grace',
      category: 'Graphic Design, Apparel',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Streetwear+Design',
      desc: 'Koleksi grafis kaos dan hoodie berkonsep gothic-industrial. Menerapkan cetak sablon plastisol dengan warna merah neon di atas kaos katun hitam oversize.',
      details: {
        client: 'Rage & Grace Co.',
        role: 'Apparel Graphic Designer',
        tools: 'Photoshop, Procreate',
        timeline: 'Oktober 2025'
      }
    },
    'book-cover': {
      title: 'Book Cover Illustration: Lembah Bayang-Bayang',
      category: 'Graphic Design, Illustration',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Lembah+Bayang',
      desc: 'Desain cover novel fantasi-thriller lokal. Ilustrasi digenerate melalui prompt AI Midjourney lalu disunting secara manual untuk pencahayaan, bayangan, dan judul novel.',
      details: {
        client: 'Pustaka Utama Publisher',
        role: 'Cover Artist',
        tools: 'Midjourney, Photoshop, Illustrator',
        timeline: 'September 2025'
      }
    },
    'metaverse-icons': {
      title: 'Iconography Set: Metaverse Neo Icons',
      category: 'Graphic Design, Iconography',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Neo+Icons+Set',
      desc: 'Set 50 ikon bergaya neo-isometric dengan warna gradasi merah-biru neon untuk digunakan pada platform website bertema Virtual Reality & Web3.',
      details: {
        client: 'Metaverse Dev Studio',
        role: 'Vector Designer',
        tools: 'Adobe Illustrator',
        timeline: 'Agustus 2025'
      }
    },

    // --- AI CREATIVE CATEGORY (10 Projects) ---
    'ai-fashion': {
      title: 'AI-Generated Fashion Shoot Concept',
      category: 'AI Creative, Art Direction',
      media: 'https://placehold.co/600x480/050508/ff003c?text=AI+Fashion+Shoot',
      desc: 'Pengembangan konsep katalog fashion bertema cyberpunk avant-garde di mana seluruh model manusia dan pakaian diciptakan menggunakan Generative AI Midjourney v6 dengan konsistensi karakter tinggi.',
      details: {
        client: 'HypeMode Magazine',
        role: 'AI Art Director',
        tools: 'Midjourney v6, Photoshop AI Upscaling',
        timeline: 'Mei 2026'
      }
    },
    'hyper-shoes': {
      title: 'Product Visualization: HyperShoes Neon',
      category: 'AI Creative, Product Visualization',
      media: 'https://placehold.co/600x480/050508/ff003c?text=HyperShoes+Neon',
      desc: 'Visualisasi 3D-like konsep sepatu lari futuristik menggunakan AI. Mengintegrasikan teknologi prompt engineering untuk menghasilkan tekstur serat karbon dan elemen sol bercahaya merah neon.',
      details: {
        client: 'HyperShoes Inc.',
        role: 'AI Concept Designer',
        tools: 'Midjourney, Stable Diffusion ControlNet, Photoshop',
        timeline: 'April 2026'
      }
    },
    'silicon-souls': {
      title: 'Sci-Fi Short Movie: Silicon Souls',
      category: 'AI Creative, AI Video',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Silicon+Souls',
      desc: 'Film pendek berdurasi 3 menit yang menceritakan tentang kesadaran diri robot AI. Semua aset audio narasi, naskah dialog, visualisasi background, dan animasi karakter diproduksi dengan AI suite.',
      details: {
        client: 'Digital Art Festival 2026',
        role: 'AI Filmmaker & Editor',
        tools: 'ChatGPT, Midjourney, Runway Gen-3, ElevenLabs, Premiere Pro',
        timeline: 'Maret 2026'
      }
    },
    'cyber-temples': {
      title: 'AI Concept Art: Ancient Cyber-Temples',
      category: 'AI Creative, Concept Art',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Cyber+Temples',
      desc: 'Seri gambar konsep arsitektur candi kuno Indonesia yang digabung dengan infrastruktur server cyber bercahaya merah. Eksplorasi perpaduan budaya dengan fiksi ilmiah.',
      details: {
        client: 'IndoFuturism Exhibition',
        role: 'Generative AI Artist',
        tools: 'Midjourney, Photoshop',
        timeline: 'Februari 2026'
      }
    },
    'neon-humans': {
      title: 'AI Portrait Series: Neon Humans',
      category: 'AI Creative, Portrait Art',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Neon+Humans+AI',
      desc: 'Galeri seni potret wajah manusia dengan ornamen cybernetic implant di wajah, memancarkan cahaya neon merah dan magenta. Fokus pada realism tingkat tinggi dan pencahayaan dramatis.',
      details: {
        client: 'Solo Art Exhibition (Digital)',
        role: 'AI Prompt Engineer',
        tools: 'Midjourney v6, Magnific AI (Upscaler)',
        timeline: 'Januari 2026'
      }
    },
    'aether-watch': {
      title: 'AI Advertising Banner: Aether Watch',
      category: 'AI Creative, Advertising Visuals',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Aether+Watch',
      desc: 'Desain visual iklan jam tangan pintar premium bertema luar angkasa. Visual background nebula merah dan mockup jam tangan pintar digenerate AI secara presisi dengan integrasi teks komersial.',
      details: {
        client: 'Aether Wearables',
        role: 'AI Creative Lead',
        tools: 'Stable Diffusion, Midjourney, Photoshop Neural Filters',
        timeline: 'Desember 2025'
      }
    },
    'dreamscapes-reel': {
      title: 'Image-to-Video Reel: Dreamscapes',
      category: 'AI Creative, AI Animation',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Dreamscapes+AI',
      desc: 'Video kompilasi 60 detik berisi animasi pemandangan surealis dari foto statis. Menghidupkan awan merah bergerak, air mengalir neon, dan partikel debu bercahaya dengan AI video generator.',
      details: {
        client: 'Personal Art Exploration',
        role: 'AI Animator & Editor',
        tools: 'Luma Dream Machine, Runway Gen-2, Premiere Pro',
        timeline: 'November 2025'
      }
    },
    'mars-habitat': {
      title: 'Architectural Visualization: Red Sands Habitat',
      category: 'AI Creative, ArchViz',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Mars+Habitat+AI',
      desc: 'Eksplorasi desain interior ruang hunian masa depan di planet Mars. Desain memaksimalkan pencahayaan merah alami Mars yang terdistribusi melalui kubah kaca cembung.',
      details: {
        client: 'Space Living Journal',
        role: 'AI Concept Architect',
        tools: 'Midjourney, Photoshop AI Generative Fill',
        timeline: 'Oktober 2025'
      }
    },
    'album-art-ai': {
      title: 'Generative Album Art: Signal Lost',
      category: 'AI Creative, Graphic Design',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Signal+Lost+Album',
      desc: 'Desain cover album musik elektronik bertema hilangnya sinyal di belantara digital. Gambar abstrak berbentuk gelombang audio merah 3D yang luluh lantak digenerate secara algoritmik.',
      details: {
        client: 'Dj Zero-One',
        role: 'Visual Creator',
        tools: 'Midjourney, Adobe Illustrator',
        timeline: 'September 2025'
      }
    },

    // --- SOCIAL & ADS CATEGORY (10 Projects) ---
    'kiwari-smm': {
      title: 'Content Planner & Calendar: Kiwari Cafe',
      category: 'Social Media Management, Strategy',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Kiwari+Cafe+SMM',
      desc: 'Manajemen sosial media Instagram lengkap untuk Kiwari Cafe. Menulis naskah konten menarik, menyusun timeline postingan bulanan, mengarahkan sesi fotografi produk, serta memantau pertumbuhan audiens.',
      details: {
        client: 'Kiwari Cafe & Space',
        role: 'Social Media Manager',
        tools: 'Notion, Instagram Business, Meta Business Suite',
        timeline: 'Februari - April 2026'
      }
    },
    'gamer-setup': {
      title: 'TikTok Ads Campaign: Gamer Setup',
      category: 'Social Media Ads, Video Editing',
      media: 'https://placehold.co/600x480/050508/ff003c?text=TikTok+Gamer+Setup',
      desc: 'Merancang campaign iklan berbayar di TikTok Ads untuk mempromosikan aksesoris meja gaming. Menghasilkan visual Hook di 3 detik pertama dengan editing dinamis, menaikkan CTR iklan hingga 2.4%.',
      details: {
        client: 'AeroDesk Indonesia',
        role: 'Ads Campaign Strategist',
        tools: 'TikTok Ads Manager, Premiere Pro, CapCut',
        timeline: 'Maret 2026'
      }
    },
    'skincare-feed': {
      title: 'Instagram Feed Grid Design: Skincare',
      category: 'Social Media Management, Graphic Design',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Skincare+Feed+Grid',
      desc: 'Merancang template visual feed Instagram yang konsisten dan premium untuk produk kecantikan kulit pria. Memadukan infografis edukatif dengan portofolio produk minimalis.',
      details: {
        client: 'MenSkin Care Jakarta',
        role: 'Feed Designer & Content Creator',
        tools: 'Figma, Adobe Photoshop',
        timeline: 'Januari 2026'
      }
    },
    'realestate-meta': {
      title: 'Meta Lead Gen Ads: Real Estate Luxury',
      category: 'Social Media Ads, Lead Generation',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Meta+Real+Estate',
      desc: 'Menjalankan kampanye iklan berbayar di Facebook & Instagram untuk perumahan elite di Tangerang. Desain banner berkonsep minimalis-mewah dengan copy penawaran yang menarik investor.',
      details: {
        client: 'Greenland Development',
        role: 'Meta Ads Manager & copywriter',
        tools: 'Meta Ads Manager, Canva Pro, Figma',
        timeline: 'Desember 2025'
      }
    },
    'snack-tiktok': {
      title: 'TikTok Spark Ads: Snack Review',
      category: 'Social Media Ads, Video Editing',
      media: 'https://placehold.co/600x480/050508/ff003c?text=TikTok+Spark+Ads',
      desc: 'Video promosi bergaya User Generated Content (UGC) yang mereview keripik pedas lokal. Kampanye ini dijalankan melalui TikTok Spark Ads untuk mendongkrak konversi check-out di TikTok Shop.',
      details: {
        client: 'Keripik Setan Jkt',
        role: 'Content Creator & Editor',
        tools: 'CapCut Pro, TikTok Studio',
        timeline: 'November 2025'
      }
    },
    'byd-analytics': {
      title: 'Social Media Analytics Report: BYD',
      category: 'Social Media Management, Analytics',
      media: 'https://placehold.co/600x480/050508/ff003c?text=BYD+Analytics',
      desc: 'Penyusunan laporan bulanan performa konten media sosial untuk brand mobil listrik BYD. Menganalisis CTR, Conversion Rate, Demografi audiens, serta memberikan rekomendasi strategi konten bulan berikutnya.',
      details: {
        client: 'BYD Indonesia Dealer Group',
        role: 'Analytics Consultant',
        tools: 'Google Looker Studio, Meta Analytics, Excel',
        timeline: 'Oktober 2025'
      }
    },
    'twitter-threads': {
      title: 'Twitter/X Threads Writing & Strategy',
      category: 'Social Media Management, Copywriting',
      media: 'https://placehold.co/600x480/050508/ff003c?text=Twitter+Threads',
      desc: 'Menulis rangkaian tweet edukatif (thread) berseri untuk akun edukasi finansial. Menghasilkan impresi organik yang luas dan mengonversi pembaca menjadi registran kursus online.',
      details: {
        client: 'KayaMuda Education',
        role: 'Copywriter & Thread Strategist',
        tools: 'X Analytics, Notion',
        timeline: 'September 2025'
      }
    },
    'zfit-campaign': {
      title: 'Integrated Launch Campaign: Z-Fit Smartwatch',
      category: 'Social Media Ads, Branding',
      media: 'https://placehold.co/600x480/050508/ff003c?text=ZFit+Launch',
      desc: 'Kampanye digital peluncuran produk jam tangan kesehatan baru. Menggabungkan pembuatan visual AI dramatis, postingan teka-teki (teaser), influencer brief, hingga FB/TikTok conversion ads.',
      details: {
        client: 'Z-Fit Electronics',
        role: 'Campaign Project Lead',
        tools: 'Meta Business Suite, Midjourney, Figma',
        timeline: 'Agustus 2025'
      }
    }
  };

  // Modal Functionality
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal-close');
  const modalMedia = document.querySelector('.modal-media-content');
  const modalTitle = document.querySelector('.modal-info-title');
  const modalCategory = document.querySelector('.modal-info-category');
  const modalDesc = document.querySelector('.modal-description');
  
  const modalClient = document.getElementById('modal-client');
  const modalRole = document.getElementById('modal-role');
  const modalTools = document.getElementById('modal-tools');
  const modalTimeline = document.getElementById('modal-timeline');

  const openProjectModal = (projectId) => {
    const data = projectData[projectId];
    if (!data || !modalOverlay) return;

    // Set modal text content
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalDesc.textContent = data.desc;
    
    // Set metadata fields
    if (modalClient) modalClient.textContent = data.details.client;
    if (modalRole) modalRole.textContent = data.details.role;
    if (modalTools) modalTools.textContent = data.details.tools;
    if (modalTimeline) modalTimeline.textContent = data.details.timeline;

    // Set media
    if (modalMedia) {
      modalMedia.innerHTML = `<img src="${data.media}" alt="${data.title}" onerror="this.src='https://placehold.co/800x450/09090b/e11d48?text=${encodeURIComponent(data.title)}'">`;
    }

    // Open modal with class
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  // Add click listeners to cards
  document.querySelectorAll('[data-project-id]').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger modal if user clicks on the link button directly (if it has external link behavior)
      if (e.target.closest('.project-link-btn')) {
        // Optional: Allow the click to pass if desired, but here we prefer opening the modal
      }
      const projectId = card.getAttribute('data-project-id');
      openProjectModal(projectId);
    });
  });

  // Close Modal
  if (modalClose && modalOverlay) {
    const closeModal = () => {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = 'auto'; // Unlock scroll
    };

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    // ESC key close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // 5. CONTACT FORM PRESETS & VALIDATION (Only on contact page)
  const contactForm = document.getElementById('contact-form');
  const presetCheckboxes = document.querySelectorAll('.checkbox-label input[type="checkbox"]');
  const successPopup = document.getElementById('success-popup');

  if (presetCheckboxes.length > 0) {
    presetCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const label = cb.closest('.checkbox-label');
        if (cb.checked) {
          label.classList.add('checked');
        } else {
          label.classList.remove('checked');
        }
      });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic Validation
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Mohon isi semua bidang yang wajib (Nama, Email, dan Pesan).');
        return;
      }

      // Collect checked topics
      const selectedTopics = [];
      presetCheckboxes.forEach(cb => {
        if (cb.checked) {
          selectedTopics.push(cb.value);
        }
      });

      console.log('--- Form Submission ---');
      console.log('Nama:', nameInput.value);
      console.log('Email:', emailInput.value);
      console.log('Topik:', selectedTopics.join(', ') || 'None selected');
      console.log('Pesan:', messageInput.value);

      // Trigger custom success notification popup
      if (successPopup) {
        successPopup.classList.add('show');
        setTimeout(() => {
          successPopup.classList.remove('show');
        }, 4000);
      }

      // Reset form
      contactForm.reset();
      presetCheckboxes.forEach(cb => {
        cb.closest('.checkbox-label').classList.remove('checked');
      });
    });
  }
});
