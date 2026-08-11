import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, ArrowDown, ArrowUpRight, BadgeCheck, BookOpen, Bug, CheckCircle2,
  ChevronRight, Code2, Crosshair, Database, Download, Gamepad2, GitBranch,
  Globe2, Laptop, Mail, MapPin, Menu, MonitorCog,
  Network, Phone, Radar, Search, ShieldCheck, Sparkles, Terminal, X, Zap
} from 'lucide-react';
import './styles.css';
import './quest.css';

const cvFile = '/Kunal_Patwari_Game_QA_CV.pdf';
const bootMessages = ['INITIALIZING QA SYSTEM...', 'LOADING PLAYER PROFILE...', 'LOADING SKILL TREE...', 'INITIALIZING GAME QA MODULE...', 'CHECKING SYSTEM...', 'SYSTEM READY'];
const nav = [['Home','home'], ['About','about'], ['QA Skills','skills'], ['Missions','missions'], ['Education','education'], ['Contact','contact']];
const layerFor = { home: 0, about: 1, skills: 2, missions: 3, education: 4, contact: 6 };
const quizzes = [
  null,
  { title: 'Layer 01 // Observe', question: 'What is the main goal of manual testing?', answers: ['To write production code faster', 'To check behaviour against expected results', 'To redesign every screen'], correct: 1 },
  { title: 'Layer 02 // Verify', question: 'Which testing type checks that a feature does what a player expects?', answers: ['Functional testing', 'Load testing', 'Visual design'], correct: 0 },
  { title: 'Layer 03 // Hunt', question: 'A bug happens after a new build. What should you check first?', answers: ['The game logo', 'Whether core flows still work', 'Only the newest feature'], correct: 1 },
  { title: 'Layer 04 // Document', question: 'A strong bug report needs which key detail?', answers: ['Reliable reproduction steps', 'A dramatic title', 'A guess at the code fix'], correct: 0 },
  { title: 'Layer 05 // Evaluate', question: 'Severity is used to describe a bug’s…', answers: ['Impact on the product or player', 'Date it was discovered', 'Number of screenshots'], correct: 0 },
  { title: 'Final Layer // Connect', question: 'What makes a great QA tester?', answers: ['Curiosity, clarity, and care', 'Skipping difficult scenarios', 'Only testing happy paths'], correct: 0 },
];

const skills = [
  ['Manual Testing','Methodically checking features against expected behaviour.', Search],
  ['Functional Testing','Verifying systems do what players expect.', CheckCircle2],
  ['Regression Testing','Rechecking stable features after changes.', GitBranch],
  ['Smoke Testing','Quick health checks for a new build.', Activity],
  ['Test Case Basics','Writing clear scenarios and expected results.', BookOpen],
  ['Bug Identification','Spotting functional, UI and flow issues.', Bug],
  ['Bug Reporting','Turning observations into actionable reports.', Terminal],
  ['Defect Reproduction','Finding reliable steps to repeat an issue.', Radar],
  ['Severity & Priority','Understanding impact and urgency.', ShieldCheck],
  ['Jira','Learning structured issue tracking workflows.', MonitorCog],
  ['Python','Building programming foundations one script at a time.', Code2],
  ['Git / GitHub','Learning version control and collaboration.', GitBranch],
  ['Database Fundamentals','Understanding how data supports systems.', Database],
  ['Computer Networks','Exploring how connected systems communicate.', Network],
  ['Operating Systems','Learning the foundations beneath applications.', Laptop],
];
const missions = [
  ['01','Understand','Learn software testing fundamentals.'], ['02','Test','Practice creating test cases and executing tests.'],
  ['03','Find','Identify functional, UI and gameplay issues.'], ['04','Report','Document bugs with clear reproduction steps.'],
  ['05','Track','Use Jira-style issue tracking.'], ['06','Improve','Learn regression testing and quality assurance workflows.']
];
const learning = [['Manual Testing',72],['Game QA Fundamentals',67],['Bug Reporting',64],['Jira',52],['Python',58],['Test Case Design',61],['Software Testing',65],['Git / GitHub',55]];
const attributes = [['Attention to Detail',84],['Analytical Thinking',80],['Problem Solving',76],['Patience',83],['Learning Ability',88],['Curiosity',91],['Teamwork',74]];

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => { const o = new IntersectionObserver(([entry]) => entry.isIntersecting && entry.target.classList.add('visible'), { threshold: .12 }); if(ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
function SectionHeading({ kicker, title, copy }) { return <div className="section-heading"><p className="eyebrow"><span />{kicker}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div> }
function Level({ level, unlocked, onUnlock, children }) {
  if (unlocked >= level) return children;
  if (unlocked + 1 !== level) return null;
  const quiz = quizzes[level];
  return <section className="layer-lock"><div className="layer-lock-no">0{level}</div><div><p className="eyebrow"><span/>ACCESS REQUIRED</p><h2>{quiz.title.split('//')[1].trim()}<br/><em>locked.</em></h2><p>Complete a quick QA challenge to reveal the next part of the portfolio.</p></div><button className="button primary" onClick={()=>onUnlock(level)}>START CHALLENGE <ChevronRight/></button></section>;
}
function App() {
  const [boot, setBoot] = useState(true), [bootStage, setBootStage] = useState('loading'), [bootText, setBootText] = useState(''), [bootProgress, setBootProgress] = useState(0), [returning] = useState(() => sessionStorage.getItem('kp-qa-intro-seen') === 'true'), [menu, setMenu] = useState(false), [active, setActive] = useState('home'), [scan, setScan] = useState(false), [scanDone, setScanDone] = useState(false), [cheat, setCheat] = useState(false), [unlocked, setUnlocked] = useState(0), [quizLevel, setQuizLevel] = useState(null), [quizFeedback, setQuizFeedback] = useState('');
  const [showUnlock, setShowUnlock] = useState(false);
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) { setBoot(false); return; }
    const messages = returning ? ['RESTORING QA PROFILE...', 'SYSTEM READY'] : bootMessages;
    const timers = []; let cancelled = false;
    const typeMessage = index => {
      const message = messages[index]; let character = 0; setBootText('');
      const typing = setInterval(() => { if (cancelled) return; character += 1; setBootText(message.slice(0, character)); setBootProgress(Math.round(((index + character / message.length) / messages.length) * 100)); if (character === message.length) { clearInterval(typing); timers.push(setTimeout(() => index < messages.length - 1 ? typeMessage(index + 1) : finishBoot(), 90)); } }, 12);
      timers.push(typing);
    };
    const finishBoot = () => { setBootProgress(100); setBootStage('online'); setBootText('SYSTEM ONLINE'); timers.push(setTimeout(() => { setBootStage('welcome'); setBootText('WELCOME, PLAYER'); timers.push(setTimeout(() => setBootStage('ready'), 420)); }, 360)); };
    typeMessage(0);
    return () => { cancelled = true; timers.forEach(timer => clearTimeout(timer)); };
  }, [returning]);
  useEffect(() => { const o = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -45%' }); nav.forEach(([,id]) => document.getElementById(id) && o.observe(document.getElementById(id))); return () => o.disconnect(); }, []);
  useEffect(() => { const keys = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight']; let buffer = []; const onKey = e => { buffer = [...buffer.slice(-(keys.length - 1)),e.key]; if(keys.every((k,i)=>buffer[i]===k)){setCheat(true); buffer=[];} }; window.addEventListener('keydown',onKey); return()=>window.removeEventListener('keydown',onKey); }, []);
  const runScan = () => { setScan(true); setScanDone(false); setTimeout(()=>setScanDone(true), 3300); };
  useEffect(() => { const updatePrompt = () => setShowUnlock(unlocked < 6 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120); updatePrompt(); window.addEventListener('scroll', updatePrompt, { passive: true }); return () => window.removeEventListener('scroll', updatePrompt); }, [unlocked]);
  const openQuiz = level => { setQuizLevel(level); setQuizFeedback(''); setMenu(false); };
  const answerQuiz = answer => {
    if (answer !== quizzes[quizLevel].correct) { setQuizFeedback('Not quite — inspect the clue and try again.'); return; }
    setQuizFeedback('ACCESS GRANTED // Layer unlocked');
    setUnlocked(current => Math.max(current, quizLevel));
    setTimeout(() => { const id = nav.find(([, section]) => layerFor[section] === quizLevel)?.[1] || 'contact'; setQuizLevel(null); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }, 750);
  };
  const visitLayer = (event, id) => { const level = layerFor[id]; if (level > unlocked) { event.preventDefault(); openQuiz(unlocked + 1); } else setMenu(false); };
  const startPortfolio = () => { if (bootStage !== 'ready') return; sessionStorage.setItem('kp-qa-intro-seen', 'true'); setBootStage('exit'); setTimeout(() => setBoot(false), 620); };
  useEffect(() => { const startOnEnter = event => { if (event.key === 'Enter') startPortfolio(); }; window.addEventListener('keydown', startOnEnter); return () => window.removeEventListener('keydown', startOnEnter); });
  return <>
    {boot && <div className={`boot qa-entry ${bootStage}`}><div className="boot-hud hud-one">BUILD_01.01</div><div className="boot-hud hud-two">QA_MODULE: ONLINE</div><div className="boot-hud hud-three">PLAYER_ID: KP-001</div><div className="boot-hud hud-four">SYSTEM_CHECK: OK</div><i className="entry-particle p1"/><i className="entry-particle p2"/><i className="entry-particle p3"/><div className="boot-core"><div className="hex"><Gamepad2 /></div><p className="boot-label">KUNAL PATWARI // GAME QA PROFILE</p><div className="boot-terminal"><span className="terminal-prefix">&gt;_</span><span>{bootText}</span><i className="type-cursor"/></div><div className="boot-bar"><i style={{width:`${bootProgress}%`}} /></div><div className="boot-progress"><span>[{String(Math.round(bootProgress / 10)).padStart(2,'0')}/10]</span><b>{bootProgress}%</b></div>{bootStage === 'ready' && <div className="boot-start"><p>PRESS ENTER TO START</p><button onClick={startPortfolio}>[ START ] <ChevronRight/></button></div>}</div></div>}
    <div className={`site-shell ${boot ? 'entry-pending' : 'entry-ready'}`}>
      <div className="ambient a1"/><div className="ambient a2"/><div className="grid"/>
      <nav className="nav"><a href="#home" className="brand"><span>KUNAL</span><i>//</i> QA</a><button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button><div className={`nav-links ${menu?'open':''}`}>{nav.map(([name,id])=><a key={id} className={`${active===id?'active':''} ${layerFor[id]>unlocked?'locked':''}`} href={`#${id}`} onClick={event=>visitLayer(event,id)}>{layerFor[id]>unlocked && <small>▣</small>}{name}</a>)}</div><div className="nav-status"><i/> LAYER {String(unlocked).padStart(2,'0')} / 06</div></nav>
      <main className={`layers layer-${unlocked}`}><div className="layer-meter" aria-label={`Progress: ${unlocked} of 6 layers unlocked`}><span>QUEST PROGRESS</span><div>{Array.from({length:6},(_,index)=><i key={index} className={index<unlocked?'complete':''}/>)}</div><b>{String(unlocked).padStart(2,'0')} / 06 LAYERS</b></div>
        <section id="home" className="hero section"><div className="hud-tag top">BUILD 0.2.0 <b>•</b> PORTFOLIO</div><div className="hero-copy"><p className="eyebrow hero-kicker"><span/>PLAYER_01 // READY</p><h1><em>GAME QA</em><br/>IS IN THE<br/><strong>DETAILS.</strong></h1><p className="hero-intro">Computer Science student passionate about games, technology, quality assurance, and finding the details others miss.</p><div className="hero-actions"><button className="button primary" onClick={()=>openQuiz(1)}>START THE QUEST <ChevronRight/></button><a className="button ghost" href={cvFile} download="Kunal_Patwari_Game_QA_CV.pdf">DOWNLOAD CV <Download/></a></div><a className="contact-mini" href="#contact" onClick={event=>visitLayer(event,'contact')}>UNLOCK THE NEXT LAYER <ArrowDown/></a></div><div className="hero-card"><div className="corner c1"/><div className="corner c2"/><div className="card-top"><span>PLAYER PROFILE</span><span>01 / 01</span></div><div className="avatar"><div className="avatar-ring"><Gamepad2/></div><div className="scan-line"/></div><div className="identity"><h3>KUNAL PATWARI</h3><p>ASPIRING GAME QA TESTER</p></div><div className="stat-row"><div><small>ROLE</small><b>QA TRAINEE</b></div><div><small>STATUS</small><b className="cyan">ONLINE</b></div></div><div className="signal"><span>QA STATUS</span><div><i/><i/><i/><i/><i/></div><b>LEARNING</b></div></div><div className="hud-tag bottom"><Crosshair/> POSITION: BETUL, IN</div><div className="scroll-cue">LAYER 01 AWAITS <ArrowDown/></div></section>
        <section id="about" className="section content-section"><Reveal><SectionHeading kicker="01 // PLAYER PROFILE" title={<>Built to find what<br/><em>others overlook.</em></>} copy="A fresher profile shaped by curiosity, care, and a genuine interest in how games work."/></Reveal><div className="profile-layout"><Reveal className="profile-card"><div className="profile-head"><span>CHARACTER_DATA</span><BadgeCheck/></div><div className="profile-grid"><div><small>NAME</small><b>Kunal Patwari</b></div><div><small>ROLE</small><b>Aspiring Game QA Tester</b></div><div><small>LEVEL</small><b>Computer Science Student</b></div><div><small>EXPERIENCE</small><b>Fresher</b></div><div><small>LOCATION</small><b>Betul, Madhya Pradesh, India</b></div><div><small>EDUCATION</small><b>B.Tech — Computer Science Engineering</b></div></div><div className="status-panel"><span>STATUS: <b>ONLINE</b></span><span>CLASS: <b>QA TESTER</b></span><span>SPECIALIZATION: <b>GAME QUALITY</b></span><span>CURRENT LEVEL: <b>LEARNING & BUILDING</b></span></div></Reveal><Reveal className="about-copy"><p>Computer Science B.Tech student with a strong interest in Game QA, software testing, technology and gaming. I enjoy understanding how systems work, finding problems, analyzing behaviour and learning how products can be improved.</p><p>Currently building my knowledge in manual testing, functional testing, regression testing, bug reporting, Jira and programming.</p><p>I am looking for an opportunity to start my career in Game QA / Game Testing and grow into a professional Quality Assurance Tester.</p><div className="journey">{['Interest','Learning','Practice','Portfolio','Game QA Career'].map((x,i)=><React.Fragment key={x}><span>{String(i+1).padStart(2,'0')}<b>{x}</b></span>{i<4&&<ChevronRight/>}</React.Fragment>)}</div></Reveal></div></section>
        <section id="skills" className="section content-section skills-section"><Reveal><SectionHeading kicker="02 // QA LOADOUT" title={<>Tools for the <em>quality quest.</em></>} copy="A learning-focused toolkit for exploring quality assurance from the ground up."/></Reveal><div className="skills-grid">{skills.map(([name,desc,Icon],i)=><Reveal key={name} className="skill-card" ><div className="skill-num">{String(i+1).padStart(2,'0')}</div><div className="icon-box"><Icon/></div><h3>{name}</h3><p>{desc}</p><span className="scan-label">HUD SCAN <ArrowUpRight/></span></Reveal>)}</div></section>
        <section id="missions" className="section content-section mission-section"><Reveal><SectionHeading kicker="03 // MISSION: GAME QA" title={<>A clear route from<br/><em>curiosity to craft.</em></>} copy="I’m a fresher building practical knowledge in Game QA—one tested system at a time."/></Reveal><div className="missions">{missions.map(([num,title,desc])=><Reveal key={num} className="mission"><div className="mission-no">MISSION<br/><b>{num}</b></div><div><h3>{title}</h3><p>{desc}</p></div><div className="mission-icon"><Crosshair/></div></Reveal>)}</div><Reveal className="bug-hunt"><div><p className="eyebrow"><span/>OPTIONAL OBJECTIVE</p><h3>Find the bug. Earn the XP.</h3><p>{scanDone?'Congratulations — you just completed your first QA mission.':'A tiny interactive scan, just for the curious.'}</p></div><button className="button primary" onClick={runScan} disabled={scan&&!scanDone}>{scanDone?'BUG FOUND!':scan?'SCANNING SYSTEM...':'RUN BUG SCAN'} <Bug/></button>{scan&&!scanDone&&<div className="scan-progress"><i/></div>}</Reveal></section>
        <section id="education" className="section content-section two-col"><div><Reveal><SectionHeading kicker="04 // EDUCATION" title={<>The build log<br/><em>so far.</em></>} /></Reveal><div className="education-line"><Reveal className="edu"><span className="dot"/><small>2023 — PRESENT</small><h3>B.Tech — Computer Science Engineering</h3><p>Rajiv Gandhi Proudyogiki Vishwavidyalaya<br/>Madhya Pradesh</p><b>CGPA: 7.0/10</b></Reveal><Reveal className="edu"><span className="dot"/><small>2020</small><h3>Class XII — CBSE</h3><p>Vardhaman Public School<br/>Itarsi, Madhya Pradesh</p><b>65%</b></Reveal></div></div><div id="learning"><Reveal><SectionHeading kicker="05 // CURRENTLY UPGRADING" title={<>Skill tree<br/><em>in progress.</em></>} copy="Learning progress, not professional proficiency."/></Reveal><div className="learning-list">{learning.map(([name,value])=><Reveal key={name} className="learn"><div><span>{name}</span><b>{value}%</b></div><div className="bar"><i style={{'--w':`${value}%`}}/></div></Reveal>)}</div></div></section>
        <section className="section content-section attributes-section"><Reveal><SectionHeading kicker="06 // PLAYER ATTRIBUTES" title={<>Traits I bring<br/><em>to the session.</em></>} copy="Visual representations of personal strengths, not measured scores."/></Reveal><div className="attribute-grid">{attributes.map(([name,val])=><Reveal key={name} className="attribute"><div><span>{name}</span><small>ATTRIBUTE</small></div><div className="attribute-bar"><i style={{'--w':`${val}%`}}/></div></Reveal>)}</div><div className="language"><Globe2/><div><span>LANGUAGE PACK</span><p>Hindi <b>— Fluent</b> <i/> English <b>— Intermediate</b></p></div></div></section>
        <section id="contact" className="section contact-section"><Reveal><p className="eyebrow"><span/>07 // COMMS CHANNEL</p><h2>Start a<br/><em>conversation.</em></h2><p>Interested in connecting, discussing Game QA, testing or opportunities? Let’s connect.</p><div className="contact-grid"><a href="mailto:kunalpatwari361@gmail.com"><Mail/><span><small>EMAIL</small>kunalpatwari361@gmail.com</span><ArrowUpRight/></a><a href="tel:+919302166906"><Phone/><span><small>PHONE</small>+91 93021 66906</span><ArrowUpRight/></a><div><MapPin/><span><small>LOCATION</small>Betul, Madhya Pradesh, India</span></div></div><div className="hero-actions"><a className="button primary" href="mailto:kunalpatwari361@gmail.com">EMAIL ME <Mail/></a><a className="button ghost" href={cvFile} download="Kunal_Patwari_Game_QA_CV.pdf">DOWNLOAD PROFILE <Download/></a></div></Reveal></section>
      </main><footer><span>KUNAL PATWARI // GAME QA PORTFOLIO</span><span>BUILDING. TESTING. LEARNING.</span><span>© 2026 Kunal Patwari</span></footer>
    </div>{cheat&&<div className="cheat" role="dialog"><button onClick={()=>setCheat(false)} aria-label="Close"><X/></button><Sparkles/><p>CHEAT CODE ACTIVATED</p><h3>Looks like you found the hidden feature.</h3><span>Good testers always explore.</span></div>}
    {quizLevel && <div className="quiz-overlay" role="dialog" aria-modal="true" aria-label="QA challenge"><div className="quiz-card"><button className="quiz-close" onClick={()=>setQuizLevel(null)} aria-label="Close challenge"><X/></button><p className="eyebrow"><span/>QA ACCESS CHALLENGE</p><span className="quiz-level">{quizzes[quizLevel].title}</span><h2>{quizzes[quizLevel].question}</h2><div className="quiz-answers">{quizzes[quizLevel].answers.map((answer,index)=><button key={answer} onClick={()=>answerQuiz(index)}><b>{String.fromCharCode(65+index)}</b><span>{answer}</span><ChevronRight/></button>)}</div>{quizFeedback&&<p className={`quiz-feedback ${quizFeedback.startsWith('ACCESS')?'success':''}`}>{quizFeedback}</p>}</div></div>}
    {showUnlock && !quizLevel && <aside className="end-layer-prompt"><div className="prompt-glow"/><div className="prompt-copy"><p className="eyebrow"><span/>CURRENT LAYER COMPLETE</p><span className="prompt-number">0{unlocked + 1}</span><h2>Ready for the next<br/><em>challenge?</em></h2><p>Pass one quick QA checkpoint to unlock <b>{quizzes[unlocked + 1].title.split('//')[1].trim()}</b>.</p></div><button className="button primary prompt-button" onClick={()=>openQuiz(unlocked + 1)}>UNLOCK LAYER 0{unlocked + 1} <ChevronRight/></button></aside>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
