// Filter scholarships by region
function filterScholarships(region, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.scholarship-item').forEach(item => {
        if (region === 'all' || item.dataset.region === region) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Filter jobs by type and region
let selectedJobType = 'all';
let selectedJobRegion = 'all';

function filterJobs(filterCategory, value, btn) {
    if (filterCategory === 'type') {
        selectedJobType = value;
        document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    } else if (filterCategory === 'region') {
        selectedJobRegion = value;
        document.querySelectorAll('.region-btn').forEach(b => b.classList.remove('active'));
    }

    btn.classList.add('active');

    document.querySelectorAll('.job-item').forEach(item => {
        const matchesType = selectedJobType === 'all' || item.dataset.type === selectedJobType;
        const matchesRegion = selectedJobRegion === 'all' || item.dataset.region === selectedJobRegion;

        item.style.display = (matchesType && matchesRegion) ? 'flex' : 'none';
    });
}

// One-click apply for scholarships using saved profile
function applyScholarship(title) {
    const profile = JSON.parse(localStorage.getItem('userProfile'));
    if (!profile) {
        alert('Please complete and save your profile first.');
        window.location.href = 'profile.html';
        return;
    }

    const apps = JSON.parse(localStorage.getItem('applications')) || [];
    if (apps.some(app => app.title === title)) {
        alert('You have already applied for this scholarship.');
        return;
    }

    apps.push({
        title: title,
        applicant: profile.fullName,
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('applications', JSON.stringify(apps));
    alert('Application sent for ' + title);
}

// One-click apply for jobs using saved profile
function applyJob(title) {
    const profile = JSON.parse(localStorage.getItem('userProfile'));
    if (!profile) {
        alert('Please complete and save your profile first.');
        window.location.href = 'profile.html';
        return;
    }

    const apps = JSON.parse(localStorage.getItem('applications')) || [];
    if (apps.some(app => app.title === title)) {
        alert('You have already applied for this opportunity.');
        return;
    }

    apps.push({
        title: title,
        applicant: profile.fullName,
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('applications', JSON.stringify(apps));
    alert('Application sent for ' + title);
}

// Save & load profile
const profileForm = document.getElementById('profile-form');
if (profileForm) {
    const saved = JSON.parse(localStorage.getItem('userProfile'));
    if (saved) {
        Object.keys(saved).forEach(key => {
            const field = document.getElementById(key);
            if (field) field.value = saved[key];
        });
        document.getElementById('fields-left').textContent = 'Profile complete. Ready for one-click applications.';
    }

    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const data = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            idNumber: document.getElementById('idNumber').value,
            dob: document.getElementById('dob').value,
            gender: document.getElementById('gender').value,
            nationality: document.getElementById('nationality').value,
            province: document.getElementById('province').value,
            city: document.getElementById('city').value,
            institution: document.getElementById('institution').value,
            qualification: document.getElementById('qualification').value
        };
        localStorage.setItem('userProfile', JSON.stringify(data));
        document.getElementById('fields-left').textContent = 'Profile saved. Ready for one-click applications.';
        alert('Profile saved.');
    });
}

// Render submitted applications
const appsContainer = document.getElementById('applications-container');
if (appsContainer) {
    const apps = JSON.parse(localStorage.getItem('applications')) || [];
    if (apps.length > 0) {
        appsContainer.innerHTML = apps.map(app => `
            <div class="scholarship-item">
                <div>
                    <h3>${app.title}</h3>
                    <small>Applicant: ${app.applicant} &middot; Submitted: ${app.date}</small>
                </div>
                <span>Submitted</span>
            </div>
        `).join('');
    }
}
