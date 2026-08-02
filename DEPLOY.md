# راهنمای انتشار نسخه جدید (گیت‌هاب + ورسل)

این فایل قدم‌به‌قدم توضیح می‌دهد چطور نسخه پروژه را بالا ببری، کامیت بزنی،
روی گیت‌هاب پوش کنی و سایتی که همین الان روی Vercel در حال اجراست را آپدیت کنی.

- ریپازیتوری: `https://github.com/ItsDarknessCode/parham-project`
- برنچ اصلی: `main`

---

## ⚠️ مهم — یک بار برای همیشه: تنظیمات Vercel را عوض کن

پروژه از **Vite** به **Next.js** مهاجرت کرده. اگر این کار را نکنی، اولین دیپلوی
**خطا می‌دهد** چون Vercel هنوز دنبال پوشه `dist` می‌گردد که دیگر ساخته نمی‌شود.

۱. برو به [vercel.com](https://vercel.com) → پروژه‌ات → تب **Settings**
۲. بخش **Build & Development Settings**:

| فیلد | مقدار درست |
| --- | --- |
| Framework Preset | **Next.js** |
| Build Command | خالی بگذار (Override را خاموش کن) |
| Output Directory | خالی بگذار (Override را خاموش کن) |
| Install Command | خالی بگذار |

۳. بخش **Environment Variables** یک متغیر اضافه کن:

| Name | Value | Environments |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://parham-project.vercel.app` | Production, Preview, Development |

> اگر دامنه‌ات چیز دیگری است، همان را بگذار. این آدرس در تگ‌های SEO، عکس
> اشتراک‌گذاری (OG image) و کد QR استفاده می‌شود.

۴. **Save** بزن.

---

## مرحله ۱ — ببین چه چیزی تغییر کرده

```bash
git status
```

فهرست فایل‌های تغییرکرده را نشان می‌دهد. برای دیدن جزئیات تغییرات:

```bash
git diff
```

---

## مرحله ۲ — نسخه را بالا ببر

پروژه از **Semantic Versioning** استفاده می‌کند: `MAJOR.MINOR.PATCH`

| نوع | چه زمانی | دستور | مثال |
| --- | --- | --- | --- |
| **patch** | رفع باگ، تغییر کوچک | `npm version patch` | `2.0.0` → `2.0.1` |
| **minor** | فیچر جدید بدون شکستن چیزی | `npm version minor` | `2.0.0` → `2.1.0` |
| **major** | تغییر بزرگ / breaking | `npm version major` | `2.0.0` → `3.0.0` |

مثلاً برای یک فیچر جدید:

```bash
npm version minor
```

این دستور سه کار را **خودکار** انجام می‌دهد:

1. عدد `version` را داخل `package.json` عوض می‌کند
2. یک کامیت با پیام `v2.1.0` می‌سازد
3. یک تگ گیت به اسم `v2.1.0` می‌زند

> نکته: `npm version` فقط وقتی کار می‌کند که working tree تمیز باشد. پس اول
> تغییراتت را کامیت کن (مرحله ۳)، بعد نسخه را بزن. یا اگر می‌خواهی همه با هم
> در یک کامیت باشد، از مرحله ۳ شروع کن و در آخر `npm version` را بزن.

---

## مرحله ۳ — کامیت بزن

اول فایل‌ها را به staging اضافه کن:

```bash
git add .
```

بعد کامیت با یک پیام معنادار:

```bash
git commit -m "feat: add QR code and save-contact actions"
```

### قالب پیام کامیت (Conventional Commits)

| پیشوند | کاربرد |
| --- | --- |
| `feat:` | فیچر جدید |
| `fix:` | رفع باگ |
| `style:` | تغییر ظاهری/CSS بدون تغییر منطق |
| `refactor:` | بازنویسی کد بدون تغییر رفتار |
| `perf:` | بهبود سرعت |
| `docs:` | مستندات |
| `chore:` | کارهای جانبی (آپدیت پکیج و…) |

مثال‌های خوب:

```bash
git commit -m "fix: prevent contact value truncation on 320px screens"
git commit -m "style: deepen navy background for better contrast"
git commit -m "perf: lazy-load marquee logos"
```

---

## مرحله ۴ — پوش کن روی گیت‌هاب

```bash
git push origin main
```

اگر با `npm version` تگ ساخته‌ای، تگ‌ها را هم بفرست:

```bash
git push origin main --tags
```

یا هر دو با هم:

```bash
git push origin main --follow-tags
```

---

## مرحله ۵ — Vercel خودش دیپلوی می‌کند

به محض اینکه پوش کردی، Vercel به‌صورت **خودکار** build را شروع می‌کند.
لازم نیست کاری بکنی.

برای دیدن وضعیت:

1. برو به [vercel.com](https://vercel.com) → پروژه‌ات → تب **Deployments**
2. آخرین دیپلوی بالای لیست است
3. روی آن کلیک کن تا لاگ build را ببینی

| وضعیت | معنی |
| --- | --- |
| 🟡 Building | در حال ساخت |
| 🟢 Ready | آماده و روی دامنه اصلی نشست |
| 🔴 Error | build خطا خورده — لاگ را بخوان |

⏱ معمولاً ۱ تا ۳ دقیقه طول می‌کشد.

---

## قبل از پوش، حتماً لوکال تست کن

این سه دستور را بزن. اگر هر سه سبز بودند، Vercel هم موفق می‌شود:

```bash
npm run typecheck    # خطای TypeScript
npm run lint         # خطای ESLint
npm run build        # همان چیزی که Vercel اجرا می‌کند
```

برای اینکه دقیقاً نسخه production را لوکال ببینی:

```bash
npm run build
npm start            # http://localhost:3000
```

---

## دستور کامل (خلاصه)

```bash
# ۱. تست
npm run typecheck && npm run lint && npm run build

# ۲. کامیت
git add .
git commit -m "feat: توضیح تغییرات"

# ۳. نسخه
npm version minor

# ۴. پوش
git push origin main --follow-tags
```

تمام. حدود دو دقیقه بعد سایت آپدیت شده است.

---

## اگر مشکلی پیش آمد

### build روی Vercel خطا می‌دهد ولی لوکال درست است

معمولاً یعنی یک پکیج در `devDependencies` است ولی build به آن نیاز دارد،
یا `NEXT_PUBLIC_SITE_URL` ست نشده. لاگ Vercel خط دقیق خطا را نشان می‌دهد.

### برگشت به نسخه قبلی (Rollback)

راه سریع و بدون کامیت جدید:

1. Vercel → **Deployments**
2. روی دیپلوی سالم قبلی کلیک کن
3. منوی «...» → **Promote to Production**

سایت بلافاصله به آن نسخه برمی‌گردد.

### برگرداندن یک کامیت در گیت

```bash
git revert <commit-hash>
git push origin main
```

`git revert` یک کامیت جدید می‌سازد که تغییرات را خنثی می‌کند — امن است چون
تاریخچه را پاک نمی‌کند.

### دیدن تاریخچه

```bash
git log --oneline -10        # ۱۰ کامیت آخر
git tag                      # لیست همه نسخه‌ها
```

---

## نکته: قبل از تغییرات بزرگ، برنچ بساز

```bash
git checkout -b feature/new-section     # برنچ جدید
# ... کد بزن، کامیت کن ...
git push origin feature/new-section
```

Vercel برای هر برنچ یک **Preview URL** جدا می‌سازد، پس می‌توانی قبل از رفتن
روی production تستش کنی. بعد در گیت‌هاب Pull Request بزن و merge کن.
