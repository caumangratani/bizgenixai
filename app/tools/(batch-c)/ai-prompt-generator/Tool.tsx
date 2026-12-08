'use client';

import { useMemo, useState } from 'react';
import { gaEvent } from '../../../Analytics';
import { BatchFrame, StickyBar } from '../../_kit/components/BatchFrame';
import { copyText } from '../../_kit/components/CopyButton';
import { PromptPack } from '../../_kit/components/PromptPack';
import { ResultEnquiry } from '../../_kit/components/ResultEnquiry';
import { PRIVACY } from '../../_kit/components/ToolByline';
import { PROMPT_ROLES, PROMPT_TASKS, PROMPT_TONES, buildPrompts, type PromptRole, type ToneId } from '../../_kit/lib/prompts/build';

export default function Tool() {
  const [role, setRole] = useState<PromptRole>('Business owner');
  const [taskId, setTaskId] = useState(PROMPT_TASKS[0].id);
  const [toneId, setToneId] = useState<ToneId>('plain');
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState('');
  const task = PROMPT_TASKS.find((item) => item.id === taskId) ?? PROMPT_TASKS[0];
  const prompts = useMemo(() => buildPrompts({ role, taskId, toneId, values }), [role, taskId, toneId, values]);

  async function copy(label: string, text: string) {
    await copyText(text);
    setCopied(label);
    gaEvent('tool_used', { tool: 'ai-prompt-generator' });
    window.setTimeout(() => setCopied(''), 1600);
  }

  return (
    <BatchFrame>
      <p className="ba-privacy">{PRIVACY}</p>
      <p className="ba-note">Prompts written for a CA’s week: <a href="/guides/ai-prompts-for-chartered-accountants">AI prompts for chartered accountants</a>. Formulas: <a href="/guides/ai-for-excel">AI for Excel</a>.</p>
      <div className="ba-split">
        <section className="ba-card">
          <h2>Who is asking, and for what</h2>
          <div className="ba-grid cols-2">
            <label>Role
              <select value={role} onChange={(event) => setRole(event.target.value as PromptRole)}>
                {PROMPT_ROLES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Tone
              <select value={toneId} onChange={(event) => setToneId(event.target.value as ToneId)}>
                {PROMPT_TONES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
          </div>
          <label>Task
            <select value={taskId} onChange={(event) => { setTaskId(event.target.value); setValues({}); }}>
              {PROMPT_TASKS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <p className="ba-hint">{task.blurb}</p>
          {task.fields.map((field) => (
            <label key={field.key}>{field.label}
              {field.long
                ? <textarea value={values[field.key] || ''} placeholder={field.placeholder} onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))} />
                : <input value={values[field.key] || ''} placeholder={field.placeholder} onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))} />}
            </label>
          ))}
          <p className="ba-warn">Do not type a PAN, Aadhaar, GSTIN, UAN or a full bank account number. The prompt tells the model not to ask for them.</p>
        </section>
        <section className="ba-card ba-result ba-prompts">
          <p className="ba-kicker">Ready to paste</p>
          <h2 className="ba-goldline">Three prompts, no model call</h2>
          <p className="ba-note">AI drafts. You check the numbers and the law before you use it. Nothing is sent from this page.</p>
          {(['chatgpt', 'claude', 'gemini'] as const).map((key) => (
            <details key={key} open={key === 'chatgpt'}>
              <summary>{key === 'chatgpt' ? 'ChatGPT' : key === 'claude' ? 'Claude' : 'Gemini'}</summary>
              <pre>{prompts[key]}</pre>
              <p className="ba-hint">{prompts[key].length.toLocaleString('en-IN')} characters</p>
              <button type="button" className="ba-btn" onClick={() => copy(key, prompts[key])}>{copied === key ? 'Copied' : 'Copy'}</button>
            </details>
          ))}
          <StickyBar label="Prompt" value="Ready">
            <button type="button" className="ba-btn" onClick={() => copy('chatgpt', prompts.chatgpt)}>{copied === 'chatgpt' ? 'Copied' : 'Copy'}</button>
          </StickyBar>
        </section>
      </div>
      <PromptPack prompts={[
        { title: 'Ask it to mark gaps', body: `${prompts.chatgpt}\n\nAfter the draft, list every place you wrote [CHECK].` },
        { title: 'Shorter version', body: `Shorten this to 120 words. Keep every figure. Drop nothing that is a fact:\n\n${prompts.chatgpt}` },
        { title: 'What a person still checks', body: 'List what a chartered accountant must still check after an AI draft of a GST reply, a payslip explanation or a client email. Do not name a product.' },
        { title: 'Hindi plus English', body: `Rewrite the draft in simple English and then in simple Hindi. Keep the figures exactly:\n\n${prompts.chatgpt}` },
        { title: 'Turn it into a checklist', body: 'Turn the task into a checklist my team can reuse next month, with a line for the person who checks it.' },
      ]} names={Object.values(values)} />
      <ResultEnquiry line="Want a set of prompts that match the way your firm already works?" prefill="I used the AI prompt generator. I want help with: " />
      <aside className="ba-card ba-sources">
        <h2>Rules last checked</h2>
        <p>Templates last checked on 8 December 2026. This page does not call a model. You paste the prompt into the tool you already use.</p>
      </aside>
    </BatchFrame>
  );
}
