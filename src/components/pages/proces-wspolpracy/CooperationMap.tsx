"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AppLink } from "@/components/AppLink";
import {
  BUDGET_PATH_IDS,
  COOPERATION_PDF_BY_ROUTE,
  ENDPOINT_IDS_BY_PATH_AND_BUDGET,
  type BudgetChoiceId,
  type CooperationUi,
  type Endpoint,
  type Path,
  type PathId,
  type ProcesWspolpracyViewContent,
} from "@/data/content/proces-wspolpracy";
import { LucideIcon, type LucideName } from "@/components/LucideIcon";
import { langFromPath } from "@/lib/locale";
import { plannerUrl as plannerUrlFor } from "@/lib/planner";
import styles from "./CooperationMap.module.css";

/*
 * Interaktywna mapa pierwszej współpracy – port komponentu StrefaKlienta.jsx od klienta (24.11.2026).
 * Od 25.11.2026 pod /pl/proces-wspolpracy/ (decyzja Jakuba); Strefa Klienta wróciła do panelu logowania.
 * Zamiast Tailwinda i framer-motion: CSS modules i animacja wejścia w CSS; ikony Lucide wklejone (icons.tsx).
 * Teksty w języku strony przychodzą przez `content` (PL: src/data/content/proces-wspolpracy.tsx, reszta: src/data/i18n/<lang>/).
 * Logika wyboru ścieżek, budżetu i punktów końcowych oraz pobierania PDF jest 1:1 z oryginału.
 */

async function downloadCooperationPdf(pathId: PathId | null, budgetChoiceId: BudgetChoiceId | null, endpointId: string | null) {
  const url = pathId && budgetChoiceId && endpointId ? COOPERATION_PDF_BY_ROUTE[pathId]?.[budgetChoiceId]?.[endpointId] : undefined;
  if (!url) throw new Error("Nie znaleziono PDF dla wybranej ścieżki.");
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Plik PDF nie jest dostępny na serwerze.");
  const blob = await response.blob();
  // W niektórych hostingach błędna ścieżka zwraca HTML z kodem 200.
  const signature = new Uint8Array(await blob.slice(0, 5).arrayBuffer());
  if (String.fromCharCode(...signature) !== "%PDF-") {
    throw new Error("Serwer nie zwrócił prawidłowego PDF.");
  }
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = url.split("/").pop() ?? "dokument.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
}

/** Adres konfiguratora w języku bieżącej strony. */
const usePlannerUrl = () => plannerUrlFor(langFromPath(usePathname()));

function PathConnector({ muted = false }: { muted?: boolean }) {
  return (
    <div className={styles.connector} data-muted={muted || undefined} aria-hidden="true">
      <span className={styles.connectorLine} />
      <LucideIcon name="arrow-down" size={15} className={styles.connectorArrow} />
    </div>
  );
}

function StepTitle({ label, index, children }: { label: string; index: number; children: ReactNode }) {
  return (
    <div className={styles.stepTitle}>
      <span className={styles.stepKicker}>{label} {index}</span>
      <h2 className={styles.stepHeading}>{children}</h2>
    </div>
  );
}

type ChoiceCardProps = {
  title: string;
  description: string;
  icon: LucideName;
  selected: boolean;
  onClick: () => void;
  variant?: "green" | "orange";
  featured?: boolean;
};

function ChoiceCard({ title, description, icon, selected, onClick, variant = "green", featured = false }: ChoiceCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={styles.choice}
      data-selected={selected || undefined}
      data-featured={featured || undefined}
      data-variant={variant}
    >
      <span className={styles.choiceTop}>
        <span className={styles.choiceIcon}>
          <LucideIcon name={icon} size={21} />
        </span>
        {selected ? (
          <LucideIcon name="circle-check-big" size={21} className={styles.choiceCheck} />
        ) : (
          <LucideIcon name="chevron-right" size={19} className={styles.choiceChevron} />
        )}
      </span>
      <span className={styles.choiceTitle}>{title}</span>
      <span className={styles.choiceDesc}>{description}</span>
    </button>
  );
}

function PlannerButton({ label }: { label: string }) {
  const plannerUrl = usePlannerUrl();
  if (plannerUrl) {
    return (
      <a href={plannerUrl} target="_blank" rel="noopener noreferrer" className={styles.btnGreen}>
        {label} <LucideIcon name="external-link" size={19} />
      </a>
    );
  }
  return (
    <button type="button" disabled className={`${styles.btnGreen} ${styles.btnDisabled}`}>
      {label} <LucideIcon name="external-link" size={19} />
    </button>
  );
}

type ContentPanelProps = {
  ui: CooperationUi;
  contactUrl: string;
  path: Path;
  endpoint: Endpoint;
  onDownloadPlannerDocs: () => void;
  plannerDocsReady: boolean;
  plannerDocsLoading: boolean;
  plannerDocsError: string;
};

function ContentPanel({ ui, contactUrl, path, endpoint, onDownloadPlannerDocs, plannerDocsReady, plannerDocsLoading, plannerDocsError }: ContentPanelProps) {
  const plannerUrl = usePlannerUrl();
  const isClientDocumentPath = BUDGET_PATH_IDS.includes(path.id);
  // W tych trzech drogach wybranie IPC Planner 3D kieruje po pobraniu PDF bezpośrednio do konfiguratora;
  // pozostałe punkty do kontaktu IPC.
  const isClientPlanner = isClientDocumentPath && endpoint.id === "planner" && endpoint.type === "planner";
  // Te dwie drogi prowadzą wprost do Plannera i nie wymagają pobrania PDF.
  const directPlannerCTA = (path.id === "research" && endpoint.id === "planner") || (path.id === "express" && endpoint.id === "express-kit");
  const label = endpoint.cta;
  const centered = path.id === "express" || (endpoint.id === "planner" && endpoint.type === "planner");

  const downloadButton = (text: string, loadingText: string) => (
    <button type="button" onClick={onDownloadPlannerDocs} disabled={plannerDocsLoading} className={styles.btnOrange}>
      <LucideIcon name="download" size={19} />
      {plannerDocsLoading ? loadingText : text}
    </button>
  );
  const errorText = plannerDocsError && (
    <p role="alert" className={styles.error}>
      {plannerDocsError}
    </p>
  );

  return (
    <section className={styles.panel} aria-live="polite">
      <div className={styles.panelBar} />
      <div className={styles.panelBody}>
        <div className={styles.crumbs}>
          <span>{path.title}</span>
          <LucideIcon name="chevron-right" size={13} />
          <span className={styles.crumbCurrent}>{endpoint.title}</span>
        </div>
        <div className={styles.panelHead}>
          <span className={styles.panelIcon}>
            <LucideIcon name={endpoint.icon} size={25} />
          </span>
          <div>
            <p className={styles.panelLabel}>{ui.chosenPath}</p>
            <h2 className={styles.panelTitle}>{endpoint.title}</h2>
          </div>
        </div>
        <p className={styles.panelLead}>{endpoint.lead}</p>
        <p className={styles.panelText}>{endpoint.body}</p>
        {path.id !== "express" && (
          <div className={styles.tasks}>
            <h3 className={styles.tasksTitle}>{ui.whatNext}</h3>
            <ul className={styles.tasksList}>
              {endpoint.tasks.map((task) => (
                <li key={task}>
                  <LucideIcon name="circle-check-big" size={19} className={styles.taskIcon} />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className={styles.actions} data-centered={centered || undefined}>
          {isClientDocumentPath ? (
            <div className={styles.docFlow}>
              {downloadButton(ui.downloadPdf, ui.downloadingPdf)}
              {errorText}
              {plannerDocsReady && (
                <div className={styles.docReady}>
                  <p className={styles.docNote}>
                    {isClientPlanner
                      ? ui.docReadyPlanner
                      : ui.docReadyContact}
                  </p>
                  {isClientPlanner ? (
                    <PlannerButton label={ui.startDesigning} />
                  ) : (
                    <AppLink href={contactUrl} className={styles.btnGreen}>
                      {ui.talkAboutProject} <LucideIcon name="external-link" size={19} />
                    </AppLink>
                  )}
                </div>
              )}
            </div>
          ) : directPlannerCTA ? (
            <PlannerButton label={label} />
          ) : endpoint.id === "planner" && endpoint.type === "planner" ? (
            <div className={styles.docFlow}>
              {downloadButton(ui.downloadPdf, ui.downloadingPdf)}
              {errorText}
              {plannerDocsReady && (
                <div className={styles.docReady}>
                  <p className={styles.docNote}>{ui.docReadyPlanner}</p>
                  <PlannerButton label={ui.startDesigning} />
                </div>
              )}
            </div>
          ) : endpoint.type === "planner" && plannerUrl ? (
            <a href={plannerUrl} target="_blank" rel="noopener noreferrer" className={styles.btnGreen}>
              {label} <LucideIcon name="external-link" size={19} />
            </a>
          ) : (
            <AppLink href={contactUrl} className={styles.btnGreen}>
              {label} <LucideIcon name="external-link" size={19} />
            </AppLink>
          )}
        </div>
      </div>
    </section>
  );
}

type ScrollTarget = "step2" | "step3" | "step4" | "result" | null;

export function CooperationMap({ content }: { content: ProcesWspolpracyViewContent }) {
  const plannerUrl = usePlannerUrl();
  const { ui, paths, budgetChoices, contactUrl } = content;
  const [started, setStarted] = useState(false);
  const [plannerPdfState, setPlannerPdfState] = useState<{ routeKey: string | null; isLoading: boolean; error: string }>({
    routeKey: null,
    isLoading: false,
    error: "",
  });
  const [pathId, setPathId] = useState<PathId | null>(null);
  const [budgetChoiceId, setBudgetChoiceId] = useState<BudgetChoiceId | null>(null);
  const [expressPlannerSelected, setExpressPlannerSelected] = useState(false);
  const [endpointId, setEndpointId] = useState<string | null>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const step4Ref = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [scrollTarget, setScrollTarget] = useState<ScrollTarget>(null);

  const path = paths.find((p) => p.id === pathId);
  const isExpress = path?.id === "express";
  const hasBudgetQuestion = path ? BUDGET_PATH_IDS.includes(path.id) : false;
  const routeKey = `${pathId}:${budgetChoiceId || "default"}:${endpointId || "none"}`;

  const openPlannerDocuments = async () => {
    setPlannerPdfState({ routeKey: null, isLoading: true, error: "" });
    try {
      await downloadCooperationPdf(pathId, budgetChoiceId, endpointId);
      setPlannerPdfState({ routeKey, isLoading: false, error: "" });
    } catch (error) {
      console.error("[mapa współpracy]", error);
      setPlannerPdfState({
        routeKey: null,
        isLoading: false,
        error: ui.pdfError,
      });
    }
  };

  const allowedEndpointIds = path && budgetChoiceId ? ENDPOINT_IDS_BY_PATH_AND_BUDGET[path.id]?.[budgetChoiceId] : undefined;
  const visibleEndpoints: Endpoint[] = path
    ? isExpress
      ? path.endpoints.filter((e) => e.id === "express-kit")
      : allowedEndpointIds
        ? path.endpoints.filter((e) => allowedEndpointIds.includes(e.id))
        : hasBudgetQuestion
          ? []
          : path.endpoints
    : [];
  const endpoint = visibleEndpoints.find((e) => e.id === endpointId);

  useEffect(() => {
    if (!scrollTarget) return;
    const ref = scrollTarget === "step2" ? step2Ref : scrollTarget === "step3" ? step3Ref : scrollTarget === "step4" ? step4Ref : resultRef;
    // Przewijamy po następnym renderze, gdy nowy etap jest już w DOM.
    const id = window.requestAnimationFrame(() => {
      if (ref.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    setScrollTarget(null);
    return () => window.cancelAnimationFrame(id);
  }, [scrollTarget, started, pathId, budgetChoiceId, endpointId]);

  const reset = () => {
    setStarted(false);
    setPathId(null);
    setBudgetChoiceId(null);
    setExpressPlannerSelected(false);
    setEndpointId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const selectPath = (id: PathId) => {
    setPathId(id);
    setBudgetChoiceId(null);
    setExpressPlannerSelected(false);
    setEndpointId(null);
    setScrollTarget("step3");
  };
  const selectBudgetChoice = (id: BudgetChoiceId) => {
    setBudgetChoiceId(id);
    setEndpointId(null);
    setScrollTarget("step4");
  };
  const selectExpressPlanner = () => {
    setExpressPlannerSelected(true);
    setEndpointId(null);
    setScrollTarget("step4");
  };
  const selectEndpoint = (id: string) => {
    setEndpointId(id);
    setScrollTarget("result");
  };

  const showStep4 = Boolean(path && ((hasBudgetQuestion && budgetChoiceId) || (isExpress && expressPlannerSelected)));

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p className={styles.heroKicker}>{ui.heroKicker}</p>
          <h1 className={styles.heroTitle}>
            {ui.heroTitle} <span className={styles.heroAccent}>{ui.heroTitleAccent}</span>
          </h1>
          <p className={styles.heroLead}>{ui.heroLead}</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.topRow}>
          <span>{ui.mapLabel}</span>
          <button type="button" onClick={reset} className={styles.resetBtn}>
            <LucideIcon name="rotate-ccw" size={15} /> {ui.reset}
          </button>
        </div>

        <div className={styles.startWrap}>
          <button
            type="button"
            aria-expanded={started}
            className={styles.startBtn}
            data-active={started || undefined}
            onClick={() => {
              setStarted((v) => !v);
              setPathId(null);
              setBudgetChoiceId(null);
              setExpressPlannerSelected(false);
              setEndpointId(null);
              setScrollTarget("step2");
            }}
          >
            <span className={styles.startIcon}>
              <LucideIcon name="handshake" size={36} />
            </span>
            <span className={styles.startTitle}>{ui.startTitle}</span>
            <span className={styles.startHint}>{started ? ui.startHintActive : ui.startHint}</span>
          </button>
        </div>

        {started && (
          <div key="stage-2" ref={step2Ref} className={styles.stage}>
            <PathConnector />
            <StepTitle label={ui.step} index={1}>{ui.stepStage}</StepTitle>
            <div className={styles.pathsGrid}>
              {paths.map((p) => (
                <div key={p.id} className={styles.pathCell} data-express={p.id === "express" || undefined}>
                  <ChoiceCard
                    title={p.title}
                    description={p.intro}
                    icon={p.icon}
                    selected={pathId === p.id}
                    featured={p.id === "express"}
                    onClick={() => selectPath(p.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {path && (
          <div key={path.id} ref={step3Ref} className={styles.stage}>
            <PathConnector />
            <div className={styles.pathInfo}>
              <div className={styles.pathInfoHead}>
                <LucideIcon name={path.icon} size={21} />
                {path.title}
              </div>
              <div className={styles.pathNeeds}>{path.needs}</div>
            </div>
            {hasBudgetQuestion ? (
              <>
                <StepTitle label={ui.step} index={2}>{ui.stepBudget}</StepTitle>
                <div className={styles.budgetGrid}>
                  {budgetChoices.map((choice) => (
                    <ChoiceCard
                      key={`${path.id}-${choice.id}`}
                      title={choice.title}
                      description={choice.teaser}
                      icon={choice.icon}
                      selected={budgetChoiceId === choice.id}
                      onClick={() => selectBudgetChoice(choice.id)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <>
                <StepTitle label={ui.step} index={2}>{isExpress ? ui.stepExpressPlanner : ui.stepNeeds}</StepTitle>
                <div className={isExpress || path.id === "research" ? styles.singleGrid : styles.endpointsGrid}>
                  {(isExpress ? path.endpoints.filter((e) => e.id === "planner") : path.endpoints).map((e) => (
                    <ChoiceCard
                      key={`${path.id}-${e.id}`}
                      title={e.title}
                      description={e.teaser}
                      icon={e.icon}
                      variant="orange"
                      selected={isExpress ? expressPlannerSelected : endpointId === e.id}
                      onClick={() => (isExpress ? selectExpressPlanner() : selectEndpoint(e.id))}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {path && showStep4 && (
          <div key={`${path.id}-${budgetChoiceId || "express"}-options`} ref={step4Ref} className={styles.stage}>
            <PathConnector />
            <StepTitle label={ui.step} index={3}>{isExpress ? ui.stepExpressKit : ui.stepNeeds}</StepTitle>
            {isExpress && plannerUrl && (
              <div className={styles.plannerLinkRow}>
                <a href={plannerUrl} target="_blank" rel="noopener noreferrer" className={styles.plannerLink}>
                  {ui.openPlanner}
                  <LucideIcon name="external-link" size={16} />
                </a>
              </div>
            )}
            <div className={isExpress ? styles.singleGrid : styles.endpointsGrid}>
              {visibleEndpoints.map((e) => (
                <ChoiceCard
                  key={`${path.id}-${e.id}`}
                  title={e.title}
                  description={e.teaser}
                  icon={e.icon}
                  variant="orange"
                  selected={endpointId === e.id}
                  onClick={() => selectEndpoint(e.id)}
                />
              ))}
            </div>
          </div>
        )}

        {path && endpoint && (
          <div key={`${path.id}-${endpoint.id}`} ref={resultRef} className={`${styles.stage} ${styles.resultStage}`}>
            <PathConnector />
            <ContentPanel
              ui={ui}
              contactUrl={contactUrl}
              path={path}
              endpoint={endpoint}
              onDownloadPlannerDocs={openPlannerDocuments}
              plannerDocsReady={plannerPdfState.routeKey === routeKey}
              plannerDocsLoading={plannerPdfState.isLoading}
              plannerDocsError={plannerPdfState.error}
            />
            <div className={styles.resultLinks}>
              <button
                type="button"
                className={styles.textBtn}
                onClick={() => {
                  setEndpointId(null);
                  setScrollTarget(hasBudgetQuestion || isExpress ? "step4" : "step3");
                }}
              >
                <LucideIcon name="arrow-left" size={16} /> {ui.chooseAnother}
              </button>
              <button type="button" className={styles.textBtn} onClick={reset}>
                <LucideIcon name="rotate-ccw" size={15} /> {ui.startOver}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
