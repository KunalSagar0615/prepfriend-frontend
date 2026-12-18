import { useState } from 'react';
import { ArrowRight, Bot, Briefcase, Languages, MessageCircle, ListChecks, Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../common/UI';

const modes = [
  {name:'Interview', icon:Briefcase, question:'Tell me about yourself.', answers:['I am looking for a job.','I am a developer who enjoys solving problems.'], tip:'Introduce your skills, a relevant achievement and your career goal.'},
  {name:'English', icon:Languages, question:'Which sentence sounds more natural?', answers:['I am agree with you.','I agree with you.'], tip:'Use “agree” as a verb without “am”.'},
  {name:'Conversation', icon:MessageCircle, question:'How would you start a friendly conversation?', answers:['What do you want?','Hi! How has your day been?'], tip:'Open-ended questions help keep conversations flowing.'},
  {name:'Custom practice', icon:ListChecks, question:'How would you explain a difficult project?', answers:['It was very difficult.','I would explain the challenge, action and result.'], tip:'Structure your response around a concrete example.'},
];
export default function HeroSection({serverReady, AuthCTA}) {
  const [mode,setMode]=useState(0);
  const [answer,setAnswer]=useState(null);
  const current=modes[mode];
  return <section className="pf-hero mx-auto max-w-7xl px-5 py-12 sm:px-8">
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
  <span className="pf-eyebrow">
    <Sparkles size={15} />
    Practice the interview before the real one.
  </span>

  <h1 className="pf-headline mt-6">
    AI Powered English &<span> Interview Preparation Platform</span>
  </h1>

  <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-300">
    Build confidence, improve your English and prepare for your next
    opportunity with realistic AI conversations and instant feedback.
  </p>

  <div className="mt-7 grid grid-cols-2 gap-3">
    {modes.map(({ name, icon: Icon }, i) => (
      <button
        type="button"
        key={name}
        aria-pressed={mode === i}
        onClick={() => {
          setMode(i);
          setAnswer(null);
        }}
        className={"pf-mode " + (mode === i ? "pf-mode-active" : "")}
      >
        <Icon size={19} />
        <span>{name}</span>
      </button>
    ))}
  </div>

  <div className="mt-8 flex flex-wrap items-center gap-3">
    {serverReady ? (
      <>
        <AuthCTA />
        <Link to="/login">
          <Button variant="secondary">
            Login <ArrowRight size={16} className="ml-2" />
          </Button>
        </Link>
      </>
    ) : (
      <>
        <style>{`
          @keyframes loadingMessage {
            0%   { opacity: 0; transform: translateY(5px); }
            3%   { opacity: 1; transform: translateY(0); }
            30%  { opacity: 1; transform: translateY(0); }
            33.333%, 100% {
              opacity: 0;
              transform: translateY(-5px);
            }
          }
        `}</style>

        <div
          role="status"
          className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300"
        >
          <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#2F6B4F]/20 border-t-[#2F6B4F]" />

          <div className="relative h-6 w-72">
            {[
              "Preparing AI services…",
              "This may take a few more seconds…",
              "Getting backend services ready…",
            ].map((message, index) => (
              <span
                key={message}
                className="absolute inset-0 flex items-center"
                style={{
                  opacity: 0,
                  animation: "loadingMessage 15s infinite",
                  animationDelay: `${index * 5}s`,
                }}
              >
                {message}
              </span>
            ))}
          </div>
        </div>
      </>
    )}
  </div>

  <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
    <span
      className={
        "h-2 w-2 rounded-full " +
        (serverReady ? "bg-primary" : "bg-amber-500 animate-pulse")
      }
    />
    {serverReady ? "AI services online" : "Backend waking up"}
  </p>
</div>
      <div className="pf-stage">
        <div className="pf-orbit" aria-hidden="true"/>
        <div className="pf-demo" onPointerMove={e=>{if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--rx',`${(0.5-(e.clientY-r.top)/r.height)*5}deg`);e.currentTarget.style.setProperty('--ry',`${((e.clientX-r.left)/r.width-0.5)*7}deg`)}} onPointerLeave={e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')}}>
          <div className="flex items-center justify-between gap-3"><span className="pf-demo-label"><span/> INTERACTIVE DEMO</span><button type="button" aria-label="Reset demo" onClick={()=>setAnswer(null)} className="pf-reset"><RotateCcw size={18}/></button></div>
          <div className="pf-bot" aria-hidden="true"><Bot size={44} strokeWidth={1.5}/></div>
          <div className="text-center"><p className="text-xs uppercase tracking-widest text-emerald-200">{current.name} practice</p><h2 className="mt-2 text-xl font-semibold">{current.question}</h2></div>
          <p className="mt-5 text-xs text-white/70">Choose a sample response</p>
          <div className="mt-2 grid gap-2">{current.answers.map((a,i)=><button type="button" key={a} aria-pressed={answer===i} onClick={()=>setAnswer(i)} className={'pf-answer '+(answer===i?'pf-answer-active':'')}>{a}<ArrowRight size={16} className="shrink-0"/></button>)}</div>
          <div className="pf-feedback" aria-live="polite">{answer===null?<><Sparkles size={18}/><span>Try an answer to reveal a practice tip.</span></>:<><CheckCircle2 size={18}/><span><strong>{answer===1?'Nice choice! ':'Try a stronger response. '}</strong>{current.tip}</span></>}</div>
          <p className="mt-3 text-xs text-white/60">Illustrative feedback · No AI request or data collection</p>
        </div>
      </div>
    </div>
  </section>;
}
