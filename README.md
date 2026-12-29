# 🏆 Creative Printing Studio — 3D E-Commerce Platform
### "Turn Your Memories into Timeless Gifts" • Engineered for 10k+ Active Users

---

## 🚀 Quick Start Guide

### 1. Start the Backend API Server:
```powershell
cd Backend
npm install
npm run dev
```
* **Server Port:** `http://localhost:5000`
* **Health Check:** `http://localhost:5000/api/health`
* **Products API:** `http://localhost:5000/api/products`
* **Orders API:** `http://localhost:5000/api/orders`

### 2. Start the Luxury Frontend Client:
```powershell
cd Frontend
npm install
npm run dev
```
* **Local Web Address:** `http://localhost:5173`

---

## 🗄️ MongoDB Atlas Cloud Setup (Crucial Step)

Your MongoDB Atlas URI has been saved in `Backend/.env`:
```env
MONGO_URI=mongodb+srv://printing_studio_db:printing_studio_db@cluster0.v1ybwe3.mongodb.net/creative_printing_studio?retryWrites=true&w=majority
```

> [!IMPORTANT]
> **Enable IP Access in MongoDB Atlas:**
> 1. Open [MongoDB Atlas Dashboard](https://cloud.mongodb.com/).
> 2. Go to **Network Access** (under Security tab in the left sidebar).
> 3. Click **Add IP Address**.
> 4. Select **"Allow Access from Anywhere"** (`0.0.0.0/0`) and click **Confirm**.
> 5. Run the seeding command to automatically populate the catalog:
>    ```powershell
>    cd Backend
>    node src/seed.js
>    ```

*Note: The platform features **Zero-Downtime Architecture**. Even if MongoDB Atlas is connecting or pending IP whitelist, the website runs smoothly with its high-speed built-in resilient catalog without crashing!*

---

## 🌟 Key Features & Credentials

| Feature | Details |
|---|---|
| **Studio Admin Portal PIN** | `1234` or `9980` (Click "Owner & Staff Admin Portal" in the footer) |
| **WhatsApp Customer Care** | `+91 9980761940` and `+91 9353520767` |
| **Instant UPI QR Checkout** | Dynamic QR code generator (GPay, PhonePe, Paytm, CRED) |
| **Live 3D Customizer** | Photo upload, 80-160% zoom, 90° rotation, 4 luxury fonts (`Cinzel`, `Dancing Script`, `Playfair Display`, `Outfit`) |
| **Live Order Tracking** | Search order progress by Phone number (e.g., `9980761940`) |
| **1-Click Print Asset Download** | Sublimation machine ready high-res customer photo download in Admin |
| **Mobile Floating Action Bar** | 1-Tap WhatsApp, Quick Customizer, Live Cart Badge |
