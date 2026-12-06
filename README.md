# وردي اليومي

خطة القراءة والحفظ والمراجعة لحد سورة البقرة (٥ ديسمبر ٢٠٢٦ – ٣١ مارس ٢٠٢٧).
موقع ثابت من غير بناء (HTML واحد + أيقونات + Service Worker للعمل من غير نت).

## الرفع على Vercel من الماك

```bash
cd ~/Downloads/wird-app
npx vercel --prod
```

أول مرة هيطلب منك تسجّل دخول في المتصفح، وبعدين يسألك كام سؤال: دوس Enter على الاختيارات الافتراضية.
في الآخر هيطبعلك الرابط (زي https://wird-app.vercel.app).

## على الآيفون

افتح الرابط في Safari ← زرار المشاركة ← «إضافة إلى الشاشة الرئيسية».

العلامات بتتحفظ على الجهاز بس. خد نسخة احتياطية من «كل الأيام» ← «نسخة احتياطية».

## الرفع على GitHub

```bash
cd ~/Downloads/wird-app
git init -b main
git add .
git commit -m "وردي اليومي"
gh repo create wird-app --private --source=. --push
```

وبعدين من Vercel: Add New → Project → Import الريبو wird-app → Deploy.
أي تعديل تعمله push بعد كده، Vercel هيرفعه لوحده.
