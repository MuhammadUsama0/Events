    const DUMMY_EVENTS_JSON = [
      {
        "id": 1,
        "name": "Neon Beats Music Festival",
        "date": "April 12, 2026",
        "time": "6:00 PM",
        "location": "Jinnah Convention Centre, Islamabad",
        "description": "Pakistan's largest electronic music festival returns with 20+ international and local artists across 3 stages. Expect breathtaking light shows, immersive art installations, and an electrifying crowd.",
        "image": "https://images.unsplash.com/photo-1501386761578-eaa54b1c8f15?w=800&q=80",
        "category": "music"
      },
      {
        "id": 2,
        "name": "TechConnect Lahore Summit",
        "date": "April 19, 2026",
        "time": "9:00 AM",
        "location": "Arfa Software Technology Park, Lahore",
        "description": "Pakistan's premier tech conference bringing together 2,000+ developers, founders, and investors. Keynotes from industry leaders, hands-on workshops, hackathon, and unparalleled networking opportunities.",
        "image": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
        "category": "tech"
      },
      {
        "id": 3,
        "name": "Foodie Carnival 2026",
        "date": "April 25–27, 2026",
        "time": "12:00 PM",
        "location": "Lake View Park, Islamabad",
        "description": "A three-day outdoor food festival featuring 100+ vendors from across Pakistan. Enjoy traditional street food, fusion cuisine, live cooking demos, kids' activities, and live music every evening.",
        "image": "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80",
        "category": "food"
      },
      {
        "id": 4,
        "name": "Karachi Art Week",
        "date": "May 3, 2026",
        "time": "10:00 AM",
        "location": "Arts Council of Pakistan, Karachi",
        "description": "A week-long celebration of contemporary Pakistani art featuring gallery exhibitions, live performances, artist talks, workshops, and an outdoor sculpture garden. Showcasing 80+ emerging and established artists.",
        "image": "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=800&q=80",
        "category": "art"
      },
      {
        "id": 5,
        "name": "PSL Fan Fest — Final Day",
        "date": "May 18, 2026",
        "time": "5:00 PM",
        "location": "Gaddafi Stadium, Lahore",
        "description": "Cheer on your favourite PSL team at the grand final fan zone. Live screenings, giant merchandise stalls, cricket legends meet-and-greet, fun zones for kids, and post-match concerts.",
        "image": "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80",
        "category": "sports"
      },
      {
        "id": 6,
        "name": "Startup Grind Islamabad",
        "date": "May 9, 2026",
        "time": "2:00 PM",
        "location": "The Centaurus, Islamabad",
        "description": "Meet founders, VCs, and entrepreneurs. Fireside chat with industry leaders, pitch competition, and networking session.",
        "image": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
        "category": "tech"
      },
      {
        "id": 7,
        "name": "Jazz Under the Stars",
        "date": "May 22, 2026",
        "time": "7:30 PM",
        "location": "Pakistan National Council of Arts, Islamabad",
        "description": "An evening of smooth jazz and soul under the open sky. Featuring renowned local and international jazz artists.",
        "image": "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
        "category": "music"
      }
    ];

    // Global variables
    let allEvents = [];
    let currentFilteredEvents = [];
    let selectedEventForModal = null;

    // DOM elements
    const eventsGrid = document.getElementById('eventsGrid');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const noResultsDiv = document.getElementById('noResults');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const clearSearchBtn = document.getElementById('clearSearch');

    // Toast instance
    let toastInstance = null;
    const toastElement = document.getElementById('successToast');
    const toastMessageSpan = document.getElementById('toastMessage');

    // Modal instance
    let registerModal = null;

    // ========== Helper: Show Toast ==========
    function showToast(message) {
      toastMessageSpan.innerText = message;
      if (!toastInstance) {
        toastInstance = new bootstrap.Toast(toastElement, { delay: 3000, autohide: true });
      }
      toastInstance.show();
    }

    // ========== Load Events Dynamically from Dummy JSON (simulating async fetch) ==========
    function loadEventsFromDummyJSON() {
      // Show loading spinner
      loadingSpinner.classList.remove('d-none');
      eventsGrid.innerHTML = '';
      noResultsDiv.classList.add('d-none');
      
      // Simulate network request / async fetch from external JSON file
      // In production: fetch('data/events.json') but here we simulate with setTimeout
      return new Promise((resolve) => {
        setTimeout(() => {
          // Deep copy of dummy data
          const events = JSON.parse(JSON.stringify(DUMMY_EVENTS_JSON));
          resolve(events);
        }, 800); // Simulate network latency
      });
    }

    // ========== Render Events Grid ==========
    function renderEvents(eventsArray) {
      if (!eventsGrid) return;
      
      if (!eventsArray || eventsArray.length === 0) {
        eventsGrid.innerHTML = '';
        loadingSpinner.classList.add('d-none');
        noResultsDiv.classList.remove('d-none');
        return;
      }
      
      noResultsDiv.classList.add('d-none');
      loadingSpinner.classList.add('d-none');
      
      let html = '';
      eventsArray.forEach(event => {
        // Category badge styling class can be handled by your CSS
        html += `
          <div class="col-md-6 col-lg-4">
            <div class="event-card" data-event-id="${event.id}">
              <div class="event-img-wrapper">
                <img src="${event.image}" alt="${event.name}" class="img-fluid event-img" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80';">
              </div>
              <div class="event-content">
                <span class="event-category-badge">${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</span>
                <h3 class="event-title">${escapeHtml(event.name)}</h3>
                <div class="event-meta">
                  <span><i class="bi bi-calendar-event"></i> ${escapeHtml(event.date)}</span>
                  <span><i class="bi bi-clock"></i> ${escapeHtml(event.time)}</span>
                  <span><i class="bi bi-geo-alt"></i> ${escapeHtml(event.location)}</span>
                </div>
                <p class="event-description">${escapeHtml(event.description.length > 120 ? event.description.substring(0, 120) + '...' : event.description)}</p>
                <button class="btn-register-event" data-event-id="${event.id}">Register Now <i class="bi bi-arrow-right"></i></button>
              </div>
            </div>
          </div>
        `;
      });
      
      eventsGrid.innerHTML = html;
      
      // Attach event listeners to all register buttons
      document.querySelectorAll('.btn-register-event').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const eventId = parseInt(btn.getAttribute('data-event-id'));
          const event = allEvents.find(ev => ev.id === eventId);
          if (event) {
            openRegisterModal(event);
          }
        });
      });
    }
    
    // Simple escape to prevent XSS
    function escapeHtml(str) {
      if (!str) return '';
      return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
      }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
        return c;
      });
    }
    
    // ========== Filter Events based on Search + Category ==========
    function filterEvents() {
      const searchTerm = searchInput.value.trim().toLowerCase();
      const selectedCategory = categoryFilter.value;
      
      let filtered = [...allEvents];
      
      // Filter by search (name or location)
      if (searchTerm !== '') {
        filtered = filtered.filter(event => 
          event.name.toLowerCase().includes(searchTerm) || 
          event.location.toLowerCase().includes(searchTerm)
        );
      }
      
      // Filter by category
      if (selectedCategory !== 'all') {
        filtered = filtered.filter(event => event.category === selectedCategory);
      }
      
      currentFilteredEvents = filtered;
      renderEvents(currentFilteredEvents);
    }
    
    // ========== Reset all filters (search + category) ==========
    window.resetAllFilters = function() {
      searchInput.value = '';
      categoryFilter.value = 'all';
      filterEvents();
    };
    
    // ========== Clear search input handler ==========
    function setupClearSearch() {
      if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
          searchInput.value = '';
          filterEvents();
        });
      }
    }
    
    // ========== Open Registration Modal ==========
    function openRegisterModal(event) {
      selectedEventForModal = event;
      const modalTitle = document.getElementById('modalEventName');
      const modalMeta = document.getElementById('modalEventMeta');
      
      if (modalTitle) modalTitle.innerText = `Register for: ${event.name}`;
      if (modalMeta) modalMeta.innerHTML = `<i class="bi bi-calendar"></i> ${event.date} &nbsp;|&nbsp; <i class="bi bi-geo-alt"></i> ${event.location}`;
      
      // Clear previous input values
      const nameInput = document.getElementById('regName');
      const emailInput = document.getElementById('regEmail');
      const phoneInput = document.getElementById('regPhone');
      if (nameInput) nameInput.value = '';
      if (emailInput) emailInput.value = '';
      if (phoneInput) phoneInput.value = '';
      
      if (!registerModal) {
        const modalEl = document.getElementById('registerModal');
        registerModal = new bootstrap.Modal(modalEl);
      }
      registerModal.show();
    }
    
    // ========== Confirm Registration ==========
    function confirmRegistration() {
      const name = document.getElementById('regName')?.value.trim();
      const email = document.getElementById('regEmail')?.value.trim();
      
      if (!name) {
        showToast('❌ Please enter your full name');
        return;
      }
      if (!email || !email.includes('@')) {
        showToast('❌ Please enter a valid email address');
        return;
      }
      
      // Registration successful
      if (selectedEventForModal) {
        showToast(`✅ ${name}, you're registered for "${selectedEventForModal.name}"! 🎉`);
      } else {
        showToast(`✅ ${name}, registration confirmed! See you there.`);
      }
      
      // Hide modal
      if (registerModal) registerModal.hide();
      
      selectedEventForModal = null;
    }
    
    
    async function initApp() {
      // Setup event listeners
      if (searchInput) searchInput.addEventListener('input', filterEvents);
      if (categoryFilter) categoryFilter.addEventListener('change', filterEvents);
      setupClearSearch();
      
      // Attach confirm registration button listener
      const confirmBtn = document.getElementById('confirmRegisterBtn');
      if (confirmBtn) confirmBtn.addEventListener('click', confirmRegistration);
      
      try {
        // Dynamically load events from dummy JSON (simulated fetch)
        const loadedEvents = await loadEventsFromDummyJSON();
        allEvents = loadedEvents;
        currentFilteredEvents = [...allEvents];
        
        // Render events
        renderEvents(currentFilteredEvents);
      } catch (error) {
        console.error('Error loading events:', error);
        loadingSpinner.classList.add('d-none');
        eventsGrid.innerHTML = '<div class="col-12 text-center text-danger">Failed to load events. Please refresh the page.</div>';
      }
    }
    
    // Start the application when DOM is ready
    document.addEventListener('DOMContentLoaded', initApp);