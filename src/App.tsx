import React, { useState } from "react";
import { GoogleGenAI, Type } from "@google/genai";
import Header from "./components/Header";
import CareerForm from "./components/CareerForm";
import RecommendationResult from "./components/RecommendationResult";
import Dashboard from "./components/Dashboard";
import { UserData, RecommendationResponse } from "./types";
import { Sparkles, Brain, Target, GraduationCap, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenAI({ apiKey });

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getRecommendations = async (userData: UserData) => {
    setIsLoading(true);
    setError(null);
    try {
      const model = "gemini-3-flash-preview";
      const prompt = `
        As an expert career counselor, analyze the following student data and provide 3-4 highly personalized career recommendations.
        
        Student Data:
        - Name: ${userData.name}
        - Education Level: ${userData.educationLevel}
        - Skills: ${userData.skills.join(", ")}
        - Interests: ${userData.interests.join(", ")}
        - Academic Performance: ${userData.academicMarks.map(m => `${m.subject}: ${m.score}`).join(", ")}
        
        Provide the response in strict JSON format matching this schema:
        {
          "recommendations": [
            {
              "careerPath": "string",
              "matchPercentage": number (0-100),
              "description": "string (detailed explanation why this fits)",
              "pros": ["string"],
              "cons": ["string"],
              "skillsToAcquire": ["string"],
              "salaryRange": "string (e.g. $60k - $120k)",
              "futureOutlook": "string (e.g. High Growth, Stable)"
            }
          ],
          "summary": "string (a motivational summary of the analysis in markdown)",
          "skillAnalysis": [
            { "skill": "string", "relevance": number (0-100) }
          ]
        }
      `;

      const response = await genAI.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    careerPath: { type: Type.STRING },
                    matchPercentage: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                    cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                    skillsToAcquire: { type: Type.ARRAY, items: { type: Type.STRING } },
                    salaryRange: { type: Type.STRING },
                    futureOutlook: { type: Type.STRING }
                  },
                  required: ["careerPath", "matchPercentage", "description", "pros", "cons", "skillsToAcquire", "salaryRange", "futureOutlook"]
                }
              },
              summary: { type: Type.STRING },
              skillAnalysis: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skill: { type: Type.STRING },
                    relevance: { type: Type.NUMBER }
                  },
                  required: ["skill", "relevance"]
                }
              }
            },
            required: ["recommendations", "summary", "skillAnalysis"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      setRecommendation(result);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
      }, 100);

    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setError("Failed to generate recommendations. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />

      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-bold text-indigo-600 mb-6"
          >
            <Sparkles className="h-4 w-4" />
            <span>Powered by Gemini 3.0</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-black tracking-tight sm:text-6xl mb-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 bg-clip-text text-transparent"
          >
            Discover Your Perfect <br />
            <span className="text-indigo-600">Career Path</span> Today
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-slate-600 leading-relaxed"
          >
            Our advanced AI analyzes your unique skills, interests, and academic background to provide data-driven career recommendations and personalized growth roadmaps.
          </motion.p>
        </section>

        {/* Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Brain, title: "Skill Analysis", desc: "Deep dive into your technical and soft skills." },
            { icon: Target, title: "Precision Match", desc: "98% accuracy in matching your profile to careers." },
            { icon: GraduationCap, title: "Learning Paths", desc: "Step-by-step guides to bridge your skill gaps." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* Form Section */}
        <section className="mx-auto max-w-4xl mb-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Start Your Assessment</h2>
            <p className="text-slate-600">Fill in your details below to get started with your personalized analysis.</p>
          </div>
          <CareerForm onSubmit={getRecommendations} isLoading={isLoading} />
        </section>

        {/* Error Message */}
        {error && (
          <div className="mx-auto max-w-2xl mb-12 rounded-2xl bg-red-50 p-4 text-center text-red-600 border border-red-100">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Results Section */}
        <AnimatePresence>
          {recommendation && (
            <motion.div
              id="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="space-y-16 pt-12 border-t border-slate-200"
            >
              <div className="text-center">
                <h2 className="text-4xl font-black mb-4">Your Personalized Analysis</h2>
                <p className="text-slate-600">Based on your unique profile, here are the best fits for your future.</p>
              </div>
              
              <Dashboard data={recommendation} />
              <RecommendationResult data={recommendation} />
              
              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all"
                >
                  Take Assessment Again <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold">CareerSmart</span>
          </div>
          <p className="text-sm text-slate-500">© 2026 CareerSmart AI. Empowering futures through intelligent guidance.</p>
        </div>
      </footer>
    </div>
  );
}
