# EUZIO

เว็บรับงานฟรีแลนซ์พัฒนาซอฟต์แวร์ สองภาษา (ไทย / English) ด้วย React + Vite

## เริ่มใช้งาน

```bash
npm install
npm run dev      # http://localhost:5173/UEZIO/
npm run build    # ได้ไฟล์ใน dist/
```

## โครงสร้าง

- `src/i18n.js` ข้อความทั้งหมดของทั้งสองภาษา และช่องทางติดต่อ (`CONTACT`)
- `src/App.jsx` หน้าเว็บทุกส่วน และปุ่มสลับภาษา
- `src/components/Pipeline.jsx` ภาพเส้นทางงานในส่วนหัว
- `src/components/Brief.jsx` ฟอร์มสร้างบรีฟ (คัดลอก / เปิดอีเมล)
- `src/styles.css` สไตล์ทั้งหมด

ภาษาเริ่มต้นเลือกจาก `?lang=th|en` ในลิงก์ ถ้าไม่มีจะใช้ค่าที่เคยเลือกไว้ หรือภาษาของเบราว์เซอร์

เพิ่มภาษาใหม่: เพิ่ม key ใน `T` และ `LANGS` ใน `src/i18n.js` โดยใช้โครงเดียวกับ `th`

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) จะ build และ deploy ขึ้น GitHub Pages ทุกครั้งที่ push เข้า `main`

ตั้งค่าครั้งแรก: Settings → Pages → Source เลือก **GitHub Actions**

ถ้าใช้โดเมนของตัวเอง ให้เปลี่ยน `BASE_PATH` ใน workflow เป็น `/`

## ก่อนเปิดใช้จริง

เปลี่ยนอีเมล `hello@euzio.dev` และ LINE `@euzio` ใน `CONTACT` (`src/i18n.js`) เป็นช่องทางจริง และตรวจราคาและเงื่อนไขในทั้งสองภาษา
