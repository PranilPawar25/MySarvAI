// Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    
    mobileMenuToggle.addEventListener('click', function() {
        // Toggle mobile menu
        mobileNav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.header')) {
            mobileNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
    
    // Close mobile menu when window is resized to desktop size
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            mobileNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
    
    // Modal functionality
    const signupModal = document.getElementById('signupModal');
    const closeModal = document.getElementById('closeModal');
    const signinFormContainer = document.querySelector('.signin-form-container');
    const signupFormContainer = document.querySelector('.signup-form-container');
    const forgotFormContainer = document.querySelector('.forgot-form-container');
    const resetSuccessContainer = document.querySelector('.reset-success-container');
    const verifyEmailContainer = document.querySelector('.verify-email-container');
    const showSignupForm = document.getElementById('showSignupForm');
    const showForgotForm = document.getElementById('showForgotForm');
    const backToSignin = document.getElementById('backToSignin');
    const backToSigninFromForgot = document.getElementById('backToSigninFromForgot');
    const backToSigninFromSuccess = document.getElementById('backToSigninFromSuccess');
    const backToSigninFromVerify = document.getElementById('backToSigninFromVerify');
    const sendResetBtn = document.getElementById('sendResetBtn');
    const createAccountBtn = document.getElementById('createAccountBtn');
    const forgotEmailInput = document.getElementById('forgot-email');
    const resetEmailDisplay = document.getElementById('resetEmailDisplay');
    const verifyEmailDisplay = document.getElementById('verifyEmailDisplay');
    const signupEmailInput = document.getElementById('signup-email');
    
    // Get all sign up buttons
    const signupButtons = document.querySelectorAll('.btn-primary, .cta-button');
    
    // Open modal when sign up buttons are clicked
    signupButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            // Reset to sign in form
            resetToSigninForm();
        });
    });
    
    // Show sign up form when "Sign up" link is clicked
    showSignupForm.addEventListener('click', function(e) {
        e.preventDefault();
        signinFormContainer.style.display = 'none';
        signupFormContainer.style.display = 'block';
        forgotFormContainer.style.display = 'none';
    });
    
    // Show forgot password form when "Forgot password?" link is clicked
    showForgotForm.addEventListener('click', function(e) {
        e.preventDefault();
        signinFormContainer.style.display = 'none';
        signupFormContainer.style.display = 'none';
        forgotFormContainer.style.display = 'block';
    });
    
    // Show sign in form when "Back to sign in" is clicked from signup
    backToSignin.addEventListener('click', function(e) {
        e.preventDefault();
        signupFormContainer.style.display = 'none';
        signinFormContainer.style.display = 'block';
        forgotFormContainer.style.display = 'none';
    });
    
    // Show sign in form when "Back to sign in" is clicked from forgot password
    backToSigninFromForgot.addEventListener('click', function(e) {
        e.preventDefault();
        forgotFormContainer.style.display = 'none';
        signinFormContainer.style.display = 'block';
        signupFormContainer.style.display = 'none';
        resetSuccessContainer.style.display = 'none';
    });
    
    // Show sign in form when "Back to sign in" is clicked from success screen
    backToSigninFromSuccess.addEventListener('click', function(e) {
        e.preventDefault();
        resetSuccessContainer.style.display = 'none';
        signinFormContainer.style.display = 'block';
        signupFormContainer.style.display = 'none';
        forgotFormContainer.style.display = 'none';
        verifyEmailContainer.style.display = 'none';
    });
    
    // Show sign in form when "Back to sign in" is clicked from verify screen
    backToSigninFromVerify.addEventListener('click', function(e) {
        e.preventDefault();
        verifyEmailContainer.style.display = 'none';
        signinFormContainer.style.display = 'block';
        signupFormContainer.style.display = 'none';
        forgotFormContainer.style.display = 'none';
        resetSuccessContainer.style.display = 'none';
    });
    
    // Handle forgot password form submission
    const forgotForm = forgotFormContainer.querySelector('form');
    forgotForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = forgotEmailInput.value.trim();
        
        if (email) {
            // Update the email display in success screen
            resetEmailDisplay.textContent = email;
            
            // Show success screen
            forgotFormContainer.style.display = 'none';
            resetSuccessContainer.style.display = 'block';
            signinFormContainer.style.display = 'none';
            signupFormContainer.style.display = 'none';
        }
    });
    
    // Initialize Google Sign-In
    function initializeGoogleSignIn() {
        if (typeof google !== 'undefined' && google.accounts) {
            google.accounts.id.initialize({
                client_id: '1234567890-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com', // Replace with your actual client ID
                callback: handleGoogleSignIn,
                auto_select: false,
                cancel_on_tap_outside: true
            });
        }
    }
    
    // Handle Google Sign-In response
    async function handleGoogleSignIn(response) {
        try {
            // Show loading state on all Google buttons
            const googleButtons = document.querySelectorAll('.google-btn');
            googleButtons.forEach(btn => {
                btn.disabled = true;
                btn.textContent = 'Signing in with Google...';
            });
            
            // Send the credential to your backend
            const backendResponse = await fetch('/api/google-signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    credential: response.credential
                })
            });
            
            const data = await backendResponse.json();
            
            if (data.success) {
                // Store token in localStorage
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Close modal and show success
                signupModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                resetToSigninForm();
                
                // Redirect to dashboard
                window.location.href = '/dashboard.html';
            } else {
                showError(data.message || 'Google Sign-In failed');
            }
        } catch (error) {
            console.error('Google signin error:', error);
            showError('Google Sign-In failed. Please try again.');
        } finally {
            // Reset button states
            const googleButtons = document.querySelectorAll('.google-btn');
            googleButtons.forEach(btn => {
                btn.disabled = false;
                btn.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 18 18">
                        <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                        <path fill="#34A853" d="M8.98 16c2.16 0 3.97-.72 5.3-1.94l-2.6-2.04a4.8 4.8 0 0 1-7.18-2.53H1.83v2.07A8 8 0 0 0 8.98 16z"/>
                        <path fill="#FBBC05" d="M4.5 9.49a4.8 4.8 0 0 1 0-3.07V4.35H1.83a8 8 0 0 0 0 7.28z"/>
                        <path fill="#EA4335" d="M8.98 4.72c1.16 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 4.35L4.5 6.42a4.8 4.8 0 0 1 4.48-1.7z"/>
                    </svg>
                    Continue with Google
                `;
            });
        }
    }
    
    // Handle Google Sign-In button clicks
    const googleButtons = document.querySelectorAll('.google-btn');
    googleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (typeof google !== 'undefined' && google.accounts) {
                // Trigger Google Sign-In popup
                google.accounts.id.prompt((notification) => {
                    if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                        // Fallback: show One Tap dialog
                        google.accounts.id.renderButton(
                            document.createElement('div'),
                            {
                                theme: 'outline',
                                size: 'large',
                                width: '100%'
                            }
                        );
                        
                        // Or trigger the sign-in flow manually
                        console.log('Google Sign-In not displayed, trying alternative method');
                        showGoogleSignInPopup();
                    }
                });
            } else {
                showError('Google Sign-In is not available. Please try again later.');
            }
        });
    });
    
    // Alternative Google Sign-In popup method
    function showGoogleSignInPopup() {
        if (typeof google !== 'undefined' && google.accounts) {
            // Create a temporary container for the Google button
            const tempContainer = document.createElement('div');
            tempContainer.style.position = 'absolute';
            tempContainer.style.top = '-9999px';
            document.body.appendChild(tempContainer);
            
            google.accounts.id.renderButton(tempContainer, {
                theme: 'outline',
                size: 'large',
                width: '100%',
                click_listener: () => {
                    google.accounts.id.prompt();
                }
            });
            
            // Trigger click on the hidden button
            setTimeout(() => {
                const hiddenButton = tempContainer.querySelector('div[role="button"]');
                if (hiddenButton) {
                    hiddenButton.click();
                }
                document.body.removeChild(tempContainer);
            }, 100);
        }
    }
    
    // Initialize Google Sign-In when the page loads
    window.addEventListener('load', () => {
        // Wait a bit for Google script to load
        setTimeout(initializeGoogleSignIn, 1000);
    });
    
    // Utility functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showError(message) {
        // Remove existing error messages
        clearErrorMessages();
        
        // Create error element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        
        // Add to active form
        const activeForm = document.querySelector('.modal-content > div:not([style*="none"])');
        if (activeForm) {
            activeForm.insertBefore(errorDiv, activeForm.querySelector('form') || activeForm.firstChild);
        }
    }
    
    function showSuccess(message) {
        // Remove existing messages
        clearErrorMessages();
        
        // Create success element
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message-inline';
        successDiv.textContent = message;
        
        // Add to active form
        const activeForm = document.querySelector('.modal-content > div:not([style*="none"])');
        if (activeForm) {
            activeForm.insertBefore(successDiv, activeForm.querySelector('form') || activeForm.firstChild);
        }
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
    
    function clearErrorMessages() {
        const errorMessages = document.querySelectorAll('.error-message, .success-message-inline');
        errorMessages.forEach(msg => msg.remove());
    }
    
    // Password strength checker
    const passwordInput = document.getElementById('signup-password');
    const passwordStrength = document.getElementById('passwordStrength');
    
    if (passwordInput && passwordStrength) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = checkPasswordStrength(password);
            
            passwordStrength.textContent = strength.message;
            passwordStrength.className = `password-strength ${strength.level}`;
        });
    }
    
    function checkPasswordStrength(password) {
        if (password.length === 0) {
            return { level: '', message: '' };
        }
        
        if (password.length < 8) {
            return { level: 'weak', message: 'Password must be at least 8 characters long' };
        }
        
        let score = 0;
        
        // Check for lowercase
        if (/[a-z]/.test(password)) score++;
        
        // Check for uppercase
        if (/[A-Z]/.test(password)) score++;
        
        // Check for numbers
        if (/\d/.test(password)) score++;
        
        // Check for special characters
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
        
        if (score < 2) {
            return { level: 'weak', message: 'Weak password - add uppercase, numbers, or symbols' };
        } else if (score < 3) {
            return { level: 'medium', message: 'Medium strength password' };
        } else {
            return { level: 'strong', message: 'Strong password' };
        }
    }
    
    // Handle create account form submission
    const signupForm = signupFormContainer.querySelector('form');
    signupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('signup-firstname').value.trim();
        const email = signupEmailInput.value.trim();
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const submitButton = this.querySelector('.signin-btn');
        
        // Clear previous error messages
        clearErrorMessages();
        
        // Client-side validation
        if (!firstName || !email || !password || !confirmPassword) {
            showError('All fields are required');
            return;
        }
        
        if (firstName.length < 2) {
            showError('First name must be at least 2 characters long');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        if (password.length < 8) {
            showError('Password must be at least 8 characters long');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('Passwords do not match');
            return;
        }
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Creating account...';
        
        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName,
                    email,
                    password,
                    confirmPassword
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Update the email display in verify screen
                verifyEmailDisplay.textContent = email;
                
                // Show verification screen
                signupFormContainer.style.display = 'none';
                verifyEmailContainer.style.display = 'block';
                signinFormContainer.style.display = 'none';
                forgotFormContainer.style.display = 'none';
                resetSuccessContainer.style.display = 'none';
            } else {
                showError(data.message);
            }
        } catch (error) {
            console.error('Signup error:', error);
            showError('Network error. Please try again.');
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.textContent = 'Create account';
        }
    });
    
    // Handle sign in form submission
    const signinForm = signinFormContainer.querySelector('form');
    signinForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('signin-email').value.trim();
        const password = document.getElementById('signin-password').value;
        const submitButton = this.querySelector('.signin-btn');
        
        // Clear previous error messages
        clearErrorMessages();
        
        // Client-side validation
        if (!email || !password) {
            showError('Email and password are required');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Signing in...';
        
        try {
            const response = await fetch('/api/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Store token in localStorage
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Close modal and redirect or show success
                signupModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                resetToSigninForm();
                
                // Redirect to dashboard
                window.location.href = '/dashboard.html';
            } else {
                showError(data.message);
            }
        } catch (error) {
            console.error('Signin error:', error);
            showError('Network error. Please try again.');
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.textContent = 'Sign in';
        }
    });
    
    // Handle verification code inputs
    const codeInputs = document.querySelectorAll('.code-input');
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', function(e) {
            const value = e.target.value;
            
            // Only allow numbers
            if (!/^\d*$/.test(value)) {
                e.target.value = '';
                return;
            }
            
            // Add filled class
            if (value) {
                e.target.classList.add('filled');
                // Move to next input
                if (index < codeInputs.length - 1) {
                    codeInputs[index + 1].focus();
                }
            } else {
                e.target.classList.remove('filled');
            }
            
            // Check if all inputs are filled
            const allFilled = Array.from(codeInputs).every(input => input.value);
            const verifyBtn = document.getElementById('verifyEmailBtn');
            verifyBtn.disabled = !allFilled;
        });
        
        // Handle backspace
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                codeInputs[index - 1].focus();
                codeInputs[index - 1].value = '';
                codeInputs[index - 1].classList.remove('filled');
            }
        });
    });
    
    // Handle email verification form submission
    const verifyForm = verifyEmailContainer.querySelector('form');
    verifyForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = verifyEmailDisplay.textContent;
        const code = Array.from(codeInputs).map(input => input.value).join('');
        const submitButton = this.querySelector('.signin-btn');
        
        // Clear previous error messages
        clearErrorMessages();
        
        if (code.length !== 6) {
            showError('Please enter the complete 6-digit code');
            return;
        }
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Verifying...';
        
        try {
            const response = await fetch('/api/verify-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    code
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Store token in localStorage
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Close modal and show success
                signupModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                resetToSigninForm();
                
                // Redirect to dashboard
                window.location.href = '/dashboard.html';
            } else {
                showError(data.message);
            }
        } catch (error) {
            console.error('Verification error:', error);
            showError('Network error. Please try again.');
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.textContent = 'Verify email';
        }
    });
    
    // Handle resend code
    const resendLink = document.getElementById('resendCode');
    resendLink.addEventListener('click', async function(e) {
        e.preventDefault();
        
        const email = verifyEmailDisplay.textContent;
        
        try {
            const response = await fetch('/api/resend-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Clear all inputs
                codeInputs.forEach(input => {
                    input.value = '';
                    input.classList.remove('filled');
                });
                // Focus first input
                codeInputs[0].focus();
                // Show success message
                showSuccess('Verification code sent successfully!');
            } else {
                showError(data.message);
            }
        } catch (error) {
            console.error('Resend code error:', error);
            showError('Network error. Please try again.');
        }
    });
    
    // Smooth scroll function
    function scrollToSection(sectionId) {
        const section = document.querySelector(`.${sectionId}`);
        if (section) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const sectionTop = section.offsetTop - headerHeight - 20; // 20px extra padding
            
            window.scrollTo({
                top: sectionTop,
                behavior: 'smooth'
            });
            
            // Add visual feedback
            const clickedButton = event.target;
            clickedButton.classList.add('active');
            setTimeout(() => {
                clickedButton.classList.remove('active');
            }, 1000);
        }
    }
    
    // Add scroll spy functionality to highlight active section
    function updateActiveNavigation() {
        const sections = [
            { element: document.querySelector('.need-of-ai'), name: 'Features' },
            { element: document.querySelector('.how-it-works'), name: 'How It Works' }
        ];
        
        const scrollPosition = window.scrollY + 100; // Offset for header
        
        sections.forEach(section => {
            if (section.element) {
                const sectionTop = section.element.offsetTop;
                const sectionBottom = sectionTop + section.element.offsetHeight;
                
                const navButton = Array.from(navButtons).find(btn => 
                    btn.textContent.trim() === section.name
                );
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    navButton?.classList.add('active');
                } else {
                    navButton?.classList.remove('active');
                }
            }
        });
    }
    
    // Add scroll listener for navigation highlighting
    window.addEventListener('scroll', updateActiveNavigation);
    
    // Close modal when close button is clicked
    closeModal.addEventListener('click', function() {
        signupModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
        // Reset to sign in form
        resetToSigninForm();
    });
    
    // Close modal when clicking outside the modal content
    signupModal.addEventListener('click', function(e) {
        if (e.target === signupModal) {
            signupModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            // Reset to sign in form
            resetToSigninForm();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && signupModal.classList.contains('active')) {
            signupModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            // Reset to sign in form
            resetToSigninForm();
        }
    });
    
    // Helper function to reset to sign in form
    function resetToSigninForm() {
        signinFormContainer.style.display = 'block';
        signupFormContainer.style.display = 'none';
        forgotFormContainer.style.display = 'none';
        resetSuccessContainer.style.display = 'none';
        verifyEmailContainer.style.display = 'none';
    }
    
    // Add click handlers for navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            // Close mobile menu after clicking
            if (this.classList.contains('mobile')) {
                mobileNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
            
            // Handle button actions
            switch(buttonText) {
                case 'Features':
                    scrollToSection('need-of-ai');
                    break;
                case 'How It Works':
                    scrollToSection('how-it-works');
                    break;
                case 'Go to Dashboard':
                    // Directly redirect to dashboard
                    window.location.href = '/dashboard';
                    break;
            }
        });
    });
});