// JavaScript for interactive dog website

// Dog facts array
const dogFacts = [
    {
        title: "🐕 Amazing Senses",
        fact: "Dogs have over 300 million olfactory receptors in their noses, while humans have only 6 million. They can smell up to 100,000 times better than us!"
    },
    {
        title: "🐾 Super Hearing",
        fact: "A dog's hearing is so sensitive they can hear frequencies between 67 and 45,000 Hz, while humans can only hear between 20 and 20,000 Hz."
    },
    {
        title: "🏃‍♂️ Running Champions",
        fact: "Greyhounds are the fastest dogs in the world and can run up to 45 miles per hour! That's faster than a cheetah's sprint."
    },
    {
        title: "🧠 Smart Cookies",
        fact: "Border Collies are considered the smartest dogs and can learn up to 250 words and gestures. Some can even solve puzzles!"
    },
    {
        title: "❤️ Heart Heroes",
        fact: "Studies show that owning a dog can reduce stress, lower blood pressure, and even help you live longer by up to 2 years!"
    }
];

// Array of dog images for gallery
const dogImages = [
    "https://images.unsplash.com/photo-1517849872581-2c33c8f6f5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1530126483647-0cc7c57e7f4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1583511655857-d91cea0e2bdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1558788353-cfb0d04e8266?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1514888286277-4525d17e4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1537151625753-6d30d5164c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1504595403659-3c5f5f7b9007?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1548199783596-6b7b8c4907d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1589941200332-4d03a8f5e0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1516234165852-0f4e0d1e6c2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
];

// Function to display random dog fact
function displayRandomFact() {
    const factIndex = Math.floor(Math.random() * dogFacts.length);
    const fact = dogFacts[factIndex];
    
    const factHtml = `
        <div class="fact">
            <h3>${fact.title}</h3>
            <p>${fact.fact}</p>
        </div>
    `;
    
    document.getElementById('facts-container').innerHTML = factHtml;
}

// Function to load dog gallery
function loadDogGallery() {
    const galleryHtml = dogImages.map(img => `
        <img src="${img}" alt="Cute dog" loading="lazy">
    `).join('');
    
    document.getElementById('dog-gallery').innerHTML = galleryHtml;
}

// Function to animate cards on scroll
function animateCards() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Display a random fact immediately
    displayRandomFact();
    
    // Load the dog gallery
    loadDogGallery();
    
    // Change fact every 5 seconds
    setInterval(displayRandomFact, 5000);
    
    // Animate cards on scroll
    window.addEventListener('scroll', animateCards);
    animateCards(); // Trigger once on load
    
    // Add interactive button functionality
    const refreshFactBtn = document.createElement('button');
    refreshFactBtn.textContent = 'Get New Dog Fact';
    refreshFactBtn.className = 'btn';
    refreshFactBtn.style.cssText = 'display: block; margin: 1rem auto; padding: 0.5rem 1rem;';
    refreshFactBtn.onclick = displayRandomFact;
    
    const factsSection = document.querySelector('.facts-section');
    factsSection.appendChild(refreshFactBtn);
});

// Add some interactivity to dog cards
document.addEventListener('click', function(e) {
    if (e.target.closest('.card')) {
        const card = e.target.closest('.card');
        card.style.transform = 'scale(1.05)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Play bark sound on dog images click
    if (e.target.tagName === 'IMG' && e.target.alt === 'Cute dog') {
        const barkSound = new Audio('https://actions.pawsome.dog/bark.mp3');
        barkSound.play().catch(err => {
            console.log('Audio playback prevented, user interaction needed');
        });
    }
});