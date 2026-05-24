const welcomeScreen = document.getElementById('welcomeScreen');
const startBtn = document.getElementById('startBtn');
const mainCard = document.getElementById('mainCard');

const range = document.getElementById('loveRange');
const percentNum = document.getElementById('percent-num');
const currentImg = document.getElementById('current-img');
const currentText = document.getElementById('current-text');
const memeWrapper = document.getElementById('meme-wrapper');

let lastValue = 0;
let lastStation = 0;

// تشغيل حدث الانتقال عند الضغط على زرار البداية
startBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('fade-out'); // عمل تأثير اختفاء للشاشة الافتتاحية
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none'; // مسح الشاشة الأولى من الصفحة
        mainCard.style.display = 'block'; // إظهار كارت العداد
        
        // إعطاء تكة صغيرة لتشغيل أنيميشن الظهور بنعومة
        setTimeout(() => {
            mainCard.classList.remove('hidden-card');
        }, 50);
    }, 500); // 500ms متوافقة مع وقت الـ Transition في الـ CSS
});

// مصفوفات المحطات المعتمدة (10% زيادة ونقصان) كما هي
const upMemes = {
    0: { img: "https://i.ibb.co/pjpzhh2G/images-6.jpg", text: "العينة فارغة.. جاري تشغيل أجهزة الفحص والتدقيق العاطفي 🔬" },
    10: { img: "https://i.ibb.co/xKkS86x8/0d39230688dc29337a5df6f4bfd5f594.jpg", text: " بس كدة 🙂 لا كتر خيرك 🥲🥲💔" },
    20: { img: "https://i.ibb.co/Xfw4mktg/images-11.jpg", text: "شكل الادب مش نافع معاك 🙄🔪" },
    30: { img: "https://i.ibb.co/xtP4rZsb/images-12.jpg", text: "لا مش هنقعد لبكرة احنا ترا ال١٠ ثواني خلصوا من امبارح 🙂🫪" },
    40: { img: "https://i.ibb.co/dJJ5Q0GW/images-13.jpg", text: "طب اغنيلك تاتة تاتة خطي العتبة ولا ايه🙂🙂🙂يا زلمة تحرك 😭!" },
    50: { img: "https://i.ibb.co/4wJztzRs/images-15.jpg", text: "ارقصلك علشان تتحرك يعني ولا ايه 🙂! " },
    60: { img: "https://i.ibb.co/B5N1DMjv/sdv001272022-CANAD.jpg", text: "ايوة كدة يا ودييييع اشتغل معايا🤭🥵 " },
    70: { img: "https://i.ibb.co/35WRBnBh/images-5.jpg", text: "خليك مكمل على هيك يا كيك 😚🌚" },
    80: { img: "https://i.ibb.co/1GsjkyRw/images-14.jpg", text: "ترا من حلاوتك تتاكل اكل انت🤭😋" },
    90: { img: "https://i.ibb.co/k2TGpsSn/images-9.jpg", text: "واحدة وحدة عليا قلبي مش حملك 🥺🫠💟" },
    100: { img: "https://i.ibb.co/RG6xvvqs/IMG-20260425-011604.jpg", text: "والله بحبك وموت فيكي كمان ي روحي 💍🥺👑" }
};

const backMemes = {
    90: { img: "https://i.ibb.co/Z6VXqRhF/images-8.jpg", text: "لحظة يا جماعة نفهم دي واخدة الؤشر ورايحة على فين دي 🙄🫪" },
    80: { img: "https://i.ibb.co/v4JnQ11j/db7cca3dae45a8f1d198b73b85ce8ca4.jpg", text: "ترا هيك قلة ادب 🫠👀" },
    70: { img: "https://i.ibb.co/G3nR5R44/images-7.jpg", text: "طب فيه ايه طيب ليه بترجع تاني 🥲💔" },
    60: { img: "https://i.ibb.co/7NTZQbnJ/EAl3-Nc-CXUAIk-Dn-L.jpg", text: "شووو بييك يا زلمة !!!!" },
    50: { img: "https://i.ibb.co/svH0pDjw/4d93d2d31ab142f9218f29f69f6e8bf8.jpg", text: "ارجع تاني وبطل قلة ادب 🔪🙄" },
    40: { img: "https://i.ibb.co/jPrGW3Sp/images-4.jpg", text: "يا جماااعة احنا ف خطر ده قاعد بيرجع تاني 😵🚨🚨" },
    30: { img: "https://i.ibb.co/ZpXTgbnk/EK9-UJZa-Wk-AEk-B3a.jpg", text: "هتروح فين تاني طيب 😭😭" },
    20: { img: "https://i.ibb.co/SDHnZbx0/images-16.jpg", text: "بالله عليك كفاااية 🥺🥲" },
    10: { img: "https://i.ibb.co/XxDmJm3s/images-17.jpg", text: "ترا حركة كمان ورح انزل بالشبشب 🤬🔪" },
    0:  { img: "https://i.ibb.co/ycqDnCmp/34412a4121a950eb920256a461691496.jpg", text: "صفر %؟ لا شكرا لحد كدة اقفل التليفون وروح نام 🙄🤝" }
};

function updateMemeSystem(value) {
    const station = Math.round(value / 10) * 10;
    let targetMeme = null;

    if (value < lastValue) {
        targetMeme = backMemes[station];
    } else {
        targetMeme = upMemes[station];
    }

    if (targetMeme && station !== lastStation) {
        currentImg.src = targetMeme.img;
        currentText.textContent = targetMeme.text;

        memeWrapper.classList.remove('trigger-animation');
        void memeWrapper.offsetWidth; 
        memeWrapper.classList.add('trigger-animation');
        
        lastStation = station;
    }

    if (value === 100) {
        mainCard.classList.add('celebrate');
    } else {
        mainCard.classList.remove('celebrate');
    }

    lastValue = value;
}

range.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    percentNum.textContent = val + '%';
    updateMemeSystem(val);
});