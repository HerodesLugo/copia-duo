import bcrypt from 'bcrypt'

// Mock DB helper for development. In production, replace this with your real DB (Prisma client, etc.).
const mockUserPasswordPlain = 'password'

async function getMockUser(email) {
  if (!email) return null
  // Usuario de ejemplo
  if (email === 'test@example.com') {
    const hashed = await bcrypt.hash(mockUserPasswordPlain, 10)
    return {
      id: '1',
      username: 'testuser',
      email: 'test@example.com',
      password: hashed,
    }
  }
  return null
}

const db = {
  user: {
    findUnique: async ({ where }) => {
      return getMockUser(where?.email)
    },
  },
}

export default db
