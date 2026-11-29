"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ARTIFACT_GALLERY, EDUCATIONAL_QUIZ } from "@/data/educational-features";
import { Award, CheckCircle2, HelpCircle, RotateCcw, X, XCircle } from "lucide-react";
import { ArtifactItem } from "@/types/history";

export function ArtifactDiscoveryGallery() {
  const [modalArtifact, setModalArtifact] = useState<ArtifactItem | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ARTIFACT_GALLERY.map((item) => (
          <article
            key={item.id}
            className="group rounded-xl border border-gold/25 bg-charcoal/90 overflow-hidden shadow-museum-card flex flex-col justify-between"
          >
            <div className="relative h-64 w-full overflow-hidden bg-obsidian">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 text-[11px] uppercase tracking-inscription px-2.5 py-1 rounded bg-obsidian/85 border border-gold/30 text-gold">
                {item.date}
              </span>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h4 className="font-display text-xl text-warmwhite">
                  {item.name}
                </h4>
                <p className="text-xs text-gold-light">{item.currentMuseum}</p>
                <p className="text-sm text-sandstone/90 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalArtifact(item)}
                className="self-start px-4 py-2 rounded border border-gold/45 bg-gold/10 text-xs uppercase tracking-inscription text-warmwhite hover:bg-gold hover:text-obsidian transition-colors font-medium"
              >
                Inspect Curatorial Dossier
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Artifact Inspection Modal */}
      {modalArtifact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artifact-modal-title"
          className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalArtifact(null)}
        >
          <div
            className="max-w-2xl w-full rounded-xl border border-gold/40 bg-charcoal p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-inscription text-gold">
                  Curatorial Conservation Record
                </span>
                <h3
                  id="artifact-modal-title"
                  className="font-display text-2xl text-warmwhite mt-1"
                >
                  {modalArtifact.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close artifact modal"
                onClick={() => setModalArtifact(null)}
                className="p-2 rounded border border-white/15 text-sandstone hover:text-warmwhite hover:border-gold"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-64 w-full rounded-lg overflow-hidden border border-white/10">
              <Image
                src={modalArtifact.image}
                alt={modalArtifact.imageAlt}
                fill
                sizes="700px"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded bg-obsidian/70 border border-white/10">
                <span className="block text-sandstone/70 uppercase text-[10px]">
                  Provenance
                </span>
                <span className="text-warmwhite">{modalArtifact.provenance}</span>
              </div>
              <div className="p-3 rounded bg-obsidian/70 border border-white/10">
                <span className="block text-sandstone/70 uppercase text-[10px]">
                  Material &amp; Dimensions
                </span>
                <span className="text-warmwhite">
                  {modalArtifact.material} ({modalArtifact.dimensions})
                </span>
              </div>
            </div>

            <div className="space-y-2 text-sm text-desert/90 leading-relaxed">
              <p>{modalArtifact.description}</p>
              <p className="p-3.5 rounded bg-obsidian/80 border border-gold/25 text-xs text-sandstone">
                <strong className="text-gold">Historical Significance: </strong>
                {modalArtifact.significance}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ArchaeologicalQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = EDUCATIONAL_QUIZ[currentIdx];

  const handleSelect = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < EDUCATIONAL_QUIZ.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <div className="rounded-xl border border-gold/30 bg-charcoal/95 p-6 sm:p-8 shadow-museum-card space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-gold" />
          <h3 className="font-display text-xl sm:text-2xl text-warmwhite">
            Egyptology Field Assessment
          </h3>
        </div>
        <span className="text-xs uppercase tracking-inscription text-gold font-medium">
          {completed
            ? "Assessment Complete"
            : `Question ${currentIdx + 1} of ${EDUCATIONAL_QUIZ.length}`}
        </span>
      </div>

      {completed ? (
        <div className="py-8 text-center space-y-5">
          <Award className="w-12 h-12 text-gold mx-auto" />
          <h4 className="font-display text-3xl text-warmwhite">
            Score: {score} / {EDUCATIONAL_QUIZ.length}
          </h4>
          <p className="text-sm text-desert max-w-lg mx-auto">
            {score >= 5
              ? "Master Overseer of Akhet-Khufu! Your command of Fourth Dynasty epigraphy, muon radiography, and Giza stratigraphy is exemplary."
              : "Solid archaeological fieldwork. Review the cited dossiers across the exhibition to master Old Kingdom engineering."}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-inscription hover:bg-gold-light transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Field Assessment</span>
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <p className="font-editorial text-2xl text-warmwhite leading-snug">
            {currentQuestion.question}
          </p>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              let stateClasses =
                "border-white/10 bg-obsidian/70 text-desert hover:border-gold/45";

              if (selectedOption !== null) {
                if (isCorrect) {
                  stateClasses =
                    "border-emerald-400/70 bg-emerald-500/15 text-warmwhite font-medium";
                } else if (isChosen) {
                  stateClasses =
                    "border-rose-400/70 bg-rose-500/15 text-rose-100";
                } else {
                  stateClasses = "border-white/5 bg-obsidian/40 text-sandstone/50";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 rounded-lg border text-sm transition-all flex items-center justify-between gap-3 ${stateClasses}`}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {selectedOption !== null && isChosen && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="p-4 rounded-lg border border-gold/30 bg-obsidian/85 space-y-2">
              <p className="text-xs text-desert leading-relaxed">
                <strong className="text-gold">Archaeological Explanation: </strong>
                {currentQuestion.explanation}
              </p>
              <p className="text-[11px] text-sandstone/70 italic">
                Source: {currentQuestion.sourceCitation}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-inscription hover:bg-gold-light transition-colors"
                >
                  {currentIdx + 1 < EDUCATIONAL_QUIZ.length
                    ? "Next Question →"
                    : "View Final Score →"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
