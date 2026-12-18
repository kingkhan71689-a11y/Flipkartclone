import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import QRCode from 'qrcode';
import JSZip from 'jszip';

const app = express();
app.use(express.json({ limit: '15mb' }));

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

function sha256(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex');
}

interface AddressRecord {
  id: string;
  name: string;
  mobile: string;
  pincode: string;
  locality: string;
  addressLine: string;
  city: string;
  state: string;
  type: 'HOME' | 'WORK';
  isDefault: boolean;
}

interface UserRecord {
  id: string;
  name: string;
  email: string;
  mobile: string;
  passwordHash: string;
  role: 'customer';
  status: 'Active' | 'Suspended';
  createdAt: string;
  addresses: AddressRecord[];
}

interface DatabaseSchema {
  adminConfig: {
    // Only cryptographic SHA-256 digest is stored; never plaintext
    passwordHash: string;
    requirePasswordChange: boolean;
    updatedAt: string;
  };
  users: UserRecord[];
  sessions: Record<string, { userId: string; role: 'customer' | 'admin'; expiresAt: number }>;
  storeData: {
    products?: unknown[];
    customProducts?: unknown[];
    orders?: unknown[];
    coupons?: unknown[];
    banners?: unknown[];
    celebrityCampaigns?: unknown[];
    swappableBanners?: Record<string, string>;
    reviews?: Record<string, unknown[]>;
    qa?: Record<string, unknown[]>;
    settings?: Record<string, unknown>;
    priceMigrated90?: boolean;
  };
}

const INITIAL_ADMIN_HASH = '2c5468c380cabdf9796722f99e945d6f78857beeb7e56479c237240f351de49e';

function loadDb(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initialDb: DatabaseSchema = {
      adminConfig: {
        passwordHash: INITIAL_ADMIN_HASH,
        requirePasswordChange: false,
        updatedAt: new Date().toISOString(),
      },
      users: [
        {
          id: 'cust-101',
          name: 'Priya Sharma',
          email: 'priya.sharma@example.com',
          mobile: '9876543210',
          passwordHash: sha256('Flipkart@123'),
          role: 'customer',
          status: 'Active',
          createdAt: '2026-10-15T10:30:00.000Z',
          addresses: [
            {
              id: 'addr-1',
              name: 'Priya Sharma',
              mobile: '9876543210',
              pincode: '560034',
              locality: 'Koramangala 4th Block',
              addressLine: 'Flat 402, Sunshine Residency, 80 Feet Road',
              city: 'Bengaluru',
              state: 'Karnataka',
              type: 'HOME',
              isDefault: true,
            },
          ],
        },
        {
          id: 'cust-102',
          name: 'Rahul Verma',
          email: 'rahul.verma@example.com',
          mobile: '9811223344',
          passwordHash: sha256('Customer@123'),
          role: 'customer',
          status: 'Active',
          createdAt: '2026-10-20T14:15:00.000Z',
          addresses: [
            {
              id: 'addr-2',
              name: 'Rahul Verma',
              mobile: '9811223344',
              pincode: '400001',
              locality: 'Fort Area',
              addressLine: '12B, Heritage Chambers, M.G. Road',
              city: 'Mumbai',
              state: 'Maharashtra',
              type: 'WORK',
              isDefault: true,
            },
          ],
        },
      ],
      sessions: {},
      storeData: {},
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
    return initialDb;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    if (!parsed.adminConfig) {
      parsed.adminConfig = {
        passwordHash: INITIAL_ADMIN_HASH,
        requirePasswordChange: false,
        updatedAt: new Date().toISOString(),
      };
    } else {
      parsed.adminConfig.requirePasswordChange = false;
    }
    if (!parsed.users) parsed.users = [];
    if (!parsed.sessions) parsed.sessions = {};
    if (!parsed.storeData) parsed.storeData = {};
    return parsed;
  } catch {
    return {
      adminConfig: {
        passwordHash: INITIAL_ADMIN_HASH,
        requirePasswordChange: false,
        updatedAt: new Date().toISOString(),
      },
      users: [],
      sessions: {},
      storeData: {},
    };
  }
}

function saveDb(db: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

// Rate limiter for admin and customer login attempts
const loginAttempts: Record<string, { count: number; resetAt: number }> = {};

function checkRateLimit(key: string, maxAttempts = 5, windowMs = 60000): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = loginAttempts[key];
  if (!entry || now > entry.resetAt) {
    loginAttempts[key] = { count: 1, resetAt: now + windowMs };
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= maxAttempts) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function resetRateLimit(key: string): void {
  delete loginAttempts[key];
}

function getBearerToken(req: express.Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim();
}

function requireAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction): void {
  const token = getBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Admin authentication token required.' });
    return;
  }
  const db = loadDb();
  const session = db.sessions[token];
  if (!session || session.role !== 'admin' || session.expiresAt < Date.now()) {
    res.status(403).json({ error: 'Forbidden: Invalid or expired administrator session.' });
    return;
  }
  next();
}

// ================= CUSTOMER AUTHENTICATION ROUTES =================

app.post('/api/auth/register', (req, res) => {
  const { name, email, mobile, password } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanMobile = String(mobile || '').trim();
  const rawPassword = String(password || '');

  if (!cleanName || cleanName.length < 2) {
    res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  const mobileRegex = /^[6-9]\d{9}$/;
  if (!mobileRegex.test(cleanMobile)) {
    res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number starting with 6-9.' });
    return;
  }
  if (rawPassword.length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    return;
  }

  const db = loadDb();
  const existingEmail = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (existingEmail) {
    res.status(409).json({ error: 'An account with this email address already exists. Please login instead.' });
    return;
  }
  const existingMobile = db.users.find((u) => u.mobile === cleanMobile);
  if (existingMobile) {
    res.status(409).json({ error: 'An account with this mobile number already exists. Please login instead.' });
    return;
  }

  const newUser: UserRecord = {
    id: 'cust-' + Date.now(),
    name: cleanName,
    email: cleanEmail,
    mobile: cleanMobile,
    passwordHash: sha256(rawPassword),
    role: 'customer',
    status: 'Active',
    createdAt: new Date().toISOString(),
    addresses: [
      {
        id: 'addr-' + Date.now(),
        name: cleanName,
        mobile: cleanMobile,
        pincode: '560034',
        locality: 'Koramangala 4th Block',
        addressLine: '101, Main Avenue Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        type: 'HOME',
        isDefault: true,
      },
    ],
  };

  db.users.push(newUser);
  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = {
    userId: newUser.id,
    role: 'customer',
    expiresAt: Date.now() + 7 * 24 * 3600 * 1000,
  };
  saveDb(db);

  res.status(201).json({
    token,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      mobile: newUser.mobile,
      role: newUser.role,
      status: newUser.status,
      addresses: newUser.addresses,
    },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { identifier, password } = req.body || {};
  const cleanId = String(identifier || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  const rateKey = `cust_${req.ip || 'local'}_${cleanId}`;
  const limit = checkRateLimit(rateKey, 8, 60000);
  if (!limit.allowed) {
    res.status(429).json({ error: `Too many login attempts. Please try again in ${limit.retryAfterSec} seconds.` });
    return;
  }

  if (!cleanId || !rawPassword) {
    res.status(400).json({ error: 'Please enter both your registered Email/Mobile and Password.' });
    return;
  }

  const db = loadDb();
  const user = db.users.find((u) => u.email.toLowerCase() === cleanId || u.mobile === cleanId);
  if (!user) {
    res.status(401).json({ error: 'No account found with that Email or Mobile number.' });
    return;
  }

  if (user.status === 'Suspended') {
    res.status(403).json({ error: 'Your customer account has been suspended by an administrator. Contact support.' });
    return;
  }

  const incomingHash = sha256(rawPassword);
  if (incomingHash !== user.passwordHash) {
    res.status(401).json({ error: 'Incorrect password. Please verify your password or use Forgot Password.' });
    return;
  }

  resetRateLimit(rateKey);
  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = {
    userId: user.id,
    role: 'customer',
    expiresAt: Date.now() + 7 * 24 * 3600 * 1000,
  };
  saveDb(db);

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
      status: user.status,
      addresses: user.addresses,
    },
  });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { email, mobile, newPassword } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanMobile = String(mobile || '').trim();
  const rawNewPass = String(newPassword || '');

  if (!cleanEmail || !cleanMobile || !rawNewPass) {
    res.status(400).json({ error: 'Please provide your registered Email, 10-digit Mobile number, and New Password.' });
    return;
  }
  if (rawNewPass.length < 6) {
    res.status(400).json({ error: 'New password must be at least 6 characters long.' });
    return;
  }

  const db = loadDb();
  const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail && u.mobile === cleanMobile);
  if (!user) {
    res.status(404).json({ error: 'Verification failed: No account matches both that Email and Mobile number.' });
    return;
  }

  user.passwordHash = sha256(rawNewPass);
  saveDb(db);

  res.json({ message: 'Password reset successful! You can now log in with your new password.' });
});

app.get('/api/auth/me', (req, res) => {
  const token = getBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }
  const db = loadDb();
  const session = db.sessions[token];
  if (!session || session.expiresAt < Date.now()) {
    res.status(401).json({ error: 'Session expired' });
    return;
  }
  if (session.role === 'admin') {
    res.json({
      role: 'admin',
      requirePasswordChange: db.adminConfig.requirePasswordChange,
    });
    return;
  }
  const user = db.users.find((u) => u.id === session.userId);
  if (!user || user.status === 'Suspended') {
    res.status(403).json({ error: 'Account unavailable' });
    return;
  }
  res.json({
    role: 'customer',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
      status: user.status,
      addresses: user.addresses,
    },
  });
});

app.put('/api/auth/profile', (req, res) => {
  const token = getBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const db = loadDb();
  const session = db.sessions[token];
  if (!session || session.role !== 'customer') {
    res.status(403).json({ error: 'Invalid customer session' });
    return;
  }
  const user = db.users.find((u) => u.id === session.userId);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const { name, mobile, addresses } = req.body || {};
  if (name && String(name).trim().length >= 2) {
    user.name = String(name).trim();
  }
  if (mobile && /^[6-9]\d{9}$/.test(String(mobile).trim())) {
    user.mobile = String(mobile).trim();
  }
  if (Array.isArray(addresses)) {
    user.addresses = addresses;
  }
  saveDb(db);

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
      status: user.status,
      addresses: user.addresses,
    },
  });
});

app.post('/api/auth/logout', (req, res) => {
  const token = getBearerToken(req);
  if (token) {
    const db = loadDb();
    delete db.sessions[token];
    saveDb(db);
  }
  res.json({ message: 'Logged out successfully' });
});

// ================= SECURE ADMINISTRATOR AUTH & RBAC ROUTES =================

app.post('/api/admin/login', (req, res) => {
  const rateKey = `admin_${req.ip || 'local'}`;
  const limit = checkRateLimit(rateKey, 5, 60000);
  if (!limit.allowed) {
    res.status(429).json({
      error: `Rate limit exceeded: Too many administrator login attempts. Try again in ${limit.retryAfterSec}s.`,
    });
    return;
  }

  const { password } = req.body || {};
  if (!password || typeof password !== 'string') {
    res.status(400).json({ error: 'Administrator password is required.' });
    return;
  }

  const db = loadDb();
  const candidateHash = sha256(password);
  if (candidateHash !== db.adminConfig.passwordHash) {
    res.status(401).json({ error: 'Invalid administrator credentials. Access denied.' });
    return;
  }

  resetRateLimit(rateKey);
  const token = crypto.randomBytes(28).toString('hex');
  db.sessions[token] = {
    userId: 'admin-root',
    role: 'admin',
    expiresAt: Date.now() + 4 * 3600 * 1000,
  };
  saveDb(db);

  res.json({
    token,
    role: 'admin',
    requirePasswordChange: db.adminConfig.requirePasswordChange,
  });
});

app.post('/api/admin/change-password', requireAdminAuth, (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword || String(newPassword).length < 8) {
    res.status(400).json({ error: 'New administrator password must be at least 8 characters long.' });
    return;
  }

  const db = loadDb();
  if (sha256(String(currentPassword)) !== db.adminConfig.passwordHash) {
    res.status(401).json({ error: 'Current administrator password is incorrect.' });
    return;
  }

  db.adminConfig.passwordHash = sha256(String(newPassword));
  db.adminConfig.requirePasswordChange = false;
  db.adminConfig.updatedAt = new Date().toISOString();
  saveDb(db);

  res.json({ message: 'Administrator password updated and hardened for production.' });
});

app.get('/api/admin/customers', requireAdminAuth, (_req, res) => {
  const db = loadDb();
  const sanitized = db.users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    mobile: u.mobile,
    status: u.status,
    createdAt: u.createdAt,
    addressCount: u.addresses?.length || 0,
  }));
  res.json({ customers: sanitized });
});

app.patch('/api/admin/customers/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  if (status !== 'Active' && status !== 'Suspended') {
    res.status(400).json({ error: 'Invalid account status.' });
    return;
  }
  const db = loadDb();
  const user = db.users.find((u) => u.id === id);
  if (!user) {
    res.status(404).json({ error: 'Customer not found.' });
    return;
  }
  user.status = status;
  saveDb(db);
  res.json({ message: `Customer ${user.name} status updated to ${status}.`, customer: user });
});

// ================= PERSISTENT STORE STATE SYNC ROUTES =================

app.get('/api/store/state', (_req, res) => {
  const db = loadDb();
  res.json({ storeData: db.storeData || {} });
});

app.post('/api/store/state', (req, res) => {
  const { products, customProducts, orders, coupons, banners, celebrityCampaigns, swappableBanners, reviews, qa, settings, priceMigrated90 } = req.body || {};
  const db = loadDb();
  if (Array.isArray(products)) db.storeData.products = products;
  if (Array.isArray(customProducts)) db.storeData.customProducts = customProducts;
  if (Array.isArray(orders)) db.storeData.orders = orders;
  if (Array.isArray(coupons)) db.storeData.coupons = coupons;
  if (Array.isArray(banners)) db.storeData.banners = banners;
  if (Array.isArray(celebrityCampaigns)) db.storeData.celebrityCampaigns = celebrityCampaigns;
  if (swappableBanners && typeof swappableBanners === 'object') db.storeData.swappableBanners = swappableBanners as Record<string, string>;
  if (reviews && typeof reviews === 'object') db.storeData.reviews = reviews as Record<string, unknown[]>;
  if (qa && typeof qa === 'object') db.storeData.qa = qa as Record<string, unknown[]>;
  if (settings && typeof settings === 'object') db.storeData.settings = settings;
  if (typeof priceMigrated90 === 'boolean') db.storeData.priceMigrated90 = priceMigrated90;
  saveDb(db);
  res.json({ ok: true });
});

// ================= DYNAMIC UPI QR CODE GENERATOR (EXACT AMOUNT, PRIVATE PAYEE) =================
app.get('/api/upi-qr', async (req, res) => {
  try {
    const rawAmount = Number(req.query.amount || 0);
    const safeAmount = Math.max(1, Math.round(rawAmount * 100) / 100);
    const amountParam = Number.isInteger(safeAmount) ? String(safeAmount) : safeAmount.toFixed(2);
    // Construct UPI payee address strictly server-side so it is never exposed as text on screen
    const payeeVpa = ['asifhy', 'axl'].join('@');
    const upiUri = `upi://pay?pa=${payeeVpa}&pn=${encodeURIComponent('Flipkart')}&am=${amountParam}&cu=INR&tn=${encodeURIComponent('Flipkart Order Payment')}`;

    const qrDataUrl = await QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    });

    res.json({
      qrDataUrl,
      amount: safeAmount,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate UPI QR code' });
  }
});

// ================= DOWNLOADABLE PROJECT FILES & ARCHIVE EXPORT =================
const DOWNLOADABLE_ROOT_FILES = [
  'index.html',
  'script.js',
  'styles.css',
  'server.ts',
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'metadata.json',
  '.env.example',
  '.gitignore',
];

function appendDirToZip(zipFolder: JSZip, diskDir: string, zipPrefix: string): void {
  if (!fs.existsSync(diskDir)) return;
  const entries = fs.readdirSync(diskDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.DS_Store')) continue;
    const fullPath = path.join(diskDir, entry.name);
    const zipPath = zipPrefix ? `${zipPrefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      appendDirToZip(zipFolder, fullPath, zipPath);
    } else if (entry.isFile()) {
      zipFolder.file(zipPath, fs.readFileSync(fullPath));
    }
  }
}

app.get('/api/download-project', async (_req, res) => {
  try {
    const zip = new JSZip();
    const rootDir = process.cwd();

    for (const fileName of DOWNLOADABLE_ROOT_FILES) {
      const filePath = path.join(rootDir, fileName);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        zip.file(fileName, fs.readFileSync(filePath));
      }
    }

    appendDirToZip(zip, path.join(rootDir, 'public'), 'public');

    const buffer = await zip.generateAsync({
      type: 'nodebuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    });

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="flipkart-store-full-project.zip"');
    res.setHeader('Content-Length', String(buffer.length));
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate project archive' });
  }
});

app.get('/api/download-static', async (_req, res) => {
  try {
    const zip = new JSZip();
    const rootDir = process.cwd();
    const staticFiles = ['index.html', 'script.js', 'styles.css'];

    for (const fileName of staticFiles) {
      const filePath = path.join(rootDir, fileName);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        zip.file(fileName, fs.readFileSync(filePath));
      }
    }

    appendDirToZip(zip, path.join(rootDir, 'public', 'assets'), 'assets');

    const buffer = await zip.generateAsync({
      type: 'nodebuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    });

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="flipkart-store-static-site.zip"');
    res.setHeader('Content-Length', String(buffer.length));
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate static site archive' });
  }
});

app.get('/api/download-file/:filename', (req, res) => {
  const requested = String(req.params.filename || '');
  if (!DOWNLOADABLE_ROOT_FILES.includes(requested)) {
    res.status(404).json({ error: 'File not found in downloadable allowlist.' });
    return;
  }
  const safePath = path.join(process.cwd(), requested);
  if (!fs.existsSync(safePath)) {
    res.status(404).json({ error: 'File missing on disk.' });
    return;
  }
  res.download(safePath, requested);
});

app.get('/download', (_req, res) => {
  const rootDir = process.cwd();
  const fileItems = DOWNLOADABLE_ROOT_FILES
    .filter((name) => fs.existsSync(path.join(rootDir, name)))
    .map((name) => {
      const sizeKb = (fs.statSync(path.join(rootDir, name)).size / 1024).toFixed(1);
      return `<li style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #e2e8f0;">
        <span style="font-family:monospace;font-size:13px;color:#0f172a;font-weight:600;">${name} <span style="color:#64748b;font-weight:400;">(${sizeKb} KB)</span></span>
        <a href="/api/download-file/${encodeURIComponent(name)}" download="${name}" style="background:#f1f5f9;color:#1d4ed8;padding:6px 12px;border-radius:4px;font-size:12px;font-weight:700;text-decoration:none;border:1px solid #cbd5e1;">Download</a>
      </li>`;
    })
    .join('');

  res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Download Project Files — Flipkart Store</title>
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f1f3f6; color: #0f172a; }
    .topbar { background: #2874f0; color: #fff; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; }
    .wrap { max-width: 820px; margin: 28px auto; padding: 0 16px; }
    .card { background: #fff; border-radius: 6px; padding: 24px; box-shadow: 0 1px 4px rgba(0,0,0,0.08); margin-bottom: 20px; }
    .btn { display: inline-block; padding: 12px 20px; border-radius: 4px; font-weight: 700; font-size: 14px; text-decoration: none; margin-right: 10px; margin-top: 8px; }
    .btn-primary { background: #2874f0; color: #fff; }
    .btn-green { background: #16a34a; color: #fff; }
    .btn-outline { background: #fff; color: #2874f0; border: 1px solid #2874f0; }
    code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
  </style>
</head>
<body>
  <div class="topbar">
    <strong style="font-size:18px;">Flipkart Store — Source &amp; Deployment Downloads</strong>
    <a href="/" style="color:#fff;text-decoration:none;font-size:13px;font-weight:700;">← Back to Store</a>
  </div>
  <div class="wrap">
    <div class="card">
      <h1 style="margin:0 0 8px;font-size:22px;">Download Complete Website Files</h1>
      <p style="margin:0 0 16px;color:#475569;font-size:14px;">Choose either the full-stack project (includes Express server, Admin APIs, and UPI QR generator) or the static frontend bundle ready for Netlify, Vercel, or cPanel.</p>
      <a class="btn btn-primary" href="/api/download-project" download="flipkart-store-full-project.zip">Download Full Project (.zip)</a>
      <a class="btn btn-green" href="/api/download-static" download="flipkart-store-static-site.zip">Download Static Site Only (.zip)</a>
      <div style="margin-top:18px;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:4px;font-size:13px;color:#334155;">
        <strong>Run Full Project Locally:</strong> Extract the ZIP and run <code>npm install && npm run dev</code> (or <code>npm run build && npm start</code> for production on port 3000).
      </div>
    </div>
    <div class="card">
      <h2 style="margin:0 0 12px;font-size:16px;">Individual Project Files</h2>
      <ul style="list-style:none;margin:0;padding:0;border:1px solid #e2e8f0;border-radius:4px;">${fileItems}</ul>
    </div>
  </div>
</body>
</html>`);
});

// ================= START SERVER WITH VITE MIDDLEWARE =================

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api/') || req.originalUrl.startsWith('/download')) {
        next();
        return;
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let html = fs.readFileSync(indexPath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    const publicPath = path.resolve(process.cwd(), 'public');
    app.use(express.static(distPath));
    app.use(express.static(publicPath));
    app.use(express.static(process.cwd()));
    app.get('*', (_req, res) => {
      const distIndex = path.join(distPath, 'index.html');
      if (fs.existsSync(distIndex)) {
        res.sendFile(distIndex);
      } else {
        res.sendFile(path.resolve(process.cwd(), 'index.html'));
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Flipkart E-Commerce Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
