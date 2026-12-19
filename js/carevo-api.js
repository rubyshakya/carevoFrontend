

const API = 'http://localhost/carevoBackend/api';


async function carevoRegister(role, name, phone, email, password, btnEl, statusEl) {
    btnEl.disabled = true;
    btnEl.innerHTML = '<span class="loading"></span>';
    statusEl.textContent = '';

    try {
        const res  = await fetch(`${API}/auth/register.php`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ name, phone, email, password, role })
        });
        const data = await res.json();

        if (data.status === 'success') {
            statusEl.className = 'status-message success';
            statusEl.textContent = '✓ ' + data.message;
            setTimeout(() => window.location.href = 'login.html', 1500);
        } else {
           
            if (data.errors) {
                const firstError = Object.values(data.errors)[0];
                statusEl.className = 'status-message error';
                statusEl.textContent = firstError;
            } else {
                statusEl.className = 'status-message error';
                statusEl.textContent = data.message || 'Registration failed.';
            }
            btnEl.disabled = false;
            btnEl.textContent = role === 'patient' ? 'Create Account' : 'Join Network';
        }
    } catch (err) {
        statusEl.className = 'status-message error';
        statusEl.textContent = 'Network error. Is XAMPP running?';
        btnEl.disabled = false;
        btnEl.textContent = role === 'patient' ? 'Create Account' : 'Join Network';
    }
}

//login
async function carevoLogin(email, password, btnEl, statusEl) {
    btnEl.disabled = true;
    btnEl.innerHTML = '<span class="loading"></span>';
    statusEl.textContent = '';

    try {
        const res  = await fetch(`${API}/auth/login.php`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (data.status === 'success') {
            statusEl.className = 'status-message success';
            statusEl.textContent = '✓ Login successful! Redirecting...';

            
           sessionStorage.setItem('carevoUser', JSON.stringify(data.data));

            setTimeout(() => window.location.href = data.data.redirect, 1200);
        } else {
            statusEl.className = 'status-message error';
            statusEl.textContent = data.message || 'Invalid email or password.';
            btnEl.disabled = false;
            btnEl.textContent = 'Login';
        }
    } catch (err) {
        statusEl.className = 'status-message error';
        statusEl.textContent = 'Network error. Is XAMPP running?';
        btnEl.disabled = false;
        btnEl.textContent = 'Login';
    }
}

//patioent ko form
async function carevoSavePatientProfile(profileData) {
    const user = JSON.parse(sessionStorage.getItem('carevoUser') || '{}');
    const res = await fetch(`${API}/patient/save-profile.php`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...profileData, user_id: user.user_id })
    });
    return res.json();
}

//dahboard.html ho
async function carevoGetPatientProfile() {
    const res = await fetch(`${API}/patient/get-profile.php`);
    return res.json();
}

async function carevoGetDoctors(search = '', spec = '') {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (spec)   params.append('spec',   spec);
    const res = await fetch(`${API}/doctor/get-doctors.php?${params}`);
    return res.json();
}


async function carevoBookAppointment(doctorId, apptDate, apptTime, reason) {
    const res = await fetch(`${API}/appointments/book.php`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
            doctor_id: doctorId,
            appt_date: apptDate,
            appt_time: apptTime,
            reason
        })
    });
    return res.json();
}


async function carevoGetAppointments() {
    const user = JSON.parse(sessionStorage.getItem('carevoUser') || '{}');
    const res = await fetch(`${API}/appointments/get.php?user_id=${user.user_id}`);
    return res.json();
}


async function carevoLogout() {
    await fetch(`${API}/auth/logout.php`, { method: 'POST' });
    sessionStorage.clear();
    window.location.href = 'login.html';
}

async function carevoCheckSession() {
    try {
        const res  = await fetch(`${API}/auth/check-session.php`);
        const data = await res.json();
        if (data.status !== 'success') {
            window.location.href = 'login.html';
            return null;
        }
        return data.data.user;
    } catch {
        window.location.href = 'login.html';
        return null;
    }
}

async function carevoSaveDoctorProfile(profileData) {
    const user = JSON.parse(sessionStorage.getItem('carevoUser') || '{}');
    const res = await fetch(`${API}/doctor/save-profile.php`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...profileData, user_id: user.user_id })
    });
    return res.json();
}


async function carevoGetDoctorProfile(userId) {
    const res = await fetch(`${API}/doctor/get-profile.php?user_id=${userId}`);
    return res.json();
}



async function carevoAdminGetAppointments() {
    const res = await fetch(`${API}/admin/get-appointments.php`);
    return res.json();
}

async function carevoAdminGetDoctors() {
    const res = await fetch(`${API}/admin/get-doctors.php`);
    return res.json();
}

async function carevoAdminGetPatients() {
    const res = await fetch(`${API}/admin/get-patients.php`);
    return res.json();
}

async function carevoAdminApproveDoctor(userId, action) {
    const res = await fetch(`${API}/admin/approve-doctor.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, action: action })
    });
    return res.json();
}