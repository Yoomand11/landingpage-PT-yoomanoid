/* =========================================
   Code Animation (Typewriter)
   ========================================= */
const phpSnippet = `
namespace App\\Http\\Controllers;

/**
 * Solusi Digital Terpercaya
 */
class YoomanoidController extends Controller 
{
    public function transformBusiness($clientId) 
    {
        // Analisis kebutuhan klien
        $client = Client::find($clientId);
        
        // Implementasi solusi digital
        $solution = DigitalSolution::create([
            'type'        => 'Web & Mobile Apps',
            'quality'     => 'Premium',
            'price'       => 'Affordable'
        ]);

        return response()->json([
            'status' => 'Success',
            'message' => 'Business Digitized!'
        ]);
    }
}`;

class PHPTypewriter {
    constructor(id, text) {
        this.el = document.getElementById(id);
        this.text = text;
        this.pos = 0;
    }

    start() {
        if (!this.el) return;
        this.type();
    }

    type() {
        if (this.pos < this.text.length) {
            const char = this.text.charAt(this.pos);
            this.el.textContent += char;
            this.pos++;

            // Organic delay calculation
            let delay = 30 + Math.random() * 40;

            // Syntax-based pauses (The "Think" moments)
            if (char === '{') delay = 450;
            if (char === ';') delay = 300;
            if (char === ')') delay = 200;
            if (char === '\n') delay = 100;

            setTimeout(() => this.type(), delay);
        }
    }
}

// Initialize Typewriter
document.addEventListener('DOMContentLoaded', () => {
    const typewriter = new PHPTypewriter('php-code', phpSnippet);
    // Smooth start after 1s
    setTimeout(() => typewriter.start(), 1000);
});
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');

/* ===== MENU SHOW ===== */
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/* ===== MENU HIDDEN ===== */
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/* =========================================
    REMOVE MENU MOBILE
   ========================================= */
const navLink = document.querySelectorAll('.nav-link');

function linkAction() {
    const navMenu = document.getElementById('nav-menu');
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/* =========================================
    CHANGE BACKGROUND HEADER
   ========================================= */
function scrollHeader() {
    const header = document.getElementById('header');
    // When the scroll is greater than 80 viewport height, add the scroll-header class to the header tag
    if (this.scrollY >= 80) header.classList.add('scroll-header'); else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/* =========================================
   Active Link on Scroll
   ========================================= */
const sections = document.querySelectorAll('section[id]')

function scrollActive() {
    const scrollY = window.pageYOffset

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 100;
        sectionId = current.getAttribute('id')

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-list a[href*=' + sectionId + ']').classList.add('active')
        } else {
            document.querySelector('.nav-list a[href*=' + sectionId + ']').classList.remove('active')
        }
    })
}
window.addEventListener('scroll', scrollActive);
