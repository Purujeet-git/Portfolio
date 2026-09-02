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
              purujeetkr2005@gmail.com | +91 7004759761
            </p>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <a href="https://www.linkedin.com/in/purujeet-kumar" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
              <span>|</span>
              <a href="https://github.com/Purujeet-git" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Skills</h2>
            <ul className="flex flex-col gap-2 mt-2 text-sm md:text-base">
              <li><strong>Languages:</strong> JavaScript, Java, TypeScript, Python, HTML</li>
              <li><strong>Tools/Platforms:</strong> MongoDB, Git, GitHub, PostgreSQL, NextAuth, Vercel, Vector DB, Supabase, NextJS</li>
              <li><strong>Soft Skills:</strong> Problem-Solving, Team Player, Adaptability</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Projects</h2>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">Ghost Voice <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| TypeScript, Vector DB, RAG</span></h3>
                <span className="text-sm font-medium whitespace-nowrap">July '26</span>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Developed an AI-powered relationship and therapy platform that de-escalates conflicts, guides users through relationship challenges, provides personalized individual support, and continuously improves through user interactions and contextual learning.</li>
                <li>Provided a way for couples to resolve their arguments and tries to calm the users about their argument along with providing a solution to their problems.</li>
                <li>Prevented AI Hallucinations and using RAG and made the platform faster using Vector Embedding. The website uses TypeScript along with Vercel AI-SDK to gain best answers.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">Trader OS <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| JavaScript, HTML, Tailwind, GSAP, MongoDB</span></h3>
                <span className="text-sm font-medium whitespace-nowrap">Mar '26</span>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Simplified the tax filing system for crypto traders and provides pdf of their investment and return.</li>
                <li>Normalized the data that is coming from different websites for crypto trading with support of over 5 trading platforms. It produces the tax file with different solutions for different countries with their different rules based on the country of user.</li>
                <li>Helps customers as well as CA firms utilize their time and energy efficiently by returning a format which they just need to make changes in file.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">DSA Quiz <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| JavaScript, HTML, Tailwind, GSAP, MongoDB</span></h3>
                <span className="text-sm font-medium whitespace-nowrap">Jan '26</span>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Developed an interactive DSA learning platform that transforms complex problem-solving concepts into structured quiz-based missions, enabling users to practice by topic and difficulty while tracking their progress toward interview readiness.</li>
                <li>Analyzed and tested the user's ability to answer questions based on Data Structure and Algorithm.</li>
                <li>Provided a way to test the users DSA skills in a quiz format and tests the user's ability to adapt to DSA Questions from Leetcode. It uses JavaScript for Logic, MongoDB for Database and NextAuth for authentication.</li>
              </ul>
            </div>
          </div>

          {/* Training */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Training</h2>
            <div className="flex flex-col gap-1 mt-2">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <h3 className="font-bold text-lg leading-tight">Data Science using Python <span className="font-normal text-sm opacity-80 block md:inline md:ml-2">| Lovely Professional University</span></h3>
                <span className="text-sm font-medium whitespace-nowrap">Jun '26 - Jul '26</span>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-1">
                <li>Understood the various methods and implementation of AI including new features which included LLM integration, RAG implementation, Lang Chain and Database Embedding.</li>
                <li>Developed, trained, and evaluated various Machine Learning models, including Linear Regression, and developed an CSV summary implementation which tells users about the csv and answer to them without reading any line.</li>
                <li>Employed feature engineering techniques to enhance model performance by 25% for predictive analysis and reduced hallucination by 20%.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Education</h2>
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <p className="font-bold text-lg">Bachelor of Technology (Computer Science and Engineering)</p>
                  <p className="text-sm md:text-base opacity-80 mt-1">Lovely Professional University | Phagwara, Punjab | CGPA: 7.54</p>
                </div>
                <span className="text-sm font-medium whitespace-nowrap">Aug '24 - Present</span>
              </div>
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <p className="font-bold text-lg">Intermediate</p>
                  <p className="text-sm md:text-base opacity-80 mt-1">D.A.V Kapildev Public School | Ranchi, Jharkhand | Percentage: 71%</p>
                </div>
                <span className="text-sm font-medium whitespace-nowrap">Mar '20 - May '21</span>
              </div>
            </div>
          </div>

          {/* Certificates & Achievements */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-black uppercase tracking-tight border-b-2 border-black pb-1">Certificates & Achievements</h2>
            <ul className="list-disc ml-5 mt-2 text-sm md:text-base flex flex-col gap-2">
              <li><strong>AI Foundations Associate:</strong> Oracle Cloud Infrastructure (Apr '26)</li>
              <li><strong>Data Structure and Algorithm:</strong> Cipher Schools (Dec '25)</li>
              <li><strong>Achievement:</strong> Solved 100+ DSA questions combining GeeksforGeeks and Leetcode.</li>
            </ul>
          </div>

        </motion.div>
      </div>
    </div>
  );
}