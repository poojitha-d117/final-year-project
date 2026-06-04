    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const mobileMenu = document.getElementById('mobileMenu');
            const navMenu = document.getElementById('navMenu');
            const navbar = document.getElementById('navbar');
            const navLinks = document.querySelectorAll('.nav-btn');
            const batteryOverlay = document.getElementById('batteryOverlay');
            const floatingIcons = document.getElementById('floatingIcons');

            // Mobile Menu Toggle
            mobileMenu.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Active Link Highlight
            navLinks.forEach(link => {
                if (link.getAttribute('href') === window.location.hash || (window.location.hash === '' && link.getAttribute('href') === '#home')) {
                    link.classList.add('active');
                }
            });

            // Navbar Scroll Effect
            window.addEventListener('scroll', () => {
                navbar.classList.toggle('scrolled', window.scrollY > 10);
            });

            // Date and Time Update
            function updateDateTime() {
                const now = new Date();
                const options = {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                };
                document.getElementById('datetime').textContent = now.toLocaleString('en-US', options);
            }
            updateDateTime();
            setInterval(updateDateTime, 1000);

            // Dynamic Battery Charge Overlay Animation
            function createChargeNodes() {
                const nodeCount = 8;
                for (let i = 0; i < nodeCount; i++) {
                    const node = document.createElement('div');
                    node.classList.add('charge-node');
                    const angle = (i / nodeCount) * 2 * Math.PI;
                    const radius = 120 + Math.random() * 60;
                    node.style.left = `${175 + Math.cos(angle) * radius}px`;
                    node.style.top = `${175 + Math.sin(angle) * radius}px`;
                    node.style.animationDelay = `${i * 0.4}s`;
                    batteryOverlay.appendChild(node);
                }
            }
            createChargeNodes();

            // Simulate Battery Charge Detection
            setInterval(() => {
                const randomNode = document.querySelector('.charge-node:nth-child(' + Math.floor(Math.random() * 8 + 1) + ')');
                if (randomNode) {
                    randomNode.style.background = '#22c55e';
                    setTimeout(() => {
                        randomNode.style.background = '#ff4d4d';
                    }, 1200);
                }
            }, 3500);

            // Floating Icons Random Animation
            const icons = [
                'fa-battery-full', 'fa-bolt', 'fa-car-battery', 'fa-plug',
                'fa-charging-station', 'fa-tachometer-alt', 'fa-battery-half', 'fa-bolt'
            ];

            function createFloatingIcons() {
                for (let i = 0; i < 10; i++) {
                    const icon = document.createElement('i');
                    icon.className = `fas ${icons[Math.floor(Math.random() * icons.length)]} floating-icon`;
                    icon.style.left = `${Math.random() * 100}%`;
                    icon.style.animationDelay = `${Math.random() * 8}s`;
                    icon.style.animationDuration = `${6 + Math.random() * 4}s`;
                    floatingIcons.appendChild(icon);
                }
            }
            createFloatingIcons();
        });
    </script>
</body>

</html>
