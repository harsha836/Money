// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Store selected amounts for each date
const selectedAmounts = {};

// Date card interactions
document.querySelectorAll('.date-card').forEach(card => {
    const dateId = card.getAttribute('data-date');
    
    // Add click event for date selection
    card.addEventListener('click', function() {
        // Remove active class from all cards
        document.querySelectorAll('.date-card').forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        this.classList.add('active');
        
        // Get date information
        const dateNumber = this.querySelector('.date-number').textContent;
        const dayName = this.querySelector('h3').textContent;
        const fullDate = this.querySelector('p').textContent;
        
        // Show notification
        showNotification(`Selected: ${dayName}, ${fullDate}`);
    });
    
    // Add hover effects
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.08)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    // Handle radio button changes
    const radioButtons = card.querySelectorAll('input[type="radio"]');
    const selectedAmountDiv = card.querySelector('.selected-amount');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            const amount = parseInt(this.value);
            const dateId = card.getAttribute('data-date');
            
            // Store the selected amount
            selectedAmounts[dateId] = amount;
            
            // Update the selected amount display
            selectedAmountDiv.textContent = `₹${amount}`;
            selectedAmountDiv.classList.add('show');
            
            // Update summary
            updateSummary();
            
            // Save to localStorage
            saveToLocalStorage();
            
            // Show notification
            showNotification(`Amount ₹${amount} selected for ${dateId}`);
        });
    });
    
    // Load saved amount if exists
    loadFromLocalStorage();
});

// Update summary function
function updateSummary() {
    const augustDates = Object.keys(selectedAmounts).filter(date => date.startsWith('2025-08'));
    const septemberDates = Object.keys(selectedAmounts).filter(date => date.startsWith('2025-09'));
    
    const augustTotal = augustDates.reduce((sum, date) => sum + (selectedAmounts[date] || 0), 0);
    const septemberTotal = septemberDates.reduce((sum, date) => sum + (selectedAmounts[date] || 0), 0);
    const grandTotal = augustTotal + septemberTotal;
    
    const augustCount = augustDates.length;
    const septemberCount = septemberDates.length;
    
    // Update August summary
    const augustTotalElement = document.getElementById('august-total');
    const augustCountElement = document.getElementById('august-count');
    
    if (augustTotalElement) augustTotalElement.textContent = `₹${augustTotal}`;
    if (augustCountElement) augustCountElement.textContent = augustCount;
    
    // Update September summary if exists
    const septemberTotalElement = document.getElementById('september-total');
    const septemberCountElement = document.getElementById('september-count');
    
    if (septemberTotalElement) septemberTotalElement.textContent = `₹${septemberTotal}`;
    if (septemberCountElement) septemberCountElement.textContent = septemberCount;
    
    // Update total summary
    const totalAugustElement = document.getElementById('total-august');
    const totalSeptemberElement = document.getElementById('total-september');
    const grandTotalElement = document.getElementById('grand-total');
    
    if (totalAugustElement) totalAugustElement.textContent = `₹${augustTotal}`;
    if (totalSeptemberElement) totalSeptemberElement.textContent = `₹${septemberTotal}`;
    if (grandTotalElement) grandTotalElement.textContent = `₹${grandTotal}`;
    
    // Update Total Now display
    updateTotalNowDisplay();
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('selectedAmounts', JSON.stringify(selectedAmounts));
}

// Load from localStorage
function loadFromLocalStorage() {
    const saved = localStorage.getItem('selectedAmounts');
    if (saved) {
        Object.assign(selectedAmounts, JSON.parse(saved));
        
        // Update UI with saved amounts
        Object.keys(selectedAmounts).forEach(dateId => {
            const card = document.querySelector(`[data-date="${dateId}"]`);
            if (card) {
                const amount = selectedAmounts[dateId];
                const radio = card.querySelector(`input[value="${amount}"]`);
                const selectedAmountDiv = card.querySelector('.selected-amount');
                
                if (radio) {
                    radio.checked = true;
                    selectedAmountDiv.textContent = `₹${amount}`;
                    selectedAmountDiv.classList.add('show');
                }
            }
        });
        
        updateSummary();
    }
}

// Notification function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 600;
        max-width: 300px;
        text-align: center;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    }
});



// Add some interactive effects to the hero section
document.addEventListener('DOMContentLoaded', function() {
    // Add floating animation to hero elements
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const ctaButton = document.querySelector('.cta-button');
    
    if (heroTitle) {
        heroTitle.style.animation = 'float 6s ease-in-out infinite';
    }
    if (heroDescription) {
        heroDescription.style.animation = 'float 6s ease-in-out infinite 1s';
    }
    if (ctaButton) {
        ctaButton.style.animation = 'float 6s ease-in-out infinite 2s';
    }
});

// Add current date highlighting
function highlightCurrentDate() {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth() + 1; // January is 0
    const currentYear = today.getFullYear();
    
    // Find the current date card and highlight it
    document.querySelectorAll('.date-card').forEach(card => {
        const dateNumber = parseInt(card.querySelector('.date-number').textContent);
        const monthText = card.querySelector('p').textContent;
        
        if (monthText.includes('August') && currentMonth === 8 && dateNumber === currentDay && currentYear === 2025) {
            card.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            card.style.color = 'white';
            card.style.transform = 'scale(1.1)';
        } else if (monthText.includes('September') && currentMonth === 9 && dateNumber === currentDay && currentYear === 2025) {
            card.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            card.style.color = 'white';
            card.style.transform = 'scale(1.1)';
        }
    });
}

// Clear all functionality
document.getElementById('clear-all').addEventListener('click', function() {
    if (confirm('Are you sure you want to clear all selected amounts?')) {
        // Clear all radio buttons
        document.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.checked = false;
        });
        
        // Clear all selected amount displays
        document.querySelectorAll('.selected-amount').forEach(div => {
            div.textContent = '';
            div.classList.remove('show');
        });
        
        // Clear stored data
        Object.keys(selectedAmounts).forEach(key => {
            delete selectedAmounts[key];
        });
        
        // Update summary
        updateSummary();
        
        // Clear localStorage
        localStorage.removeItem('selectedAmounts');
        
        showNotification('All amounts cleared successfully!');
    }
});

// Export data functionality
document.getElementById('export-data').addEventListener('click', function() {
    const data = {
        august: {},
        september: {},
        totals: {
            august: 0,
            september: 0,
            grandTotal: 0
        }
    };
    
    // Organize data by month
    Object.keys(selectedAmounts).forEach(date => {
        if (date.startsWith('2025-08')) {
            data.august[date] = selectedAmounts[date];
            data.totals.august += selectedAmounts[date];
        } else if (date.startsWith('2025-09')) {
            data.september[date] = selectedAmounts[date];
            data.totals.september += selectedAmounts[date];
        }
    });
    
    data.totals.grandTotal = data.totals.august + data.totals.september;
    
    // Create CSV content
    let csvContent = 'Date,Amount\n';
    Object.keys(selectedAmounts).forEach(date => {
        csvContent += `${date},₹${selectedAmounts[date]}\n`;
    });
    csvContent += `\nAugust 2025 Total,₹${data.totals.august}\n`;
    csvContent += `September 2025 Total,₹${data.totals.september}\n`;
    csvContent += `Grand Total,₹${data.totals.grandTotal}\n`;
    
    // Download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'date-amounts.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Data exported successfully!');
});

// Add extra amount functionality
let extraAmount = 0;

document.getElementById('add-amount-btn').addEventListener('click', function() {
    const input = document.getElementById('add-amount-input');
    const amount = parseInt(input.value);
    
    if (amount && amount > 0) {
        extraAmount += amount;
        
        // Update the display
        updateTotalNowDisplay();
        
        // Clear input
        input.value = '';
        
        // Show notification
        showNotification(`Added ₹${amount.toLocaleString()} extra!`);
        
        // Save to localStorage
        localStorage.setItem('extraAmount', extraAmount);
    } else {
        showNotification('Please enter a valid amount!');
    }
});

// Reset extra amount functionality
document.getElementById('reset-total-btn').addEventListener('click', function() {
    if (confirm('Are you sure you want to reset the extra amount to ₹0?')) {
        extraAmount = 0;
        
        // Update the display
        updateTotalNowDisplay();
        
        // Clear input
        document.getElementById('add-amount-input').value = '';
        
        // Save to localStorage
        localStorage.setItem('extraAmount', extraAmount);
        
        // Show notification
        showNotification('Extra amount reset to ₹0 successfully!');
    }
});

// Load saved extra amount from localStorage
function loadSavedExtraAmount() {
    const saved = localStorage.getItem('extraAmount');
    if (saved) {
        extraAmount = parseInt(saved);
        updateTotalNowDisplay();
    }
}

// Function to update Total Now display
function updateTotalNowDisplay() {
    const grandTotalElement = document.getElementById('grand-total');
    let grandTotal = 0;
    
    if (grandTotalElement) {
        const grandTotalText = grandTotalElement.textContent;
        grandTotal = parseInt(grandTotalText.replace('₹', '').replace(/,/g, '')) || 0;
    }
    
    const totalWithExtra = grandTotal + extraAmount;
    
    // Update Total Now display
    document.getElementById('total-now-display').textContent = `₹${totalWithExtra.toLocaleString()}`;
    document.getElementById('new-total').textContent = `₹${totalWithExtra.toLocaleString()}`;
}

// Call the function when page loads
document.addEventListener('DOMContentLoaded', function() {
    highlightCurrentDate();
    loadSavedExtraAmount();
    updateTotalNowDisplay();
});

// Add keyboard navigation for date cards
document.addEventListener('keydown', function(e) {
    const activeCard = document.querySelector('.date-card.active');
    if (!activeCard) return;
    
    const allCards = Array.from(document.querySelectorAll('.date-card'));
    const currentIndex = allCards.indexOf(activeCard);
    
    switch(e.key) {
        case 'ArrowRight':
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % allCards.length;
            allCards[nextIndex].click();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            const prevIndex = currentIndex === 0 ? allCards.length - 1 : currentIndex - 1;
            allCards[prevIndex].click();
            break;
        case 'Enter':
        case ' ':
            e.preventDefault();
            activeCard.click();
            break;
    }
}); 