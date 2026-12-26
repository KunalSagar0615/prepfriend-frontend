import { useEffect, useRef, useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, CheckCircle2, Download, Eye, FileBarChart2, FileText, GraduationCap, MessageCircle, Briefcase, RefreshCw, Search, Sparkles, Trash2, Volume2, X } from "lucide-react";
import { jsPDF } from "jspdf";
import toast from "react-hot-toast";
import { Button, Card, Loader } from "../common/UI";
import { useAuth } from "../../context/AuthContext";
import { sessionService } from "../../services/sessionService";
import { conversationService } from "../../services/conversationService";
import { reportService } from "../../services/reportService";
import { customPracticeService } from "../../services/customPracticeService";
import { tongueTwisterService } from "../../services/tongueTwisterService";
import { getErrorMessage } from "../../utils/errorMessages";
import { invalidateDashboardActivity } from "../../utils/dashboardActivity";

const modes = {
  FRIEND: { label: "AI Friend", Icon: MessageCircle },
  ENGLISH_COACH: { label: "AI Teacher", Icon: GraduationCap },
  INTERVIEW: { label: "Interviewer", Icon: Briefcase },
  CUSTOM_PRACTICE: { label: "Custom Practice", Icon: Sparkles },
  TONGUE_TWISTER: { label: "Tongue Twister", Icon: Volume2 },
};
const modeKeys = Object.keys(modes);
const dateText = (value) => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};
const reportTitle = (item) => item.title || "Practice session";
const sourceNames = { conversation: "AI practice", custom: "Custom Practice", tongue: "Tongue Twister" };
const asArray = (x) => Array.isArray(x) ? x : [];
const compareDates = (a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);

function saveTextPdf(title, subtitle, sections, filename) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 22;
  function block(str, size = 11, bold = false) {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(31, 42, 36);
    for (const line of doc.splitTextToSize(String(str ?? ""), pageWidth - 30)) {
      if (y > 273) { doc.addPage(); y = 20; }
      doc.text(line, 15, y);
      y += size * .46;
    }
    y += 4;
  }
  block("PrepFriend", 12, true);
  block(title, 19, true);
  block(subtitle, 10);
  for (const [heading, body] of sections) { block(heading, 12, true); block(body); }
  doc.save(filename);
}

async function downloadItem(item) {
  if (item.source === "conversation") {
    const [conversations, report] = await Promise.all([
      conversationService.getBySession(item.id),
      sessionService.getReport(item.id).catch(() => null),
    ]);
    if (!report) toast("AI summary unavailable; exporting saved conversation feedback.");
    reportService.downloadPdf(item.raw, conversations || [], report);
  } else if (item.source === "custom") {
    const report = await customPracticeService.getReport(item.id);
    const entries = [
      ["Summary", `Status: ${report.status}\nAnswered: ${report.answeredQuestions ?? 0}/${report.totalQuestions ?? 0}\nOverall score: ${report.overallScore ?? "Not scored"}`],
      ["Overall feedback", report.overallAiFeedback || "No overall feedback available."],
      ...asArray(report.questions).flatMap((q, i) => [
        [`Question ${q.questionNumber ?? i + 1}`, q.questionText],
        ...asArray(q.attempts).map((a, j) => [`Attempt ${j + 1}`, `Answer: ${a.userAnswer ?? a.answer ?? a.answerText ?? "Not available"}\nFeedback: ${a.aiFeedback ?? a.feedback ?? "Not available"}\nScore: ${a.score ?? "Not scored"}`]),
      ]),
    ];
    saveTextPdf(reportTitle(item), "Custom Practice | " + dateText(item.date), entries, `prepfriend-custom-${item.id}.pdf`);
  } else {
    saveTextPdf("Tongue Twister", dateText(item.date), [
      ["Passage", item.raw.passage || ""],
      ["Word count", item.raw.wordCount ?? "Not available"],
    ], `prepfriend-tongue-${item.id}.pdf`);
  }
}

export function ReportsLibrary() {
  const { userId } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const mode = modeKeys.includes(params.get("mode")) ? params.get("mode") : "ALL";
  const [items, setItems] = useState([]);
  const [pending, setPending] = useState(["conversation", "custom", "tongue"]);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("newest");
  const [revision, setRevision] = useState(0);
  const [dialog, setDialog] = useState(null);
  const [deletingKey, setDeletingKey] = useState(null);
  const [downloadingKey, setDownloadingKey] = useState(null);
  const modal = useRef(null);

  useEffect(() => {
    if (!userId) return;
    let alive = true;
    const sources = {
      conversation: async () => asArray(await sessionService.getByUserId(userId))
        .filter(s => s.status === "COMPLETED" && modes[s.mode] && s.id != null)
        .map(s => ({ key: `conversation-${s.id}`, source: "conversation", id: s.id, mode: s.mode, title: s.topic, date: s.endTime || s.startTime || s.createdAt, status: s.status, info: s.difficultyLevel ? s.difficultyLevel.toLowerCase() : "Completed practice", raw: s })),
      custom: async () => asArray(await customPracticeService.getSessionHistory())
        .filter(s => s.sessionId != null && ["COMPLETED","ENDED","EXPIRED"].includes(s.status))
        .map(s => ({ key: `custom-${s.sessionId}`, source: "custom", id: s.sessionId, mode: "CUSTOM_PRACTICE", title: s.sessionName, date: s.startedAt, status: s.status, info: `${s.answeredQuestions ?? 0}/${s.totalQuestions ?? 0} answered`, raw: s })),
      tongue: async () => asArray(await tongueTwisterService.getHistory())
        .filter(s => s.passageId != null)
        .map(s => ({ key: `tongue-${s.passageId}`, source: "tongue", id: s.passageId, mode: "TONGUE_TWISTER", title: s.passage || "Tongue Twister passage", date: s.createdAt, status: "SAVED", info: `${s.wordCount ?? 0} words`, raw: s })),
    };
    setItems([]);
    setPending(Object.keys(sources));
    setErrors({});
    for (const [source, load] of Object.entries(sources)) {
      load().then(data => {
        if (alive) setItems(prev => [...prev.filter(item => item.source !== source), ...data]);
      }).catch(error => {
        if (alive) setErrors(prev => ({ ...prev, [source]: getErrorMessage(error) }));
      }).finally(() => {
        if (alive) setPending(prev => prev.filter(key => key !== source));
      });
    }
    return () => { alive = false; };
  }, [userId, revision]);

  useEffect(() => {
    if (dialog && modal.current && !modal.current.open) modal.current.showModal();
    if (!dialog && modal.current?.open) modal.current.close();
  }, [dialog]);
  const counts = useMemo(() => Object.fromEntries(modeKeys.map(key => [key, items.filter(x => x.mode === key).length])), [items]);
  const filtered = useMemo(() => items.filter(x => (mode === "ALL" || x.mode === mode) && (`${x.title} ${modes[x.mode].label}`).toLowerCase().includes(search.trim().toLowerCase())).sort((a, b) => order === "newest" ? compareDates(a, b) : compareDates(b, a)), [items, mode, search, order]);
  const closeDialog = () => { if (deletingKey === null) setDialog(null); };
  const view = (item) => {
    if (item.source === "conversation") navigate(`/reports?session=${item.id}`);
    else if (item.source === "custom") navigate(`/custom-practice/report/${item.id}`);
    else setDialog({ type: "view", item });
  };
  const download = async (item) => {
    setDownloadingKey(item.key);
    try { await downloadItem(item); toast.success("PDF downloaded."); }
    catch (error) { toast.error(getErrorMessage(error)); }
    finally { setDownloadingKey(null); }
  };
  const remove = async () => {
    const item = dialog?.item;
    if (!item || deletingKey !== null) return;
    setDeletingKey(item.key);
    try {
      if (item.source === "conversation") await sessionService.deleteReport(item.id);
      else if (item.source === "custom") await customPracticeService.deleteReport(item.id);
      else await tongueTwisterService.deleteHistory(item.id);
      setItems(prev => prev.filter(entry => entry.key !== item.key));
      setDialog(null);
      invalidateDashboardActivity();
      toast.success("Deleted. Your practice totals are unchanged.");
    } catch (error) { toast.error(getErrorMessage(error)); }
    finally { setDeletingKey(null); }
  };
  const busy = pending.length > 0;
  return (
    <div className="pf-report-library space-y-5">
      <div className="pf-reports-hero">
        <div className="min-w-0">
          <button type="button" onClick={() => navigate("/dashboard")} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"><ArrowLeft size={16}/> Dashboard</button>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Reports &amp; history</h1>
          <p className="mt-2 max-w-lg text-sm leading-6 text-white/80">Review feedback, save PDFs and manage your practice history across all five modes.</p>
        </div>
        <div className="pf-report-total"><FileBarChart2 size={25}/><strong>{busy ? "…" : items.length}</strong><span>Saved reports &amp; passages</span></div>
      </div>
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center gap-2" aria-label="Filter reports by mode">
          {[["ALL","All modes", FileText], ...modeKeys.map(k => [k, modes[k].label, modes[k].Icon])].map(([key,label,Icon]) => <button key={key} type="button" onClick={() => setParams(key === "ALL" ? {} : { mode: key })} aria-pressed={mode === key} className={`pf-mode-filter ${mode === key ? "is-active" : ""}`}><Icon size={16}/>{label}<span>{key === "ALL" ? items.length : counts[key]}</span></button>)}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
          <label className="relative min-w-[180px] flex-1"><Search size={17} className="absolute left-3 top-3 text-slate-400"/><input aria-label="Search reports" placeholder="Search by topic or mode" value={search} onChange={e => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900"/></label>
          <select aria-label="Sort reports" value={order} onChange={e => setOrder(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>
          <Button type="button" variant="secondary" aria-label="Refresh reports" disabled={busy || deletingKey !== null || downloadingKey !== null} onClick={() => setRevision(r => r + 1)}><RefreshCw size={17} className={busy ? "animate-spin" : ""}/><span className="ml-2">Refresh</span></Button>
          {mode === "TONGUE_TWISTER" && filtered.length > 0 && <Button variant="secondary" onClick={() => {
            try { saveTextPdf("Tongue Twister history", "Saved passages", filtered.map((item,i) => [`Passage ${i+1} | ${dateText(item.date)}`, item.raw.passage]), "prepfriend-tongue-twister-history.pdf"); toast.success("History PDF downloaded."); } catch (error) { toast.error(getErrorMessage(error)); }
          }}><Download size={16} className="mr-2"/> Download history</Button>}
        </div>
      </Card>
      {busy && <div role="status" className="flex items-center gap-2 text-sm text-slate-500"><Loader/> Loading {pending.map(s => sourceNames[s]).join(", ")}…</div>}
      {Object.keys(errors).length > 0 && <div role="alert" className="rounded-xl border border-amber-300/50 bg-amber-50 p-4 text-sm text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">Couldn't load {Object.keys(errors).map(s => sourceNames[s]).join(", ")}. Loaded reports are still available. Select Refresh to retry.</div>}
      {!busy && !filtered.length && <Card className="py-12 text-center"><BookOpen className="mx-auto mb-3 text-primary" size={32}/><h2 className="text-lg font-bold">No matching reports</h2><p className="mt-2 text-sm text-slate-500">{search || mode !== "ALL" ? "Try a different search or mode." : "Finished practice reports and saved tongue twister passages will appear here."}</p><Button className="mt-4" variant="secondary" onClick={() => { if (search || mode !== "ALL") { setSearch(""); setParams({}); } else navigate("/dashboard"); }}>{search || mode !== "ALL" ? "Clear filters" : "Explore practice"}</Button></Card>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(item => {
          const { label, Icon } = modes[item.mode];
          return <article className="pf-report-card flex min-w-0 flex-col" key={item.key}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2"><span className="pf-report-icon"><Icon size={20}/></span><span className="truncate text-sm font-bold text-primary dark:text-sky-300">{label}</span></div>
              <button type="button" title="Delete report" aria-label={`Delete ${reportTitle(item)}`} className="pf-delete-icon" disabled={deletingKey !== null || downloadingKey === item.key} onClick={() => setDialog({type:"delete",item})}><Trash2 size={19}/></button>
            </div>
            <h2 className="mt-4 line-clamp-2 min-h-[2.8rem] break-words text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">{reportTitle(item)}</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400"><span className="inline-flex items-center gap-1"><CalendarDays size={14}/>{dateText(item.date)}</span><span>· {item.info}</span></div>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"><CheckCircle2 size={14}/>{item.status.toLowerCase().replace(/^./, c => c.toUpperCase())}</div>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <Button type="button" variant="secondary" className="flex-1 gap-2" onClick={() => view(item)}><Eye size={16}/> View</Button>
              <Button type="button" className="flex-1 gap-2" disabled={downloadingKey !== null || deletingKey === item.key} onClick={() => download(item)}>{downloadingKey === item.key ? <Loader/> : <Download size={16}/>} PDF</Button>
            </div>
          </article>;
        })}
      </div>
      <dialog ref={modal} className="pf-report-dialog" aria-labelledby="report-dialog-title" onCancel={e => {e.preventDefault(); closeDialog();}}>
        {dialog && <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <span className={dialog.type === "delete" ? "pf-delete-icon" : "pf-report-icon"}>{dialog.type === "delete" ? <Trash2 size={22}/> : <Volume2 size={22}/>}</span>
            <button className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close dialog" disabled={deletingKey !== null} onClick={closeDialog}><X size={20}/></button>
          </div>
          <h2 id="report-dialog-title" className="mt-3 text-xl font-bold">{dialog.type === "delete" ? "Permanently delete this item?" : "Tongue Twister passage"}</h2>
          {dialog.type === "delete" ? <>
            <p className="mt-2 line-clamp-3 break-words font-semibold">{reportTitle(dialog.item)}</p>
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">The saved report or passage will be removed. Your recorded sessions and calendar activity will remain intact. This cannot be undone.</p>
            <div className="mt-5 flex flex-wrap justify-end gap-2"><Button variant="secondary" disabled={deletingKey !== null} onClick={closeDialog}>Cancel</Button><Button variant="danger" disabled={deletingKey !== null} onClick={remove}>{deletingKey !== null ? "Deleting…" : "Delete permanently"}</Button></div>
          </> : <>
            <p className="mt-2 text-sm text-slate-500">{dateText(dialog.item.date)} · {dialog.item.info}</p><p className="mt-4 whitespace-pre-wrap break-words leading-7">{dialog.item.raw.passage}</p>
            <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={closeDialog}>Close</Button><Button disabled={downloadingKey !== null} onClick={() => download(dialog.item)}><Download size={16} className="mr-2"/> PDF</Button></div>
          </>}
        </div>}
      </dialog>
    </div>
  );
}
