// pages/api/users.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '../../src/generated/prisma';// Ajuste o caminho conforme necessário


const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method === 'GET') {
      const users = await prisma.users.findMany();
      return res.status(200).json(users);
    } else if (req.method === 'POST') {
      const { name, email, password, role, request_area } = req.body;

      if (!name || !email || !password || !role || !request_area) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });
      }

      const newUser = await prisma.users.create({
        data: { name, email, password, role, request_area },
      });

      return res.status(201).json(newUser);
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Erro na API /api/users:', error);
    return res.status(500).json({ message: 'Erro interno no servidor.', error: String(error) });
  }
}
