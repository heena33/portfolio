import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { profile as p, layers, work, project } from './data'
import './style.css'

function App() {
  const [dark, setDark] = useState(true)
  const [open, setOpen] = useState(4)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.05 })
    document.querySelectorAll('header > *, section').forEach(el => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  return <>
    <aside>
      {p.photo ? <img src={p.photo} alt={p.name} /> : <div className="initials" aria-hidden="true">HY</div>}
      <b>{p.name}</b><p>{p.role}<br />{p.place}</p>
      <a href={'mailto:' + p.email}>{p.email}</a>
      <a href={p.linkedin}>LinkedIn</a>
      {p.github && <a href={p.github}>GitHub</a>}
      <a className="btn" href="#contact">Hire me</a>
    </aside>
    <nav>
      <a href="#top">Home</a><a href="#services">Services</a>
      <a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#project">Project</a><a href="#contact">Contact</a>
      <button onClick={() => setDark(!dark)}>{dark ? 'Light mode' : 'Dark mode'}</button>
    </nav>
    <main id="top">
      <header>
        <h1>{p.role} building private cloud and container platforms</h1>
        <p>I’m {p.name}, a Cloud AI Engineer based in {p.place}, with 2+ years of experience deploying and automating cloud infrastructure. I work with OpenStack, Docker, Linux and Python, and contribute to AI/ML and LLM solutions.</p>
        <a className="btn" href="resume.pdf" download="Heena_Yasmin_Resume.pdf">Download resume</a>
        <a className="btn alt" href={'mailto:' + p.email}>Email me</a>
        <div className="stats"><div><b>2+</b>years in cloud engineering</div><div><b>MCA</b>Master of Computer Applications</div></div>
      </header>
      <section id="services">
        <h2>What I do</h2>
        <div className="cards">
          <article><h3>Cloud infrastructure</h3><p>OpenStack private clouds and AWS environments, provisioned and monitored.</p></article>
          <article><h3>DevOps automation</h3><p>Docker deployments and automation with Terraform, Python and Bash.</p></article>
          <article><h3>AI integration</h3><p>Contributing to AI/ML and LLM solutions, with FastAPI backends.</p></article>
        </div>
      </section>
      <section id="skills">
        <h2>My stack</h2>
        <p>Select a layer to see the tools.</p>
        {layers.map(([name, items], i) => <div className={'layer' + (open === i ? ' on' : '')} key={name}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{name}<span>{items.length} skills</span></button>
          {open === i && <ul>{items.map(s => <li key={s}>{s}</li>)}</ul>}
        </div>)}
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <h3>Cloud AI Engineer, WESEE</h3><p>September 2024 to present, India</p>
        <ul>{work.map(w => <li key={w}>{w}</li>)}</ul>
      </section>
      <section id="project">
        <h2>Project</h2>
        <h3>{project.title}</h3><p>{project.tools}</p>
        <ul>{project.points.map(w => <li key={w}>{w}</li>)}</ul>
        {project.link && <a href={project.link}>View code on GitHub</a>}
      </section>
      <section>
        <h2>About me</h2>
        <p>With a background in biotechnology and a Master of Computer Applications, I now work as a Cloud AI Engineer, combining cloud infrastructure, automation and AI. I’m especially interested in AI infrastructure, MLOps and building reliable cloud-native platforms.</p>
        <h3>Education</h3>
        <p>Master of Computer Applications, IGNOU, 2022 to 2024<br />B.Sc. in Biotechnology, Chandigarh University, 2015 to 2018</p>
        <h3>Achievement</h3><p>Showcased an application at AI Summit 2026.</p>
      </section>
      <section id="contact">
        <h2>Contact me</h2>
        <form onSubmit={e => { e.preventDefault(); const d = new FormData(e.target)
          location.href = `mailto:${p.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + d.get('name'))}&body=${encodeURIComponent(d.get('message'))}` }}>
          <label>Your name<input name="name" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn">Open email draft</button>
        </form>
      </section>
    </main>
  </>
}
createRoot(document.getElementById('root')).render(<App />)
