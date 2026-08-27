/**
 * Main Application Logic for Dr. Saankritya Ayan's Portfolio & Booking Website
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Components
    initNavbar();
    initMobileDrawer();
    initTreatments();
    initConditions();
    initFaqs();
    initClinics();
    initBookingForm();
    initContactForm();
    initModals();
    initFloatingWidget();
    initSmoothScroll();
});

/* ==========================================================================
   Lucide SVG Icon Helper
   ========================================================================== */
function getIconSvg(iconName, className = "w-5 h-5") {
    const icons = {
        'activity': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
        'shield': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
        'disc': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`,
        'zap': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        'layers': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
        'crosshair': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>`,
        'clipboard-check': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="m9 14 2 2 4-4"/></svg>`,
        'heart-pulse': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>`,
        'award': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
        'shield-check': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        'search': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
        'user-check': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`,
        'map-pin': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        'clock': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        'calendar': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
        'phone': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
        'mail': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
        'chevron-right': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
        'check': `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
    };
    return icons[iconName] || icons['activity'];
}

/* ==========================================================================
   Navbar & Scrollspy
   ========================================================================== */
function initNavbar() {
    const header = document.querySelector('.site-header');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scrollspy
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   Mobile Drawer Menu
   ========================================================================== */
function initMobileDrawer() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('mobileDrawerOverlay');
    const closeBtn = document.getElementById('mobileDrawerClose');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-footer .btn');

    function openDrawer() {
        drawer.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });
}

/* ==========================================================================
   Treatments Grid & Filter
   ========================================================================== */
function initTreatments() {
    const container = document.getElementById('treatmentsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!container) return;

    function renderTreatments(filter = 'all') {
        const filtered = filter === 'all' 
            ? DOCTOR_DATA.treatments 
            : DOCTOR_DATA.treatments.filter(t => t.category === filter || (filter === 'spine' && (t.category === 'spine' || t.category === 'surgery')));

        container.innerHTML = filtered.map(t => `
            <div class="treatment-card" data-id="${t.id}">
                <div class="treatment-top">
                    <div class="treatment-icon-box">
                        ${getIconSvg(t.icon, 'w-6 h-6')}
                    </div>
                    <span class="treatment-badge">${t.badge}</span>
                </div>
                <h3 class="treatment-name">${t.title}</h3>
                <p class="treatment-summary">${t.summary}</p>
                <div class="treatment-card-footer">
                    <button type="button" class="treatment-learn-more" onclick="openTreatmentModal('${t.id}')">
                        Learn More ${getIconSvg('chevron-right', 'w-4 h-4')}
                    </button>
                    <button type="button" class="btn btn-outline-teal btn-sm" onclick="selectTreatmentForBooking('${t.title}')">
                        Book Slot
                    </button>
                </div>
            </div>
        `).join('');
    }

    renderTreatments('all');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderTreatments(category);
        });
    });
}

/* ==========================================================================
   Conditions We Treat Grid
   ========================================================================== */
function initConditions() {
    const container = document.getElementById('conditionsGrid');
    if (!container) return;

    container.innerHTML = DOCTOR_DATA.conditions.map(c => `
        <div class="condition-card">
            <span class="condition-severity">${c.severity}</span>
            <h3 class="condition-name">${c.name}</h3>
            <p class="condition-desc">${c.description}</p>
            <div class="condition-symptoms">
                ${c.symptoms.map(s => `<span class="symptom-item">${s}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

/* ==========================================================================
   FAQs Accordion
   ========================================================================== */
function initFaqs() {
    const container = document.getElementById('faqList');
    if (!container) return;

    container.innerHTML = DOCTOR_DATA.faqs.map((faq, idx) => `
        <div class="faq-item ${idx === 0 ? 'active' : ''}">
            <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                <span>${faq.question}</span>
                <span class="faq-icon">${getIconSvg('chevron-right', 'w-5 h-5')}</span>
            </button>
            <div class="faq-answer" style="${idx === 0 ? 'max-height: 200px;' : ''}">
                <p>${faq.answer}</p>
            </div>
        </div>
    `).join('');

    const faqItems = container.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open clicked if not already active
            if (!isActive) {
                item.classList.add('active');
                questionBtn.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
            }
        });
    });
}

/* ==========================================================================
   Clinics Section
   ========================================================================== */
function initClinics() {
    const container = document.getElementById('clinicsGrid');
    if (!container) return;

    container.innerHTML = DOCTOR_DATA.clinics.map(c => `
        <div class="clinic-card" id="${c.id}">
            <div class="clinic-top-bar">
                <span class="clinic-badge">${c.badge}</span>
                <button type="button" class="btn btn-outline btn-sm" onclick="copyToClipboard('${c.address}', 'Clinic address copied!')">
                    Copy Address
                </button>
            </div>
            ${c.logo ? `
            <div class="clinic-logo-wrapper">
                <img src="${c.logo}" alt="${c.name} Official Logo" class="clinic-official-logo" loading="lazy">
            </div>
            ` : ''}
            <h3 class="clinic-name">${c.name}</h3>
            <p class="clinic-type">${c.type}</p>
            
            <div class="clinic-info-list">
                <div class="clinic-info-item">
                    <span class="clinic-info-icon">${getIconSvg('map-pin', 'w-5 h-5')}</span>
                    <div>
                        <strong>Address:</strong>
                        <p>${c.address}</p>
                        <small style="color: var(--text-muted);">Landmark: ${c.landmark}</small>
                    </div>
                </div>

                <div class="clinic-info-item">
                    <span class="clinic-info-icon">${getIconSvg('clock', 'w-5 h-5')}</span>
                    <div>
                        <strong>Consultation Hours:</strong>
                        ${c.timings.map(t => `<p>${t.days}: <span style="font-weight:600; color:var(--primary);">${t.hours}</span></p>`).join('')}
                    </div>
                </div>

                <div class="clinic-info-item">
                    <span class="clinic-info-icon">${getIconSvg('phone', 'w-5 h-5')}</span>
                    <div>
                        <strong>Contact / Reception:</strong>
                        <p><a href="tel:${c.phone}" style="font-weight:600;">${c.displayPhone}</a></p>
                    </div>
                </div>
            </div>

            <div class="clinic-map-container">
                <iframe 
                    class="clinic-map-iframe"
                    src="${c.mapEmbedUrl}" 
                    loading="lazy" 
                    title="Map Location for ${c.name}"
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>

            <div class="clinic-card-actions">
                <a href="${c.mapsLink}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="flex:1;">
                    ${getIconSvg('map-pin', 'w-4 h-4')} Get Directions
                </a>
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" onclick="selectClinicForBooking('${c.id}')">
                    ${getIconSvg('calendar', 'w-4 h-4')} Book at this Clinic
                </button>
            </div>
        </div>
    `).join('');
}

/* ==========================================================================
   Interactive Appointment Booking Form & Logic
   ========================================================================== */
function initBookingForm() {
    const form = document.getElementById('appointmentForm');
    const dateInput = document.getElementById('preferredDate');
    if (!form) return;

    // Set min date to today
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Extract values
        const name = form.patientName.value.trim();
        const phone = form.patientPhone.value.trim();
        const email = form.patientEmail.value.trim();
        const clinicElem = form.querySelector('input[name="selectedClinic"]:checked');
        const clinicId = clinicElem ? clinicElem.value : 'summit-orthocare';
        const date = form.preferredDate.value;
        const slotElem = form.querySelector('input[name="preferredSlot"]:checked');
        const slot = slotElem ? slotElem.value : 'Morning (10:00 AM - 01:00 PM)';
        const reason = form.consultationReason.value;
        const notes = form.medicalNotes ? form.medicalNotes.value.trim() : '';

        // 2. Validate
        let isValid = true;

        if (!name || name.length < 2) {
            markError(form.patientName, true);
            isValid = false;
        } else {
            markError(form.patientName, false);
        }

        const phoneClean = phone.replace(/[^0-9]/g, '');
        if (phoneClean.length < 10) {
            markError(form.patientPhone, true);
            isValid = false;
        } else {
            markError(form.patientPhone, false);
        }

        if (!date) {
            markError(form.preferredDate, true);
            isValid = false;
        } else {
            markError(form.preferredDate, false);
        }

        if (!reason) {
            markError(form.consultationReason, true);
            isValid = false;
        } else {
            markError(form.consultationReason, false);
        }

        if (!isValid) {
            showToast('Please correct the highlighted fields.', 'warning');
            return;
        }

        // Get Clinic details
        const clinicObj = DOCTOR_DATA.clinics.find(c => c.id === clinicId) || DOCTOR_DATA.clinics[0];

        // 3. Save Appointment Request
        const appointmentData = {
            id: 'APT-' + Date.now().toString().slice(-6),
            name,
            phone,
            email: email || 'Not provided',
            clinicName: clinicObj.name,
            clinicAddress: clinicObj.address,
            date,
            slot,
            reason,
            notes: notes || 'None',
            createdAt: new Date().toISOString()
        };

        // Save locally for persistence
        try {
            const existing = JSON.parse(localStorage.getItem('dr_ayan_appointments') || '[]');
            existing.push(appointmentData);
            localStorage.setItem('dr_ayan_appointments', JSON.stringify(existing));
        } catch (err) {
            console.warn('LocalStorage not available');
        }

        // 4. Open Confirmation Modal
        showBookingSuccessModal(appointmentData, clinicObj);

        // Reset form
        form.reset();
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    });

    function markError(element, isError) {
        if (!element) return;
        if (isError) {
            element.classList.add('error');
        } else {
            element.classList.remove('error');
        }
    }
}

/* ==========================================================================
   Booking Confirmation Modal & Action Handlers
   ========================================================================== */
let currentBookingData = null;

function showBookingSuccessModal(data, clinicObj) {
    currentBookingData = { ...data, clinicObj };
    const modal = document.getElementById('bookingSuccessModal');
    const content = document.getElementById('bookingSuccessDetails');
    if (!modal || !content) return;

    content.innerHTML = `
        <div class="booking-summary-box">
            <div class="summary-row">
                <span class="summary-label">Reference ID:</span>
                <span class="summary-value" style="color:var(--teal);">${data.id}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Patient Name:</span>
                <span class="summary-value">${data.name}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Contact Phone:</span>
                <span class="summary-value">${data.phone}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Consultation Clinic:</span>
                <span class="summary-value">${clinicObj.name}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Preferred Date:</span>
                <span class="summary-value">${formatDate(data.date)}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Preferred Slot:</span>
                <span class="summary-value">${data.slot}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Reason:</span>
                <span class="summary-value">${data.reason}</span>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function sendBookingViaWhatsApp() {
    if (!currentBookingData) return;
    const b = currentBookingData;
    const message = `*Appointment Request - Dr. Saankritya Ayan*%0A%0A` +
        `*Ref ID:* ${b.id}%0A` +
        `*Patient Name:* ${b.name}%0A` +
        `*Phone:* ${b.phone}%0A` +
        `*Email:* ${b.email}%0A` +
        `*Clinic:* ${b.clinicName}%0A` +
        `*Date:* ${b.date}%0A` +
        `*Slot:* ${b.slot}%0A` +
        `*Consultation Reason:* ${b.reason}%0A` +
        `*Notes:* ${b.notes}%0A%0A` +
        `Please confirm this appointment slot. Thank you!`;

    const whatsappUrl = `https://wa.me/919431100000?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

function downloadCalendarEvent() {
    if (!currentBookingData) return;
    const b = currentBookingData;
    
    // Create ICS file content
    const dateFormatted = b.date.replace(/-/g, '');
    const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Dr Saankritya Ayan//Spine Consultation//EN',
        'BEGIN:VEVENT',
        `UID:${b.id}@saankritya-ayan.com`,
        `DTSTAMP:${dateFormatted}T090000Z`,
        `DTSTART:${dateFormatted}T100000Z`,
        `DTEND:${dateFormatted}T110000Z`,
        `SUMMARY:Spine Consultation with Dr. Saankritya Ayan`,
        `DESCRIPTION:Consultation Request for ${b.name} (${b.reason}) at ${b.clinicName}. Ref: ${b.id}`,
        `LOCATION:${b.clinicAddress}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Dr_Ayan_Consultation_${b.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Calendar reminder downloaded!');
}

/* ==========================================================================
   Treatment Details Modal
   ========================================================================== */
function openTreatmentModal(treatmentId) {
    const treatment = DOCTOR_DATA.treatments.find(t => t.id === treatmentId);
    if (!treatment) return;

    const modal = document.getElementById('treatmentDetailModal');
    const content = document.getElementById('treatmentDetailContent');
    if (!modal || !content) return;

    content.innerHTML = `
        <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.25rem;">
            <div class="treatment-icon-box" style="width:56px; height:56px;">
                ${getIconSvg(treatment.icon, 'w-7 h-7')}
            </div>
            <div>
                <span class="treatment-badge" style="margin-bottom:0.25rem; display:inline-block;">${treatment.badge}</span>
                <h3 style="font-size:1.5rem; color:var(--primary);">${treatment.title}</h3>
            </div>
        </div>

        <p style="font-size:1rem; color:var(--text-body); line-height:1.7; margin-bottom:1.5rem;">
            ${treatment.details}
        </p>

        <div style="margin-bottom:1.5rem;">
            <h4 style="font-size:1.0625rem; color:var(--primary); margin-bottom:0.75rem; display:flex; align-items:center; gap:0.5rem;">
                ${getIconSvg('activity', 'w-5 h-5')} Common Indications
            </h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
                ${treatment.indications.map(ind => `
                    <div style="display:flex; align-items:center; gap:0.5rem; font-size:0.875rem; color:var(--text-body); background:var(--bg-subtle); padding:0.5rem 0.75rem; border-radius:var(--radius-sm);">
                        <span style="color:var(--teal); font-weight:bold;">✓</span> ${ind}
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="margin-bottom:2rem;">
            <h4 style="font-size:1.0625rem; color:var(--primary); margin-bottom:0.75rem; display:flex; align-items:center; gap:0.5rem;">
                ${getIconSvg('shield-check', 'w-5 h-5')} Clinical & Diagnostic Approach
            </h4>
            <div style="display:flex; flex-direction:column; gap:0.5rem;">
                ${treatment.approach.map((app, idx) => `
                    <div style="display:flex; align-items:flex-start; gap:0.65rem; font-size:0.875rem; color:var(--text-body);">
                        <span style="background:var(--teal-soft); color:var(--teal); font-weight:700; width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:0.75rem;">${idx + 1}</span>
                        <span>${app}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="display:flex; gap:1rem; justify-content:flex-end; border-top:1px solid var(--border-subtle); padding-top:1.25rem;">
            <button type="button" class="btn btn-outline" onclick="closeAllModals()">Close</button>
            <button type="button" class="btn btn-primary" onclick="selectTreatmentForBooking('${treatment.title}'); closeAllModals();">
                Book Consultation for this Treatment
            </button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/* ==========================================================================
   Helper Actions for Booking Shortcuts
   ========================================================================== */
function selectTreatmentForBooking(treatmentTitle) {
    const reasonSelect = document.getElementById('consultationReason');
    const appointmentSection = document.getElementById('appointment');

    if (reasonSelect) {
        // Try finding matching option or select 'Other'
        let found = false;
        for (let opt of reasonSelect.options) {
            if (treatmentTitle.toLowerCase().includes(opt.value.toLowerCase()) || opt.value.toLowerCase().includes(treatmentTitle.toLowerCase())) {
                reasonSelect.value = opt.value;
                found = true;
                break;
            }
        }
        if (!found) {
            reasonSelect.value = 'Spine Consultation';
        }
    }

    if (appointmentSection) {
        appointmentSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectClinicForBooking(clinicId) {
    const radio = document.getElementById(`clinic-${clinicId}`);
    const appointmentSection = document.getElementById('appointment');
    if (radio) radio.checked = true;
    if (appointmentSection) {
        appointmentSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ==========================================================================
   Contact Form Handler
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = contactForm.name.value.trim();
        const phone = contactForm.phone.value.trim();
        const message = contactForm.message.value.trim();

        if (!name || !phone || !message) {
            showToast('Please fill out all required fields.', 'warning');
            return;
        }

        showToast('Thank you! Your message has been sent to Dr. Ayan\'s clinic team.');
        contactForm.reset();
    });
}

/* ==========================================================================
   Modals Management
   ========================================================================== */
function initModals() {
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeAllModals();
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
}

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span style="color:${type === 'warning' ? '#f59e0b' : '#38bdf8'}; font-weight:bold;">
            ${type === 'warning' ? '⚠' : '✓'}
        </span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

/* ==========================================================================
   Utility Helpers
   ========================================================================== */
function copyToClipboard(text, successMsg = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
    }).catch(() => {
        showToast('Failed to copy to clipboard', 'warning');
    });
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ==========================================================================
   Persistent Floating & Moveable Consultation Hover Widget
   ========================================================================== */
function initFloatingWidget() {
    const widget = document.getElementById('floatingConsultationWidget');
    const closeBtn = document.getElementById('closeFloatingWidget');
    const openBtn = document.getElementById('openFloatingWidget');
    const appointmentSection = document.getElementById('appointment');

    if (!widget || !closeBtn || !openBtn) return;

    let isManuallyClosed = false;
    let isDragging = false;
    let hasMoved = false;
    let startX = 0, startY = 0;
    let offsetX = 0, offsetY = 0;

    // Minimize & restore
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isManuallyClosed = true;
        widget.classList.add('minimized');
        openBtn.classList.add('visible');
    });

    openBtn.addEventListener('click', () => {
        isManuallyClosed = false;
        widget.classList.remove('minimized');
        openBtn.classList.remove('visible');
    });

    // Auto-minimize when scrolling near the appointment booking form (unless moved)
    window.addEventListener('scroll', () => {
        if (!appointmentSection || isManuallyClosed || hasMoved) return;

        const rect = appointmentSection.getBoundingClientRect();
        const isInViewport = (rect.top <= window.innerHeight * 0.7 && rect.bottom >= 100);

        if (isInViewport) {
            widget.classList.add('minimized');
        } else {
            widget.classList.remove('minimized');
        }
    });

    // Draggable / Moveable capability
    function onPointerDown(e) {
        // Ignore right clicks or clicks on close button / links
        if (e.type === 'mousedown' && e.button !== 0) return;
        if (e.target.closest('#closeFloatingWidget')) return;

        const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

        const rect = widget.getBoundingClientRect();
        offsetX = clientX - rect.left;
        offsetY = clientY - rect.top;

        startX = clientX;
        startY = clientY;

        document.addEventListener('mousemove', onPointerMove, { passive: false });
        document.addEventListener('mouseup', onPointerUp);
        document.addEventListener('touchmove', onPointerMove, { passive: false });
        document.addEventListener('touchend', onPointerUp);
    }

    function onPointerMove(e) {
        const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

        const deltaX = Math.abs(clientX - startX);
        const deltaY = Math.abs(clientY - startY);

        if (!isDragging && (deltaX > 4 || deltaY > 4)) {
            isDragging = true;
            hasMoved = true;
            widget.classList.add('is-dragging');

            // Switch to absolute left/top coordinates
            const rect = widget.getBoundingClientRect();
            widget.style.position = 'fixed';
            widget.style.bottom = 'auto';
            widget.style.right = 'auto';
            widget.style.left = rect.left + 'px';
            widget.style.top = rect.top + 'px';
            widget.style.margin = '0';
        }

        if (isDragging) {
            e.preventDefault();
            let newLeft = clientX - offsetX;
            let newTop = clientY - offsetY;

            // Clamping within window viewport
            const minX = 10;
            const maxX = window.innerWidth - widget.offsetWidth - 10;
            const minY = 10;
            const maxY = window.innerHeight - widget.offsetHeight - 10;

            newLeft = Math.max(minX, Math.min(maxX, newLeft));
            newTop = Math.max(minY, Math.min(maxY, newTop));

            widget.style.left = `${newLeft}px`;
            widget.style.top = `${newTop}px`;
        }
    }

    function onPointerUp() {
        if (isDragging) {
            setTimeout(() => {
                isDragging = false;
            }, 50);
            widget.classList.remove('is-dragging');
        }

        document.removeEventListener('mousemove', onPointerMove);
        document.removeEventListener('mouseup', onPointerUp);
        document.removeEventListener('touchmove', onPointerMove);
        document.removeEventListener('touchend', onPointerUp);
    }

    widget.addEventListener('mousedown', onPointerDown);
    widget.addEventListener('touchstart', onPointerDown, { passive: true });

    // When clicking "Book Now" in widget, focus on patient name
    const bookNowLink = widget.querySelector('.widget-btn-book');
    if (bookNowLink) {
        bookNowLink.addEventListener('click', (e) => {
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            setTimeout(() => {
                const nameInput = document.getElementById('patientName');
                if (nameInput) nameInput.focus();
            }, 600);
        });
    }

    const waLink = widget.querySelector('.widget-btn-wa');
    if (waLink) {
        waLink.addEventListener('click', (e) => {
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
            }
        });
    }
}



