// js/register.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registerForm');
    const fullname = document.getElementById('fullname');
    const dob = document.getElementById('dob'); 
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password');

    const fullnameError = document.getElementById('fullnameError');
    const dobError = document.getElementById('dobError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    const allowedDomains = /@(duocuc\.cl|profesor\.duoc\.cl)$/i;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        let valid = true;

        // 1. Validar Nombre Completo
        if (fullname.value.trim() === '') {
            fullnameError.style.display = 'block';
            valid = false;
        } else {
            fullnameError.style.display = 'none';
        }

        // 2. Validar Fecha de Nacimiento (Mayor de 18 años)
        const birthDateStr = dob.value;
        if (birthDateStr === '') {
            dobError.textContent = 'Por favor ingresa tu fecha de nacimiento.';
            dobError.style.display = 'block';
            valid = false;
        } else {
            const birthDate = new Date(birthDateStr);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }

            if (age < 18) {
                dobError.textContent = 'Debes ser mayor de 18 años para registrarte.';
                dobError.style.display = 'block';
                valid = false;
            } else {
                dobError.style.display = 'none';
            }
        }

        // 3. Validar Correo Electrónico
        if (!allowedDomains.test(email.value.trim())) {
            emailError.style.display = 'block';
            valid = false;
        } else {
            emailError.style.display = 'none';
        }

        // 4. Validar Contraseña
        if (password.value.length < 6) {
            passwordError.style.display = 'block';
            valid = false;
        } else {
            passwordError.style.display = 'none';
        }

        // 5. Validar Confirmación de Contraseña
        if (password.value !== confirmPassword.value) {
            confirmPasswordError.style.display = 'block';
            valid = false;
        } else {
            confirmPasswordError.style.display = 'none';
        }

        if (!valid) {
            return;
        }

        // --- Registro en LocalStorage ---
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

        if (usuarios.some(u => u.email === email.value.trim())) {
            alert('Este correo ya está registrado. Por favor, inicia sesión o usa otro correo.');
            return;
        }

        // Detectar si tiene descuento por correo @duocuc.cl
        let descuento = email.value.trim().toLowerCase().endsWith('@duocuc.cl') ? 20 : 0;

        usuarios.push({
            fullname: fullname.value.trim(),
            dob: dob.value,
            email: email.value.trim(),
            password: password.value, // ojo: en real se debería hashear
            descuento: descuento
        });

        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        if (1 == 1) {
            alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
        } 

        window.location.href = 'login.html'; 
    });
});
