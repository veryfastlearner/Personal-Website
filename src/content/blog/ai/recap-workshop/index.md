---
title: "Multi-Agent & Coding Concepts"
description: "Recap of agentic coding: the agent loop, orchestration protocols (MCP, A2A), frameworks, providers, models, tokens, and tools."
date: "2026-11-28"
lang: en
interests: ["ai"]
---

# Multi-Agent & Coding Concepts

## The Agent Loop

- Agentic coding
- Agents = can execute tasks and not just output text like LLMs
- Action: the agent executes tasks by calling tools (quick example: an agent searches the web, runs code or sends a message to complete its goal)
- Retroaction (feedback loop): after each action, the agent observes the outcome and feeds it back into the loop to correct or retry (quick example: if a tool call fails, the agent adjusts its plan)

## Orchestration, Protocols and Frameworks in Agentic AI

- Orchestrator
- Protocol (agent to agent communication)
- Framework

![GenAI Agent](https://upload.wikimedia.org/wikipedia/commons/1/16/GenAI_Agent.png)

- Protocol: agent-to-agent communication rules (quick examples: MCP - Model Context Protocol, Google A2A - Agent2Agent)
- Framework: structure to build agents (quick examples: LangChain, AutoGen, CrewAI)

## Provider

- NVIDIA NIM (e.g., NVIDIA Nemotron models, good free tier)
- Groq (fast inference, good free tier)
- Gemini (Google, free tier)
- LLM7
- Other free options: OpenRouter, Together AI, Mistral

## Models, Parameters & Tokens

- LLM (Large Language Model) = modèle stochastique
- LLM + Tools + loop = agent, LLMs are the engines, or the brain of agents
- LLM is not a Database, it has a very limited memory
- Context window: you can think of it as the LLM capacity to memorize things
- Params (Parameters): 120B, 40B, 30B, usually the more params the more reasoning ability
- Think of the TRADEOFF between the main metrics of LLMs, agents: latency (how fast it can reach a certain goal or even start it), and reasoning ability usually determined by
- Tokens (unit), not fixed and changes based on language and other factors (0.75 an english word approx.)
  - Input tokens (prompt) (usually way cheaper than output tokens)
  - Output token (on average 5x higher bill compared to input tokens)

## Tools, Platforms & Infrastructure

- Opencode: it has the most basic two modes you will always see: PLAN, and BUILD
- Kilo code = vscode extension, could also be used in terminal, it has 4 modes
- NIM (NVIDIA NIM)
- IBM = one of the oldest companies in IT
- Z series (IBM Z mainframe series), when you hear the word SERVER think of IBM Z series
  ![IBM Z15 mainframe](https://upload.wikimedia.org/wikipedia/commons/4/42/IBM_Z15_mainframe.jpg)
- Vaults in AWS / Azure, they may contain API keys and
- `.env` (structure Clé : valeur)
- API
- Nvidia-key -> benefit from nemotron models

## Ending

- Crew/Team of agents
- Council
- Swarm

- Swarm research mentions (2025-2026): Swarm Intelligence in Multi-Agent Systems (2025); AI Agent Swarms as Researchers (arXiv 2609.35719, 2026); Multi-agent systems powered by LLMs in swarm intelligence (2025).
- AI council research mentions (2025-2026): Council Mode (arXiv 2604.02923); Council of AIs / Facilitator AI (PLOS Digital Health, 2025); ReConcile round-table conference (arXiv 2309.13007, 2023); Society of Minds debate (arXiv 2305.14325, 2023).

## Please download?

- npm
- git

## Create accounts:

- github
- vercel
- NVIDIA (NIM)
- Groq
- Google (Gemini)
- LLM7
