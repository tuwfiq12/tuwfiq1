// script.js - التحكم في التسلسل والنمو والانتشار مع ضمان تحميل الصفحة

document.addEventListener('DOMContentLoaded', function() {

    // بيانات الوردات الأربعة:
    const roseData = [
        { delay: 0, x_end: '15%', rotation: -15, color: '#FF0000' },  // الوردة 1: أحمر
        { delay: 1800, x_end: '38%', rotation: 5, color: '#008000' },   // الوردة 2: أخضر
        { delay: 3600, x_end: '62%', rotation: -5, color: '#FFFF00' }, // الوردة 3: أصفر
        { delay: 5400, x_end: '85%', rotation: 15, color: '#0000FF' }   // الوردة 4: أزرق
    ];

    const container = document.getElementById('garden-container');

    if (!container) {
        console.error("العنصر الحاوي 'garden-container' غير موجود.");
        return; 
    }

    roseData.forEach(data => {
        const rose = document.createElement('div');
        rose.className = 'rose';
        
        // تمرير المتغيرات إلى CSS (الموقع النهائي والالتفاف واللون)
        rose.style.setProperty('--x-offset', data.x_end);
        rose.style.setProperty('--rotation', `${data.rotation}deg`);
        // *تغيير جديد: تمرير لون البتلات إلى CSS*
        rose.style.setProperty('--petal-color', data.color);

        rose.innerHTML = `
            <div class="stem" style="
                /* أنميشن نمو الساق الطويل (2.5 ثانية للنمو) */
                animation: growStem 2.5s cubic-bezier(0.4, 0.0, 0.2, 1) ${data.delay / 1000}s forwards;
            "></div>
            <div class="petals" style="
                /* تفتح الوردة يبدأ بعد نمو الساق */
                animation: bloom 1.5s ease-out ${data.delay / 1000 + 2.3}s forwards;
            ">
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
            </div>
        `;
        
        // أنميشن الانتقال والالتفاف (يستخدم @keyframes spreadRose)
        // *تغيير جديد: استخدام متغير اللون لظل الوميض (box-shadow) ليتطابق مع لون الوردة*
        const shadowColor = data.color === '#FFFF00' ? 'rgba(255, 255, 0, 0.9)' : 
                            data.color === '#008000' ? 'rgba(0, 128, 0, 0.8)' : 
                            data.color === '#0000FF' ? 'rgba(0, 0, 255, 0.8)' : 
                            'rgba(255, 0, 0, 0.8)';
        rose.style.setProperty('--shadow-color', shadowColor);
        
        rose.style.animation = `
            spreadRose 3.5s ease-in-out ${data.delay / 1000 + 2.8}s forwards,
            petalFlicker 0.1s infinite alternate ${data.delay / 1000 + 4.3}s forwards
        `;
        
        container.appendChild(rose);
    });

    // إضافة Keyframes لنمو الساق والتفتح وتأثير الوميض الخفيف
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes growStem {
            0% { transform: scaleY(0); }
            100% { transform: scaleY(1); }
        }
        @keyframes bloom {
            0% { transform: scale(0) rotate(0deg); opacity: 0; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        /* تأثير وميض خفيف بعد التفتح الكامل لإضافة واقعية (يستخدم الآن متغير --shadow-color) */
        @keyframes petalFlicker {
            from { box-shadow: 0 0 0.8vw var(--shadow-color); }
            to { box-shadow: 0 0 1.2vw var(--shadow-color); }
        }
    `;
    document.head.appendChild(style);
});