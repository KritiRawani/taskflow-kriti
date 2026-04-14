const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use(jsonServer.bodyParser)

// Add CORS headers
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
  if (req.method === 'OPTIONS') {
    res.sendStatus(200)
  } else {
    next()
  }
})

// POST /auth/login endpoint
server.post('/auth/login', (req, res) => {
  console.log('Login request received:', req.body)
  const { email, password } = req.body
  const db = router.db.getState()
  const user = db.users.find(u => u.email === email && u.password === password)
  
  if (!user) {
    console.log('Login failed: User not found')
    return res.status(401).json({ error: 'Invalid email or password' })
  }
  
  console.log('Login successful:', user.email)
  res.json({ 
    token: 'mock-jwt-' + user.id, 
    user: { 
      id: user.id, 
      name: user.name, 
      email: user.email 
    } 
  })
})

// POST /auth/register endpoint
server.post('/auth/register', (req, res) => {
  console.log('Register request received:', req.body)
  const { name, email, password } = req.body
  const db = router.db.getState()
  
  // Check if user already exists
  if (db.users.find(u => u.email === email)) {
    console.log('Registration failed: Email already exists')
    return res.status(400).json({ 
      error: 'validation failed', 
      fields: { email: 'already exists' } 
    })
  }
  
  // Create new user
  const newUser = { 
    id: Date.now().toString(), 
    name, 
    email, 
    password, 
    created_at: new Date().toISOString() 
  }
  
  router.db.get('users').push(newUser).write()
  console.log('Registration successful:', email)
  
  res.status(201).json({ 
    token: 'mock-jwt-' + newUser.id, 
    user: { 
      id: newUser.id, 
      name: newUser.name, 
      email: newUser.email 
    } 
  })
})

// GET /users endpoint (for debugging)
server.get('/users', (req, res) => {
  const db = router.db.getState()
  res.json(db.users.map(u => ({ id: u.id, name: u.name, email: u.email })))
})

// Use default json-server routes for other endpoints
server.use(router)

// Start server
const PORT = 4000
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Mock API running on http://localhost:${PORT}`)
  console.log(`Test credentials: test@example.com / password123`)
  console.log(`Auth endpoint: http://localhost:${PORT}/auth/login`)
})