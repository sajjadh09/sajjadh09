 // Sample data
 const projects = [
    { 
        title: 'Python Voice Assistant', 
        tech: ['Python', 'SpeechRecognition', 'Pyttsx3'], 
        img: 'https://via.placeholder.com/400x220/764ba2/ffffff?text=Voice+AI', 
        desc: 'AI assistant with custom laughter detection and natural speech' 
    },
    {
        title: 'Responsive Portfolio Blog', 
        tech: ['HTML', 'CSS', 'JavaScript'], 
        img: 'https://via.placeholder.com/400x220/f093fb/ffffff?text=This+Site', 
        desc: 'This very website - modern, responsive developer portfolio'
    },
    { 
        title: 'Event Ticketing Platform', 
        tech: ['React', 'Node.js', 'MongoDB'], 
        img: 'https://via.placeholder.com/400x220/667eea/ffffff?text=Ticketing+Platform', 
        desc: 'Full-stack ticketing system for local events and businesses in Madalla' 
    },
 ];
 // 6 ORIGINAL TECH ARTICLES for your portfolio
 const blogPosts = [
    
    {
        title: 'Python Voice AI: Adding Personality to Code',
        img: 'https://via.placeholder.com/400x220/667eea/ffffff?text=Python+Voice+AI',
        date: 'Dec 25, 2025',
        excerpt: 'How I built a voice assistant that laughs at your jokes',
        content: `
            <div class="article-content">
                <h2>Why Voice AI?</h2>
                <p>Most voice assistants sound robotic. I wanted mine to feel human—laughing at jokes, pausing naturally, speaking withemotion.</p>
                <h3>The Code</h3>
                <pre><code>import speech_recognition as sr
 import pyttsx3
 import random
 def laugh_response():
laughs = ["Haha, good one!", "😂That's funny!", "LOL, you got me!"]
engine.say(random.choice(laughs))
engine.runAndWait()</code></pre>
                <h3>Challenges Solved</h3>
                <ul>
                    <li>Voice detection in noisy Nigerian markets</li>
                    <li>Natural speech pauses (not robotic reading)</li>
                    <li>Local accent recognition</li>
                </ul>
                <p>This project powers my ticketing admin—voice commands for quick event management. Want one for your business?</p>
            </div>
        `
    },
    {
        title: 'CSS Grid vs Flexbox: Modern Layout Mastery',
        img: 'https://via.placeholder.com/400x220/f093fb/ffffff?text=CSS+Grid',
        date: 'Dec 22, 2025',
        excerpt: 'Which layout system wins for 2025 websites?',
        content: `
            <div class="article-content">
                <h2>Grid for Complex, Flexbox for Simple</h2>
                <p>This portfolio uses both strategically. Hero section? Flexbox. Projects grid? CSS Grid.</p>
                <h3>Grid Power</h3>
                <pre><code>.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
 }</code></pre>
                <h3>Real Results</h3>
                <p>50% faster mobile loading, perfect alignment across all devices, no JavaScript needed for responsive layouts.</p>
                <p>Your business site could load this fast too.</p>
            </div>
            `
    },
    {
        title: '5 Python Projects Every Beginner Should Build',
        img: 'https://via.placeholder.com/400x220/764ba2/ffffff?text=Python+Projects',
        date: 'Dec 20, 2025',
        excerpt: 'From Madalla with love—projects that got me hired',
        content: `
            <div class="article-content">
                <h2>#1 WhatsApp Business Bot</h2>
                <p>Automated replies for local businesses. Handles 100+ customers daily.</p>
                <h2>#2 Event Ticket Scanner</h2>
                <p>QR code scanner using OpenCV. Validates tickets in 0.2 seconds.</p>
                <h2>#3 Naira Exchange Tracker</h2>
                <p>Real-time parallel market rates with SMS alerts.</p>
                <h2>Start with these. Code on GitHub.</h2>
            </div>
        `
    },
    {
        title: 'Why Nigerian Businesses Need Websites Now',
        img: 'https://via.placeholder.com/400x220/10b981/ffffff?text=Local+Business',
        date: 'Dec 18, 2025',
        excerpt: 'Lessons for marketers seeking digital success',
        content: `
            <div class="article-content">
                <h2>80% of customers Google first</h2>
                <p>No website = no Google = no customers. Simple math.</p>
                <h3>Your Website = Your 24/7 Salesman</h3>
                <ul>
                    <li>Sells while you sleep</li>
                    <li>Works nationwide</li>
                    <li>Never calls sick</li>
                </ul>
                <p>I build sites that convert visitors to customers. Starting at ₦100k.</p>
            </div>
        `
    },
    {
        title: 'React for Beginners: Build Fast in 2025',
        img: 'https://via.placeholder.com/400x220/667eea/ffffff?text=React+2025',
        date: 'Dec 15, 2025',
        excerpt: 'Modern React hooks that changed everything',
        content: `
            <div class="article-content">
                <h2>useEffect() replaced everything</h2>
                <pre><code>useEffect(() => {
  fetchTickets().then(setTickets);
 }, []);</code></pre>
                <h3>Why React Wins</h3>
                <ul>
                    <li>One codebase for mobile + web</li>
                    <li>Lightning fast (this site loads in 1.2s)</li>
                    <li>Google loves it (better SEO)</li>
                </ul>
                <p>Your ticketing dashboard, built in React. Live demo available.</p>
            </div>
        `
    },
    {
        title: 'Building a Ticketing System as an Entrepreneur',
        img: 'https://via.placeholder.com/400x220/10b981/ffffff?text=Ticketing+Business',
        date: 'Dec 28, 2025',
        excerpt: 'How I built a ticketing platform from scratch',
        content: `
            <div class="article-content">
                <h2>From Idea to Launch: My Ticketing Journey</h2>
                <p>As i was growing, I saw local events struggling with manual ticketing. Churches, weddings, and concerts needed
 a digital solution. That's when I built my first full-stack ticketing platform.</p>
                <h3>Tech Stack</h3>
                <ul>
                    <li><strong>Frontend:</strong> React with Tailwind CSS for mobile-first design</li>
                    <li><strong>Backend:</strong> Node.js + Express with MongoDB</li>
                    <li><strong>Payments:</strong> Flutterwave integration for local Naira payments</li>
                </ul>
                <h3>Key Features</h3>
                <p><code>QR Code Generation:</code> Each ticket gets a unique scannable QR code. Event organizers scan at entry using
 phone cameras.</p>
                <p><code>Real-time Seats:</code> Visual seat maps update instantly when tickets sell. No more double bookings.</p>
                <p><code>Admin Dashboard:</code> Organizers track sales, generate reports, and manage events from one interface.</p>
                <h3>Lessons Learned</h3>
                <p>Building for local businesses taught me more than any tutorial. Offline payment proofs, network issues in Madalla, and
 Naira exchange rates all shaped the final product.</p>
                <p>Now serving 3 local events monthly. Ready to scale for your business too!</p>
            </div>
        `
    },
 ];
 
 // DOM Elements
 const mobileMenu = document.querySelector('.mobile-menu');
 const navMenu = document.querySelector('.nav-menu');
 const themeToggle = document.querySelector('.theme-toggle');
 const body = document.body;
 const searchToggle = document.querySelector('.search-toggle');
 const searchBar = document.querySelector('.search-bar');
 const searchInput = document.getElementById('search-input');
 const projectsGrid = document.getElementById('projects-grid');
 const blogGrid = document.getElementById('blog-grid');
 const contactForm = document.getElementById('contact-form');
 const scrollProgress = document.querySelector('.scroll-progress');
  // FIXED Mobile menu for all screen sizes
  mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Prevent body scroll when menu open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
 });
 // Close menu when clicking link
 document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
 });
 // Resize listener for dynamic windows
 window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
 });
 // Theme toggle
 themeToggle.addEventListener('click', () => {
    const isDark = body.dataset.theme === 'dark';
    body.dataset.theme = isDark ? 'light' : 'dark';
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
    localStorage.setItem('theme', body.dataset.theme);
 });
 // Load theme
 const savedTheme = localStorage.getItem('theme') || 'light';
 body.dataset.theme = savedTheme;
 if (savedTheme === 'dark') {
    themeToggle.querySelector('i').classList.replace('fa-moon', 'sun');
 }
 // Search functionality
 searchToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    searchBar.classList.toggle('active');
 });
 document.querySelector('.search-close').addEventListener('click', () => searchBar.classList.remove('active'));
    // Filter projects and blog posts (implement filtering logic)
// FIXED: Render projects FIRST
 function renderProjects() {
    projects.forEach(project => {
        const card = `
            <div class="project-card">
                <img src="${project.img}" alt="${project.title}">
                <div class="card-content">
                    <h3 class="card-title">${project.title}</h3>
                    <div class="card-tech">
                        ${project.tech.map(t => `<span>${t}</span>`).join('')}
                    </div>
                    <p>${project.desc}</p>
                </div>
            </div>
        `;
        projectsGrid.innerHTML += card;
    });
 }
  // FIXED: Render blog posts with working read more
 function renderBlogPosts() {
    blogPosts.forEach((post, index) => {
        const card = `
            <div class="blog-card" data-index="${index}">
                <img src="${post.img}" alt="${post.title}">
                <div class="card-content">
                    <h3 class="card-title">${post.title}</h3>
                    <p>${post.excerpt}</p>
                    <small>${post.date}</small>
                    <button class="read-more-btn">Read Full Article</button>
                    <div class="blog-article">${post.content}</div>
                </div>
            </div>
        `;
        blogGrid.innerHTML += card;
    });
 }
 renderProjects();
 renderBlogPosts();
 document.addEventListener('click', function(e) {
// Check if clicked element has read-more-btn class OR is inside one
    if (e.target.matches('.read-more-btn') || e.target.closest('.read-more-btn')) {
        const btn = e.target.matches('.read-more-btn') ? e.target : e.target.closest('.read-more-btn');
        const card = btn.closest('.blog-card');
        const article = card.querySelector('.blog-article');
// Toggle article visibility
        article.classList.toggle('active');
// Toggle button text
        if (article.classList.contains('active')) {
            btn.textContent = 'Show Less';
            btn.innerHTML += ' <i class="fas fa-chevron-up"></i>';
        } else {
            btn.textContent = 'Read Full Article';
            btn.innerHTML = btn.textContent + ' <i class="fas fa-chevron-down"></i>';
        }
    }
 });
 // Smooth scrolling
 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        navMenu.classList.remove('active');
        searchBar.classList.remove('active');
    });
 });
 // Initialize EmailJS with YOUR keys
 emailjs.init("tQg-ORHKROt-NGZdR"); // ← Replace with Step 4 key
 contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Show loading
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    try {
        const formData = new FormData(contactForm);
        const templateParams = {
            contact_form_name: formData.get('name'),
            contact_form_email: formData.get('email'),
            contact_form_subject: formData.get('subject'),
            contact_form_message: formData.get('message')
        };
        await emailjs.send('service_3hmh0hd', 'template_kzw4u89', templateParams); // ← Replace both IDs
        //Success!
        alert('Message sent successfully! Check your email.');
        contactForm.reset();
    } catch (error) {
        console.error('EmailJS error:', error);
        alert('Oops! Something went wrong. Try again or email me directly.');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
 });
 // Scroll progress
 window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollProgress.style.width = scrolled + '%';
 });
 // Animate stats
 function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = stat.dataset.target;
        let count = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.ceil(count);
            }
        }, 20);
    });
 }

 
 // Intersection Observer for animations
const observer = new
IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            setTimeout(() => {
            entry.target.style.transform = '';
        }, 600);
        }
    });
 }, {
 threshold: 0.1,
 rootMargin: '0px 0px -50px 0px'
 });
 // Observe sections
 document.querySelectorAll('.section, .project-card, .blog-card, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
 });
 // Trigger stats animation when hero stats visible
 const heroStats = document.querySelector('.hero-stats');
 observer.observe(heroStats);
