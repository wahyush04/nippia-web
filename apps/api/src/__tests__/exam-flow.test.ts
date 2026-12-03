import { describe, it, expect } from 'vitest';
import { createApp } from '../app.js';
import { prisma } from '../lib/prisma.js';

describe('End-to-End API Flow & Security', () => {
  const app = createApp();

  async function req(path: string, init: RequestInit = {}) {
    const server = app.listen(0);
    const addr = server.address() as { port: number };
    try {
      const resp = await fetch(`http://127.0.0.1:${addr.port}${path}`, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          ...(init.headers || {}),
        },
      });
      const json = await resp.json();
      return { status: resp.status, json };
    } finally {
      server.close();
    }
  }

  it('registers, logs in, runs CAT simulation with duplicate-submission protection, and enforces admin RBAC', async () => {
    const uniqueEmail = `qa_${Date.now()}@nippia.id`;

    // 1. Register
    const reg = await req('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Peserta QA',
        email: uniqueEmail,
        password: 'PasswordKuat2026!',
      }),
    });
    expect(reg.status).toBe(201);
    expect(reg.json.success).toBe(true);
    const token = reg.json.data.accessToken as string;
    const userId = reg.json.data.user.id as string;

    try {
      // 2. Normal user is blocked from admin endpoints
      const adminBlock = await req('/api/v1/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      expect(adminBlock.status).toBe(403);

      // 3. Start Mini CAT simulation
      const startExam = await req('/api/v1/exams/start', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ mode: 'MINI', formationType: 'UMUM' }),
      });
      expect(startExam.status).toBe(201);
      const examId = startExam.json.data.sessionId as string;

      // 4. Fetch exam questions & answer one question
      const examData = await req(`/api/v1/exams/${examId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      expect(examData.status).toBe(200);
      expect(examData.json.data.questions.length).toBeGreaterThan(0);

      const firstQ = examData.json.data.questions[0];
      const saveAns = await req(`/api/v1/exams/${examId}/answer`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ questionId: firstQ.id, selectedKey: 'A', isFlagged: true }),
      });
      expect(saveAns.status).toBe(200);
      expect(saveAns.json.data.selectedKey).toBe('A');

      // 5. Submit exam twice -> second submit must be idempotent (alreadySubmitted: true)
      const sub1 = await req(`/api/v1/exams/${examId}/submit`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ submissionToken: `tok-${Date.now()}` }),
      });
      expect(sub1.status).toBe(200);
      expect(sub1.json.data.alreadySubmitted).toBe(false);

      const sub2 = await req(`/api/v1/exams/${examId}/submit`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ submissionToken: `tok-${Date.now()}` }),
      });
      expect(sub2.status).toBe(200);
      expect(sub2.json.data.alreadySubmitted).toBe(true);

      // 6. Leaderboard Hide/Private toggle hides user from Papan Peringkat
      await prisma.userProfile.update({
        where: { userId },
        data: { totalXp: 999999 },
      });

      const lbPublic = await req('/api/v1/dashboard/gamification', {
        headers: { Authorization: `Bearer ${token}` },
      });
      expect(lbPublic.status).toBe(200);
      expect(
        (lbPublic.json.data.leaderboards.weeklyXp as Array<{ userId: string }>).some(
          (r) => r.userId === userId,
        ),
      ).toBe(true);

      const hideRes = await req('/api/v1/auth/preferences', {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ isLeaderboardPublic: false }),
      });
      expect(hideRes.status).toBe(200);
      expect(hideRes.json.data.isLeaderboardPublic).toBe(false);

      const lbPrivate = await req('/api/v1/dashboard/gamification', {
        headers: { Authorization: `Bearer ${token}` },
      });
      expect(lbPrivate.status).toBe(200);
      expect(
        (lbPrivate.json.data.leaderboards.weeklyXp as Array<{ userId: string }>).some(
          (r) => r.userId === userId,
        ),
      ).toBe(false);
      expect(
        (lbPrivate.json.data.leaderboards.simulationScore as Array<{ userId: string }>).some(
          (r) => r.userId === userId,
        ),
      ).toBe(false);

      // 7. Study targets, email reminder preferences, password change, and logout-all session revocation
      const prefStudy = await req('/api/v1/auth/preferences', {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          emailReminders: false,
          dailyTwkTarget: 15,
          dailyTiuTarget: 15,
          dailyTkpTarget: 20,
          preferredStudyDays: [1, 3, 5],
        }),
      });
      expect(prefStudy.status).toBe(200);
      expect(prefStudy.json.data.emailReminders).toBe(false);
      expect(prefStudy.json.data.dailyTwkTarget).toBe(15);
      expect(prefStudy.json.data.preferredStudyDays).toEqual([1, 3, 5]);

      const profStudy = await req('/api/v1/auth/profile', {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          dailyStudyMinutes: 90,
          targetScore: 460,
          targetExamDate: '2026-10-15',
        }),
      });
      expect(profStudy.status).toBe(200);
      expect(profStudy.json.data.dailyStudyMinutes).toBe(90);
      expect(profStudy.json.data.targetScore).toBe(460);

      const pwdChange = await req('/api/v1/auth/set-password', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          currentPassword: 'PasswordKuat2026!',
          password: 'PasswordBaru2026!',
        }),
      });
      expect(pwdChange.status).toBe(200);

      const activeTokensBefore = await prisma.refreshToken.count({
        where: { userId, revokedAt: null },
      });
      expect(activeTokensBefore).toBeGreaterThan(0);

      const logoutAllRes = await req('/api/v1/auth/logout-all', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      expect(logoutAllRes.status).toBe(200);

      const activeTokensAfter = await prisma.refreshToken.count({
        where: { userId, revokedAt: null },
      });
      expect(activeTokensAfter).toBe(0);
    } finally {
      await prisma.user.delete({ where: { id: userId } });
    }
  });
});
