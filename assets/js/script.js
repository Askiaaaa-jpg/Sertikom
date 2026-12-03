/* =====================================
   JELAJAHNUSA - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // DATA PAKET WISATA
    // =================================

    const packages = {

        bali: {
            name: "Bali Escape",
            price: 2450000,
            duration: "3 Hari 2 Malam",
            image: "assets/images/BALI - awesome waterfalls near UBUD.jpg",
            description: "Nikmati pengalaman liburan di Bali dengan pantai yang indah, budaya lokal, dan panorama alam yang menakjubkan.",
            features: [
                "Hotel dan sarapan",
                "Transportasi selama tur",
                "Kunjungan destinasi pilihan",
                "Pemandu wisata lokal"
            ]
        },

        bromo: {
            name: "Bromo Sunrise Trip",
            price: 1350000,
            duration: "2 Hari 1 Malam",
            image: "assets/images/Bromo Mountain 🌄🇮🇩.jpg",
            description: "Nikmati petualangan di Gunung Bromo dan saksikan pemandangan matahari terbit yang indah.",
            features: [
                "Penginapan satu malam",
                "Jeep wisata Bromo",
                "Kunjungan sunrise point",
                "Pemandu perjalanan"
            ]
        },

        raja: {
            name: "Raja Ampat Discovery",
            price: 5750000,
            duration: "4 Hari 3 Malam",
            image: "assets/images/Raja Ampat Indonesia 🇮🇩 _ The World’s Most Beautiful Island Paradise.jpg",
            description: "Jelajahi keindahan Raja Ampat, pulau-pulau tropis, dan pemandangan bawah laut yang menakjubkan.",
            features: [
                "Penginapan tiga malam",
                "Transportasi kapal sesuai itinerary",
                "Aktivitas snorkeling",
                "Pemandu wisata lokal"
            ]
        },

        labuan: {
            name: "Labuan Bajo Explorer",
            price: 3950000,
            duration: "3 Hari 2 Malam",
            image: "assets/images/Labuan Bajo, NTT, Indonesia.jpg",
            description: "Nikmati petualangan island hopping dan panorama laut yang indah di Labuan Bajo.",
            features: [
                "Penginapan dua malam",
                "Tur island hopping",
                "Kunjungan Pulau Komodo sesuai jadwal",
                "Pemandu perjalanan"
            ]
        }

    };


    // =================================
    // MEMANGGIL ELEMENT HTML
    // =================================

    const get = id => document.getElementById(id);


    // =================================
    // FORMAT HARGA RUPIAH
    // =================================

    function formatRupiah(number) {

        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(number);


        
    }

    


    // =================================
    // FORMAT TANGGAL INDONESIA
    // =================================

    function formatTanggal(date) {

        const [year, month, day] = date.split("-").map(Number);

        return new Date(year, month - 1, day).toLocaleDateString(
            "id-ID",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

    }


    // =================================
    // TAHUN OTOMATIS FOOTER
    // =================================

    get("currentYear").textContent = new Date().getFullYear();


    // =================================
    // BOOTSTRAP MODAL
    // =================================

    const packageModalElement = get("packageModal");

    const galleryModalElement = get("galleryModal");

    const bookingModalElement = get("bookingModal");


    const packageModal = bootstrap.Modal.getOrCreateInstance(
        packageModalElement
    );

    const galleryModal = bootstrap.Modal.getOrCreateInstance(
        galleryModalElement
    );

    const bookingModal = bootstrap.Modal.getOrCreateInstance(
        bookingModalElement
    );


    let selectedPackage = "";

    let openBookingAfterDetail = false;


    // =================================
    // TANGGAL MINIMUM BOOKING
    // =================================

    function setMinimumDate() {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        const minimum = `${year}-${month}-${day}`;

        get("bookingDate").min = minimum;

        get("searchDate").min = minimum;

    }

    setMinimumDate();


    // =================================
    // NAVBAR MOBILE
    // =================================

    document.querySelectorAll("#navbarMenu .nav-link").forEach(link => {

        link.addEventListener("click", function () {

            const navbar = get("navbarMenu");

            if (navbar.classList.contains("show")) {

                bootstrap.Collapse
                    .getOrCreateInstance(navbar)
                    .hide();

            }

        });

    });


    // =================================
    // NAVBAR ACTIVE SECTION
    // =================================

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        document.querySelectorAll(
                            ".navbar-jelajah .nav-link"
                        ).forEach(link => {

                            const target = link.getAttribute("href");

                            link.classList.toggle(
                                "active",
                                target === "#" + entry.target.id
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );


        document.querySelectorAll("main section[id]").forEach(section => {

            sectionObserver.observe(section);

        });

    }


    // =================================
    // PENCARIAN DESTINASI
    // =================================

    get("destinationSearch").addEventListener("submit", function (e) {

        e.preventDefault();

        const keyword = get("destinationQuery")
            .value
            .trim()
            .toLowerCase();

        let found = 0;


        document.querySelectorAll(".destination-item").forEach(item => {

            const searchData = (
                item.dataset.search + " " + item.innerText
            ).toLowerCase();

            const match = searchData.includes(keyword);

            item.classList.toggle("d-none", !match);

            if (match) {
                found++;
            }

        });


        get("noDestination").classList.toggle(
            "d-none",
            found !== 0
        );


        get("destinations").scrollIntoView({
            behavior: "smooth"
        });

    });


    // =================================
    // RESET PENCARIAN
    // =================================

    get("destinationQuery").addEventListener("input", function () {

        if (this.value.trim() === "") {

            document.querySelectorAll(".destination-item").forEach(item => {

                item.classList.remove("d-none");

            });

            get("noDestination").classList.add("d-none");

        }

    });


    // =================================
    // FAVORITE DESTINASI
    // =================================

    document.querySelectorAll(".favorite-btn").forEach(button => {

        button.addEventListener("click", function () {

            this.classList.toggle("active");

            const icon = this.querySelector("i");

            if (this.classList.contains("active")) {

                icon.classList.remove("bi-heart");

                icon.classList.add("bi-heart-fill");

                this.setAttribute("aria-label", "Hapus dari favorit");

            } else {

                icon.classList.remove("bi-heart-fill");

                icon.classList.add("bi-heart");

                this.setAttribute("aria-label", "Tambahkan ke favorit");

            }

        });

    });


    // =================================
    // DETAIL PAKET WISATA
    // =================================

    document.querySelectorAll(".btn-detail").forEach(button => {

        button.addEventListener("click", function () {

            selectedPackage = this.dataset.package;

            const data = packages[selectedPackage];

            if (!data) return;


            get("packageModalTitle").textContent = data.name;

            get("packageModalImage").src = data.image;

            get("packageModalImage").alt = data.name;

            get("packageModalDescription").textContent =
                data.description;

            get("packageModalPrice").textContent =
                formatRupiah(data.price) + " / orang";


            // Menampilkan fasilitas paket

            const featureList = get("packageModalFeatures");

            featureList.replaceChildren();

            data.features.forEach(feature => {

                const li = document.createElement("li");

                li.textContent = feature;

                featureList.appendChild(li);

            });


            packageModal.show();

        });

    });


    // =================================
    // MEMBUKA FORM BOOKING
    // =================================

    function openBooking(packageKey = "") {

        if (packageKey && packages[packageKey]) {

            selectedPackage = packageKey;

        }

        // Menampilkan form booking

        get("bookingFormView").classList.remove("d-none");

        get("invoiceView").classList.add("d-none");


        // Reset validasi sebelumnya

        get("bookingForm").classList.remove("was-validated");

        get("bookingFeedback").textContent = "";

        get("bookingFeedback").className = "form-feedback";


        // Memilih paket otomatis

        get("bookingPackage").value =
            packages[selectedPackage] ? selectedPackage : "";


        // Mengisi tanggal jika sebelumnya dipilih di hero

        if (get("searchDate").value) {

            get("bookingDate").value = get("searchDate").value;

        } else {

            get("bookingDate").value = "";

        }


        setMinimumDate();

        bookingModal.show();

    }


    // =================================
    // TOMBOL BOOKING NAVBAR
    // =================================

    document.querySelectorAll(".btn-booking").forEach(button => {

        button.addEventListener("click", function () {

            openBooking();

        });

    });


    // =================================
    // TOMBOL BOOKING DARI DETAIL PAKET
    // =================================

    get("modalBookButton").addEventListener("click", function () {

        openBookingAfterDetail = true;

        packageModal.hide();

    });


    packageModalElement.addEventListener("hidden.bs.modal", function () {

        if (openBookingAfterDetail) {

            openBookingAfterDetail = false;

            openBooking(selectedPackage);

        }

    });


    // =================================
    // MEMILIH PAKET SECARA MANUAL
    // =================================

    get("bookingPackage").addEventListener("change", function () {

        selectedPackage = this.value;

    });


    // =================================
    // VALIDASI DAN PROSES BOOKING
    // =================================

    get("bookingForm").addEventListener("submit", function (e) {

        e.preventDefault();

        const form = this;

        const feedback = get("bookingFeedback");

        feedback.textContent = "";

        feedback.className = "form-feedback";


        // Validasi bawaan browser

        if (!form.checkValidity()) {

            form.classList.add("was-validated");

            feedback.textContent =
                "Mohon lengkapi semua data dengan benar.";

            feedback.classList.add("error");

            return;

        }


        // Mengambil data

        const name = get("bookingName").value.trim();

        const packageKey = get("bookingPackage").value;

        const guests = Number(get("bookingGuests").value);

        const date = get("bookingDate").value;

        const data = packages[packageKey];


        // Validasi paket

        if (!data) {

            feedback.textContent = "Silakan pilih paket wisata.";

            feedback.classList.add("error");

            return;

        }


        // Validasi nama

        if (name.length < 3) {

            feedback.textContent =
                "Nama pemesan minimal 3 karakter.";

            feedback.classList.add("error");

            return;

        }


        // Validasi jumlah peserta

        if (
            !Number.isInteger(guests) ||
            guests < 1 ||
            guests > 50
        ) {

            feedback.textContent =
                "Jumlah peserta harus antara 1 sampai 50 orang.";

            feedback.classList.add("error");

            return;

        }


        // Validasi tanggal

        const [year, month, day] = date.split("-").map(Number);

        const selectedDate = new Date(year, month - 1, day);

        const today = new Date();

        today.setHours(0, 0, 0, 0);


        if (!date || selectedDate < today) {

            feedback.textContent =
                "Tanggal keberangkatan tidak boleh sudah lewat.";

            feedback.classList.add("error");

            return;

        }


        // =================================
        // MEMBUAT INVOICE OTOMATIS
        // =================================

        get("invoiceName").textContent = name;

        get("invoicePackage").textContent = data.name;

        get("invoiceDate").textContent = formatTanggal(date);

        get("invoiceDuration").textContent = data.duration;

        get("invoiceGuests").textContent = guests + " orang";

        get("invoicePrice").textContent =
            formatRupiah(data.price);


        // Perhitungan total

        const total = data.price * guests;

        get("invoiceTotal").textContent =
            formatRupiah(total);


        // Mengubah tampilan form menjadi invoice

        get("bookingFormView").classList.add("d-none");

        get("invoiceView").classList.remove("d-none");


        form.classList.remove("was-validated");

    });


    // =================================
    // BOOKING LAGI
    // =================================

    get("bookingAgain").addEventListener("click", function () {

        get("bookingForm").reset();

        get("bookingForm").classList.remove("was-validated");

        get("bookingFeedback").textContent = "";

        get("bookingFeedback").className = "form-feedback";

        get("invoiceView").classList.add("d-none");

        get("bookingFormView").classList.remove("d-none");

        selectedPackage = "";

        setMinimumDate();

    });


    // =================================
    // GALLERY STRIP DAN GRID
    // =================================

    document.querySelectorAll(".gallery-item").forEach(item => {

        item.addEventListener("click", function () {

            const image = this.dataset.image;

            const caption = this.dataset.caption;

            get("galleryModalImage").src = image;

            get("galleryModalImage").alt = caption;

            get("galleryModalTitle").textContent = caption;

            galleryModal.show();

        });

    });


    // Menghapus gambar ketika modal ditutup

    galleryModalElement.addEventListener("hidden.bs.modal", function () {

        get("galleryModalImage").removeAttribute("src");

    });


    // =================================
    // FORM CONTACT
    // =================================

    get("contactForm").addEventListener("submit", function (e) {

        e.preventDefault();

        const form = this;

        const feedback = get("contactFeedback");

        feedback.textContent = "";

        feedback.className = "form-feedback";


        if (!form.checkValidity()) {

            form.reportValidity();

            feedback.textContent =
                "Mohon lengkapi formulir dengan benar.";

            feedback.classList.add("error");

            return;

        }


        const name = get("contactName").value.trim();


        // Simulasi pengiriman pesan

        feedback.textContent =
            "Terima kasih, " + name +
            "! Pesan berhasil disimulasikan, pihak kami akan segera menghubungi kamu (simulasi).";

        feedback.classList.add("success");


        form.reset();

    });


// VALIDASI NOMOR TELEPON
const phoneInput = document.getElementById("phone");
const phoneError = document.getElementById("phoneError");

// Memeriksa input ketika pengguna mengetik
phoneInput.addEventListener("input", function () {
  const phoneValue = phoneInput.value;

  if (phoneValue === "") {
    phoneInput.classList.remove("is-valid", "is-invalid");
    phoneError.textContent = "";
  } 
  else if (!/^[0-9]+$/.test(phoneValue)) {
    phoneInput.classList.add("is-invalid");
    phoneInput.classList.remove("is-valid");

    phoneError.textContent =
      "Nomor telepon hanya boleh berisi angka!";
  } 
  else {
    phoneInput.classList.add("is-valid");
    phoneInput.classList.remove("is-invalid");

    phoneError.textContent = "";
  }
});

// Mencegah form dikirim jika nomor tidak valid
const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function (event) {
  if (!/^[0-9]+$/.test(phoneInput.value)) {
    event.preventDefault();

    phoneInput.classList.add("is-invalid");
    phoneInput.classList.remove("is-valid");

    phoneError.textContent =
      "Masukkan nomor telepon yang benar, hanya angka!";
      
    phoneInput.focus();
  }
});



    // =================================
    // FORM NEWSLETTER
    // =================================

    get("newsletterForm").addEventListener("submit", function (e) {

        e.preventDefault();

        const email = get("newsletterEmail").value.trim();

        const feedback = get("newsletterFeedback");


        if (!email) return;


        feedback.textContent =
            "Terima kasih! Email kamu berhasil didaftarkan (simulasi).";


        this.reset();

    });


    // =================================
    // BACK TO TOP
    // =================================

    const backToTop = get("backToTop");


    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }, {
        passive: true
    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =================================
    // SELESAI
    // =================================

    console.log("JelajahNusa Website berhasil dijalankan!");

});