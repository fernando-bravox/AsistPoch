// server/src/evidence.js
import express from "express";
import { pool } from "../utils/mysqlPool.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const evidenceRouter = express.Router();

evidenceRouter.get(
  "/prof/subjects/:subjectId/sessions/:sessionId/evidence",
  requireAuth,
  async (req, res) => {
    const subjectId = Number(req.params.subjectId);
    const sessionId = Number(req.params.sessionId);

    const [rows] = await pool.query(
      `SELECT
        id,
        shot_type,
        taken_at,
        file_name,
        expires_at
       FROM attendance_evidence
       WHERE subject_id=? AND session_id=?
       ORDER BY taken_at ASC`,
      [subjectId, sessionId]
    );

    const token = req.headers.authorization?.replace("Bearer ", "") || null;

    const out = rows.map((r) => ({
      id: r.id,
      shot_type: r.shot_type,
      taken_at: r.taken_at,
      file_name: r.file_name,
      expires_at: r.expires_at,
      viewUrl: token
        ? `/api/prof/evidence/${r.id}/image?token=${encodeURIComponent(token)}`
        : `/api/prof/evidence/${r.id}/image`,
    }));

    res.json({ ok: true, evidence: out });
  }
);