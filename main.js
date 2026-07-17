document.addEventListener("DOMContentLoaded", () => {
    
    // ----------------------------------------------------
    // 1. Logic Hamburger Menu (Mobile)
    // ----------------------------------------------------
    const btn = document.getElementById('mobile-menu-button');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    // ----------------------------------------------------
    // 2. Setup Lenis Smooth Scroll
    // ----------------------------------------------------
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000) });
    gsap.ticker.lagSmoothing(0);

    // ----------------------------------------------------
    // 3. SCROLL MULUS MENU NAVIGASI DENGAN LENIS
    // ----------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Mencegah lompatan kasar bawaan browser
            
            const target = this.getAttribute('href');
            
            // Menyuruh Lenis melakukan scroll ke target
            lenis.scrollTo(target, {
                offset: -80, // Jarak henti 80px agar judul tidak tertutup navbar
                duration: 1.2 // Durasi scroll
            });
            
            // Menutup menu otomatis jika diklik dari layar HP
            menu.classList.add('hidden');
        });
    });

    // ----------------------------------------------------
    // 4. Setup GSAP & ScrollTrigger Animations
    // ----------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    // Animasi Hero Section (Saat Halaman Pertama Dibuka)
    gsap.from(".gsap-hero", { 
        y: 40, 
        opacity: 0, 
        duration: 1.2, 
        stagger: 0.2, 
        ease: "power3.out" 
    });

    // Animasi Text Fade (Judul Section)
    gsap.utils.toArray('.gsap-fade').forEach(element => {
        gsap.from(element, {
            scrollTrigger: { 
                trigger: element, 
                start: "top 85%" 
            },
            y: 30, opacity: 0, duration: 1, ease: "power2.out"
        });
    });

    // Animasi Grup Kartu (Layanan & Keunggulan)
    gsap.utils.toArray('.gsap-card-group').forEach(group => {
        const cards = group.querySelectorAll('.gsap-card');
        gsap.from(cards, {
            scrollTrigger: { 
                trigger: group, 
                start: "top 80%",
                toggleActions: "play none none none"
            },
            y: 50, 
            opacity: 0, 
            duration: 0.8, 
            stagger: 0.15, 
            ease: "back.out(1.2)"
        });
    });

    // Animasi Cara Pesan (Berjalan berurutan ke samping)
    gsap.from(".gsap-step", {
        scrollTrigger: { 
            trigger: "#cara-pesan", 
            start: "top 75%" 
        },
        x: -40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
    });

    // Animasi Galeri
    gsap.from(".gsap-gallery", {
        scrollTrigger: { 
            trigger: "#galeri", 
            start: "top 80%" 
        },
        scale: 0.95, opacity: 0, duration: 1, stagger: 0.2, ease: "power2.out"
    });

    // Kalkulasi Ulang Posisi Scroll Setelah Asset Dimuat
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 500);

    // ----------------------------------------------------
    // 5. Fitur Tombol "Lihat Semua" pada Galeri
    // ----------------------------------------------------
    const btnLihatSemua = document.getElementById('btn-lihat-semua');
    const fotoExtras = document.querySelectorAll('.foto-extra');

    if (btnLihatSemua) {
        btnLihatSemua.addEventListener('click', () => {
            let isHidden = false;

            // Munculkan atau sembunyikan foto tambahan
            fotoExtras.forEach(foto => {
                foto.classList.toggle('hidden');
                // Berikan efek animasi masuk sederhana saat dimunculkan
                if (!foto.classList.contains('hidden')) {
                    gsap.fromTo(foto, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 });
                } else {
                    isHidden = true; // Tandai jika foto sedang disembunyikan kembali
                }
            });

            // Ubah teks tombol
            if (btnLihatSemua.innerText === "Lihat Semua Foto") {
                btnLihatSemua.innerText = "Tutup Sebagian";
            } else {
                btnLihatSemua.innerText = "Lihat Semua Foto";
                
                // Jika tombol ditutup, scroll layar kembali ke atas galeri agar rapi
                if(isHidden) {
                    lenis.scrollTo('#galeri', { offset: -80, duration: 1 });
                }
            }

            // PENTING: Refresh ScrollTrigger GSAP
            // Karena ukuran halaman memanjang/memendek, GSAP harus menghitung ulang posisinya
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 300);
        });
    }
});