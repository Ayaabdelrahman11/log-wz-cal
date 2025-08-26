 // ملء select options للتاريخ
        document.addEventListener('DOMContentLoaded', function() {
            // ملء الأيام
            const daysSelect = document.getElementById('days');
            for (let i = 1; i <= 31; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                daysSelect.appendChild(option);
            }
            
            // ملء الأشهر
            const months = [
                'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
            ];
            const monthSelect = document.getElementById('month');
            months.forEach((month, index) => {
                const option = document.createElement('option');
                option.value = index + 1;
                option.textContent = month;
                monthSelect.appendChild(option);
            });
            
            // ملء السنوات
            const yearSelect = document.getElementById('years');
            const currentYear = new Date().getFullYear();
            for (let i = currentYear; i >= currentYear - 80; i--) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                yearSelect.appendChild(option);
            }
            
            // التحقق من تطابق كلمة المرور
            const passwordInput = document.getElementById('password');
            const confirmPasswordInput = document.getElementById('confirmPassword');
            const passwordError = document.getElementById('passwordError');
            const loginForm = document.getElementById('loginForm');
            
            function validatePassword() {
                if (passwordInput.value !== confirmPasswordInput.value) {
                    passwordError.style.display = 'block';
                    confirmPasswordInput.style.borderColor = '#ff4d4d';
                    return false;
                } else {
                    passwordError.style.display = 'none';
                    confirmPasswordInput.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    return true;
                }
            }
            
            confirmPasswordInput.addEventListener('input', validatePassword);
            passwordInput.addEventListener('input', validatePassword);
            
            // معالجة إرسال النموذج
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (!validatePassword()) {
                    const messageElement = document.getElementById('message');
                    messageElement.textContent = 'Please make sure passwords match!';
                    messageElement.style.color = '#ff4d4d';
                    return;
                }
                
                const messageElement = document.getElementById('message');
                messageElement.textContent = 'Form submitted successfully!';
                messageElement.style.color = 'rgb(0, 255, 170)';
                
                // مسح الحقول بعد الإرسال (اختياري)
                setTimeout(() => {
                    this.reset();
                    messageElement.textContent = '';
                    passwordError.style.display = 'none';
                    confirmPasswordInput.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }, 3000);
            });
        });