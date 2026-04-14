const appData = {
  doctors: [
    {
      id: 1,
      name: "Dr. Sarah Ahmed",
      specialty: "Cardiologist",
      location: "Gulshan",
      experience: 12,
      rating: 4.9,
      fee: 80,
      qualification: "MBBS, MD Cardiology",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80",
      about: "Known for preventive cardiac care, heart screening programs, and patient-first consultation sessions.",
      schedule: ["Mon 10:00 AM - 1:00 PM", "Tue 4:00 PM - 7:00 PM", "Thu 11:00 AM - 2:00 PM"],
      featured: true
    },
    {
      id: 2,
      name: "Dr. Jason Miller",
      specialty: "Dentist",
      location: "Banani",
      experience: 8,
      rating: 4.7,
      fee: 55,
      qualification: "BDS, MDS Oral Surgery",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80",
      about: "Focuses on cosmetic dentistry, routine oral care, and painless smile restoration procedures.",
      schedule: ["Sun 9:00 AM - 12:00 PM", "Tue 1:00 PM - 4:00 PM", "Fri 6:00 PM - 9:00 PM"],
      featured: true
    },
    {
      id: 3,
      name: "Dr. Anika Roy",
      specialty: "Dermatologist",
      location: "Dhanmondi",
      experience: 10,
      rating: 4.8,
      fee: 65,
      qualification: "MBBS, DDV Dermatology",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80",
      about: "Experienced in acne, pigmentation, and advanced skin therapy with a strong cosmetic practice.",
      schedule: ["Mon 3:00 PM - 6:00 PM", "Wed 10:00 AM - 1:00 PM", "Sat 5:00 PM - 8:00 PM"],
      featured: true
    },
    {
      id: 4,
      name: "Dr. Emma Collins",
      specialty: "Pediatrician",
      location: "Uttara",
      experience: 14,
      rating: 4.9,
      fee: 70,
      qualification: "MBBS, FCPS Pediatrics",
      image: "https://images.unsplash.com/photo-1651008376606-2f5f0de88034?auto=format&fit=crop&w=900&q=80",
      about: "Provides compassionate child healthcare, developmental checkups, and newborn support for families.",
      schedule: ["Sun 11:00 AM - 2:00 PM", "Tue 10:00 AM - 12:00 PM", "Thu 6:00 PM - 9:00 PM"],
      featured: true
    },
    {
      id: 5,
      name: "Dr. David Kim",
      specialty: "Neurologist",
      location: "Mirpur",
      experience: 16,
      rating: 4.8,
      fee: 95,
      qualification: "MBBS, MD Neurology",
      image: "https://images.unsplash.com/photo-1612531385446-f7b6b8f0b6b0?auto=format&fit=crop&w=900&q=80",
      about: "Specializes in migraine, stroke recovery, and complex neurological condition management.",
      schedule: ["Mon 1:00 PM - 4:00 PM", "Thu 5:00 PM - 8:00 PM", "Sat 10:00 AM - 12:00 PM"],
      featured: false
    },
    {
      id: 6,
      name: "Dr. Maria Santos",
      specialty: "Dentist",
      location: "Gulshan",
      experience: 6,
      rating: 4.5,
      fee: 50,
      qualification: "BDS, Cosmetic Dentistry",
      image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80",
      about: "Delivers routine cleaning, aligner guidance, and smile makeover consultations.",
      schedule: ["Mon 5:00 PM - 8:00 PM", "Wed 9:00 AM - 12:00 PM", "Fri 3:00 PM - 6:00 PM"],
      featured: false
    },
    {
      id: 7,
      name: "Dr. Nabila Chowdhury",
      specialty: "Cardiologist",
      location: "Dhanmondi",
      experience: 9,
      rating: 4.6,
      fee: 78,
      qualification: "MBBS, D-CARD",
      image: "https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=900&q=80",
      about: "Blends cardiac diagnostics with lifestyle counselling for long-term heart wellness.",
      schedule: ["Sun 2:00 PM - 5:00 PM", "Tue 6:00 PM - 9:00 PM", "Thu 9:00 AM - 11:00 AM"],
      featured: false
    },
    {
      id: 8,
      name: "Dr. Noah Bennett",
      specialty: "Dermatologist",
      location: "Banani",
      experience: 7,
      rating: 4.4,
      fee: 58,
      qualification: "MBBS, Skin & Aesthetic Care",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80",
      about: "Handles allergy care, skin hydration treatments, and aesthetic laser consultations.",
      schedule: ["Mon 9:00 AM - 12:00 PM", "Wed 4:00 PM - 7:00 PM", "Sat 2:00 PM - 5:00 PM"],
      featured: false
    },
    {
      id: 9,
      name: "Dr. Layla Hassan",
      specialty: "Pediatrician",
      location: "Bashundhara",
      experience: 11,
      rating: 4.7,
      fee: 68,
      qualification: "MBBS, DCH",
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
      about: "Trusted by parents for vaccination care, seasonal illness management, and growth tracking.",
      schedule: ["Sun 4:00 PM - 8:00 PM", "Tue 9:00 AM - 1:00 PM", "Fri 10:00 AM - 2:00 PM"],
      featured: false
    },
    {
      id: 10,
      name: "Dr. Ryan Brooks",
      specialty: "Neurologist",
      location: "Uttara",
      experience: 13,
      rating: 4.9,
      fee: 102,
      qualification: "MBBS, FCPS Neurology",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80",
      about: "Treats chronic neurological symptoms with a strong focus on clear communication and recovery plans.",
      schedule: ["Mon 6:00 PM - 9:00 PM", "Thu 2:00 PM - 5:00 PM", "Sat 11:00 AM - 2:00 PM"],
      featured: true
    }
  ],
  specialties: [
    { name: "Dentist", icon: "fa-tooth", description: "Oral care, cleanings, and smile restoration." },
    { name: "Cardiologist", icon: "fa-heart-pulse", description: "Heart health, ECG, and preventive care." },
    { name: "Dermatologist", icon: "fa-hand-sparkles", description: "Skin, hair, allergy, and aesthetic care." },
    { name: "Pediatrician", icon: "fa-baby", description: "Child wellness, vaccines, and growth care." },
    { name: "Neurologist", icon: "fa-brain", description: "Brain, nerve, and migraine treatment." }
  ],
  reviews: [
    { doctorId: 1, user: "Ayesha", rating: 5, comment: "Very thorough consultation and easy to understand advice." },
    { doctorId: 1, user: "Rahim", rating: 5, comment: "Professional, kind, and the clinic flow felt smooth." },
    { doctorId: 2, user: "Nadia", rating: 4, comment: "Gentle treatment and clear aftercare instructions." },
    { doctorId: 3, user: "Farhan", rating: 5, comment: "Skin treatment plan was clearly explained and realistic." },
    { doctorId: 4, user: "Maliha", rating: 5, comment: "Wonderful with children and very patient with questions." },
    { doctorId: 5, user: "Imran", rating: 4, comment: "Detailed evaluation and calm bedside manner." },
    { doctorId: 6, user: "Tania", rating: 4, comment: "Clinic was modern and the dental cleaning went well." },
    { doctorId: 7, user: "Sabbir", rating: 5, comment: "Helpful lifestyle guidance beyond the regular checkup." },
    { doctorId: 9, user: "Rupa", rating: 5, comment: "Made our child feel comfortable right away." },
    { doctorId: 10, user: "Arif", rating: 5, comment: "Excellent specialist with a reassuring communication style." }
  ],
  appointments: [
    { patient: "Rafi Ahmed", doctorId: 1, date: "2026-04-15", time: "10:30 AM", status: "Confirmed" },
    { patient: "Nusrat Jahan", doctorId: 4, date: "2026-04-15", time: "11:00 AM", status: "Pending" },
    { patient: "Tanvir Hasan", doctorId: 1, date: "2026-04-15", time: "2:15 PM", status: "Accepted" },
    { patient: "Mehedi Khan", doctorId: 7, date: "2026-04-16", time: "9:30 AM", status: "Confirmed" },
    { patient: "Ishita Roy", doctorId: 3, date: "2026-04-16", time: "4:00 PM", status: "Cancelled" },
    { patient: "Sadia Noor", doctorId: 1, date: "2026-04-17", time: "6:00 PM", status: "Accepted" }
  ],
  boostPackages: [
    { name: "Basic Boost", duration: "7 Days Visibility", price: "$19", icon: "fa-seedling" },
    { name: "Premium Boost", duration: "30 Days Visibility", price: "$49", icon: "fa-rocket" },
    { name: "Elite Boost", duration: "Featured on Homepage", price: "$99", icon: "fa-crown" }
  ],
  timeOptions: ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:30 PM", "06:00 PM"]
};

const page = document.body.dataset.page;
let selectedDoctorId = 1;
let selectedReviewStars = 5;
let currentDoctorSearch = "";
let availabilitySlots = [
  "Monday | 10:00 AM - 1:00 PM",
  "Tuesday | 4:00 PM - 7:00 PM",
  "Thursday | 11:00 AM - 2:00 PM"
];

document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();
  initBookingModal();
  if (page === "home") initHomePage();
  if (page === "find-doctors") initFindDoctorsPage();
  if (page === "doctor-profile") initDoctorProfilePage();
  if (page === "dashboard") initDashboardPage();
});

function initLoadingScreen() {
  const loader = document.getElementById("loadingScreen");
  if (!loader) return;
  setTimeout(() => loader.classList.add("hidden"), 700);
}

function initHomePage() {
  populateSelect(document.getElementById("homeSpecialtyFilter"), ["All Specialties", ...uniqueValues("specialty")]);
  populateSelect(document.getElementById("homeLocationFilter"), ["All Locations", ...uniqueValues("location")]);
  renderFeaturedDoctors();
  renderSpecialties();
  renderBoostPackages(document.getElementById("boostPackages"));

  document.getElementById("homeSearchButton").addEventListener("click", () => {
    const params = new URLSearchParams({
      name: document.getElementById("homeDoctorSearch").value.trim(),
      specialty: document.getElementById("homeSpecialtyFilter").value,
      location: document.getElementById("homeLocationFilter").value
    });
    window.location.href = `find-doctors.html?${params.toString()}`;
  });
}

function initFindDoctorsPage() {
  populateSelect(document.getElementById("filterSpecialty"), ["All Specialties", ...uniqueValues("specialty")]);
  populateSelect(document.getElementById("filterLocation"), ["All Locations", ...uniqueValues("location")]);

  applyQueryParamsToFilters();
  renderDoctorsList();
  renderAppointmentPreview();

  ["filterSpecialty", "filterLocation", "filterExperience", "filterRating"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderDoctorsList);
  });

  document.getElementById("resetFilters").addEventListener("click", () => {
    document.getElementById("filterSpecialty").value = "All Specialties";
    document.getElementById("filterLocation").value = "All Locations";
    document.getElementById("filterExperience").value = "all";
    document.getElementById("filterRating").value = "all";
    renderDoctorsList();
  });
}

function initDoctorProfilePage() {
  const params = new URLSearchParams(window.location.search);
  const doctorId = Number(params.get("id")) || 1;
  const doctor = findDoctor(doctorId);
  selectedDoctorId = doctor.id;

  document.getElementById("profileImage").src = doctor.image;
  document.getElementById("profileName").textContent = doctor.name;
  document.getElementById("profileSpecialty").textContent = `${doctor.specialty} • ${doctor.location}`;
  document.getElementById("profileQualification").textContent = doctor.qualification;
  document.getElementById("profileExperience").textContent = `${doctor.experience} Years`;
  document.getElementById("profileFee").textContent = `$${doctor.fee}`;
  document.getElementById("profileAbout").textContent = doctor.about;
  document.getElementById("bookingDoctorName").textContent = `Booking with ${doctor.name}`;

  document.getElementById("profileMeta").innerHTML = `
    <span class="chip"><i class="fa-solid fa-location-dot"></i> ${doctor.location}</span>
    <span class="chip"><i class="fa-solid fa-briefcase"></i> ${doctor.experience} Years Experience</span>
    <span class="chip"><i class="fa-solid fa-star"></i> ${doctor.rating} Rating</span>
  `;

  document.getElementById("profileSchedule").innerHTML = doctor.schedule
    .map((slot) => `<span class="chip m-1"><i class="fa-regular fa-clock"></i> ${slot}</span>`)
    .join("");

  renderProfileReviews(doctor.id);
  initReviewForm();

  document.getElementById("profileBookBtn").addEventListener("click", () => openBookingModal(doctor.id));
}

function initDashboardPage() {
  renderDashboardStats();
  renderUpcomingPatients();
  renderBoostPackages(document.getElementById("dashboardBoostPackages"), true);
  renderDashboardAppointments();
  renderAvailabilitySlots();
  initDashboardNavigation();
  initAvailabilityActions();
  initEarningsChart();
}

function renderFeaturedDoctors() {
  const wrapper = document.getElementById("featuredDoctors");
  wrapper.innerHTML = appData.doctors
    .filter((doctor) => doctor.featured)
    .slice(0, 4)
    .map((doctor) => doctorCardMarkup(doctor, true))
    .join("");
  attachDoctorButtons();
}

function renderSpecialties() {
  const wrapper = document.getElementById("specialtiesGrid");
  wrapper.innerHTML = appData.specialties.map((specialty) => `
    <div class="col-sm-6 col-lg-4 col-xl-2">
      <div class="specialty-card hover-lift p-4 text-center h-100">
        <div class="specialty-icon mx-auto mb-3"><i class="fa-solid ${specialty.icon}"></i></div>
        <h5 class="fw-bold">${specialty.name}</h5>
        <p class="text-muted mb-0 small">${specialty.description}</p>
      </div>
    </div>
  `).join("");
}

function renderBoostPackages(wrapper, compact = false) {
  if (!wrapper) return;
  wrapper.innerHTML = appData.boostPackages.map((pkg) => `
    <div class="${compact ? "col-12" : "col-md-4"}">
      <div class="boost-card hover-lift p-3 h-100">
        <div class="specialty-icon mb-3"><i class="fa-solid ${pkg.icon}"></i></div>
        <h5 class="fw-bold">${pkg.name}</h5>
        <p class="text-muted mb-2">${pkg.duration}</p>
        <div class="fw-bold fs-4 mb-3">${pkg.price}</div>
        <button class="btn btn-outline-primary w-100">Buy</button>
      </div>
    </div>
  `).join("");
}

function renderDoctorsList() {
  const wrapper = document.getElementById("doctorsList");
  const specialty = document.getElementById("filterSpecialty").value;
  const location = document.getElementById("filterLocation").value;
  const experience = document.getElementById("filterExperience").value;
  const rating = document.getElementById("filterRating").value;

  const filtered = appData.doctors.filter((doctor) => {
    const searchMatch = !currentDoctorSearch || doctor.name.toLowerCase().includes(currentDoctorSearch.toLowerCase());
    const specialtyMatch = specialty === "All Specialties" || doctor.specialty === specialty;
    const locationMatch = location === "All Locations" || doctor.location === location;
    const experienceMatch = matchExperience(doctor.experience, experience);
    const ratingMatch = rating === "all" || doctor.rating >= Number(rating);
    return searchMatch && specialtyMatch && locationMatch && experienceMatch && ratingMatch;
  });

  if (!filtered.length) {
    wrapper.innerHTML = `<div class="col-12"><div class="filter-card empty-state">No doctors matched the selected filters.</div></div>`;
    return;
  }

  wrapper.innerHTML = filtered.map((doctor) => `
    <div class="col-12">
      <div class="doctor-card doctor-list-card hover-lift p-4">
        <div class="row g-4 align-items-center">
          <div class="col-md-auto"><img class="doctor-avatar" src="${doctor.image}" alt="${doctor.name}"></div>
          <div class="col-md">
            <div class="d-flex flex-wrap justify-content-between gap-3">
              <div>
                <h4 class="fw-bold mb-1">${doctor.name}</h4>
                <p class="list-meta mb-2">${doctor.specialty} • ${doctor.location}</p>
                <div class="d-flex flex-wrap gap-2">
                  <span class="chip"><i class="fa-solid fa-briefcase"></i> ${doctor.experience} Years</span>
                  <span class="chip"><i class="fa-solid fa-star"></i> ${doctor.rating}</span>
                  <span class="chip"><i class="fa-solid fa-money-bill-wave"></i> $${doctor.fee}</span>
                </div>
              </div>
              <div class="text-md-end">
                <div class="rating-stars mb-2">${starMarkup(Math.round(doctor.rating))}</div>
                <div class="d-grid gap-2">
                  <a class="btn btn-outline-primary" href="doctor-profile.html?id=${doctor.id}">View Profile</a>
                  <button class="btn btn-primary book-appointment-btn" data-doctor-id="${doctor.id}">Book Appointment</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  attachDoctorButtons();
}

function renderAppointmentPreview() {
  const tbody = document.getElementById("appointmentPreviewTable");
  tbody.innerHTML = appData.appointments.slice(0, 5).map((appt) => `
    <tr>
      <td>${appt.patient}</td>
      <td>${findDoctor(appt.doctorId).name}</td>
      <td>${formatDate(appt.date)}</td>
      <td>${appt.time}</td>
      <td><span class="appointment-status ${statusClass(appt.status)}">${appt.status}</span></td>
    </tr>
  `).join("");
}

function renderProfileReviews(doctorId) {
  const reviews = appData.reviews.filter((review) => review.doctorId === doctorId);
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  document.getElementById("profileReviewScore").textContent = average.toFixed(1);
  document.getElementById("profileReviewStars").innerHTML = starMarkup(Math.round(average));
  document.getElementById("reviewsList").innerHTML = reviews.map((review) => `
    <div class="col-12">
      <div class="review-card p-3">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <strong>${review.user}</strong>
          <span class="rating-stars">${starMarkup(review.rating)}</span>
        </div>
        <p class="review-meta mb-0">${review.comment}</p>
      </div>
    </div>
  `).join("");
}

function initReviewForm() {
  const starWrapper = document.getElementById("reviewStarsInput");
  starWrapper.innerHTML = Array.from({ length: 5 }, (_, index) => `
    <button type="button" class="${index < selectedReviewStars ? "active" : ""}" data-star="${index + 1}">
      <i class="fa-solid fa-star"></i>
    </button>
  `).join("");

  starWrapper.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedReviewStars = Number(button.dataset.star);
      initReviewForm();
    });
  });

  document.getElementById("reviewForm").addEventListener("submit", (event) => {
    event.preventDefault();
    appData.reviews.unshift({
      doctorId: selectedDoctorId,
      user: document.getElementById("reviewerName").value.trim(),
      rating: selectedReviewStars,
      comment: document.getElementById("reviewComment").value.trim()
    });
    event.target.reset();
    selectedReviewStars = 5;
    renderProfileReviews(selectedDoctorId);
    initReviewForm();
  });
}

function initBookingModal() {
  const timeSelect = document.getElementById("bookingTime");
  if (!timeSelect) return;

  timeSelect.innerHTML = appData.timeOptions.map((time) => `<option value="${time}">${time}</option>`).join("");

  const bookingForm = document.getElementById("bookingForm");
  const modalElement = document.getElementById("bookingModal");
  const modal = new bootstrap.Modal(modalElement);

  document.querySelectorAll(".book-appointment-btn").forEach((button) => {
    button.addEventListener("click", () => openBookingModal(Number(button.dataset.doctorId || selectedDoctorId), modal));
  });

  modalElement.addEventListener("hidden.bs.modal", () => {
    bookingForm.reset();
    document.getElementById("bookingSuccessWrapper").classList.add("d-none");
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("bookingSuccessWrapper").classList.remove("d-none");
  });
}

function openBookingModal(doctorId, existingModal) {
  const doctor = findDoctor(doctorId);
  selectedDoctorId = doctorId;
  document.getElementById("bookingDoctorName").textContent = `Booking with ${doctor.name}`;
  const modal = existingModal || bootstrap.Modal.getOrCreateInstance(document.getElementById("bookingModal"));
  modal.show();
}

function attachDoctorButtons() {
  document.querySelectorAll(".book-appointment-btn").forEach((button) => {
    button.addEventListener("click", () => openBookingModal(Number(button.dataset.doctorId)));
  });
}

function renderDashboardStats() {
  const stats = [
    { title: "Total Appointments", value: "248", icon: "fa-calendar-check" },
    { title: "Today's Appointments", value: "12", icon: "fa-sun" },
    { title: "Total Earnings", value: "$18.4K", icon: "fa-wallet" },
    { title: "Upcoming Patients", value: "8", icon: "fa-users" }
  ];

  document.getElementById("dashboardStats").innerHTML = stats.map((stat) => `
    <div class="col-sm-6 col-xl-3">
      <div class="dashboard-card p-4 hover-lift h-100">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <div class="text-muted mb-2">${stat.title}</div>
            <div class="metric-number">${stat.value}</div>
          </div>
          <div class="specialty-icon"><i class="fa-solid ${stat.icon}"></i></div>
        </div>
      </div>
    </div>
  `).join("");
}

function renderUpcomingPatients() {
  document.getElementById("upcomingPatients").innerHTML = appData.appointments.slice(0, 4).map((appt) => `
    <div class="dashboard-card p-3 mb-3">
      <div class="d-flex justify-content-between align-items-center gap-3">
        <div>
          <div class="fw-bold">${appt.patient}</div>
          <div class="text-muted small">${formatDate(appt.date)} • ${appt.time}</div>
        </div>
        <span class="appointment-status ${statusClass(appt.status)}">${appt.status}</span>
      </div>
    </div>
  `).join("");
}

function renderDashboardAppointments() {
  document.getElementById("dashboardAppointmentsTable").innerHTML = appData.appointments.map((appt, index) => `
    <tr>
      <td>${appt.patient}</td>
      <td>${formatDate(appt.date)}</td>
      <td>${appt.time}</td>
      <td><span class="appointment-status ${statusClass(appt.status)}">${appt.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline-primary me-2 dashboard-action" data-index="${index}" data-action="Accepted">Accept</button>
        <button class="btn btn-sm btn-outline-danger dashboard-action" data-index="${index}" data-action="Cancelled">Cancel</button>
      </td>
    </tr>
  `).join("");

  document.querySelectorAll(".dashboard-action").forEach((button) => {
    button.addEventListener("click", () => {
      appData.appointments[Number(button.dataset.index)].status = button.dataset.action;
      renderDashboardAppointments();
      renderUpcomingPatients();
    });
  });
}

function initDashboardNavigation() {
  document.querySelectorAll("#dashboardNav .nav-link[data-target]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelectorAll("#dashboardNav .nav-link").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      document.querySelectorAll(".dashboard-section").forEach((section) => section.classList.add("d-none"));
      document.getElementById(link.dataset.target).classList.remove("d-none");
    });
  });
}

function initAvailabilityActions() {
  document.getElementById("addSlotButton").addEventListener("click", () => {
    const day = document.getElementById("slotDay").value;
    const time = document.getElementById("slotTime").value.trim();
    if (!time) return;
    availabilitySlots.push(`${day} | ${time}`);
    document.getElementById("slotTime").value = "";
    renderAvailabilitySlots();
  });
}

function renderAvailabilitySlots() {
  const wrapper = document.getElementById("availabilitySlots");
  wrapper.innerHTML = availabilitySlots.map((slot, index) => `
    <span class="slot-pill">${slot}
      <button type="button" data-index="${index}"><i class="fa-solid fa-xmark"></i></button>
    </span>
  `).join("");

  wrapper.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      availabilitySlots.splice(Number(button.dataset.index), 1);
      renderAvailabilitySlots();
    });
  });
}

function initEarningsChart() {
  const canvas = document.getElementById("earningsChart");
  if (!canvas || typeof Chart === "undefined") return;
  new Chart(canvas, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [{
        label: "Earnings",
        data: [7200, 8800, 9400, 10200, 11800, 18450],
        fill: true,
        borderColor: "#0f9fb2",
        backgroundColor: "rgba(15, 159, 178, 0.12)",
        tension: 0.35,
        pointBackgroundColor: "#087d8d",
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: "rgba(15, 159, 178, 0.08)" } },
        x: { grid: { display: false } }
      }
    }
  });
}

function applyQueryParamsToFilters() {
  const params = new URLSearchParams(window.location.search);
  const specialty = params.get("specialty");
  const location = params.get("location");
  currentDoctorSearch = params.get("name") || "";
  if (specialty) document.getElementById("filterSpecialty").value = specialty;
  if (location) document.getElementById("filterLocation").value = location;
}

function doctorCardMarkup(doctor, featured = false) {
  return `
    <div class="${featured ? "col-md-6 col-xl-3" : "col-md-6"}">
      <div class="doctor-card hover-lift h-100">
        <img class="doctor-image" src="${doctor.image}" alt="${doctor.name}">
        <div class="p-4">
          <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
            <div>
              <h5 class="fw-bold mb-1">${doctor.name}</h5>
              <p class="text-muted mb-0">${doctor.specialty}</p>
            </div>
            <span class="chip"><i class="fa-solid fa-star"></i> ${doctor.rating}</span>
          </div>
          <p class="text-muted mb-3"><i class="fa-solid fa-location-dot me-2"></i>${doctor.location}</p>
          <div class="rating-stars mb-3">${starMarkup(Math.round(doctor.rating))}</div>
          <div class="d-grid gap-2">
            <a class="btn btn-outline-primary" href="doctor-profile.html?id=${doctor.id}">View Profile</a>
            <button class="btn btn-primary book-appointment-btn" data-doctor-id="${doctor.id}">Book Appointment</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function populateSelect(select, values) {
  select.innerHTML = values.map((value) => `<option value="${value}">${value}</option>`).join("");
}

function uniqueValues(key) {
  return [...new Set(appData.doctors.map((doctor) => doctor[key]))];
}

function findDoctor(id) {
  return appData.doctors.find((doctor) => doctor.id === id) || appData.doctors[0];
}

function matchExperience(experience, filter) {
  if (filter === "all") return true;
  if (filter === "0-5") return experience <= 5;
  if (filter === "6-10") return experience >= 6 && experience <= 10;
  if (filter === "11-20") return experience >= 11 && experience <= 20;
  return true;
}

function statusClass(status) {
  return `status-${status.toLowerCase()}`;
}

function starMarkup(count) {
  return Array.from({ length: 5 }, (_, index) =>
    index < count ? `<i class="fa-solid fa-star"></i>` : `<i class="fa-regular fa-star"></i>`
  ).join("");
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
