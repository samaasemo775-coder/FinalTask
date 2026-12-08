// 1. دالة تغيير النص في المثال التطبيقي (DOM Manipulation)
function changeDemoText() {
    const msg = document.getElementById("demoMessage");
    msg.innerHTML = "تم تفعيل JavaScript بنجاح.. الصفحة الآن تفاعلية!";
    msg.style.color = "#27ae60";
}

// 2. دالة التحقق من البريد الإلكتروني (Form Validation)
function validateEmail() {
    const email = document.getElementById("emailInput").value;
    const feedback = document.getElementById("emailFeedback");

    if (email === "") {
        feedback.innerHTML = "⚠️ يرجى إدخال البريد الإلكتروني أولاً.";
        feedback.style.color = "#e67e22";
    } else if (!email.includes("@")) {
        feedback.innerHTML = "❌ خطأ: نسيتِ كتابة رمز '@' في البريد الإلكتروني!";
        feedback.style.color = "#e74c3c";
    } else {
        feedback.innerHTML = "✅ البريد الإلكتروني صحيح وجاهز للإرسال!";
        feedback.style.color = "#27ae60";
    }
}

// 3. دالة تبديل الوضع الليلي والنهاري
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
