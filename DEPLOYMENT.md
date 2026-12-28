# 🚀 دليل نشر موقع iptvltd على CyberPanel (OpenLiteSpeed)
# CyberPanel & OpenLiteSpeed Deployment Guide

هذا الدليل يشرح خطوة بخطوة كيفية رفع ونشر تطبيق **Next.js 15+ App Router** على سيرفر **CyberPanel** مع ضبط إعدادات الـ **vHost Conf** لسيرفر **OpenLiteSpeed (OLS)** ليعمل التطبيق بكامل طاقته مع شهادة SSL مجانية، وإعادة توجيه Reverse Proxy، ودعم WebSockets.

---

## 📋 المتطلبات الأساسية (Prerequisites)
1. سيرفر VPS عليه **CyberPanel** مثبت ومفعّل.
2. نطاق (Domain) مرتبط بالـ IP الخاص بالسيرفر عبر سجلات A Record (مثل `yourdomain.com` و `www.yourdomain.com`).
3. وصول عبر **SSH** إلى السيرفر كمستخدم `root` أو مستخدم بصلاحيات `sudo`.

---

## 🛠️ الخطوة 1: تثبيت Node.js و PM2 على السيرفر
إذا لم تكن قد قمت بتثبيت Node.js v20+ على السيرفر، اتصل بالسيرفر عبر SSH ونفّذ:

```bash
# تحديث الحزم
sudo apt update && sudo apt upgrade -y

# تثبيت Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# التأكد من الإصدار
node -v   # يجب أن يكون v20.x أو أحدث
npm -v

# تثبيت مدير العمليات PM2 عالمياً
sudo npm install -g pm2
```

---

## 🌐 الخطوة 2: إنشاء الموقع على CyberPanel
1. ادخل إلى لوحة تحكم **CyberPanel** (`https://YOUR_SERVER_IP:8090`).
2. من القائمة الجانبية: **Websites** ⬅️ **Create Website**.
3. اختر:
   - **Package:** Default
   - **Owner:** admin
   - **Domain Name:** `yourdomain.com` (النطاق الخاص بك)
   - **Email:** بريدك الإلكتروني
   - **PHP:** أي إصدار (لن يؤثر لأننا سنستخدم Node.js)
   - حدد على: **SSL** و **open_basedir**.
4. اضغط **Create Website**.

---

## 📁 الخطوة 3: رفع ملفات المشروع وبناء التطبيق
مسار موقعك على السيرفر سيكون دائماً:
```bash
/home/yourdomain.com/public_html
```

### الخيار (أ) - عبر Git (الموصى به):
```bash
# الدخول إلى مجلد الموقع
cd /home/yourdomain.com/public_html

# تفريغ المجلد من ملف index.html الافتراضي
rm -rf * .htaccess

# استنساخ المستودع (أو نسخ ملفاتك)
git clone <YOUR_GIT_REPO_URL> .
```

### الخيار (ب) - عبر File Manager أو SFTP:
ارفع ملفات المشروع كاملة إلى `/home/yourdomain.com/public_html` (لا ترفع مجلد `node_modules` أو `.next` القديم من جهازك).

### إنشاء ملف البيئة `.env`:
```bash
cd /home/yourdomain.com/public_html
nano .env
```
أضف المتغيرات الأساسية:
```env
NODE_ENV=production
PORT=3007
APP_URL=https://www.iptvltd.com
NEXT_PUBLIC_APP_URL=https://www.iptvltd.com
FOOTBALL_DATA_API_KEY=your_key_here
TMDB_API_KEY=your_key_here
```
*(احفظ الملف عبر `Ctrl + O` ثم اضغط `Enter` ثم اخرج عبر `Ctrl + X`)*.

### تثبيت الحزم وبناء المشروع:
```bash
cd /home/yourdomain.com/public_html

# تثبيت الحزم (بما فيها devDependencies لإتمام الـ build)
npm install

# بناء مشروع Next.js للإنتاج
npm run build
```

---

## ⚡ الخطوة 4: تشغيل التطبيق في الخلفية بواسطة PM2
يحتوي المشروع على ملف جاهز `ecosystem.config.cjs` (مضبوط على المنفذ `3007`). قم بتشغيل التطبيق:

```bash
cd /home/yourdomain.com/public_html

# بدء التطبيق
pm2 start ecosystem.config.cjs

# حفظ حالة PM2 ليعمل تلقائياً عند إعادة تشغيل السيرفر
pm2 save
pm2 startup
```

*للتحقق من أن التطبيق يعمل:*
```bash
pm2 status
curl -I http://127.0.0.1:3007
```
(يجب أن يعيد لك `HTTP/1.1 200 OK`).

---

## ⚙️ الخطوة 5: ضبط إعدادات الـ vHost Conf في CyberPanel (OpenLiteSpeed)
هذه هي **أهم خطوة** لربط زوار النطاق بالتطبيق الذي يعمل على المنفذ `3007`.

1. في لوحة **CyberPanel**:
   - اذهب إلى **Websites** ⬅️ **List Websites**.
   - ابحث عن موقعك `yourdomain.com` واضغط على **Manage**.
   - انزل لأسفل إلى قسم **Configurations** واضغط على **vHost Conf**.

2. ستفتح لك نافذة تحتوي على إعدادات OpenLiteSpeed الخاصة بنطاقك.
   - انزل إلى **نهاية الملف** وأضف الكود التالي:

```apache
# ====================================================================
# iptvltd - NEXT.JS REVERSE PROXY CONFIGURATION FOR OPENLITESPEED
# تنبيه مهم: إذا كان يوجد في الملف بالفعل بلوك context / قديم،
# قم باستبداله بهذا الكود كاملاً (لا تترك اثنين context / في نفس الملف).
# ====================================================================

extprocessor iptvltd {
  type                    proxy
  address                 127.0.0.1:3007
  maxConns                100
  pcKeepAliveTimeout      60
  initTimeout             60
  retryTimeout            0
  respBuffer              0
}

context / {
  type                    proxy
  handler                 iptvltd
  addDefaultCharset       off
}
```

3. احذف أي كود فيه `websocket / { ... }` لأنه غير صالح في هذا المكان ويسبب خطأ Syntax يمنع تطبيق التعديل.
4. اضغط على زر **Save** لحفظ الملف.
5. أعد تشغيل خادم OpenLiteSpeed وتأكد من سلامة التكوين عبر SSH:
   ```bash
   /usr/local/lsws/bin/lswsctrl test
   systemctl restart lsws
   ```

---

## 🔒 الخطوة 6: تفعيل شهادة الأمان المجانية (SSL - HTTPS)
1. في لوحة **CyberPanel**:
   - القائمة الجانبية: **SSL** ⬅️ **Manage SSL**.
   - اختر موقعك `yourdomain.com`.
   - اضغط **Issue SSL**.
2. سيقوم CyberPanel بإنشاء شهادة Let's Encrypt SSL وتجديدها تلقائياً.

---

## 🔄 كيفية تحديث الموقع مستقبلاً (Future Updates)
عند إجراء أي تعديل وتحديث في الكود:
```bash
cd /home/yourdomain.com/public_html
git pull origin main
npm install
npm run build
pm2 reload iptvltd
```

---

## 💡 أوامر PM2 المفيدة للصيانة والمراقبة:
* **مراقبة السجلات الحية:** `pm2 logs iptvltd`
* **إعادة تشغيل التطبيق:** `pm2 restart iptvltd`
* **معرفة استهلاك الرام والمعالج:** `pm2 monit`
* **إيقاف التطبيق مؤقتاً:** `pm2 stop iptvltd`



cd /home/iptvltd.com/public_html
cd /home/iptvltd.com/public_html
npm ci
npm run build

extprocessor iptvltd {
  type                    proxy
  address                 127.0.0.1:3007
  maxConns                100
  pcKeepAliveTimeout      60
  initTimeout             60
  retryTimeout            0
  respBuffer              0
}

context / {
  type                    proxy
  handler                 iptvltd
  addDefaultCharset       off
}

pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
pm2 status
curl -I http://127.0.0.1:3007

