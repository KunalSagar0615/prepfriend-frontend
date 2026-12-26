import {
  CircleStop,
  Globe,
  MessageSquareText,
  Mic,
  Send,
  Sparkles,
  UserRound,
  Volume2,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Button, Card } from "../common/UI";

/* =========================================================
   Chat Window
   ========================================================= */

export const ChatWindow = ({
  messages,
  questionNumber,
  answer,
  setAnswer,
  onSend,
  onEnd,
  loading,
  title = "Chat Practice",
  suggestedAnswer,
  suggestedAnswerLoading,
  onShowSuggestedAnswer,
  suggestedAnswerError,
  translationMode,
  translatedText,
  translationLoading,
  onTranslationChange,
  translationError,
  showTranslationControls = false,
}) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const latestMessage = messages?.[messages.length - 1];

  return (
    <div className="mx-auto grid max-w-4xl gap-4">
      <Card className="p-4 sm:p-6">
        {/* Header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-primary dark:bg-sky-900/50 dark:text-sky-300">
              <MessageSquareText size={19} />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                {title}
              </h2>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Question {questionNumber || 1}
              </p>
            </div>
          </div>

          {showTranslationControls && (
            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <Globe size={14} className="text-primary dark:text-sky-300" />
              <select
                value={translationMode}
                onChange={(e) => onTranslationChange?.(e.target.value)}
                aria-label="Translation language"
                className="bg-transparent text-xs font-semibold text-slate-800 outline-none dark:text-slate-100 sm:text-sm"
              >
                <option value="ENGLISH">English Only</option>
                <option value="HINDI">English + Hindi</option>
                <option value="MARATHI">English + Marathi</option>
              </select>
            </label>
          )}
        </div>

        {/* Messages */}
        <div className="max-h-[52vh] space-y-4 overflow-y-auto pr-1">
          {messages.map((m, index) => {
            const isLatestQuestion = index === messages.length - 1;
            const userText = m.answer || m.userAnswer;
            const feedbackText = m.feedback || m.aiFeedback;

            return (
              <div key={m.id || index} className="space-y-3">
                {/* AI Question */}
                <div className="rounded-2xl border border-sky-200/80 bg-sky-100/75 p-4 dark:border-sky-900/60 dark:bg-sky-950/35">
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary dark:text-sky-300">
                    AI Prompt · Q{questionNumber || index + 1}
                  </p>
                  <p className="text-[15px] font-semibold leading-relaxed text-slate-900 dark:text-slate-100 sm:text-base">
                    {m.question || m.aiQuestion}
                  </p>

                  {isLatestQuestion && showTranslationControls && (
                    <div className="mt-3">
                      {translationLoading ? (
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Translating…
                        </p>
                      ) : translationError ? (
                        <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                          {translationError}
                        </p>
                      ) : translationMode !== "ENGLISH" && translatedText ? (
                        <p className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
                          {translatedText}
                        </p>
                      ) : null}
                    </div>
                  )}
                </div>

                {/* User Answer — high contrast on both light and dark modes */}
                {userText && (
                  <div className="ml-auto max-w-[92%] rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/90 sm:max-w-[85%]">
                    <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      <UserRound size={12} /> Your Answer
                    </p>
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100 sm:text-[15px]">
                      {userText}
                    </p>
                  </div>
                )}

                {/* AI Feedback */}
                {feedbackText && (
                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/90 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                    <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                      <Sparkles size={12} /> AI Feedback
                    </p>
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-emerald-100">
                      {feedbackText}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="pf-warmup-dot text-primary dark:text-sky-300" />
                <span className="pf-warmup-dot text-primary dark:text-sky-300" />
                <span className="pf-warmup-dot text-primary dark:text-sky-300" />
              </span>
              AI is thinking…
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </Card>

      {/* Composer */}
      <Card className="space-y-3 p-4 sm:p-5">
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your response here…"
          rows={3}
          className="min-h-[104px] w-full resize-y rounded-xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-900 outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:p-4 sm:text-[15px]"
        />

        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={onSend}
            disabled={!answer?.trim() || loading}
            className="gap-2"
          >
            <Send size={16} />
            <span>Send</span>
          </Button>

          <Button
            variant="secondary"
            onClick={onShowSuggestedAnswer}
            disabled={suggestedAnswerLoading || !latestMessage?.aiQuestion}
            className="gap-2"
          >
            <Sparkles size={16} />
            <span>{suggestedAnswerLoading ? "Loading…" : "Suggest Answer"}</span>
          </Button>

          <Button
            variant="danger"
            onClick={onEnd}
            disabled={loading}
            className="ml-auto gap-2"
          >
            <CircleStop size={16} />
            <span>End Session</span>
          </Button>
        </div>

        {suggestedAnswerError && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
            {suggestedAnswerError}
          </p>
        )}

        {suggestedAnswer && (
          <div className="rounded-2xl border border-terracotta/30 bg-terracotta/10 p-4 text-sm text-slate-800 dark:border-terracotta/35 dark:bg-terracotta/15 dark:text-slate-100">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-terracotta-dark dark:text-terracotta-light">
              <Sparkles size={12} /> Suggested Answer
            </p>
            <p className="leading-relaxed">{suggestedAnswer}</p>
          </div>
        )}
      </Card>
    </div>
  );
};

/* =========================================================
   Voice Panel
   ========================================================= */

export const VoicePanel = ({
  question,
  questionNumber,
  listening,
  feedback,
  loading,
  onStart,
  onReplay,
  onSubmit,
  onEnd,
  translationMode,
  translatedText,
  translationLoading,
  onTranslationChange,
  translationError,
  transcriptValue,
  onTranscriptChange,
  showTranslationControls = false,
  suggestedAnswer,
  suggestedAnswerLoading,
  onShowSuggestedAnswer,
  suggestedAnswerError,
}) => (
  <Card className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
    {/* Header */}
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
      <div className="flex items-center gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
            listening
              ? "bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300"
              : "bg-sky-100 text-primary dark:bg-sky-900/50 dark:text-sky-300"
          }`}
        >
          <Mic size={19} />
        </span>
        <div>
          <h2 className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            Voice Practice
          </h2>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Question {questionNumber || 1}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {showTranslationControls && (
          <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <Globe size={14} className="text-primary dark:text-sky-300" />
            <select
              value={translationMode}
              onChange={(e) => onTranslationChange?.(e.target.value)}
              aria-label="Translation language"
              className="bg-transparent text-xs font-semibold text-slate-800 outline-none dark:text-slate-100 sm:text-sm"
            >
              <option value="ENGLISH">English Only</option>
              <option value="HINDI">English + Hindi</option>
              <option value="MARATHI">English + Marathi</option>
            </select>
          </label>
        )}

        {listening && (
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
            Listening…
          </span>
        )}
      </div>
    </div>

    {/* AI Question */}
    <div className="rounded-2xl border border-sky-200/80 bg-sky-100/75 p-4 dark:border-sky-900/60 dark:bg-sky-950/35">
      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary dark:text-sky-300">
        AI Question · Q{questionNumber || 1}
      </p>

      <p className="text-[15px] font-semibold leading-relaxed text-slate-900 dark:text-slate-100 sm:text-base">
        {question}
      </p>

      {showTranslationControls && (
        <div className="mt-3">
          {translationLoading ? (
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Translating question…
            </p>
          ) : translationError ? (
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              {translationError}
            </p>
          ) : translatedText && translatedText !== "ENGLISH" ? (
            <p className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
              {translatedText}
            </p>
          ) : null}
        </div>
      )}
    </div>

    {/* Transcript */}
    <div>
      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
        Your Transcript
      </p>

      <textarea
        value={transcriptValue}
        onChange={(e) => onTranscriptChange?.(e.target.value)}
        placeholder="Tap Speak and say your answer aloud…"
        className="min-h-[120px] w-full resize-y rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-900 outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-[15px]"
      />

      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
        You can edit the recognized text before submitting.
      </p>
    </div>

    {/* Feedback */}
    {feedback && (
      <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/90 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
          <Sparkles size={12} /> AI Feedback
        </p>
        <p className="text-sm leading-relaxed text-slate-800 dark:text-emerald-100">
          {feedback}
        </p>
      </div>
    )}

    {/* Controls */}
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <Button
        onClick={onStart}
        disabled={listening || loading}
        className="gap-2"
      >
        <Mic size={16} />
        <span>{listening ? "Listening…" : "Speak"}</span>
      </Button>

      <Button
        onClick={onSubmit}
        disabled={!transcriptValue?.trim() || loading}
        className="gap-2"
      >
        <Send size={16} />
        <span>Submit</span>
      </Button>

      <Button
        variant="secondary"
        onClick={onShowSuggestedAnswer}
        disabled={suggestedAnswerLoading || !question?.trim()}
        className="gap-2"
      >
        <Sparkles size={16} />
        <span>{suggestedAnswerLoading ? "Loading…" : "Suggest"}</span>
      </Button>

      <Button
        variant="secondary"
        onClick={onReplay}
        disabled={loading}
        className="gap-2"
      >
        <Volume2 size={16} />
        <span>Replay</span>
      </Button>

      <Button
        variant="danger"
        onClick={onEnd}
        disabled={loading}
        className="gap-2 sm:ml-auto"
      >
        <CircleStop size={16} />
        <span>End</span>
      </Button>
    </div>

    {suggestedAnswerError && (
      <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
        {suggestedAnswerError}
      </p>
    )}

    {suggestedAnswer && (
      <div className="rounded-2xl border border-terracotta/30 bg-terracotta/10 p-4 text-sm text-slate-800 dark:border-terracotta/35 dark:bg-terracotta/15 dark:text-slate-100">
        <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-terracotta-dark dark:text-terracotta-light">
          <Sparkles size={12} /> Suggested Answer
        </p>
        <p className="leading-relaxed">{suggestedAnswer}</p>
      </div>
    )}
  </Card>
);