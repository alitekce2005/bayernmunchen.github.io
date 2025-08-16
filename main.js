// Tarih Güncelleme
        const tarihElement = document.getElementById('guncel-tarih');
        const tarihOpsiyon = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        tarihElement.innerHTML = `📌 Son Güncelleme: ${new Date().toLocaleDateString('tr-TR', tarihOpsiyon)}`;

        // Etkileşimli Elementler
        document.querySelectorAll('.tarih-kart, .kupa-kart, .kultur-section').forEach(element => {
            element.addEventListener('click', () => {
                element.classList.toggle('active');
            });
        });

        // Timeline Animasyon
        const timelineItems = document.querySelectorAll('.donem-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, { threshold: 0.5 });

        timelineItems.forEach(item => {
            item.style.opacity = 0;
            item.style.transform = 'translateX(-50px)';
            item.style.transition = 'all 0.5s ease-out';
            observer.observe(item);
        });