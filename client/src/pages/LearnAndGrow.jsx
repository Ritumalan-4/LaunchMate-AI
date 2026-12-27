import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Megaphone,
  Target,
  Search,
  Users,
  Award,
  Flame,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Clock,
  HelpCircle,
  Sparkles,
  Loader2,
  X
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

const ICON_MAP = {
  Megaphone,
  Target,
  Search,
  Users
};

export const LearnAndGrow = () => {
  const { activeProject, learningProgress, refreshLearning } = useProject();
  const [modules, setModules] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [knowledgeLevel, setKnowledgeLevel] = useState("Beginner");
  const [personalizedRecs, setPersonalizedRecs] = useState(null);
  const [loadingRecs, setLoadingRecs] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurriculum = async () => {
      try {
        setLoading(true);
        const res = await api.getCurriculum();
        if (res.success && res.modules) {
          setModules(res.modules);
        }
      } catch (err) {
        console.error("Error fetching curriculum:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCurriculum();
  }, []);

  const handleOpenLesson = (lesson) => {
    setActiveLesson(lesson);
    setSelectedQuizAnswer(null);
    setQuizResult(null);
  };

  const handleCompleteLesson = async (lessonId) => {
    try {
      const res = await api.completeLesson(lessonId);
      if (res.success) {
        await refreshLearning();
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 }
        });
      }
    } catch (err) {
      console.error("Error marking lesson complete:", err);
    }
  };

  const handleSubmitQuiz = async () => {
    if (selectedQuizAnswer === null || !activeLesson?.quiz) return;
    try {
      const res = await api.submitQuiz(activeLesson.quiz.id, selectedQuizAnswer);
      if (res.success) {
        setQuizResult(res);
        await refreshLearning();
        if (res.isCorrect) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }
    } catch (err) {
      console.error("Error submitting quiz:", err);
    }
  };

  const handleGetPersonalizedPath = async () => {
    if (!activeProject) return;
    try {
      setLoadingRecs(true);
      const res = await api.recommendLearning(activeProject.id, knowledgeLevel);
      if (res.success && res.recommendation) {
        setPersonalizedRecs(res.recommendation);
      }
    } catch (err) {
      console.error("Error recommending learning:", err);
    } finally {
      setLoadingRecs(false);
    }
  };

  const completedSet = new Set(learningProgress.completedLessons || []);
  const totalLessons = modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
  const completedCount = completedSet.size;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto animate-fadeIn">
      {/* Top Banner: Educational Overview & Stats */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-brand-900 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-blue-200 text-xs font-semibold border border-white/10">
            <GraduationCap className="w-3.5 h-3.5 text-blue-300" />
            <span>Startup Academy & Marketing Masterclasses</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Learn & Grow Your Startup Skills
          </h1>
          <p className="text-blue-100/90 text-sm leading-relaxed">
            Master the foundational principles of digital marketing, customer acquisition, positioning, and unit economics designed specifically for early-stage founders.
          </p>
        </div>

        {/* Stats Chips */}
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
          <div className="text-center px-3 border-r border-white/20">
            <div className="text-2xl font-black text-amber-400 flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 fill-amber-400" />
              <span>{learningProgress.streakDays || 1}d</span>
            </div>
            <div className="text-[10px] uppercase font-bold text-blue-200">Daily Streak</div>
          </div>
          <div className="text-center px-3 border-r border-white/20">
            <div className="text-2xl font-black text-white">{learningProgress.xpPoints || 150}</div>
            <div className="text-[10px] uppercase font-bold text-blue-200">Founder XP</div>
          </div>
          <div className="text-center px-3">
            <div className="text-2xl font-black text-emerald-400">{progressPercent}%</div>
            <div className="text-[10px] uppercase font-bold text-blue-200">Mastered</div>
          </div>
        </div>
      </div>

      {/* Personalized Learning Agent Advisor Widget */}
      <div className="p-6 bg-gradient-to-r from-brand-50 to-blue-50/60 rounded-2xl border border-brand-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Personalized Learning Recommendation
              </h2>
              <p className="text-xs text-slate-600">
                Let the Startup Learning Agent tailor lessons for <strong>{activeProject ? activeProject.title : "your idea"}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={knowledgeLevel}
              onChange={(e) => setKnowledgeLevel(e.target.value)}
              className="text-xs px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="Beginner">Level: Beginner Founder</option>
              <option value="Intermediate">Level: Intermediate Operator</option>
              <option value="Advanced">Level: Advanced Growth</option>
            </select>
            <button
              onClick={handleGetPersonalizedPath}
              disabled={loadingRecs || !activeProject}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition flex items-center gap-1.5 disabled:opacity-50"
            >
              {loadingRecs ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Agent Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Custom Path</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Personalized recommendations output */}
        {personalizedRecs && (
          <div className="pt-4 border-t border-brand-200/60 space-y-4 text-xs animate-fadeIn">
            <p className="p-3 bg-white rounded-xl border border-brand-200 text-slate-700 leading-relaxed font-medium">
              💡 {personalizedRecs.diagnosticSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {personalizedRecs.recommendedModules?.map((mod, i) => (
                <div key={i} className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="font-bold text-slate-900 text-sm">{mod.moduleTitle}</div>
                  <p className="text-slate-600 text-[11px]">{mod.whyImportantForThisIdea}</p>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="font-semibold text-brand-700">Action Task:</span>
                    <p className="text-slate-700 text-[11px] mt-0.5">{mod.actionTask}</p>
                  </div>
                </div>
              ))}
            </div>

            {personalizedRecs.immediate48HourTasks && (
              <div className="p-4 bg-white rounded-xl border border-blue-200">
                <div className="font-bold text-blue-900 mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>Immediate 48-Hour Micro-Tasks</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personalizedRecs.immediate48HourTasks.map((task, i) => (
                    <div key={i} className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100">
                      <div className="font-semibold text-slate-900">{task.title}</div>
                      <div className="text-[11px] text-slate-500">Deliverable: {task.deliverable}</div>
                      <div className="text-[10px] text-blue-600 font-bold mt-1">Est: {task.estimatedMinutes} mins</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modules Curriculum Grid */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Curated Startup Modules</h2>
          <p className="text-xs text-slate-500">Bite-sized, practical lessons followed by actionable founder exercises</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod) => {
            const Icon = ICON_MAP[mod.icon] || BookOpen;
            const completedInModule = mod.lessons?.filter(l => completedSet.has(l.id)).length || 0;

            return (
              <div
                key={mod.id}
                className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4 hover:border-brand-200 transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded font-bold uppercase bg-slate-100 text-slate-700">
                          {mod.category}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded font-bold uppercase bg-brand-50 text-brand-700">
                          {mod.level}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{mod.title}</h3>
                    </div>
                  </div>

                  <span className="text-xs text-slate-400 font-medium">{mod.duration}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {mod.description}
                </p>

                {/* Lessons in this module */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-1">
                    <span>Lessons</span>
                    <span>{completedInModule} / {mod.lessons?.length || 0} Complete</span>
                  </div>

                  {mod.lessons?.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        onClick={() => handleOpenLesson(lesson)}
                        className="p-3 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 flex items-center justify-between cursor-pointer transition group"
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className={`w-4 h-4 ${isDone ? 'text-emerald-500 fill-emerald-100' : 'text-slate-300'}`}
                          />
                          <div>
                            <div className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition">
                              {lesson.title}
                            </div>
                            <div className="text-[10px] text-slate-400">{lesson.readTime} reading time</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-xs font-semibold text-brand-600">
                          <span>{isDone ? "Review" : "Start"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Lesson & Quiz Reader Modal */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-brand-600" />
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">{activeLesson.title}</h3>
              </div>
              <button
                onClick={() => setActiveLesson(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lesson Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed">
              {/* Reading Content */}
              <div className="prose prose-slate prose-sm max-w-none space-y-3">
                {activeLesson.content.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('### ')) {
                    return <h3 key={idx} className="text-base font-bold text-slate-900 mt-4 mb-2">{paragraph.replace('### ', '')}</h3>;
                  }
                  if (paragraph.startsWith('#### ')) {
                    return <h4 key={idx} className="text-sm font-bold text-brand-900 mt-3 mb-1">{paragraph.replace('#### ', '')}</h4>;
                  }
                  return <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed">{paragraph}</p>;
                })}
              </div>

              {/* Founder Assignment Box */}
              {activeLesson.assignment && (
                <div className="p-4 bg-brand-50 border border-brand-200 rounded-xl space-y-1.5">
                  <div className="text-xs font-bold text-brand-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-brand-600" /> Practical Founder Exercise
                  </div>
                  <p className="text-xs text-brand-950 font-medium">
                    {activeLesson.assignment}
                  </p>
                </div>
              )}

              {/* Interactive Quiz Box */}
              {activeLesson.quiz && (
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <HelpCircle className="w-4 h-4 text-brand-600" /> Knowledge Check (+30 XP)
                  </div>
                  <p className="text-xs font-bold text-slate-900">
                    {activeLesson.quiz.question}
                  </p>

                  <div className="space-y-2">
                    {activeLesson.quiz.options?.map((opt, i) => {
                      const isSelected = selectedQuizAnswer === i;
                      const hasSubmitted = quizResult !== null;
                      const isCorrectAnswer = i === activeLesson.quiz.correctIndex;

                      let buttonStyle = "border-slate-200 bg-white text-slate-700 hover:border-brand-300";
                      if (isSelected) buttonStyle = "border-brand-600 bg-brand-50 text-brand-900 font-bold";
                      if (hasSubmitted) {
                        if (isCorrectAnswer) buttonStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                        else if (isSelected) buttonStyle = "border-red-500 bg-red-50 text-red-900 font-bold";
                      }

                      return (
                        <button
                          key={i}
                          disabled={hasSubmitted}
                          onClick={() => setSelectedQuizAnswer(i)}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition flex items-center justify-between ${buttonStyle}`}
                        >
                          <span>{opt}</span>
                          {hasSubmitted && isCorrectAnswer && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {!quizResult ? (
                    <button
                      onClick={handleSubmitQuiz}
                      disabled={selectedQuizAnswer === null}
                      className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-sm transition disabled:opacity-50"
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <div className={`p-3 rounded-xl text-xs ${quizResult.isCorrect ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-red-50 border border-red-200 text-red-900'}`}>
                      <div className="font-bold mb-1">
                        {quizResult.isCorrect ? "🎉 Correct! +30 XP" : "❌ Not quite right"}
                      </div>
                      <p>{quizResult.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-slate-50">
              <span className="text-xs text-slate-500">
                {completedSet.has(activeLesson.id) ? "✅ Lesson marked as completed" : "Earn 50 XP upon completion"}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    handleCompleteLesson(activeLesson.id);
                    setActiveLesson(null);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-xl text-xs font-bold shadow-sm transition"
                >
                  Mark Complete & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
