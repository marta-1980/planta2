// js/login.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const loginMessage = document.getElementById('loginMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // --- Validaciones básicas ---
        emailError.style.display = (email.value.trim() === '' || !email.value.includes('@')) ? 'block' : 'none';
        passwordError.style.display = password.value.length < 6 ? 'block' : 'none';

        if (emailError.style.display === 'block' || passwordError.style.display === 'block') {
            loginMessage.textContent = '';
            return;
        }

        // --- Obtener usuarios guardados ---
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

        // Buscar usuario por correo
        const usuario = usuarios.find(u => u.email === email.value.trim());

        if (!usuario) {
            loginMessage.style.color = '#e74c3c';
            loginMessage.innerHTML = 'No registrado, <a href="register.html">Registrarse</a>';
            return;
        }

        // --- Validar contraseña ---
        if (usuario.password === password.value) {
            // Guardar en sesión
            localStorage.setItem('usuarioLogueado', JSON.stringify(usuario));

            // 🔥 Guardar el correo para que el carrito lo use
            localStorage.setItem('userEmail', usuario.email);

            loginMessage.style.color = '#27ae60';

            // Mensaje de inicio de sesion
            if (1==1) {
                loginMessage.textContent = `¡Bienvenido, ${usuario.fullname}!`;
            } 
                
            // Redirigir a producto
            if (1==1){
                window.location.href = 'producto.html';
            }

        } else {
            loginMessage.style.color = '#e74c3c';
            loginMessage.textContent = 'Contraseña incorrecta';
        }
    });
});
