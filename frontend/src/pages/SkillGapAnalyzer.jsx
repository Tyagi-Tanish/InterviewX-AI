
import { useMemo, useState } from 'react';
import {
  Sparkles, Target, CheckCircle2, AlertTriangle,
  TrendingUp, BriefcaseBusiness, RotateCcw,
  ArrowRight, BrainCircuit, Lightbulb
} from 'lucide-react';
import Navbar from '../components/Navbar';

const SKILL_GROUPS = {
  Programming: ['python', 'java', 'javascript', 'typescript', 'c++', 'c', 'sql'],
  Frontend: ['react', 'html', 'css', 'tailwind', 'next.js', 'vue'],
  Backend: ['fastapi', 'django', 'flask', 'node.js', 'express', 'rest api'],
  Data: ['machine learning', 'deep learning', 'pandas', 'numpy', 'power bi', 'tableau', 'excel'],
  AI: ['generative ai', 'llm', 'langchain', 'tensorflow', 'pytorch', 'nlp'],
  Tools: ['git', 'github', 'docker', 'aws', 'mongodb', 'postgresql', 'mysql'],
  Concepts: ['data structures', 'algorithms', 'oops', 'operating systems', 'dbms', 'computer networks'],
};

const ALL_SKILLS = Object.values(SKILL_GROUPS).flat();

const LEARNING_TIPS = {
  python: 'Practice Python fundamentals, functions, OOP and problem-solving.',
  java: 'Revise Java collections, OOP, exception handling and JVM fundamentals.',
  javascript: 'Study ES6+, asynchronous JavaScript, promises and DOM concepts.',
  typescript: 'Learn types, interfaces, generics and TypeScript with React.',
  react: 'Practice components, hooks, state management and API integration.',
  html: 'Revise semantic HTML, forms and accessibility.',
  css: 'Practice responsive layouts, Flexbox, Grid and animations.',
  sql: 'Practice joins, grouping, subqueries and window functions.',
  'machine learning': 'Study supervised learning, model evaluation and feature engineering.',
  'deep learning': 'Learn neural networks, backpropagation and model architectures.',
  pandas: 'Practice data cleaning, grouping, merging and data transformation.',
  numpy: 'Revise arrays, vectorization, broadcasting and numerical operations.',
  'power bi': 'Build dashboards using Power Query, DAX and data modeling.',
  tableau: 'Practice calculated fields, dashboards and data storytelling.',
  fastapi: 'Build REST APIs with validation, authentication and database integration.',
  flask: 'Practice routing, templates, REST endpoints and database integration.',
  django: 'Learn Django models, views, authentication and REST framework.',
  'node.js': 'Build backend APIs and understand event-driven programming.',
  'machine learning': 'Practice classification, regression and model evaluation.',
  'generative ai': 'Explore LLM APIs, prompt design, RAG and evaluation.',
  llm: 'Understand tokens, embeddings, context windows and LLM evaluation.',
  git: 'Practice branching, merging, pull requests and resolving conflicts.',
  docker: 'Learn images, containers, volumes and Docker Compose.',
  mongodb: 'Practice document modeling, aggregation and indexing.',
  postgresql: 'Study relational modeling, joins, indexing and transactions.',
  'data structures': 'Practice arrays, linked lists, stacks, queues, trees and graphs.',
  algorithms: 'Revise sorting, searching, recursion, greedy and dynamic programming.',
  oops: 'Understand encapsulation, inheritance, polymorphism and abstraction.',
  dbms: 'Study normalization, transactions, indexing and SQL queries.',
};

function extractSkills(text) {
  const normalized = text.toLowerCase();
  return ALL_SKILLS.filter(skill => {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9+#.])${escaped}([^a-z0-9+#.]|$)`, 'i').test(normalized);
  });
}

export default function SkillGapAnalyzer() {
  const [role, setRole] = useState('Data Scientist');
  const [resumeText, setResumeText] = useState('');
  const [jobText, setJobText] = useState('');
  const [results, setResults] = useState(false);

  const analysis = useMemo(() => {
    const candidateSkills = extractSkills(resumeText);
    const requiredSkills = extractSkills(jobText);

    const matched = requiredSkills.filter(skill => candidateSkills.includes(skill));
    const missing = requiredSkills.filter(skill => !candidateSkills.includes(skill));
    const coverage = requiredSkills.length
      ? Math.round((matched.length / requiredSkills.length) * 100)
      : 0;

    return { candidateSkills, requiredSkills, matched, missing, coverage };
  }, [resumeText, jobText]);

  const analyze = () => {
    if (!resumeText.trim() || !jobText.trim()) {
      alert('Please enter both your resume skills and the job description.');
      return;
    }
    if (!extractSkills(jobText).length) {
      alert('We could not identify supported technical skills in the job description. Try adding specific technologies and skills.');
      return;
    }
    setResults(true);
  };

  const reset = () => {
    setResumeText('');
    setJobText('');
    setResults(false);
  };

  const cardStyle = {
    background: 'rgba(18,18,32,.78)',
    border: '1px solid rgba(255,255,255,.08)',
    borderRadius: 16,
    padding: 22,
  };

  return (
    <>
      <Navbar />

      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <main style={{
        maxWidth: 1180,
        margin: '0 auto',
        padding: '36px 22px 60px',
        position: 'relative',
        zIndex: 2,
      }}>
        <header style={{ marginBottom: 28 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 12px',
            background: 'rgba(139,124,255,.12)',
            border: '1px solid rgba(139,124,255,.25)',
            borderRadius: 30,
            color: '#c4b5fd',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '.5px',
            marginBottom: 14,
          }}>
            <Sparkles size={14} />
            CAREER INTELLIGENCE
          </div>

          <h1 style={{
            fontSize: 'clamp(27px,4vw,38px)',
            fontWeight: 850,
            letterSpacing: '-1px',
            margin: '0 0 10px',
          }}>
            Skill Gap <span className="text-gradient">Analyzer</span>
          </h1>

          <p style={{
            color: 'rgba(255,255,255,.48)',
            fontSize: 14,
            lineHeight: 1.7,
            maxWidth: 680,
          }}>
            Compare your current technical skills with a target job description.
            Discover matching skills, identify missing requirements and create
            a focused learning plan.
          </p>
        </header>

        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,430px),1fr))',
          gap: 18,
        }}>
          <div style={cardStyle}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}>
              <div style={{
                width: 38,
                height: 38,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 11,
                background: 'rgba(139,124,255,.15)',
                color: '#a78bfa',
              }}>
                <BriefcaseBusiness size={19} />
              </div>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 750 }}>Target position</h2>
                <p style={{ color: '#77778f', fontSize: 11 }}>Choose your career goal</p>
              </div>
            </div>

            <label style={labelStyle}>JOB ROLE</label>
            <input
              value={role}
              onChange={e => setRole(e.target.value)}
              placeholder="e.g. Data Scientist"
              style={inputStyle}
            />

            <label style={{ ...labelStyle, marginTop: 20 }}>YOUR RESUME SKILLS / PROFILE</label>
            <textarea
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder="Example: Python, SQL, Pandas, NumPy, Machine Learning, Power BI, Git, React..."
              rows={7}
              style={textareaStyle}
            />
            <p style={helperStyle}>
              Paste your skills section or relevant resume content.
            </p>
          </div>

          <div style={cardStyle}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}>
              <div style={{
                width: 38,
                height: 38,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 11,
                background: 'rgba(16,185,129,.13)',
                color: '#34d399',
              }}>
                <Target size={19} />
              </div>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 750 }}>Job requirements</h2>
                <p style={{ color: '#77778f', fontSize: 11 }}>Paste the target job description</p>
              </div>
            </div>

            <label style={labelStyle}>JOB DESCRIPTION</label>
            <textarea
              value={jobText}
              onChange={e => setJobText(e.target.value)}
              placeholder="Example: We are looking for a Data Scientist skilled in Python, SQL, Machine Learning, Pandas, NumPy, TensorFlow, Docker and AWS..."
              rows={11}
              style={{ ...textareaStyle, minHeight: 245 }}
            />

            <div style={{
              display: 'flex',
              gap: 8,
              alignItems: 'flex-start',
              marginTop: 14,
              padding: 12,
              borderRadius: 10,
              background: 'rgba(139,124,255,.07)',
              color: '#aaa4d4',
              fontSize: 11,
              lineHeight: 1.6,
            }}>
              <Lightbulb size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              Include technical skills and tools in the job description for
              a more useful comparison.
            </div>
          </div>
        </section>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          margin: '20px 0 30px',
        }}>
          <button onClick={analyze} className="btn-gradient" style={primaryButton}>
            <Sparkles size={16} />
            Analyze Skill Gap
            <ArrowRight size={15} />
          </button>

          <button onClick={reset} style={secondaryButton}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        {results && (
          <section style={{ animation: 'slideUp .4s ease both' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 18,
            }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>
                  Your Skill Analysis
                </h2>
                <p style={{ color: '#85859c', fontSize: 12, marginTop: 5 }}>
                  Target role: {role || 'Not specified'}
                </p>
              </div>
              <div style={{
                padding: '8px 12px',
                borderRadius: 9,
                background: 'rgba(245,158,11,.09)',
                color: '#fbbf24',
                fontSize: 11,
              }}>
                Keyword-based analysis
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
              gap: 12,
              marginBottom: 18,
            }}>
              <MetricCard icon={<TrendingUp size={19}/>} label="Skill Coverage" value={`${analysis.coverage}%`} color="#a78bfa"/>
              <MetricCard icon={<CheckCircle2 size={19}/>} label="Matched Skills" value={analysis.matched.length} color="#34d399"/>
              <MetricCard icon={<AlertTriangle size={19}/>} label="Missing Skills" value={analysis.missing.length} color="#fbbf24"/>
              <MetricCard icon={<BrainCircuit size={19}/>} label="Required Skills" value={analysis.requiredSkills.length} color="#60a5fa"/>
            </div>

            <div style={cardStyle}>
              <h3 style={{ fontSize: 15, fontWeight: 750, marginBottom: 16 }}>
                Skill Coverage
              </h3>
              <div style={{
                height: 12,
                background: 'rgba(255,255,255,.07)',
                borderRadius: 20,
                overflow: 'hidden',
                marginBottom: 10,
              }}>
                <div style={{
                  width: `${analysis.coverage}%`,
                  height: '100%',
                  borderRadius: 20,
                  background: 'linear-gradient(90deg,#8b7cff,#34d399)',
                  transition: 'width .5s ease',
                }} />
              </div>
              <p style={{ color: '#9999ae', fontSize: 12 }}>
                {analysis.coverage}% of the recognized skills in the job description
                are also present in your resume text.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,350px),1fr))',
              gap: 16,
              marginTop: 16,
            }}>
              <div style={cardStyle}>
                <h3 style={{
                  display: 'flex',
                  gap: 9,
                  alignItems: 'center',
                  fontSize: 15,
                  marginBottom: 16,
                }}>
                  <CheckCircle2 color="#34d399" size={18}/>
                  Matching Skills
                </h3>

                {analysis.matched.length ? (
                  <div style={tagContainer}>
                    {analysis.matched.map(skill => (
                      <span key={skill} style={matchedTag}>{skill}</span>
                    ))}
                  </div>
                ) : (
                  <p style={helperStyle}>No matching skills detected yet.</p>
                )}
              </div>

              <div style={cardStyle}>
                <h3 style={{
                  display: 'flex',
                  gap: 9,
                  alignItems: 'center',
                  fontSize: 15,
                  marginBottom: 16,
                }}>
                  <AlertTriangle color="#fbbf24" size={18}/>
                  Skills to Develop
                </h3>

                {analysis.missing.length ? (
                  <div style={tagContainer}>
                    {analysis.missing.map(skill => (
                      <span key={skill} style={missingTag}>{skill}</span>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: '#34d399', fontSize: 13 }}>
                    All recognized required skills matched!
                  </p>
                )}
              </div>
            </div>

            <div style={{ ...cardStyle, marginTop: 16 }}>
              <h3 style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                fontSize: 16,
                marginBottom: 18,
              }}>
                <Lightbulb color="#fbbf24" size={19}/>
                Personalized Learning Priorities
              </h3>

              {analysis.missing.length ? (
                analysis.missing.map((skill, index) => (
                  <div key={skill} style={{
                    display: 'flex',
                    gap: 12,
                    padding: '13px 0',
                    borderBottom: index === analysis.missing.length - 1
                      ? 'none'
                      : '1px solid rgba(255,255,255,.06)',
                  }}>
                    <div style={{
                      width: 27,
                      height: 27,
                      flexShrink: 0,
                      borderRadius: 8,
                      background: 'rgba(139,124,255,.13)',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#c4b5fd',
                      fontSize: 12,
                      fontWeight: 800,
                    }}>
                      {index + 1}
                    </div>
                    <div>
                      <strong style={{ fontSize: 13 }}>{skill}</strong>
                      <p style={{
                        color: '#9999ae',
                        fontSize: 12,
                        lineHeight: 1.6,
                        marginTop: 4,
                      }}>
                        {LEARNING_TIPS[skill] || `Study ${skill}, practice practical examples and build a small project demonstrating your knowledge.`}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: '#9999ae', fontSize: 13 }}>
                  No missing skills were identified by this keyword comparison.
                  Review the full job description to verify other requirements.
                </p>
              )}
            </div>

            <p style={{
              color: '#74748b',
              fontSize: 11,
              lineHeight: 1.7,
              marginTop: 16,
            }}>
              Note: This version uses a predefined technical-skill vocabulary
              and text matching. It does not understand context, verify actual
              proficiency or provide an AI-generated assessment. A skill may
              be present but not detected if it is written using an unrecognized
              synonym.
            </p>
          </section>
        )}
      </main>
    </>
  );
}

function MetricCard({ icon, label, value, color }) {
  return (
    <div style={{
      background: 'rgba(18,18,32,.8)',
      border: '1px solid rgba(255,255,255,.08)',
      borderRadius: 14,
      padding: 18,
    }}>
      <div style={{ color, marginBottom: 13 }}>{icon}</div>
      <div style={{ fontSize: 25, fontWeight: 850 }}>{value}</div>
      <div style={{ color: '#88889e', fontSize: 11, marginTop: 5 }}>{label}</div>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  color: '#9999ae',
  fontSize: 10,
  fontWeight: 750,
  letterSpacing: '.9px',
  marginBottom: 9,
};

const inputStyle = {
  width: '100%',
  padding: '13px 14px',
  background: 'rgba(255,255,255,.035)',
  border: '1px solid rgba(255,255,255,.09)',
  borderRadius: 9,
  color: '#fff',
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
};

const textareaStyle = {
  ...inputStyle,
  resize: 'vertical',
  lineHeight: 1.7,
  minHeight: 170,
  fontFamily: 'inherit',
};

const helperStyle = {
  color: '#77778f',
  fontSize: 11,
  lineHeight: 1.6,
  marginTop: 8,
};

const primaryButton = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 9,
  padding: '13px 20px',
  borderRadius: 10,
  fontWeight: 750,
  fontSize: 13,
  cursor: 'pointer',
};

const secondaryButton = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  padding: '13px 18px',
  borderRadius: 10,
  fontWeight: 650,
  fontSize: 13,
  cursor: 'pointer',
  background: 'rgba(255,255,255,.04)',
  border: '1px solid rgba(255,255,255,.1)',
  color: '#c5c5d5',
};

const tagContainer = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 9,
};

const matchedTag = {
  padding: '7px 11px',
  borderRadius: 8,
  background: 'rgba(16,185,129,.1)',
  border: '1px solid rgba(16,185,129,.22)',
  color: '#6ee7b7',
  fontSize: 11,
  fontWeight: 650,
};

const missingTag = {
  padding: '7px 11px',
  borderRadius: 8,
  background: 'rgba(245,158,11,.09)',
  border: '1px solid rgba(245,158,11,.22)',
  color: '#fcd34d',
  fontSize: 11,
  fontWeight: 650,
};
