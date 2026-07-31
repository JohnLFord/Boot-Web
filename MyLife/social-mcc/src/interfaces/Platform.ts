export interface User {
  id: number
  username: string
  displayName: string
  email: string
  avatarUrl: string
  createdAt: string
}

export interface Session {
  authenticated: boolean
  user: User | null
}

