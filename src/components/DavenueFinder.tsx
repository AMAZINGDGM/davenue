"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, type Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

// ============================================================
// DAVENUE — DavenueFinder Component
// AI-style product recommendation quiz using LOCAL LOGIC ONLY.
//
// HOW IT WORKS:
// The user answers 4 questions. Each answer maps to recommendation tags.
// Products are scored by counting how many of their recommendationTags
// match the selected tags. Top 3 matches are returned.
//
// ⚡ WHERE TO ADD REAL AI (FUTURE):
// Replace the `scoreProducts()` function with an API call to:
//   - OpenAI GPT-4 with a system prompt
//   - Google Gemini API
//   - Anthropic Claude API
// Pass the user's answers as a prompt, and return product slugs.
// The rest of the UI can remain the same.
// ============================================================

// ── Quiz Questions ──
interface QuizOption {
  label: string;
  tags: string[];
  icon: React.ReactNode;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "What are you looking for?",
    options: [
      { label: "Fragrance", tags: ["fragrance"], icon: <FragranceIcon /> },
      { label: "Tech Item", tags: ["tech"], icon: <TechIcon /> },
      { label: "Fashion / Grooming", tags: ["fashion"], icon: <StyleIcon /> },
      { label: "Preloved Deal", tags: ["preloved"], icon: <PrelovedIcon /> },
      { label: "Gift", tags: ["gift"], icon: <GiftIcon /> },
    ],
  },
  {
    id: "q2",
    question: "What vibe do you want?",
    options: [
      { label: "Premium", tags: ["premium"], icon: <StarIcon /> },
      { label: "Minimal", tags: ["minimal"], icon: <MinimalIcon /> },
      { label: "Bold", tags: ["bold"], icon: <BoldIcon /> },
      { label: "Clean", tags: ["clean"], icon: <CleanIcon /> },
      { label: "Affordable", tags: ["affordable"], icon: <AffordableIcon /> },
      { label: "Unique", tags: ["unique"], icon: <UniqueIcon /> },
    ],
  },
  {
    id: "q3",
    question: "What matters most to you?",
    options: [
      { label: "Price", tags: ["budget", "affordable"], icon: <PriceIcon /> },
      { label: "Condition", tags: ["condition", "preloved"], icon: <ConditionIcon /> },
      { label: "Style", tags: ["style"], icon: <StyleIcon /> },
      { label: "Function", tags: ["function"], icon: <FunctionIcon /> },
      { label: "Brand", tags: ["brand", "premium"], icon: <BrandIcon /> },
    ],
  },
  {
    id: "q4",
    question: "What is your budget range?",
    options: [
      { label: "Budget (< Rp200.000)", tags: ["budget"], icon: <BudgetLowIcon /> },
      { label: "Mid-range (Rp200K – 500K)", tags: ["mid-range"], icon: <BudgetMidIcon /> },
      { label: "Premium (> Rp500.000)", tags: ["premium"], icon: <BudgetHighIcon /> },
    ],
  },
];

// ── Local Scoring Logic ──
// ⚡ FUTURE AI: Replace this function with an API call to OpenAI/Claude/Gemini
function scoreProducts(selectedTags: string[]): Product[] {
  const scored = products.map((product) => {
    let score = 0;
    for (const tag of selectedTags) {
      if (product.recommendationTags.includes(tag)) {
        score++;
      }
    }
    return { product, score };
  });

  // Sort by score descending, filter out 0-score products
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.product);
}

// ── Main Component ──
export default function DavenueFinder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<QuizOption[][]>([]);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const totalSteps = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const progress = (currentStep / totalSteps) * 100;

  function handleOptionSelect(option: QuizOption) {
    const newAnswers = [...selectedAnswers];
    const stepAnswers = newAnswers[currentStep] || [];

    // Toggle selection (allow multiple in Q2/Q3, single for Q1/Q4)
    const isQ1orQ4 = currentStep === 0 || currentStep === 3;
    if (isQ1orQ4) {
      newAnswers[currentStep] = [option];
    } else {
      const index = stepAnswers.findIndex((a) => a.label === option.label);
      if (index >= 0) {
        newAnswers[currentStep] = stepAnswers.filter((a) => a.label !== option.label);
      } else {
        newAnswers[currentStep] = [...stepAnswers, option];
      }
    }
    setSelectedAnswers(newAnswers);
  }

  function isSelected(option: QuizOption): boolean {
    return (selectedAnswers[currentStep] || []).some((a) => a.label === option.label);
  }

  function canProceed(): boolean {
    return (selectedAnswers[currentStep] || []).length > 0;
  }

  function handleNext() {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  }

  function handleBack() {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  }

  function handleFinish() {
    setIsAnalyzing(true);

    // Collect all selected tags
    const allTags = selectedAnswers.flat().flatMap((a) => a.tags);

    // ⚡ FUTURE AI: Replace setTimeout + scoreProducts() with:
    // const response = await fetch('/api/davenue-finder', {
    //   method: 'POST',
    //   body: JSON.stringify({ answers: selectedAnswers })
    // });
    // const data = await response.json();
    // setRecommendations(data.products);
    // setIsAnalyzing(false);
    // setIsComplete(true);

    // Simulate "thinking" delay
    setTimeout(() => {
      const results = scoreProducts(allTags);
      setRecommendations(results);
      setIsAnalyzing(false);
      setIsComplete(true);
    }, 1800);
  }

  function handleReset() {
    setCurrentStep(0);
    setSelectedAnswers([]);
    setRecommendations([]);
    setIsComplete(false);
    setIsAnalyzing(false);
  }

  return (
    <div
      className="max-w-2xl mx-auto rounded-2xl overflow-hidden"
      style={{
        background: "#060d1c",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
    >
      {/* Header */}
      <div
        className="p-6 pb-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <FinderHeaderIcon />
          </div>
          <span
            className="text-xs font-outfit font-semibold tracking-[0.2em] uppercase"
            style={{ color: "#5e6e82" }}
          >
            Davenue Finder
          </span>
        </div>
        <p
          className="text-xs mt-3 pb-5"
          style={{ color: "#3d4e60", fontFamily: "Inter, sans-serif" }}
        >
          {isComplete
            ? "Analysis complete — here are your best matches."
            : isAnalyzing
            ? "Analyzing your preferences..."
            : `Question ${currentStep + 1} of ${totalSteps}`}
        </p>

        {/* Progress bar */}
        {!isComplete && !isAnalyzing && (
          <div className="h-px mb-0" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div
              className="h-full"
              style={{
                background: "rgba(255,255,255,0.25)",
                width: `${progress}%`,
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {/* Analyzing screen */}
          {isAnalyzing && (
            <AnalyzingScreen key="analyzing" />
          )}

          {/* Results screen */}
          {isComplete && !isAnalyzing && (
            <ResultsScreen
              key="results"
              recommendations={recommendations}
              onReset={handleReset}
            />
          )}

          {/* Quiz screen */}
          {!isComplete && !isAnalyzing && (
            <QuizScreen
              key={`question-${currentStep}`}
              question={currentQuestion}
              onSelect={handleOptionSelect}
              isSelected={isSelected}
              onNext={handleNext}
              onBack={handleBack}
              canProceed={canProceed()}
              currentStep={currentStep}
              isLastStep={currentStep === totalSteps - 1}
              isMultiSelect={currentStep !== 0 && currentStep !== 3}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── Sub-screens ──

function QuizScreen({
  question,
  onSelect,
  isSelected,
  onNext,
  onBack,
  canProceed,
  currentStep,
  isLastStep,
  isMultiSelect,
}: {
  question: QuizQuestion;
  onSelect: (option: QuizOption) => void;
  isSelected: (option: QuizOption) => boolean;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
  currentStep: number;
  isLastStep: boolean;
  isMultiSelect: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-xl font-outfit font-bold text-white mb-2">
        {question.question}
      </h3>
      <p className="text-xs mb-5" style={{ color: "#3d4e60", fontFamily: "Inter, sans-serif" }}>
        {isMultiSelect ? "Select all that apply" : "Select one"}
      </p>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        {question.options.map((option) => {
          const selected = isSelected(option);
          return (
            <button
              key={option.label}
              onClick={() => onSelect(option)}
              className="flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 text-sm"
              style={{
                background: selected
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(255,255,255,0.03)",
                border: selected
                  ? "1px solid rgba(255,255,255,0.2)"
                  : "1px solid rgba(255,255,255,0.07)",
                color: selected ? "white" : "#4a6080",
              }}
              aria-pressed={selected}
              id={`finder-option-${option.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              <span className="flex-shrink-0 opacity-70">{option.icon}</span>
              <span className="font-inter text-xs font-medium">{option.label}</span>
              {selected && (
                <span className="ml-auto flex-shrink-0">
                  <CheckSmIcon />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        {currentStep > 0 && (
          <button
            onClick={onBack}
            className="btn-outline text-xs py-2.5 px-5"
            id="finder-back-button"
          >
            ← Back
          </button>
        )}
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="btn-primary text-xs py-2.5 px-6 ml-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
          id={isLastStep ? "finder-submit-button" : "finder-next-button"}
        >
          {isLastStep ? "Find My Match →" : "Next →"}
        </button>
      </div>
    </motion.div>
  );
}

function AnalyzingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-16 gap-6"
    >
      {/* Pulse animation */}
      <div className="relative w-14 h-14">
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
        <div
          className="relative w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <SearchIcon />
        </div>
      </div>

      <div className="text-center">
        <p className="text-base font-outfit font-semibold text-white mb-2">
          Analyzing your style...
        </p>
        {/* ⚡ FUTURE AI: This is where the AI API call happens */}
        <p className="text-xs" style={{ color: "#3d4e60", fontFamily: "Inter, sans-serif" }}>
          Matching your preferences with our catalog
        </p>
      </div>

      {/* Animated dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.3)" }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function ResultsScreen({
  recommendations,
  onReset,
}: {
  recommendations: Product[];
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-lg font-outfit font-bold text-white mb-1">
        Your Davenue Matches
      </h3>
      <p
        className="text-xs mb-6"
        style={{ color: "#3d4e60", fontFamily: "Inter, sans-serif" }}
      >
        Based on your preferences, we recommend:
      </p>

      {recommendations.length === 0 ? (
        <div className="text-center py-8">
          <p
            className="text-sm mb-4"
            style={{ color: "#4a6080", fontFamily: "Inter, sans-serif" }}
          >
            No exact matches found. Browse our full collection instead.
          </p>
          <Link href="/products" className="btn-primary text-xs py-2.5 px-6">
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="space-y-3 mb-6">
          {recommendations.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Rank */}
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-outfit font-bold"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {index + 1}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <span
                  className="text-[10px] font-outfit font-semibold tracking-[0.15em] uppercase block mb-0.5"
                  style={{ color: "#3d4e60" }}
                >
                  {product.category}
                </span>
                <p className="text-sm font-outfit font-semibold text-white truncate">
                  {product.name}
                </p>
                <p className="text-xs font-inter text-white/60">
                  {formatPrice(product.price)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                <Link
                  href={`/products/${product.slug}`}
                  className="text-xs font-inter font-medium px-3 py-1.5 rounded-lg transition-all"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#6a7a9e",
                  }}
                  id={`finder-result-view-${product.id}`}
                  aria-label={`View ${product.name} details`}
                >
                  View
                </Link>
                <a
                  href={product.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-inter font-semibold px-3 py-1.5 rounded-lg transition-opacity hover:opacity-85"
                  style={{
                    background: "#EE4D2D",
                    color: "white",
                  }}
                  id={`finder-result-buy-${product.id}`}
                  aria-label={`Buy ${product.name} on Shopee`}
                >
                  Buy
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="btn-outline text-xs py-2.5 px-5"
          id="finder-restart-button"
        >
          ↺ Try Again
        </button>
        <Link
          href="/products"
          className="btn-primary text-xs py-2.5 px-5 ml-auto"
          id="finder-browse-all-button"
        >
          Browse All
        </Link>
      </div>
    </motion.div>
  );
}

// ── SVG Icon Library — all 16×16, 1.5 stroke, #6a7a9e ──

const ICON_STYLE = {
  color: "#6a7a9e",
};

function FragranceIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <rect x="7" y="8" width="10" height="14" rx="2" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      <line x1="12" y1="3" x2="12" y2="1" />
      <path d="M10 3h4" />
    </svg>
  );
}

function TechIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function PrelovedIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function StyleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MinimalIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function BoldIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
      <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    </svg>
  );
}

function CleanIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function AffordableIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function UniqueIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function PriceIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function ConditionIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <path d="M9 12l2 2 4-4" />
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
    </svg>
  );
}

function FunctionIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14" />
    </svg>
  );
}

function BrandIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="2.5" />
    </svg>
  );
}

function BudgetLowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="12" y1="12" x2="12" y2="16" />
      <line x1="10" y1="14" x2="14" y2="14" />
    </svg>
  );
}

function BudgetMidIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="9" y1="14" x2="15" y2="14" />
    </svg>
  );
}

function BudgetHighIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={ICON_STYLE} aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function CheckSmIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "white" }} aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function FinderHeaderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#5e6e82" }} aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.3)" }} aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
