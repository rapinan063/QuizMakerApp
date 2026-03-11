# QuizMaker Mobile App

แอป QuizMaker เป็นแอป React Native ที่ใช้ Supabase เป็นฐานข้อมูลออนไลน์ ผู้ใช้สามารถเพิ่ม แก้ไข ลบ และเล่นคำถามร่วมกันได้หลายเครื่อง (Shared Cloud Database)

---

# เทคโนโลยีที่ใช้

* React Native CLI
* React Navigation
* Supabase (Cloud Database)
* Context API State Management

---

# 1) ติดตั้งโปรแกรมที่จำเป็น

## Node.js

ติดตั้งเวอร์ชัน LTS
[https://nodejs.org](https://nodejs.org)

ตรวจสอบ

```
node -v
npm -v
```

## Java JDK 17

[https://adoptium.net](https://adoptium.net)

ตรวจสอบ

```
java -version
```

## Android Studio

ติดตั้งพร้อม Android SDK + Emulator

---

# 2) Clone โปรเจกต์

```
git clone <repo-url>
cd QuizMakerApp
```

ติดตั้ง dependency

```
npm install
```

---

# 3) ตั้งค่า Supabase

สร้างโปรเจกต์ที่ [https://supabase.com](https://supabase.com)

## สร้าง Table

ไปที่ SQL Editor แล้วรัน

```
create table questions (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  created_at timestamp default now()
);
```

## ปิด RLS

Table Editor → questions → Disable RLS

## แก้ค่าในไฟล์

`/lib/supabase.js`

```
const supabaseUrl = 'YOUR_URL';
const supabaseKey = 'YOUR_ANON_PUBLIC_KEY';
```

---

# 4) รันแอป (Development)

เปิด emulator หรือเสียบมือถือ

```
npx react-native run-android
```

หาก Metro ไม่รัน

```
npx react-native start
```

---

# 5) โครงสร้างการทำงาน

* ทุกเครื่องใช้ฐานข้อมูลเดียวกัน
* เพิ่มคำถาม = ทุกคนเห็น
* เริ่มเกมใหม่ = โหลดคำถามล่าสุด
* ไม่ใช่ realtime ระหว่างเล่น

---

# 6) Build APK สำหรับแจกเพื่อน

ไปโฟลเดอร์ android

```
cd android
```

Windows

```
gradlew.bat assembleRelease
```

Mac/Linux

```
./gradlew assembleRelease
```

รอจน BUILD SUCCESSFUL

ไฟล์จะอยู่ที่

```
android/app/build/outputs/apk/release/app-release.apk
```

---

# 7) วิธีติดตั้งให้เพื่อน

ส่งไฟล์ APK ผ่าน

* LINE
* Google Drive
* Discord

เพื่อนต้องเปิด
Settings → Allow Install Unknown Apps

แล้วกดติดตั้ง

ทุกคนจะใช้ฐานข้อมูลเดียวกันทันที

---

# 8) ปัญหาที่พบบ่อย

## เปิดแอปแล้วไม่มีคำถาม

ยังไม่ได้ปิด RLS ใน Supabase

## Build ไม่ผ่าน

ลองลบ cache

```
cd android
./gradlew clean
```

## Emulator มองไม่เห็นมือถือ

เปิด USB Debugging

---

# 9) พฤติกรรมของระบบ

| การกระทำ     | ผลลัพธ์           |
| ------------ | ----------------- |
| เพิ่มคำถาม   | ทุกเครื่องเห็น    |
| ลบคำถาม      | ทุกเครื่องหาย     |
| เล่นอยู่     | ไม่เปลี่ยนกลางเกม |
| เริ่มเกมใหม่ | โหลดล่าสุด        |

---

# ผู้พัฒนา

ใช้เพื่อการศึกษา Mobile + Cloud Database
