import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

import { connectDB, closeDB } from './config/db.js';
import { seedInitialData } from './utils/seedData.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import issueRoutes from './routes/issueRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

const TEST_PORT = 5058;
const BASE_URL = `http://localhost:${TEST_PORT}/api`;

async function request(method, endpoint, { body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  return { status: res.status, data };
}

async function runEdgeCases() {
  console.log('===========================================================');
  console.log('        CivicConnect Comprehensive Edge-Case Suite         ');
  console.log('===========================================================');

  let passed = 0;
  let failed = 0;

  function assert(condition, name, details = '') {
    if (condition) {
      console.log(`  [PASS] ${name}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${name}${details ? ` (${details})` : ''}`);
      failed++;
    }
  }

  await connectDB();
  await seedInitialData({ forceReset: true, includeSampleIssues: true });

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '5mb' }));
  app.use('/api/auth', authRoutes);
  app.use('/api/issues', issueRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/analytics', analyticsRoutes);
  app.use('/api/ai', aiRoutes);
  app.all('/api/*', (req, res) => res.status(404).json({ success: false, message: 'Not found' }));
  app.use(errorHandler);

  const server = await new Promise((resolve) => {
    const s = app.listen(TEST_PORT, () => resolve(s));
  });

  try {
    // 1. Auth & Security Edge Cases
    console.log('\n[1/4] Security & Auth Edge Cases...');
    const escRes = await request('POST', '/auth/signup', {
      body: {
        name: 'Hacker Test',
        email: 'hacker.edge@test.com',
        password: 'Password123!',
        role: 'super_admin'
      }
    });
    assert(
      escRes.status === 201 && escRes.data?.user?.role === 'citizen',
      'Signup blocks privilege escalation to super_admin (downgrades to citizen)',
      `status=${escRes.status}, role=${escRes.data?.user?.role}`
    );
    const citizenToken = escRes.data?.token;

    const shortPw = await request('POST', '/auth/signup', {
      body: { name: 'Short Pw', email: 'short@test.com', password: '123' }
    });
    assert(shortPw.status === 400, 'Rejects password shorter than 6 characters (400)');

    const noAuthMe = await request('GET', '/auth/me');
    assert(noAuthMe.status === 401, 'Unauthenticated /api/auth/me returns 401');

    const noAuthAdmin = await request('GET', '/admin/dashboard');
    assert(noAuthAdmin.status === 401, 'Unauthenticated /api/admin/dashboard returns 401');

    const noAuthCreate = await request('POST', '/issues', {
      body: { title: 'Test', description: 'Desc', department: 'Drainage', latitude: 12.97, longitude: 77.59 }
    });
    assert(noAuthCreate.status === 401, 'Unauthenticated POST /api/issues returns 401');

    const trimmedLogin = await request('POST', '/auth/login', {
      body: { email: '  SUPERADMIN@CIVICCONNECT.ORG  ', password: 'Password123!' }
    });
    assert(
      trimmedLogin.status === 200 && trimmedLogin.data?.user?.role === 'super_admin',
      'Login normalizes uppercase and padded email whitespace'
    );
    const superAdminToken = trimmedLogin.data?.token;

    // 2. Input Validation Edge Cases
    console.log('\n[2/4] Input Validation & Malformed ID Edge Cases...');
    const badId = await request('GET', '/issues/not-a-valid-mongo-id');
    assert(badId.status === 400, 'Malformed ObjectId returns 400 instead of 500', `status=${badId.status}`);

    const missingId = await request('GET', '/issues/000000000000000000000000');
    assert(missingId.status === 404, 'Non-existent valid ObjectId returns 404', `status=${missingId.status}`);

    const badGps = await request('POST', '/issues', {
      token: citizenToken,
      body: {
        title: 'Bad GPS',
        description: 'Testing bounds',
        department: 'Roads and Infrastructure',
        latitude: 999,
        longitude: -500
      }
    });
    assert(badGps.status === 400, 'Out-of-range GPS coordinates rejected (400)');

    const missingFields = await request('POST', '/issues', {
      token: citizenToken,
      body: { title: '', description: '', department: '' }
    });
    assert(missingFields.status === 400, 'Missing required issue fields rejected (400)');

    const badDept = await request('POST', '/issues', {
      token: citizenToken,
      body: {
        title: 'Bad Dept',
        description: 'Testing dept enum',
        department: 'Space Exploration',
        latitude: 12.97,
        longitude: 77.59
      }
    });
    assert(badDept.status === 400, 'Invalid department name rejected (400)');

    const pageClamp = await request('GET', '/issues?page=-5&limit=999');
    assert(
      pageClamp.status === 200 && Array.isArray(pageClamp.data?.issues) && pageClamp.data.page === 1,
      'Negative page and oversized limit safely clamped (200, page=1)'
    );

    // 3. Severity Priority Sorting Edge Cases
    console.log('\n[3/4] Severity Priority Sorting Edge Cases...');
    const publicSev = await request('GET', '/issues?sortBy=severity&limit=10');
    const sevOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
    const pubRanks = (publicSev.data?.issues || []).map((i) => sevOrder[i.severity] || 0);
    const pubSorted = pubRanks.every((r, idx) => idx === 0 || pubRanks[idx - 1] >= r);
    assert(
      publicSev.status === 200 && pubRanks.length >= 4 && pubSorted,
      'Public /api/issues?sortBy=severity orders Critical > High > Medium > Low',
      `got=${(publicSev.data?.issues || []).map((i) => i.severity).join(',')}`
    );

    const adminSev = await request('GET', '/admin/issues?sortBy=severity&limit=10', { token: superAdminToken });
    const admRanks = (adminSev.data?.issues || []).map((i) => sevOrder[i.severity] || 0);
    const admSorted = admRanks.every((r, idx) => idx === 0 || admRanks[idx - 1] >= r);
    assert(
      adminSev.status === 200 && admRanks.length >= 4 && admSorted,
      'Admin /api/admin/issues?sortBy=severity orders Critical > High > Medium > Low',
      `got=${(adminSev.data?.issues || []).map((i) => i.severity).join(',')}`
    );

    // 4. Workflow & Authorization Edge Cases
    console.log('\n[4/4] Workflow & Voting Edge Cases...');
    const created = await request('POST', '/issues', {
      token: citizenToken,
      body: {
        title: 'Edge Case Pothole Report',
        description: 'Testing workflow transitions and authorization boundaries.',
        department: 'Roads and Infrastructure',
        severity: 'Low',
        latitude: 12.9716,
        longitude: 77.5946
      }
    });
    assert(created.status === 201, 'Citizen creates valid edge-case issue (201)');
    const issueId = created.data?.issue?._id;

    const unvoteFirst = await request('DELETE', `/issues/${issueId}/vote`, { token: citizenToken });
    assert(unvoteFirst.status === 400, 'Unvoting without prior vote rejected (400)');

    const rejectNoNote = await request('PATCH', `/admin/issues/${issueId}/status`, {
      token: superAdminToken,
      body: { status: 'Rejected', note: '   ' }
    });
    assert(rejectNoNote.status === 400, 'Rejecting issue without reason note blocked (400)');

    const moveVerified = await request('PATCH', `/admin/issues/${issueId}/status`, {
      token: superAdminToken,
      body: { status: 'Verified', note: 'Confirmed by inspector' }
    });
    assert(moveVerified.status === 200, 'Super Admin verifies issue (200)');

    const citizenDeleteAfterVerify = await request('DELETE', `/issues/${issueId}`, { token: citizenToken });
    assert(
      citizenDeleteAfterVerify.status === 403,
      'Citizen blocked from deleting issue after verification (403)'
    );

    const citizenUpdateAfterVerify = await request('PUT', `/issues/${issueId}`, {
      token: citizenToken,
      body: { title: 'Tampered Title' }
    });
    assert(
      citizenUpdateAfterVerify.status === 400,
      'Citizen blocked from editing issue after verification (400)'
    );
  } finally {
    server.close();
    console.log('\nRestoring clean Indian seed dataset...');
    await seedInitialData({ forceReset: true, includeSampleIssues: true });
    await closeDB();
  }

  console.log('\n===========================================================');
  console.log(`EDGE-CASE SUITE COMPLETE: ${passed} PASSED, ${failed} FAILED`);
  console.log('===========================================================');
  if (failed > 0) process.exit(1);
}

runEdgeCases().catch((err) => {
  console.error('Edge case suite crashed:', err);
  process.exit(1);
});
