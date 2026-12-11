import express from 'express';
import cors from 'cors';
import type { Request, Response, NextFunction } from 'express';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

interface User {
    id: number;
    name: string;
    email: string;
}

type CreateUserInput = Omit<User, 'id'>;

// Dados mockados em memória
const users: User[] = [
  { id: 1, name: 'Fernanda', email: 'fernanda@email.com' },
  { id: 2, name: 'João', email: 'joao@email.com' }
];

// Rota raiz
app.get('/', (req: Request, res: Response) => {
  res.send('Bem-vindo ao servidor Express!');
});

// Rota de health check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

// Listar todos os usuários
app.get('/api/users', (req: Request, res: Response) => {
  res.json(users);
});

// Buscar usuário por ID
app.get('/api/users/:id', (
    req: Request<Record <string, string, number>, User | { error: string }>, 
    res: Response<User | { error: string }>
  ) => {
  const id: number = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  res.json(user);
});

app.post('/api/users', (
  req: Request<Record <string, string>, User | { error: string }, CreateUserInput>, 
  res: Response<User | { error: string }>
) => {
  const { name, email } = req.body;

  if (
      (typeof name !== 'string' || name.trim().length === 0) ||
      (typeof email !== 'string' || email.trim().length === 0) 
      ) {
    return res.status(400).json({ error: 'Nome e e-mail são obrigatórios' });
  }

  const newUser: User = {
    id: users.length + 1,
    name: name.trim(),
    email: email.trim()
  };

  users.push(newUser);
  res.status(201).json(newUser);
});


