// pages/api/env-check.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const key = process.env.OPENAI_API_KEY || null;
  res.status(200).json({
    hasKey: Boolean(key && key.startsWith('sk-')),
    head: key ? key.slice(0, 5) : null, // 先頭だけ返す（安全）
  });
}
