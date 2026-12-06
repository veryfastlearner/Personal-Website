---
title: "How LLMs Actually Run: Cloud vs. Local, API Keys, and RAG"
description: "A practical map of the modern AI stack: where models run, how API keys and agent harnesses work, and when to use RAG over fine-tuning."
date: "2026-12-06"
lang: en
interests: ["ai"]
---

# How LLMs Actually Run: Cloud vs. Local, API Keys, and RAG

Every modern AI workflow comes down to three choices: **the model**, **where it runs**, and **how it accesses your data**. Strip away the hype, and the entire stack fits on a whiteboard.

Usually, when people explain where Large Language Models (LLMs) fit into Artificial Intelligence, you will see an image like this:

<svg viewBox="0 0 520 420" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 520px; display: block; margin: 1.5rem auto; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; background: #ffffff; border-radius: 14px; border: 1.5px solid #e2e8f0;">
  <circle cx="260" cy="210" r="190" fill="#3563a8" stroke="#1e3a8a" stroke-width="2"/>
  <text x="260" y="60" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">Artificial Intelligence</text>

  <circle cx="260" cy="242" r="154" fill="#5687cf" stroke="#2563eb" stroke-width="1.8"/>
  <text x="260" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Machine Learning</text>

  <circle cx="260" cy="274" r="118" fill="#89b2ec" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="260" y="196" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">Deep Learning</text>

  <circle cx="260" cy="306" r="82" fill="#c6ddf9" stroke="#60a5fa" stroke-width="1.8"/>
  <text x="260" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Generative AI</text>

  <circle cx="260" cy="336" r="48" fill="#f0f7ff" stroke="#93c5fd" stroke-width="1.8"/>
  <text x="260" y="324" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Large</text>
  <text x="260" y="340" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Language</text>
  <text x="260" y="356" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Models</text>
</svg>

It's accurate, but I prefer something simpler like this one:

<svg viewBox="0 0 760 280" width="100%" xmlns="http://www.w3.org/2000/svg" style="display: block; margin: 1.5rem auto; font-family: 'Segoe Print', 'Chalkboard SE', 'Comic Sans MS', cursive, sans-serif; background: #fafafa; border-radius: 14px; border: 1.5px solid #e2e8f0;">
  <rect x="24" y="18" width="712" height="244" rx="122" fill="#f8fafc" stroke="#334155" stroke-width="2.5" stroke-dasharray="8,4"/>
  <text x="380" y="52" text-anchor="middle" font-size="18" font-weight="bold" fill="#0f172a">AI (Artificial Intelligence)</text>

  <rect x="78" y="88" width="150" height="62" rx="31" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
  <text x="153" y="116" text-anchor="middle" font-size="16" font-weight="bold" fill="#0c4a6e">ML</text>
  <text x="153" y="136" text-anchor="middle" font-size="11" fill="#0369a1">Machine Learning</text>

  <rect x="78" y="168" width="150" height="62" rx="31" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
  <text x="153" y="196" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">DL</text>
  <text x="153" y="216" text-anchor="middle" font-size="11" fill="#1d4ed8">Deep Learning</text>

  <rect x="270" y="70" width="420" height="172" rx="86" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.5"/>
  <text x="480" y="102" text-anchor="middle" font-size="16" font-weight="bold" fill="#3b0764">GenAI (Generative AI)</text>

  <rect x="322" y="120" width="316" height="104" rx="52" fill="#ffffff" stroke="#9333ea" stroke-width="2.5"/>
  <text x="480" y="154" text-anchor="middle" font-size="16" font-weight="bold" fill="#581c87">LLM (Large Language Models)</text>
  <text x="480" y="180" text-anchor="middle" font-size="13" fill="#6b21a8">ChatGPT • Sonnet • Gemini</text>
  <text x="480" y="202" text-anchor="middle" font-size="11" font-style="italic" fill="#7e22ce">Cloud APIs &amp; Local Open Weights</text>
</svg>

## Definitions

A few terms used below, in plain language:

- **AI / ML / DL / GenAI** — Artificial Intelligence is the broad field; Machine Learning learns patterns from data; Deep Learning uses neural networks; Generative AI creates new content.
- **LLM (Large Language Model)** — a program that predicts and writes text in response to a prompt. ChatGPT, Sonnet, and Gemini are well-known examples.
- **Prompt / chunk** — the text you send is the prompt; a chunk is a small piece of a file that can be retrieved later.
- **Model weights** — the learned numbers inside a model. "Open weights" means you can download them.
- **Quantization / GGUF / 4-bit** — quantization stores weights with fewer bits to shrink the file; GGUF is a common format for local models.
- **Cloud server / API / API key** — an API lets software talk to a remote service; the key is the secret used to authenticate and bill that access.
- **Agent harness / agent loop / stateless** — a harness lets an LLM call tools in a loop (act, observe, adjust). Stateless means it only knows what you send in the current prompt.
- **CLI / Node.js / npm** — a CLI is a text-command program; Node.js runs JavaScript outside the browser and npm installs its packages.
- **`.env` / `.gitignore`** — `.env` holds local secrets; `.gitignore` keeps files out of version control.
- **VRAM / Unified Memory** — the fast memory that holds model weights and active context while the model generates text.
- **Fine-tuning** — extra training that changes the model's weights, usually to teach style or behavior.
- **RAG / vector database / cosine similarity** — RAG stores file chunks as numeric vectors, finds the closest ones to your prompt, and sends them to the model; the weights stay unchanged.
- **OpenAI-compatible server** — a local service that speaks the same API format as OpenAI, so tools can point at it instead of the cloud.
- **Spend cap / secret scanner** — a billing limit, and a tool that flags leaked keys by their recognizable prefixes.

---

## 1. Cloud vs. Local Execution

Once you pick a model, your first real engineering choice is **where the compute happens**: on a remote **Cloud Server** or **Locally** on your own machine.

<svg viewBox="0 0 820 440" width="100%" xmlns="http://www.w3.org/2000/svg" style="display: block; margin: 1.5rem auto; font-family: 'Segoe Print', 'Chalkboard SE', 'Comic Sans MS', cursive, sans-serif; background: #fafafa; border-radius: 14px; border: 1.5px solid #e2e8f0;">
  <defs>
    <marker id="cloud-arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="cloud-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>
    </marker>
    <marker id="cloud-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>

  <rect x="285" y="16" width="250" height="80" rx="14" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.5" stroke-dasharray="6,3"/>
  <text x="410" y="45" text-anchor="middle" font-size="16" font-weight="bold" fill="#3b0764">LLM Models (GenAI)</text>
  <text x="410" y="67" text-anchor="middle" font-size="13" fill="#581c87">ChatGPT • Sonnet • Gemini</text>
  <text x="410" y="85" text-anchor="middle" font-size="11" font-style="italic" fill="#0f172a">Two Execution Paths</text>

  <path d="M 285 56 Q 195 56 195 122" fill="none" stroke="#334155" stroke-width="2.2" marker-end="url(#cloud-arr-dark)"/>
  <text x="200" y="48" font-size="13" font-weight="bold" fill="#0369a1">Cloud</text>

  <path d="M 535 56 Q 625 56 625 122" fill="none" stroke="#334155" stroke-width="2.2" marker-end="url(#cloud-arr-dark)"/>
  <text x="580" y="48" font-size="13" font-weight="bold" fill="#047857">Locally</text>

  <rect x="26" y="128" width="356" height="290" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
  <text x="204" y="156" text-anchor="middle" font-size="15" font-weight="bold" fill="#0c4a6e">Cloud Execution</text>
  <text x="204" y="177" text-anchor="middle" font-size="12" fill="#0369a1">npm (Node.js) • opencode • Harnesses</text>

  <rect x="114" y="192" width="180" height="44" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
  <text x="204" y="219" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">LLM Server (Cloud)</text>

  <rect x="244" y="256" width="124" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="306" y="277" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">API Key</text>
  <text x="306" y="294" text-anchor="middle" font-size="10" fill="#b45309">(Password / Auth)</text>
  <path d="M 244 276 Q 222 264 218 240" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#cloud-arr-amber)"/>

  <rect x="114" y="336" width="180" height="52" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
  <text x="204" y="359" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Local App / CLI</text>
  <text x="204" y="378" text-anchor="middle" font-size="11" fill="#475569">Your Laptop</text>

  <path d="M 162 334 L 162 242" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#cloud-arr-dark)"/>
  <text x="152" y="292" text-anchor="end" font-size="12" font-weight="bold" fill="#1e293b">File / Prompt</text>

  <path d="M 196 238 L 196 330" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#cloud-arr-dark)"/>
  <text x="204" y="320" font-size="12" font-weight="bold" fill="#1e293b">Response</text>

  <rect x="438" y="128" width="356" height="290" rx="16" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
  <text x="616" y="156" text-anchor="middle" font-size="15" font-weight="bold" fill="#064e3b">Local Execution</text>
  <text x="616" y="177" text-anchor="middle" font-size="12" fill="#047857">Ollama • llama.cpp • LM Studio</text>

  <rect x="526" y="192" width="180" height="46" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>
  <text x="616" y="220" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Model Weights</text>

  <path d="M 616 240 L 616 292" fill="none" stroke="#047857" stroke-width="2.2" marker-end="url(#cloud-arr-green)"/>
  <text x="626" y="272" font-size="11" font-weight="bold" fill="#065f46">Downloaded once</text>

  <rect x="516" y="298" width="200" height="58" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>
  <text x="616" y="323" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Laptop / PC (LLM)</text>
  <text x="616" y="343" text-anchor="middle" font-size="11" fill="#047857">GPU VRAM / Unified Memory</text>

  <text x="616" y="390" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">Full Privacy — Main Advantage of Local AI</text>
  <text x="616" y="408" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">Zero Data Leaves Device</text>
</svg>

### Cloud: API Keys & Agent Harnesses

In the cloud, your laptop sends prompts and files to a remote server using an **API Key**—essentially your password and billing meter. Providers add recognizable prefixes (`sk-proj-...` for OpenAI, `sk-ant-api03-...` for Anthropic, `AIza...` for Google) so secret scanners can flag accidental leaks.

Protect them like production credentials:
* **Never hardcode keys** or expose them in frontend browser code.
* **Store them in `.env` files** loaded at runtime and add `.env` to `.gitignore`.
* **Set hard monthly spend caps**—an uncapped key lets a leak or a runaway loop drain your balance.

Today, API keys mostly power **agent harnesses**—the software loop that gives a stateless LLM file access and terminal tools. Open-source harnesses like **OpenCode** let you plug in any provider's key, while native CLIs like **Claude Code** or **Gemini CLI** are tuned around a single provider.

### Local: Weights, Ollama & Hardware

For full privacy, you download the **model weights** (usually 4-bit quantized `GGUF` files) and run them locally. Tools like **Ollama** make this a single command (`ollama run llama3`) and expose a local OpenAI-compatible server so harnesses like OpenCode can run completely offline.

---

## 2. Giving an LLM Your Data: Fine-Tuning vs. RAG

Base models don't know your private files. You have two ways to bridge that gap: **Fine-Tuning** or **RAG (Retrieval-Augmented Generation)**.

<svg viewBox="0 0 820 390" width="100%" xmlns="http://www.w3.org/2000/svg" style="display: block; margin: 1.5rem auto; font-family: 'Segoe Print', 'Chalkboard SE', 'Comic Sans MS', cursive, sans-serif; background: #fafafa; border-radius: 14px; border: 1.5px solid #e2e8f0;">
  <defs>
    <marker id="rag-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#991b1b"/>
    </marker>
    <marker id="rag-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e40af"/>
    </marker>
    <marker id="rag-arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>

  <rect x="22" y="18" width="242" height="354" rx="16" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
  <text x="143" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#7f1d1d">Fine-Tuning</text>
  <text x="143" y="68" text-anchor="middle" font-size="11" font-style="italic" fill="#991b1b">(Closed-Book Exam)</text>

  <rect x="63" y="92" width="160" height="46" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <text x="143" y="120" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Base Model</text>

  <path d="M 143 140 L 143 236" fill="none" stroke="#991b1b" stroke-width="2.2" marker-end="url(#rag-arr-red)"/>
  <rect x="46" y="164" width="194" height="48" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="143" y="185" text-anchor="middle" font-size="12" font-weight="bold" fill="#7f1d1d">Retrain on specific data</text>
  <text x="143" y="202" text-anchor="middle" font-size="10" fill="#991b1b">(Updates internal weights)</text>

  <rect x="53" y="242" width="180" height="54" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
  <text x="143" y="267" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Specialized Model</text>
  <text x="143" y="285" text-anchor="middle" font-size="11" fill="#b91c1c">New style / domain skill</text>
  <text x="143" y="342" text-anchor="middle" font-size="11" font-weight="bold" fill="#7f1d1d">Static until retrained</text>

  <rect x="286" y="18" width="512" height="354" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
  <text x="542" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">RAG (Retrieval-Augmented Generation)</text>
  <text x="542" y="68" text-anchor="middle" font-size="11" font-style="italic" fill="#1d4ed8">(Open-Book Exam)</text>

  <rect x="308" y="90" width="118" height="42" rx="9" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
  <text x="367" y="116" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">User Prompt</text>

  <path d="M 428 111 L 482 111" fill="none" stroke="#1e40af" stroke-width="2" marker-end="url(#rag-arr-blue)"/>
  <rect x="488" y="90" width="152" height="42" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="564" y="116" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">Vectorized Prompt</text>

  <path d="M 642 111 L 664 111" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#rag-arr-emerald)"/>
  <rect x="670" y="84" width="108" height="56" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
  <text x="724" y="109" text-anchor="middle" font-size="13" font-weight="bold" fill="#064e3b">DB (Files)</text>
  <text x="724" y="127" text-anchor="middle" font-size="11" fill="#047857">Vectorized</text>

  <rect x="308" y="192" width="134" height="50" rx="10" fill="#ffffff" stroke="#7e22ce" stroke-width="2.2"/>
  <text x="375" y="222" text-anchor="middle" font-size="14" font-weight="bold" fill="#3b0764">LLM Model</text>

  <path d="M 367 134 L 367 186" fill="none" stroke="#1e40af" stroke-width="2" marker-end="url(#rag-arr-blue)"/>
  <path d="M 724 142 Q 724 217 448 217" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#rag-arr-emerald)"/>
  <text x="586" y="208" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">Retrieved Top Context</text>

  <rect x="466" y="242" width="312" height="114" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="622" y="262" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">Vector Space (x, y, z) — Similarity Search</text>

  <line x1="534" y1="324" x2="534" y2="274" stroke="#475569" stroke-width="1.8"/>
  <text x="522" y="278" font-size="11" font-weight="bold" fill="#475569">z</text>
  <line x1="534" y1="324" x2="626" y2="324" stroke="#475569" stroke-width="1.8"/>
  <text x="632" y="328" font-size="11" font-weight="bold" fill="#475569">y</text>
  <line x1="534" y1="324" x2="498" y2="346" stroke="#475569" stroke-width="1.8"/>
  <text x="486" y="348" font-size="11" font-weight="bold" fill="#475569">x</text>

  <line x1="534" y1="324" x2="598" y2="282" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="598" cy="282" r="3.5" fill="#2563eb"/>
  <text x="606" y="282" font-size="10" font-weight="bold" fill="#1d4ed8">Prompt Vector</text>

  <line x1="534" y1="324" x2="612" y2="302" stroke="#059669" stroke-width="2.2"/>
  <circle cx="612" cy="302" r="3.5" fill="#059669"/>
  <text x="620" y="306" font-size="10" font-weight="bold" fill="#047857">Closest File Chunk</text>

  <line x1="598" y1="282" x2="612" y2="302" stroke="#d97706" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="708" y="338" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">Cosine Distance</text>
</svg>

> *"Fine-tuning is like taking a closed-book exam—you rely only on what you remember. RAG is like an open-book exam—you can consult materials."*

* **Fine-Tuning** retrains the model on specific data, permanently altering its weights. Use it for **style, tone, or specialized behavior**—not for facts that change weekly.
* **RAG** converts your files and the user's prompt into numerical **vectors** (coordinates in space). At query time, the vector database measures **vector distance** (cosine similarity), grabs the closest matching file chunks, and sends them to the LLM alongside the prompt.

(Example: ask "What did I promise in my meeting notes?" — RAG finds the matching note chunk, a local model reads it through Ollama, and the answer stays on your laptop.)
