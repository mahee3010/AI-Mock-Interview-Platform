import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleLogin({ email, password })
        navigate('/')
    }

    if (loading) return <h1 style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>Loading...</h1>

    return (
        <main style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: '#0f172a', color: 'white', fontFamily: 'sans-serif' }}>
            {/* Left Side: Branding */}
            <section style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
                <h1 style={{ fontSize: '4rem', margin: 0 }}>MockAI<span style={{ color: '#06b6d4' }}>.</span></h1>
                <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Cracking MNNIT Placements with AI Precision.</p>
            </section>

            {/* Right Side: Form */}
            <section style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>
                <div style={{ width: '100%', maxWidth: '400px', padding: '40px', color: '#1e293b' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Welcome Back</h2>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
                            <input required onChange={(e) => setEmail(e.target.value)} type="email" placeholder="nikunj@mnnit.ac.in" 
                                style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
                            <input required onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" 
                                style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                        </div>
                        <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                            Sign In
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
}

export default Login