
const state = {
    events: [],
    cart: [],
    tickets: [],
    isAdmin: false,
    currentEvent: null,
    searchQuery: '',
    selectedCategory: ''
};
const sampleEvents = [
    {
        id: '1',
        title: 'Summer Music Festival 2024',
        description: 'Join us for an unforgettable weekend of live music featuring top artists from around the world. Experience multiple stages, food vendors, and an amazing atmosphere.',
        image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
        date: '2024-07-15T18:00:00',
        price: 75.00,
        category: 'Music',
        venue: 'Central Park',
        venueAddress: '123 Park Avenue, New York, NY 10001'
    },
    {
        id: '2',
        title: 'Tech Innovation Summit',
        description: 'A gathering of tech enthusiasts, entrepreneurs, and innovators. Learn about the latest trends in AI, blockchain, and emerging technologies.',
        image: 'https://images.unsplash.com/photo-1540575467063-178a55c36e44?w=800',
        date: '2024-08-20T09:00:00',
        price: 150.00,
        category: 'Technology',
        venue: 'Convention Center',
        venueAddress: '456 Tech Boulevard, San Francisco, CA 94102'
    },
    {
        id: '3',
        title: 'Basketball Championship Finals',
        description: 'Watch the ultimate showdown as the top teams compete for the championship title. Don\'t miss this thrilling sports event!',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800',
        date: '2024-06-30T19:30:00',
        price: 120.00,
        category: 'Sports',
        venue: 'Arena Stadium',
        venueAddress: '789 Sports Way, Los Angeles, CA 90001'
    },
    {
        id: '4',
        title: 'Art Gallery Opening Night',
        description: 'Exclusive opening night featuring contemporary art from renowned artists. Wine and cheese reception included.',
        image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800',
        date: '2024-07-10T18:00:00',
        price: 45.00,
        category: 'Arts',
        venue: 'Modern Art Gallery',
        venueAddress: '321 Gallery Street, Chicago, IL 60601'
    },
    {
        id: '5',
        title: 'Jazz Night at the Lounge',
        description: 'An intimate evening of smooth jazz performances by local and international artists. Perfect for a romantic night out.',
        image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800',
        date: '2024-07-05T20:00:00',
        price: 35.00,
        category: 'Music',
        venue: 'Blue Note Lounge',
        venueAddress: '555 Jazz Avenue, New Orleans, LA 70112'
    },
    {
        id: '6',
        title: 'Marathon Run 2024',
        description: 'Join thousands of runners in this annual marathon. Choose from 5K, 10K, or full marathon distances. All participants receive a medal and t-shirt.',
        image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800',
        date: '2024-09-15T07:00:00',
        price: 50.00,
        category: 'Sports',
        venue: 'City Park',
        venueAddress: '100 Marathon Drive, Boston, MA 02101'
    },
    {
        id: '7',
        title: 'Comedy Night Special',
        description: 'Laugh your night away with top comedians from Netflix and Comedy Central. Guaranteed to have you in stitches!',
        image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800',
        date: '2024-07-22T19:00:00',
        price: 40.00,
        category: 'Entertainment',
        venue: 'Comedy Club',
        venueAddress: '222 Laugh Lane, Las Vegas, NV 89101'
    },
    {
        id: '8',
        title: 'Food & Wine Festival',
        description: 'Taste the best cuisine from local and international chefs. Wine pairings, cooking demonstrations, and live entertainment.',
        image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
        date: '2024-08-10T12:00:00',
        price: 85.00,
        category: 'Food & Drink',
        venue: 'Riverside Plaza',
        venueAddress: '777 Foodie Street, Portland, OR 97201'
    }
];

function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

// Initialize Data
function initializeData() {
    const storedEvents = loadFromStorage('eventhub_events');
    if (storedEvents && storedEvents.length > 0) {
        state.events = storedEvents;
    } else {
        state.events = sampleEvents;
        saveToStorage('eventhub_events', state.events);
    }
    
    const storedCart = loadFromStorage('eventhub_cart');
    if (storedCart) {
        state.cart = storedCart;
    }
    
    const storedTickets = loadFromStorage('eventhub_tickets');
    if (storedTickets) {
        state.tickets = storedTickets;
    }
    
    updateCartCount();
}

// Event Management
function loadEvents() {
    const storedEvents = loadFromStorage('eventhub_events');
    if (storedEvents) {
        state.events = storedEvents;
    }
}

function saveEvents() {
    saveToStorage('eventhub_events', state.events);
}

function getEventById(id) {
    return state.events.find(event => event.id === id);
}

function filterEvents() {
    let filtered = [...state.events];
    
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(event => 
            event.title.toLowerCase().includes(query) ||
            event.description.toLowerCase().includes(query) ||
            event.category.toLowerCase().includes(query)
        );
    }
    
    if (state.selectedCategory) {
        filtered = filtered.filter(event => event.category === state.selectedCategory);
    }
    
    return filtered;
}

function getCategories() {
    const categories = [...new Set(state.events.map(event => event.category))];
    return categories.sort();
}

function renderEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    const noEventsMessage = document.getElementById('noEventsMessage');
    const filteredEvents = filterEvents();
    
    if (filteredEvents.length === 0) {
        eventsGrid.classList.add('hidden');
        noEventsMessage.classList.remove('hidden');
        return;
    }
    
    eventsGrid.classList.remove('hidden');
    noEventsMessage.classList.add('hidden');
    
    eventsGrid.innerHTML = filteredEvents.map(event => {
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="event-card bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
                <img src="${event.image}" alt="${event.title}" class="event-image" onerror="this.src='https://via.placeholder.com/800x400/475569/94a3b8?text=Event+Image'">
                <div class="p-4">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs text-violet-400 font-semibold">${event.category}</span>
                        <span class="text-xs text-slate-400">${formattedDate}</span>
                    </div>
                    <h3 class="text-xl font-bold mb-2">${event.title}</h3>
                    <div class="flex items-center justify-between mt-4">
                        <span class="text-2xl font-bold text-violet-400">$${event.price.toFixed(2)}</span>
                        <button onclick="openEventModal('${event.id}')" class="px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors btn-ripple">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    lucide.createIcons();
}

// Modal Management
function openEventModal(eventId) {
    const event = getEventById(eventId);
    if (!event) return;
    
    state.currentEvent = event;
    const modal = document.getElementById('eventModal');
    const modalBody = document.getElementById('eventModalBody');
    
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    modalBody.innerHTML = `
        <div class="p-6">
            <img src="${event.image}" alt="${event.title}" class="w-full h-64 md:h-96 object-cover rounded-lg mb-6" onerror="this.src='https://via.placeholder.com/800x400/475569/94a3b8?text=Event+Image'">
            <div class="mb-6">
                <div class="flex items-center gap-2 mb-2">
                    <span class="px-3 py-1 bg-violet-600 rounded-full text-sm font-semibold">${event.category}</span>
                    <span class="text-slate-400">${formattedDate}</span>
                </div>
                <h2 class="text-3xl font-bold mb-4">${event.title}</h2>
                <p class="text-slate-300 text-lg leading-relaxed mb-6">${event.description}</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div class="bg-slate-800 rounded-lg p-4">
                    <h3 class="font-semibold mb-2 flex items-center gap-2">
                        <i data-lucide="map-pin" class="w-5 h-5 text-violet-400"></i>
                        Venue
                    </h3>
                    <p class="text-slate-300">${event.venue}</p>
                    <p class="text-slate-400 text-sm">${event.venueAddress}</p>
                </div>
                <div class="bg-slate-800 rounded-lg p-4">
                    <h3 class="font-semibold mb-2 flex items-center gap-2">
                        <i data-lucide="dollar-sign" class="w-5 h-5 text-violet-400"></i>
                        Price
                    </h3>
                    <p class="text-2xl font-bold text-violet-400">$${event.price.toFixed(2)}</p>
                </div>
            </div>
            
            <div class="mb-6">
                <h3 class="font-semibold mb-4">Location</h3>
                <div class="map-placeholder">
                    <div class="text-center">
                        <i data-lucide="map" class="w-12 h-12 mx-auto mb-2 opacity-50"></i>
                        <p>Map View</p>
                        <p class="text-sm mt-2">${event.venueAddress}</p>
                    </div>
                </div>
            </div>
            
            <div class="border-t border-slate-700 pt-6">
                <div class="flex items-center justify-between mb-4">
                    <label class="font-semibold">Quantity:</label>
                    <div class="quantity-selector">
                        <button type="button" onclick="decreaseQuantity()" class="quantity-btn" id="decreaseQty">
                            <i data-lucide="minus" class="w-4 h-4"></i>
                        </button>
                        <input type="number" id="ticketQuantity" value="1" min="1" max="10" class="quantity-input">
                        <button type="button" onclick="increaseQuantity()" class="quantity-btn" id="increaseQty">
                            <i data-lucide="plus" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
                <button onclick="addToCartFromModal()" class="w-full py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-semibold transition-colors btn-ripple">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    lucide.createIcons();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    state.currentEvent = null;
}

function openCart() {
    const sidebar = document.getElementById('cartSidebar');
    sidebar.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderCart();
}

function closeCart() {
    const sidebar = document.getElementById('cartSidebar');
    sidebar.classList.add('hidden');
    document.body.style.overflow = '';
}

function openCheckoutModal() {
    if (state.cart.length === 0) return;
    
    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('checkoutSummary');
    const total = document.getElementById('checkoutTotal');
    
    let totalPrice = 0;
    summary.innerHTML = state.cart.map(item => {
        const event = getEventById(item.eventId);
        if (!event) return '';
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        return `
            <div class="flex justify-between text-sm">
                <span>${event.title} x${item.quantity}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            </div>
        `;
    }).join('');
    
    total.textContent = `$${totalPrice.toFixed(2)}`;
    
    // Clear form
    document.getElementById('customerName').value = '';
    document.getElementById('customerEmail').value = '';
    clearValidationErrors();
    
    closeCart();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

function openTicketModal(ticket) {
    const modal = document.getElementById('ticketModal');
    const modalBody = document.getElementById('ticketModalBody');
    
    const eventDate = new Date(ticket.eventDate);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    modalBody.innerHTML = `
        <div class="ticket-card rounded-lg p-6 text-center">
            <div class="mb-4">
                <i data-lucide="ticket" class="w-12 h-12 mx-auto text-violet-400 mb-2"></i>
                <h2 class="text-2xl font-bold mb-2">Digital Ticket</h2>
                <p class="text-slate-400">Ticket #${ticket.ticketNumber}</p>
            </div>
            
            <div class="bg-slate-800 rounded-lg p-4 mb-4">
                <h3 class="text-xl font-semibold mb-2">${ticket.eventTitle}</h3>
                <p class="text-slate-300 mb-1">${formattedDate}</p>
                <p class="text-slate-400 text-sm">Quantity: ${ticket.quantity}</p>
                <p class="text-violet-400 font-bold text-lg mt-2">Total: $${ticket.totalPrice.toFixed(2)}</p>
            </div>
            
            <div class="qr-code-container mx-auto mb-4">
                <img src="${ticket.qrCodeUrl}" alt="QR Code" class="w-48 h-48">
            </div>
            
            <div class="text-sm text-slate-400 space-y-1">
                <p><strong>Customer:</strong> ${ticket.customerName}</p>
                <p><strong>Email:</strong> ${ticket.customerEmail}</p>
                <p><strong>Purchase Date:</strong> ${new Date(ticket.purchaseDate).toLocaleDateString()}</p>
            </div>
            
            <button onclick="printTicket()" class="mt-4 px-6 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors">
                Print Ticket
            </button>
        </div>
    `;
    
    lucide.createIcons();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeTicketModal() {
    const modal = document.getElementById('ticketModal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// Cart Management
function addToCart(eventId, quantity = 1) {
    const event = getEventById(eventId);
    if (!event) return;
    
    const existingItem = state.cart.find(item => item.eventId === eventId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        state.cart.push({
            id: Date.now().toString(),
            eventId: eventId,
            quantity: quantity,
            price: event.price
        });
    }
    
    saveToStorage('eventhub_cart', state.cart);
    updateCartCount();
    renderCart();
}

function addToCartFromModal() {
    const quantity = parseInt(document.getElementById('ticketQuantity').value) || 1;
    if (state.currentEvent) {
        addToCart(state.currentEvent.id, quantity);
        closeEventModal();
        // Show notification
        showNotification('Added to cart!');
    }
}

function removeFromCart(itemId) {
    state.cart = state.cart.filter(item => item.id !== itemId);
    saveToStorage('eventhub_cart', state.cart);
    updateCartCount();
    renderCart();
}

function updateCartQuantity(itemId, quantity) {
    const item = state.cart.find(item => item.id === itemId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = quantity;
            saveToStorage('eventhub_cart', state.cart);
            updateCartCount();
            renderCart();
        }
    }
}

function calculateTotal() {
    return state.cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cartTotal = document.getElementById('cartTotal');
    
    if (state.cart.length === 0) {
        cartItems.innerHTML = '';
        emptyCartMessage.classList.remove('hidden');
        checkoutBtn.disabled = true;
        cartTotal.textContent = '$0.00';
        return;
    }
    
    emptyCartMessage.classList.add('hidden');
    checkoutBtn.disabled = false;
    
    cartItems.innerHTML = state.cart.map(item => {
        const event = getEventById(item.eventId);
        if (!event) return '';
        
        return `
            <div class="bg-slate-800 rounded-lg p-4 mb-4">
                <div class="flex items-start gap-4">
                    <img src="${event.image}" alt="${event.title}" class="w-20 h-20 object-cover rounded" onerror="this.src='https://via.placeholder.com/100/475569/94a3b8?text=Event'">
                    <div class="flex-1">
                        <h4 class="font-semibold mb-1">${event.title}</h4>
                        <p class="text-sm text-slate-400 mb-2">$${item.price.toFixed(2)} each</p>
                        <div class="flex items-center gap-2">
                            <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" class="quantity-btn w-6 h-6">
                                <i data-lucide="minus" class="w-3 h-3"></i>
                            </button>
                            <span class="text-sm">${item.quantity}</span>
                            <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" class="quantity-btn w-6 h-6">
                                <i data-lucide="plus" class="w-3 h-3"></i>
                            </button>
                            <span class="text-sm text-violet-400 ml-4">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" class="text-red-400 hover:text-red-300">
                        <i data-lucide="trash-2" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    cartTotal.textContent = `$${calculateTotal().toFixed(2)}`;
    lucide.createIcons();
}

function clearCart() {
    state.cart = [];
    saveToStorage('eventhub_cart', state.cart);
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }
}

// Quantity Controls
function increaseQuantity() {
    const input = document.getElementById('ticketQuantity');
    const max = parseInt(input.max) || 10;
    const current = parseInt(input.value) || 1;
    if (current < max) {
        input.value = current + 1;
    }
}

function decreaseQuantity() {
    const input = document.getElementById('ticketQuantity');
    const min = parseInt(input.min) || 1;
    const current = parseInt(input.value) || 1;
    if (current > min) {
        input.value = current - 1;
    }
}

// Ticketing System
function generateTicket(orderData) {
    const ticketId = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const ticketNumber = ticketId.split('-').pop();
    
    const ticket = {
        id: ticketId,
        ticketNumber: ticketNumber,
        eventId: orderData.eventId,
        eventTitle: orderData.eventTitle,
        eventDate: orderData.eventDate,
        quantity: orderData.quantity,
        totalPrice: orderData.totalPrice,
        customerName: orderData.customerName,
        customerEmail: orderData.customerEmail,
        purchaseDate: new Date().toISOString(),
        qrCodeUrl: generateQRCode(ticketId)
    };
    
    return ticket;
}

function generateQRCode(data) {
    const encodedData = encodeURIComponent(data);
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedData}`;
}

function saveTicket(ticket) {
    state.tickets.push(ticket);
    saveToStorage('eventhub_tickets', state.tickets);
}

function loadTickets() {
    const storedTickets = loadFromStorage('eventhub_tickets');
    if (storedTickets) {
        state.tickets = storedTickets;
    }
}

function renderTickets() {
    const ticketsContainer = document.getElementById('ticketsContainer');
    const noTicketsMessage = document.getElementById('noTicketsMessage');
    
    if (state.tickets.length === 0) {
        ticketsContainer.innerHTML = '';
        noTicketsMessage.classList.remove('hidden');
        return;
    }
    
    noTicketsMessage.classList.add('hidden');
    
    ticketsContainer.innerHTML = state.tickets.map(ticket => {
        const eventDate = new Date(ticket.eventDate);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        
        return `
            <div class="ticket-card rounded-lg p-6">
                <div class="flex items-start justify-between mb-4">
                    <div>
                        <h3 class="text-xl font-bold mb-1">${ticket.eventTitle}</h3>
                        <p class="text-slate-400 text-sm">${formattedDate}</p>
                    </div>
                    <span class="px-3 py-1 bg-violet-600 rounded-full text-xs font-semibold">#${ticket.ticketNumber}</span>
                </div>
                
                <div class="qr-code-container mx-auto mb-4">
                    <img src="${ticket.qrCodeUrl}" alt="QR Code" class="w-32 h-32">
                </div>
                
                <div class="text-sm text-slate-300 space-y-1 mb-4">
                    <p><strong>Quantity:</strong> ${ticket.quantity}</p>
                    <p><strong>Total:</strong> <span class="text-violet-400 font-bold">$${ticket.totalPrice.toFixed(2)}</span></p>
                </div>
                
                <button onclick="openTicketModalFromDashboard('${ticket.id}')" class="w-full py-2 bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors">
                    View Ticket
                </button>
            </div>
        `;
    }).join('');
    
    lucide.createIcons();
}

function openTicketModalFromDashboard(ticketId) {
    const ticket = state.tickets.find(t => t.id === ticketId);
    if (ticket) {
        openTicketModal(ticket);
    }
}

// Form Validation
function validateCheckoutForm(formData) {
    const errors = {};
    
    if (!formData.name || formData.name.trim().length < 2) {
        errors.name = 'Name must be at least 2 characters long';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }
    
    return errors;
}

function showValidationError(field, message) {
    const input = document.getElementById(field);
    const errorSpan = input.nextElementSibling;
    
    if (errorSpan && errorSpan.classList.contains('error-message')) {
        errorSpan.textContent = message;
        errorSpan.classList.remove('hidden');
        input.classList.add('error');
    }
}

function clearValidationErrors() {
    document.querySelectorAll('.error-message').forEach(span => {
        span.classList.add('hidden');
    });
    document.querySelectorAll('.error').forEach(input => {
        input.classList.remove('error');
    });
}

// Admin Functions
function toggleAdminMode() {
    state.isAdmin = !state.isAdmin;
    const adminPanel = document.getElementById('adminPanel');
    const adminBtn = document.getElementById('adminToggleBtn');
    
    if (state.isAdmin) {
        adminPanel.classList.remove('hidden');
        adminBtn.classList.add('bg-violet-600');
        renderAdminPanel();
    } else {
        adminPanel.classList.add('hidden');
        adminBtn.classList.remove('bg-violet-600');
    }
}

function addEvent(eventData) {
    const newEvent = {
        id: Date.now().toString(),
        title: eventData.title,
        description: eventData.description,
        image: eventData.image,
        date: eventData.date,
        price: parseFloat(eventData.price),
        category: eventData.category,
        venue: eventData.venue,
        venueAddress: eventData.venueAddress
    };
    
    state.events.push(newEvent);
    saveEvents();
    renderEvents();
    renderAdminPanel();
    populateCategoryFilter();
    showNotification('Event added successfully!');
}

function editEvent(eventId, eventData) {
    const eventIndex = state.events.findIndex(e => e.id === eventId);
    if (eventIndex !== -1) {
        state.events[eventIndex] = {
            ...state.events[eventIndex],
            title: eventData.title,
            description: eventData.description,
            image: eventData.image,
            date: eventData.date,
            price: parseFloat(eventData.price),
            category: eventData.category,
            venue: eventData.venue,
            venueAddress: eventData.venueAddress
        };
        saveEvents();
        renderEvents();
        renderAdminPanel();
        populateCategoryFilter();
        showNotification('Event updated successfully!');
    }
}

function deleteEvent(eventId) {
    if (confirm('Are you sure you want to delete this event?')) {
        state.events = state.events.filter(e => e.id !== eventId);
        saveEvents();
        renderEvents();
        renderAdminPanel();
        populateCategoryFilter();
        showNotification('Event deleted successfully!');
    }
}

function renderAdminPanel() {
    const adminEventsList = document.getElementById('adminEventsList');
    
    if (state.events.length === 0) {
        adminEventsList.innerHTML = '<p class="text-slate-400">No events to manage.</p>';
        return;
    }
    
    adminEventsList.innerHTML = state.events.map(event => {
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="bg-slate-800 rounded-lg p-4 flex items-center justify-between">
                <div class="flex-1">
                    <h4 class="font-semibold mb-1">${event.title}</h4>
                    <p class="text-sm text-slate-400">${event.category} • ${formattedDate} • $${event.price.toFixed(2)}</p>
                </div>
                <div class="flex gap-2">
                    <button onclick="editEventForm('${event.id}')" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                        <i data-lucide="edit" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteEvent('${event.id}')" class="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    lucide.createIcons();
}

function editEventForm(eventId) {
    const event = getEventById(eventId);
    if (!event) return;
    
    document.getElementById('editEventId').value = event.id;
    document.getElementById('adminTitle').value = event.title;
    document.getElementById('adminCategory').value = event.category;
    document.getElementById('adminDate').value = event.date.slice(0, 16);
    document.getElementById('adminPrice').value = event.price;
    document.getElementById('adminImage').value = event.image;
    document.getElementById('adminVenue').value = event.venue;
    document.getElementById('adminVenueAddress').value = event.venueAddress;
    document.getElementById('adminDescription').value = event.description;
    
    document.getElementById('adminFormTitle').textContent = 'Edit Event';
    document.getElementById('adminSubmitText').textContent = 'Update Event';
    document.getElementById('cancelEditBtn').classList.remove('hidden');
    
    document.getElementById('adminEventForm').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
    document.getElementById('editEventId').value = '';
    document.getElementById('adminEventForm').reset();
    document.getElementById('adminFormTitle').textContent = 'Add New Event';
    document.getElementById('adminSubmitText').textContent = 'Add Event';
    document.getElementById('cancelEditBtn').classList.add('hidden');
}

// Search & Filter
function handleSearch(query) {
    state.searchQuery = query;
    renderEvents();
}

function handleCategoryFilter(category) {
    state.selectedCategory = category;
    renderEvents();
}

function populateCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    const categories = getCategories();
    
    const currentValue = categoryFilter.value;
    categoryFilter.innerHTML = '<option value="">All Categories</option>' +
        categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    
    categoryFilter.value = currentValue;
}

// Dashboard
function showDashboard() {
    const dashboardSection = document.getElementById('dashboardSection');
    const eventsSection = document.querySelector('section.container.mx-auto.px-4.pb-12');
    
    dashboardSection.classList.remove('hidden');
    eventsSection.classList.add('hidden');
    loadTickets();
    renderTickets();
}

function hideDashboard() {
    const dashboardSection = document.getElementById('dashboardSection');
    const eventsSection = document.querySelector('section.container.mx-auto.px-4.pb-12');
    
    dashboardSection.classList.add('hidden');
    eventsSection.classList.remove('hidden');
}

// Utility Functions
function showNotification(message) {
    // Simple notification - could be enhanced with a toast library
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-violet-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-scaleIn';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function printTicket() {
    window.print();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    renderEvents();
    populateCategoryFilter();
    updateCartCount();
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });
    
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.addEventListener('change', (e) => {
        handleCategoryFilter(e.target.value);
    });
    
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    document.getElementById('cartBackdrop').addEventListener('click', closeCart);
    
    // Dashboard button
    document.getElementById('dashboardBtn').addEventListener('click', () => {
        if (document.getElementById('dashboardSection').classList.contains('hidden')) {
            showDashboard();
        } else {
            hideDashboard();
        }
    });
    
    // Admin toggle
    document.getElementById('adminToggleBtn').addEventListener('click', toggleAdminMode);
    
    // Event modal
    document.getElementById('closeEventModal').addEventListener('click', closeEventModal);
    document.getElementById('eventModalBackdrop').addEventListener('click', closeEventModal);
    
    // Checkout modal
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('customerName').value.trim(),
            email: document.getElementById('customerEmail').value.trim()
        };
        
        clearValidationErrors();
        const errors = validateCheckoutForm(formData);
        
        if (Object.keys(errors).length > 0) {
            Object.keys(errors).forEach(field => {
                const fieldId = field === 'name' ? 'customerName' : 'customerEmail';
                showValidationError(fieldId, errors[field]);
            });
            return;
        }
        
        // Process checkout
        if (state.cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        
        // Generate tickets for each cart item
        state.cart.forEach(cartItem => {
            const event = getEventById(cartItem.eventId);
            if (event) {
                const orderData = {
                    eventId: event.id,
                    eventTitle: event.title,
                    eventDate: event.date,
                    quantity: cartItem.quantity,
                    totalPrice: cartItem.price * cartItem.quantity,
                    customerName: formData.name,
                    customerEmail: formData.email
                };
                
                const ticket = generateTicket(orderData);
                saveTicket(ticket);
            }
        });
        
        clearCart();
        closeCheckoutModal();
        showNotification('Tickets generated successfully!');
        
        // Show the first ticket
        if (state.tickets.length > 0) {
            setTimeout(() => {
                openTicketModal(state.tickets[state.tickets.length - 1]);
            }, 500);
        }
    });
    
    document.getElementById('closeCheckoutModal').addEventListener('click', closeCheckoutModal);
    document.getElementById('checkoutModalBackdrop').addEventListener('click', closeCheckoutModal);
    
    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);
    
    // Ticket modal
    document.getElementById('closeTicketModal').addEventListener('click', closeTicketModal);
    document.getElementById('ticketModalBackdrop').addEventListener('click', closeTicketModal);
    
    // Admin form
    document.getElementById('adminEventForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const editId = document.getElementById('editEventId').value;
        const eventData = {
            title: document.getElementById('adminTitle').value.trim(),
            category: document.getElementById('adminCategory').value.trim(),
            date: new Date(document.getElementById('adminDate').value).toISOString(),
            price: document.getElementById('adminPrice').value,
            image: document.getElementById('adminImage').value.trim(),
            venue: document.getElementById('adminVenue').value.trim(),
            venueAddress: document.getElementById('adminVenueAddress').value.trim(),
            description: document.getElementById('adminDescription').value.trim()
        };
        
        if (editId) {
            editEvent(editId, eventData);
        } else {
            addEvent(eventData);
        }
        
        document.getElementById('adminEventForm').reset();
        document.getElementById('editEventId').value = '';
        document.getElementById('adminFormTitle').textContent = 'Add New Event';
        document.getElementById('adminSubmitText').textContent = 'Add Event';
        document.getElementById('cancelEditBtn').classList.add('hidden');
    });
    
    document.getElementById('cancelEditBtn').addEventListener('click', cancelEdit);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!document.getElementById('eventModal').classList.contains('hidden')) {
                closeEventModal();
            }
            if (!document.getElementById('cartSidebar').classList.contains('hidden')) {
                closeCart();
            }
            if (!document.getElementById('checkoutModal').classList.contains('hidden')) {
                closeCheckoutModal();
            }
            if (!document.getElementById('ticketModal').classList.contains('hidden')) {
                closeTicketModal();
            }
        }
    });
});
