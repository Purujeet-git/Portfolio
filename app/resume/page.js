"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';

export default function ResumePage() {
  return (
    <div className="min-h-screen py-20 px-4 md:px-10 lg:px-20 bg-white text-black print:p-0 print:m-0 selection:bg-black selection:text-white">
      <div className="max-w-4xl mx-auto flex flex-col gap-8 print:block">
        
        {/* Navigation & Actions (Hidden on Print) */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10 print:hidden border-b border-black/10 pb-6"
        >
          <Link href="/" className="text-sm font-bold uppercase tracking-widest hover:underline hover-target">
            ← Back to Portfolio
          </Link>
          <button 
            onClick={() => window.print()}
            className="px-6 py-3 bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-black/80 transition-colors hover-target"
          >
            Save as PDF
          </button>
        </motion.div>

        {/* Resume Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-10"
        >
          
          {/* Header */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl font-black mb-2">Purujeet Kumar</h1>
            <p className="text-sm md:text-base opacity-80 mb-2">
              Phagwara, Punjab | +91 7004759761 | purujeetkr2005@gmail.com
            </p>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <a href="https://www.linkedin.com/in/purujeet-kumar" target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/purujeet-kumar</a>
              <span>|</span>
              <a href="https://github.com/Purujeet-git" target="_blank" rel="noreferrer" className="hover:underline">github.com/Purujeet-git</a>
            </div>
          </div>

          {/* Summary */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Summary</h2>
            <p className="mt-2 text-sm md:text-base leading-relaxed">
              Computer Science undergraduate and full-stack developer who builds AI-powered applications and developer tools with TypeScript, Python and Rust. Has published an open-source package and built projects spanning retrieval-augmented generation (RAG), agent workflows, insurance, finance and mental wellness.
            </p>
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Skills</h2>
            <ul className="flex flex-col gap-2 mt-2 text-sm md:text-base">
              <li><strong>Languages:</strong> TypeScript, JavaScript, Python, Rust, Java, SQL, HTML</li>
              <li><strong>Frameworks:</strong> Next.js, React, FastAPI, LangChain, LangGraph, Vercel AI SDK</li>
              <li><strong>AI:</strong> Retrieval-Augmented Generation (RAG), LLM integration, vector embeddings, Model Context Protocol (MCP)</li>
              <li><strong>Databases:</strong> PostgreSQL, MongoDB, Supabase, Pinecone, sqlite-vec</li>
              <li><strong>Tools:</strong> Git, GitHub, Vercel, NextAuth</li>
              <li><strong>Strengths:</strong> Problem-solving, communication, teamwork, adaptability</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Projects</h2>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">Remember-Code <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| Local-first memory engine for AI coding agents | Rust, MCP, sqlite-vec</span></h3>
              </div>
              <div className="flex flex-wrap gap-3 text-xs md:text-sm opacity-80">
                <a href="https://github.com/Purujeet-git/Remember-Code" target="_blank" rel="noreferrer" className="hover:underline">github.com/Purujeet-git/Remember-Code</a>
                <span>|</span>
                <a href="https://www.npmjs.com/package/remember-code" target="_blank" rel="noreferrer" className="hover:underline">npmjs.com/package/remember-code</a>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Built and published a Rust command-line tool and MCP server that stores reusable code patterns in a local vector database for AI coding assistants.</li>
                <li>Cut billed LLM tokens by 94.5% in a 4-task benchmark on the project’s own codebase using pre-built (warm) memory.</li>
                <li>Distributed prebuilt binaries for Windows, macOS and Linux through npm and GitHub Releases.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">AI Insurance Survey Platform <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| Python, FastAPI, LangGraph, PostgreSQL, Gemini</span></h3>
              </div>
              <div className="flex flex-wrap gap-3 text-xs md:text-sm opacity-80">
                <a href="https://github.com/Purujeet-git/survey-ai-backend" target="_blank" rel="noreferrer" className="hover:underline">github.com/Purujeet-git/survey-ai-backend</a>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Developed a backend that manages insurance surveys and claims, with document handling and report generation.</li>
                <li>Designed a LangGraph workflow covering data extraction, photo analysis, evidence validation and conflict detection.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">Trader OS <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| Crypto tax calculation platform | Next.js, JavaScript</span></h3>
              </div>
              <div className="flex flex-wrap gap-3 text-xs md:text-sm opacity-80">
                <a href="https://github.com/Purujeet-git/Tax_tracking" target="_blank" rel="noreferrer" className="hover:underline">github.com/Purujeet-git/Tax_tracking</a>
                <span>|</span>
                <a href="https://traderos-zeta.vercel.app" target="_blank" rel="noreferrer" className="hover:underline">traderos-zeta.vercel.app</a>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Built integrations for 12 crypto exchanges and normalized their trade data for capital gains calculation.</li>
                <li>Implemented country-specific tax reports for India, the USA, the UK, Canada and Australia.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">Ghost Voice <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| AI mediator for couples communication | Next.js, Vercel AI SDK, Pinecone</span></h3>
              </div>
              <div className="flex flex-wrap gap-3 text-xs md:text-sm opacity-80">
                <a href="https://github.com/Purujeet-git/GhostTalker" target="_blank" rel="noreferrer" className="hover:underline">github.com/Purujeet-git/GhostTalker</a>
                <span>|</span>
                <a href="https://ghost-talker-delta.vercel.app" target="_blank" rel="noreferrer" className="hover:underline">ghost-talker-delta.vercel.app</a>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Built a relationship support application that helps partners express their views and de-escalate conflicts.</li>
                <li>Grounded AI responses with RAG over a Pinecone vector database and added Google and GitHub sign-in.</li>
              </ul>
            </div>
          </div>

          {/* Training */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Training</h2>
            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">AI Engineer Launchpad</h3>
                <span className="text-sm font-medium whitespace-nowrap">Jun 2026 – Jul 2026</span>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Applied LLM integration, RAG, LangChain and database embeddings; built a tool that summarizes CSV files and answers questions about them.</li>
                <li>Trained and evaluated machine learning models, using feature engineering to improve performance by 25% and reducing hallucination by 20%.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Education</h2>
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <p className="font-bold text-lg">Lovely Professional University, Phagwara, Punjab</p>
                  <p className="text-sm md:text-base opacity-80 mt-1">B.Tech in Computer Science | CGPA: 7.5</p>
                </div>
                <span className="text-sm font-medium whitespace-nowrap">Aug 2024 – Present</span>
              </div>
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <p className="font-bold text-lg">D.A.V. Kapildev Public School, Ranchi, Jharkhand</p>
                  <p className="text-sm md:text-base opacity-80 mt-1">Intermediate: 71% (2023 – 2024) | Matriculation: 91% (2021 – 2022)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Certifications</h2>
            <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-2">
              <li>Oracle AI Foundations Associate | Apr 2026</li>
            </ul>
          </div>

        </motion.div>
      </div>
    </div>
  );
}