import React, { useState } from "react";
import { Plus, X, BookOpen, User, Brain, Target } from "lucide-react";
import { UserData } from "../types";
import { cn } from "../lib/utils";

interface CareerFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

export default function CareerForm({ onSubmit, isLoading }: CareerFormProps) {
  const [formData, setFormData] = useState<UserData>({
    name: "",
    educationLevel: "Class X",
    skills: [],
    interests: [],
    academicMarks: [{ subject: "", score: 0 }],
  });

  const [newSkill, setNewSkill] = useState("");
  const [newInterest, setNewInterest] = useState("");

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newSkill.trim()) {
      e.preventDefault();
      if (!formData.skills.includes(newSkill.trim())) {
        setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
      }
      setNewSkill("");
    }
  };

  const handleAddInterest = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newInterest.trim()) {
      e.preventDefault();
      if (!formData.interests.includes(newInterest.trim())) {
        setFormData({ ...formData, interests: [...formData.interests, newInterest.trim()] });
      }
      setNewInterest("");
    }
  };

  const handleAddSubject = () => {
    setFormData({
      ...formData,
      academicMarks: [...formData.academicMarks, { subject: "", score: 0 }],
    });
  };

  const handleRemoveSubject = (index: number) => {
    const newMarks = formData.academicMarks.filter((_, i) => i !== index);
    setFormData({ ...formData, academicMarks: newMarks });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <User className="h-5 w-5" />
            <h3 className="font-semibold">Personal Information</h3>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Full Name</label>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Education Level</label>
            <select
              className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              value={formData.educationLevel}
              onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
            >
              <option>Class X</option>
              <option>Class XII</option>
              <option>Undergraduate</option>
              <option>Postgraduate</option>
            </select>
          </div>
        </div>

        {/* Academic Marks */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-indigo-600">
              <BookOpen className="h-5 w-5" />
              <h3 className="font-semibold">Academic Data</h3>
            </div>
            <button
              type="button"
              onClick={handleAddSubject}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <Plus className="h-3 w-3" /> Add Subject
            </button>
          </div>
          <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
            {formData.academicMarks.map((mark, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Subject"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-indigo-500"
                  value={mark.subject}
                  onChange={(e) => {
                    const newMarks = [...formData.academicMarks];
                    newMarks[index].subject = e.target.value;
                    setFormData({ ...formData, academicMarks: newMarks });
                  }}
                />
                <input
                  type="number"
                  required
                  min="0"
                  max="100"
                  placeholder="Score"
                  className="w-20 rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-indigo-500"
                  value={mark.score || ""}
                  onChange={(e) => {
                    const newMarks = [...formData.academicMarks];
                    newMarks[index].score = parseInt(e.target.value) || 0;
                    setFormData({ ...formData, academicMarks: newMarks });
                  }}
                />
                {formData.academicMarks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSubject(index)}
                    className="text-slate-400 hover:text-red-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <Brain className="h-5 w-5" />
            <h3 className="font-semibold">Skills</h3>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="Type a skill and press Enter"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={handleAddSkill}
            />
            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        skills: formData.skills.filter((s) => s !== skill),
                      })
                    }
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <Target className="h-5 w-5" />
            <h3 className="font-semibold">Interests</h3>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="Type an interest and press Enter"
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              onKeyDown={handleAddInterest}
            />
            <div className="flex flex-wrap gap-2">
              {formData.interests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600"
                >
                  {interest}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        interests: formData.interests.filter((i) => i !== interest),
                      })
                    }
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            "group relative flex items-center gap-2 overflow-hidden rounded-full bg-indigo-600 px-8 py-3 font-bold text-white shadow-xl transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-70",
            isLoading && "cursor-not-allowed"
          )}
        >
          {isLoading ? (
            <>
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <span>Get Recommendations</span>
              <Target className="h-5 w-5 transition-transform group-hover:scale-110" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
