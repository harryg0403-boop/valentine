import React from 'react'

export default function About() {
  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, rgba(255,100,109,0.08) 0%, rgba(255,200,200,0.08) 100%)', padding: '3rem 1rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#7a0014', fontSize: '2.5rem', marginBottom: '2rem', fontWeight: '700', textAlign: 'center' }}>About Harshal 💕</h1>

        <div className="card p-4" style={{ background: 'rgba(255, 255, 255, 0.95)', border: '1px solid rgba(255, 77, 109, 0.1)', borderRadius: '14px', boxShadow: '0 12px 40px rgba(80, 0, 20, 0.15)', lineHeight: '1.9' }}>
          <p style={{ fontSize: '1.1rem', color: '#5a0010', marginBottom: '1.5rem' }}>
            Hey, I'm <strong>Harshal</strong> — a tech enthusiast with a passion for creating meaningful digital experiences. I believe that technology should bring people closer, and that's exactly what I'm hoping this little corner of the internet does for us.
          </p>

          <p style={{ fontSize: '1.1rem', color: '#5a0010', marginBottom: '1.5rem' }}>
            I'm someone who finds joy in the simple things — a good conversation, a genuine laugh, and moments that feel timeless. I dream big, work hard, and believe that the best things in life are the people we share it with. That's you.
          </p>

          <p style={{ fontSize: '1.1rem', color: '#5a0010', marginBottom: '1.5rem' }}>
            This Valentine page is built with <strong>React</strong>, <strong>Vite</strong>, and <strong>Bootstrap</strong>, but more importantly, it's built with all the love and admiration I have for you. Every line of code here represents a moment I want to cherish with you.
          </p>

          <p style={{ fontSize: '1.1rem', color: '#5a0010', marginBottom: '1.5rem' }}>
            You inspire me to be better every single day. Your presence makes everything brighter, your touch makes everything warmer, and your love gives my life meaning. I'm grateful for you in ways words could never fully capture.
          </p>

          <p style={{ fontSize: '1.1rem', color: '#5a0010', fontWeight: '600' }}>
            Always yours with a full heart,<br />
            <span style={{ fontSize: '1.3rem' }}>Harshal 💌</span>
          </p>
        </div>
      </div>
    </div>
  )
}
