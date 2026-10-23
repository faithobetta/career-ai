(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/assessment/results/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AssessmentResultsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$careerMatching$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/careerMatching.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$careers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/careers.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$assessment$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase/assessment.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$career$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase/career.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function AssessmentResultsPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [results, setResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [savingCareerId, setSavingCareerId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [saveStatus, setSaveStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("saving");
    const [errorMessage, setErrorMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const hasProcessedResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AssessmentResultsPage.useEffect": ()=>{
            if (hasProcessedResults.current) {
                return;
            }
            hasProcessedResults.current = true;
            async function processResults() {
                try {
                    const storedAnswers = sessionStorage.getItem("careerAIAnswers");
                    if (!storedAnswers) {
                        setSaveStatus("error");
                        setErrorMessage("No assessment answers were found. Please take the assessment again.");
                        return;
                    }
                    const answers = JSON.parse(storedAnswers);
                    if (!Array.isArray(answers) || answers.length === 0 || !answers.every({
                        "AssessmentResultsPage.useEffect.processResults": (answer)=>typeof answer === "string"
                    }["AssessmentResultsPage.useEffect.processResults"])) {
                        throw new Error("Your assessment answers are invalid. Please take the assessment again.");
                    }
                    const scoredCareers = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$careers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["careerCategories"].map({
                        "AssessmentResultsPage.useEffect.processResults.scoredCareers": (career)=>{
                            const matchingAnswers = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$careerMatching$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["careerMatching"][career.name] || [];
                            const score = answers.reduce({
                                "AssessmentResultsPage.useEffect.processResults.scoredCareers.score": (total, answer)=>{
                                    return total + (matchingAnswers.includes(answer) ? 1 : 0);
                                }
                            }["AssessmentResultsPage.useEffect.processResults.scoredCareers.score"], 0);
                            return {
                                id: career.id,
                                name: career.name,
                                description: career.description,
                                score,
                                skills: career.skills
                            };
                        }
                    }["AssessmentResultsPage.useEffect.processResults.scoredCareers"]);
                    const sortedResults = scoredCareers.sort({
                        "AssessmentResultsPage.useEffect.processResults.sortedResults": (a, b)=>b.score - a.score
                    }["AssessmentResultsPage.useEffect.processResults.sortedResults"]).slice(0, 5);
                    setResults(sortedResults);
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$assessment$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAssessmentResults"])({
                        answers,
                        recommendedCareers: sortedResults.map({
                            "AssessmentResultsPage.useEffect.processResults": (career)=>career.id
                        }["AssessmentResultsPage.useEffect.processResults"])
                    });
                    setSaveStatus("saved");
                } catch (error) {
                    setSaveStatus("error");
                    setErrorMessage(error instanceof Error ? error.message : "We could not save your assessment results. Please try again.");
                } finally{
                    setIsLoading(false);
                }
            }
            void processResults();
        }
    }["AssessmentResultsPage.useEffect"], []);
    async function handleExploreCareer(careerId) {
        if (savingCareerId !== null) {
            return;
        }
        setSavingCareerId(careerId);
        setErrorMessage("");
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$career$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveSelectedCareer"])(careerId);
            localStorage.setItem("careerAISelectedCareer", careerId);
            router.push(`/careers/${careerId}`);
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : "We could not save your selected career. Please try again.");
            setSavingCareerId(null);
        }
    }
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "flex min-h-screen items-center justify-center bg-slate-50 px-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600"
                    }, void 0, false, {
                        fileName: "[project]/app/assessment/results/page.tsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 font-medium text-slate-700",
                        children: "Calculating and saving your career results..."
                    }, void 0, false, {
                        fileName: "[project]/app/assessment/results/page.tsx",
                        lineNumber: 134,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/assessment/results/page.tsx",
                lineNumber: 132,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/assessment/results/page.tsx",
            lineNumber: 131,
            columnNumber: 7
        }, this);
    }
    if (results.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "flex min-h-screen items-center justify-center bg-slate-50 px-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-lg text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-slate-950",
                        children: "No assessment results yet"
                    }, void 0, false, {
                        fileName: "[project]/app/assessment/results/page.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-slate-600",
                        children: errorMessage || "Complete the assessment to discover your career matches."
                    }, void 0, false, {
                        fileName: "[project]/app/assessment/results/page.tsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/assessment",
                        className: "mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700",
                        children: "Take Assessment"
                    }, void 0, false, {
                        fileName: "[project]/app/assessment/results/page.tsx",
                        lineNumber: 155,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/assessment/results/page.tsx",
                lineNumber: 145,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/assessment/results/page.tsx",
            lineNumber: 144,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen bg-slate-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-6xl px-6 py-12 sm:py-20",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-3xl text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-semibold uppercase tracking-wider text-indigo-600",
                            children: "Your CareerAI results"
                        }, void 0, false, {
                            fileName: "[project]/app/assessment/results/page.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "mt-3 text-3xl font-bold text-slate-950 sm:text-5xl",
                            children: "Careers that match you"
                        }, void 0, false, {
                            fileName: "[project]/app/assessment/results/page.tsx",
                            lineNumber: 174,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-5 text-lg leading-8 text-slate-600",
                            children: "Based on your answers, these career fields match your interests, strengths and preferences."
                        }, void 0, false, {
                            fileName: "[project]/app/assessment/results/page.tsx",
                            lineNumber: 178,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/assessment/results/page.tsx",
                    lineNumber: 169,
                    columnNumber: 9
                }, this),
                saveStatus === "saved" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "status",
                    className: "mx-auto mt-8 max-w-3xl rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-800",
                    children: "Your assessment results have been saved to your account."
                }, void 0, false, {
                    fileName: "[project]/app/assessment/results/page.tsx",
                    lineNumber: 185,
                    columnNumber: 11
                }, this),
                saveStatus === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "alert",
                    className: "mx-auto mt-8 max-w-3xl rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-semibold",
                            children: "Your results could not be saved to Supabase."
                        }, void 0, false, {
                            fileName: "[project]/app/assessment/results/page.tsx",
                            lineNumber: 198,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1",
                            children: errorMessage
                        }, void 0, false, {
                            fileName: "[project]/app/assessment/results/page.tsx",
                            lineNumber: 201,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/assessment/results/page.tsx",
                    lineNumber: 194,
                    columnNumber: 11
                }, this),
                errorMessage && savingCareerId === null && saveStatus !== "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "alert",
                    className: "mx-auto mt-8 max-w-3xl rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700",
                    children: errorMessage
                }, void 0, false, {
                    fileName: "[project]/app/assessment/results/page.tsx",
                    lineNumber: 206,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
                    children: results.map((career, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-600",
                                            children: career.name.charAt(0)
                                        }, void 0, false, {
                                            fileName: "[project]/app/assessment/results/page.tsx",
                                            lineNumber: 221,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700",
                                            children: [
                                                "Match ",
                                                index + 1
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/assessment/results/page.tsx",
                                            lineNumber: 225,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/assessment/results/page.tsx",
                                    lineNumber: 220,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-5 text-xl font-bold text-slate-950",
                                    children: career.name
                                }, void 0, false, {
                                    fileName: "[project]/app/assessment/results/page.tsx",
                                    lineNumber: 230,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-sm leading-6 text-slate-600",
                                    children: career.description
                                }, void 0, false, {
                                    fileName: "[project]/app/assessment/results/page.tsx",
                                    lineNumber: 234,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-semibold text-slate-900",
                                            children: "Relevant skills"
                                        }, void 0, false, {
                                            fileName: "[project]/app/assessment/results/page.tsx",
                                            lineNumber: 239,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-3 flex flex-wrap gap-2",
                                            children: career.skills.slice(0, 4).map((skill)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600",
                                                    children: skill
                                                }, skill, false, {
                                                    fileName: "[project]/app/assessment/results/page.tsx",
                                                    lineNumber: 245,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/assessment/results/page.tsx",
                                            lineNumber: 243,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/assessment/results/page.tsx",
                                    lineNumber: 238,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>void handleExploreCareer(career.id),
                                    disabled: savingCareerId !== null,
                                    className: "mt-6 block w-full rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60",
                                    children: savingCareerId === career.id ? "Saving your career..." : "Explore Career"
                                }, void 0, false, {
                                    fileName: "[project]/app/assessment/results/page.tsx",
                                    lineNumber: 255,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, career.id, true, {
                            fileName: "[project]/app/assessment/results/page.tsx",
                            lineNumber: 216,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/assessment/results/page.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-12 text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/assessment",
                        className: "font-semibold text-indigo-600 hover:text-indigo-700",
                        children: "Retake assessment"
                    }, void 0, false, {
                        fileName: "[project]/app/assessment/results/page.tsx",
                        lineNumber: 270,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/assessment/results/page.tsx",
                    lineNumber: 269,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/assessment/results/page.tsx",
            lineNumber: 168,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/assessment/results/page.tsx",
        lineNumber: 167,
        columnNumber: 5
    }, this);
}
_s(AssessmentResultsPage, "bldAzz1KBEBpF2h2q+U4QkctKNs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AssessmentResultsPage;
var _c;
__turbopack_context__.k.register(_c, "AssessmentResultsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/data/careerMatching.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "careerMatching",
    ()=>careerMatching
]);
const careerMatching = {
    Healthcare: [
        "Helping and supporting people",
        "Working with people",
        "Empathy",
        "Making a difference",
        "Working directly with people"
    ],
    Education: [
        "Helping and supporting people",
        "Working with people",
        "Communication",
        "Leadership",
        "Making a difference",
        "Learning new things"
    ],
    "Social & Community": [
        "Helping and supporting people",
        "Working with people",
        "Empathy",
        "Making a difference",
        "Working directly with people"
    ],
    "Business & Management": [
        "Organising people or activities",
        "Working in an office",
        "Leadership",
        "Organisation",
        "Managing people and projects",
        "Financial growth"
    ],
    "Finance & Accounting": [
        "Solving problems and analysing information",
        "Working with numbers and money",
        "Analytical thinking",
        "Attention to detail",
        "Working with numbers",
        "Financial growth"
    ],
    Technology: [
        "Solving problems and analysing information",
        "Working with technology",
        "Problem solving",
        "Analytical thinking",
        "Working with information",
        "Working with technology"
    ],
    Engineering: [
        "Solving problems and analysing information",
        "Working with technology",
        "Problem solving",
        "Analytical thinking",
        "Practical hands-on work",
        "Working with my hands"
    ],
    Science: [
        "Solving problems and analysing information",
        "Researching and discovering new things",
        "Analytical thinking",
        "Research and investigation",
        "Working in a laboratory",
        "Working with information"
    ],
    "Creative & Media": [
        "Creating and designing things",
        "Creating things",
        "Creativity",
        "Working in a creative environment",
        "Research"
    ],
    "Law & Government": [
        "Solving problems and analysing information",
        "Organising people or activities",
        "Communication",
        "Attention to detail",
        "Research and investigation",
        "Working with information"
    ],
    "Hospitality & Tourism": [
        "Helping and supporting people",
        "Working with people",
        "Communication",
        "Working directly with people",
        "Organisation"
    ],
    Agriculture: [
        "Working outdoors",
        "Practical hands-on work",
        "Working with my hands",
        "Researching and discovering new things",
        "Research and investigation"
    ],
    "Skilled Trades": [
        "Working with my hands",
        "Practical hands-on work",
        "Problem solving",
        "Working outdoors",
        "Working with technology"
    ],
    "Sales & Marketing": [
        "Creating and designing things",
        "Organising people or activities",
        "Communication",
        "Creativity",
        "Financial growth",
        "Building something of my own"
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/data/careers.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "careerCategories",
    ()=>careerCategories
]);
const careerCategories = [
    {
        id: "healthcare",
        name: "Healthcare",
        description: "Careers focused on health, wellbeing and patient care.",
        overview: "Healthcare offers a wide range of careers focused on improving people's health and wellbeing. Roles range from patient care and clinical work to administration, research and healthcare technology.",
        skills: [
            "Communication",
            "Empathy",
            "Teamwork",
            "Problem solving",
            "Organisation",
            "Attention to detail"
        ],
        responsibilities: [
            "Support patients and service users",
            "Work with healthcare professionals",
            "Maintain accurate records",
            "Follow health and safety procedures",
            "Communicate information clearly"
        ],
        learning: [
            "Understand the healthcare industry",
            "Develop communication and patient-care skills",
            "Learn relevant healthcare systems and procedures",
            "Build practical experience",
            "Complete relevant qualifications"
        ]
    },
    {
        id: "business-management",
        name: "Business & Management",
        description: "Careers involving organisations, leadership and business operations.",
        overview: "Business and management careers involve planning, organising and improving how organisations operate. Opportunities exist across almost every industry.",
        skills: [
            "Leadership",
            "Communication",
            "Organisation",
            "Problem solving",
            "Decision making",
            "Project management"
        ],
        responsibilities: [
            "Plan and coordinate activities",
            "Manage teams and resources",
            "Support business operations",
            "Analyse business performance",
            "Improve processes"
        ],
        learning: [
            "Learn business fundamentals",
            "Develop leadership skills",
            "Learn project management",
            "Understand business strategy",
            "Complete practical business projects"
        ]
    },
    {
        id: "finance-accounting",
        name: "Finance & Accounting",
        description: "Careers involving money, financial planning and business records.",
        overview: "Finance and accounting careers focus on managing financial information, analysing money and supporting financial decision making.",
        skills: [
            "Numerical skills",
            "Analytical thinking",
            "Attention to detail",
            "Organisation",
            "Problem solving",
            "Financial awareness"
        ],
        responsibilities: [
            "Analyse financial information",
            "Prepare financial records",
            "Monitor budgets",
            "Support financial planning",
            "Identify financial trends"
        ],
        learning: [
            "Learn accounting fundamentals",
            "Understand financial statements",
            "Develop spreadsheet skills",
            "Learn financial analysis",
            "Complete practical finance projects"
        ]
    },
    {
        id: "education",
        name: "Education",
        description: "Careers focused on teaching, learning and educational development.",
        overview: "Education careers involve helping people learn, develop knowledge and build skills. Opportunities exist in schools, universities, training organisations and educational services.",
        skills: [
            "Communication",
            "Patience",
            "Organisation",
            "Leadership",
            "Empathy",
            "Presentation"
        ],
        responsibilities: [
            "Support learners",
            "Plan learning activities",
            "Communicate information",
            "Assess learning progress",
            "Create supportive learning environments"
        ],
        learning: [
            "Understand learning principles",
            "Develop communication skills",
            "Learn teaching methods",
            "Gain practical experience",
            "Complete relevant qualifications"
        ]
    },
    {
        id: "technology",
        name: "Technology",
        description: "Careers involving software, digital systems and technology.",
        overview: "Technology includes careers in software development, data, cybersecurity, cloud computing, artificial intelligence, IT support and many other digital fields.",
        skills: [
            "Problem solving",
            "Logical thinking",
            "Communication",
            "Technical skills",
            "Analytical thinking",
            "Continuous learning"
        ],
        responsibilities: [
            "Build and maintain digital systems",
            "Solve technical problems",
            "Analyse information",
            "Work with technology tools",
            "Collaborate with technical teams"
        ],
        learning: [
            "Learn technology fundamentals",
            "Choose a technology specialisation",
            "Build technical skills",
            "Complete practical projects",
            "Create a portfolio"
        ]
    },
    {
        id: "engineering",
        name: "Engineering",
        description: "Careers involving design, construction and technical problem solving.",
        overview: "Engineering careers use mathematics, science and technical knowledge to design, build and improve products, systems and infrastructure.",
        skills: [
            "Problem solving",
            "Mathematics",
            "Technical thinking",
            "Attention to detail",
            "Teamwork",
            "Design"
        ],
        responsibilities: [
            "Design technical solutions",
            "Analyse problems",
            "Test systems and products",
            "Work with technical teams",
            "Improve existing systems"
        ],
        learning: [
            "Build mathematics and science foundations",
            "Choose an engineering discipline",
            "Learn technical tools",
            "Complete practical projects",
            "Gain relevant qualifications"
        ]
    },
    {
        id: "science",
        name: "Science",
        description: "Careers involving research, discovery and scientific knowledge.",
        overview: "Science careers involve investigating questions, analysing evidence and developing knowledge across areas such as biology, chemistry, physics and environmental science.",
        skills: [
            "Research",
            "Analytical thinking",
            "Problem solving",
            "Attention to detail",
            "Data analysis",
            "Critical thinking"
        ],
        responsibilities: [
            "Conduct research",
            "Collect and analyse data",
            "Perform experiments",
            "Document findings",
            "Communicate research results"
        ],
        learning: [
            "Build scientific foundations",
            "Develop research skills",
            "Learn data analysis",
            "Conduct practical investigations",
            "Build research experience"
        ]
    },
    {
        id: "creative-media",
        name: "Creative & Media",
        description: "Careers involving creativity, communication, design and media.",
        overview: "Creative and media careers combine creativity and communication to produce visual, written, audio and digital content.",
        skills: [
            "Creativity",
            "Communication",
            "Design",
            "Storytelling",
            "Research",
            "Digital skills"
        ],
        responsibilities: [
            "Create content",
            "Develop creative concepts",
            "Communicate ideas",
            "Work with digital tools",
            "Collaborate on creative projects"
        ],
        learning: [
            "Develop creative skills",
            "Learn relevant creative tools",
            "Study communication and storytelling",
            "Create practical projects",
            "Build a portfolio"
        ]
    },
    {
        id: "law-government",
        name: "Law & Government",
        description: "Careers involving law, public administration and government.",
        overview: "Law and government careers involve legal systems, public services, policy, administration and supporting communities.",
        skills: [
            "Communication",
            "Research",
            "Critical thinking",
            "Organisation",
            "Attention to detail",
            "Problem solving"
        ],
        responsibilities: [
            "Research information",
            "Analyse documents",
            "Support public services",
            "Maintain accurate records",
            "Communicate with stakeholders"
        ],
        learning: [
            "Understand legal and government systems",
            "Develop research skills",
            "Develop administrative skills",
            "Learn policy fundamentals",
            "Gain relevant experience"
        ]
    },
    {
        id: "social-community",
        name: "Social & Community",
        description: "Careers focused on people, communities and social development.",
        overview: "Social and community careers focus on supporting individuals, families and communities and improving social wellbeing.",
        skills: [
            "Empathy",
            "Communication",
            "Teamwork",
            "Problem solving",
            "Organisation",
            "Community engagement"
        ],
        responsibilities: [
            "Support individuals and communities",
            "Identify people's needs",
            "Coordinate support services",
            "Communicate with stakeholders",
            "Maintain appropriate records"
        ],
        learning: [
            "Understand communities and social issues",
            "Develop communication skills",
            "Learn support approaches",
            "Gain community experience",
            "Complete relevant qualifications"
        ]
    },
    {
        id: "hospitality-tourism",
        name: "Hospitality & Tourism",
        description: "Careers involving hospitality, travel, tourism and customer experience.",
        overview: "Hospitality and tourism careers focus on creating positive experiences for customers, guests and travellers.",
        skills: [
            "Customer service",
            "Communication",
            "Organisation",
            "Teamwork",
            "Problem solving",
            "Time management"
        ],
        responsibilities: [
            "Support customers and guests",
            "Coordinate services",
            "Handle customer enquiries",
            "Maintain service standards",
            "Work with teams"
        ],
        learning: [
            "Develop customer service skills",
            "Learn hospitality operations",
            "Develop communication skills",
            "Gain industry experience",
            "Build management skills"
        ]
    },
    {
        id: "agriculture",
        name: "Agriculture",
        description: "Careers involving farming, food production and agricultural development.",
        overview: "Agriculture includes careers involving food production, farming, environmental management, agricultural technology and rural development.",
        skills: [
            "Problem solving",
            "Organisation",
            "Scientific thinking",
            "Practical skills",
            "Data analysis",
            "Planning"
        ],
        responsibilities: [
            "Support agricultural operations",
            "Monitor production",
            "Analyse agricultural information",
            "Manage resources",
            "Support sustainable practices"
        ],
        learning: [
            "Understand agricultural systems",
            "Learn agricultural science",
            "Develop practical skills",
            "Learn modern agricultural technology",
            "Gain field experience"
        ]
    },
    {
        id: "skilled-trades",
        name: "Skilled Trades",
        description: "Practical careers involving construction, maintenance and technical trades.",
        overview: "Skilled trades involve practical work such as electrical installation, plumbing, construction, mechanical work and equipment maintenance.",
        skills: [
            "Practical skills",
            "Problem solving",
            "Attention to detail",
            "Technical thinking",
            "Safety awareness",
            "Time management"
        ],
        responsibilities: [
            "Install and maintain equipment",
            "Repair systems",
            "Follow safety procedures",
            "Use specialist tools",
            "Inspect completed work"
        ],
        learning: [
            "Choose a trade",
            "Learn safety procedures",
            "Develop practical skills",
            "Complete an apprenticeship or qualification",
            "Gain supervised experience"
        ]
    },
    {
        id: "sales-marketing",
        name: "Sales & Marketing",
        description: "Careers involving customers, communication, sales and marketing.",
        overview: "Sales and marketing careers involve understanding customers, communicating value, promoting products and helping organisations grow.",
        skills: [
            "Communication",
            "Creativity",
            "Research",
            "Negotiation",
            "Analytical thinking",
            "Relationship building"
        ],
        responsibilities: [
            "Understand customer needs",
            "Create marketing campaigns",
            "Communicate with customers",
            "Analyse campaign performance",
            "Support business growth"
        ],
        learning: [
            "Learn marketing fundamentals",
            "Develop communication skills",
            "Learn digital marketing",
            "Understand customer behaviour",
            "Build practical campaigns"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/supabase/assessment.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "saveAssessmentResults",
    ()=>saveAssessmentResults
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase/client.ts [app-client] (ecmascript)");
;
async function saveAssessmentResults({ answers, recommendedCareers }) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
        throw userError;
    }
    if (!user) {
        throw new Error("Please log in to save your assessment results.");
    }
    const { error } = await supabase.from("assessment_results").insert({
        user_id: user.id,
        answers,
        recommended_careers: recommendedCareers
    });
    if (error) {
        throw error;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/supabase/career.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getCompletedStages",
    ()=>getCompletedStages,
    "getLessonProgress",
    ()=>getLessonProgress,
    "saveCompletedStage",
    ()=>saveCompletedStage,
    "saveLessonProgress",
    ()=>saveLessonProgress,
    "saveQuizResult",
    ()=>saveQuizResult,
    "saveSelectedCareer",
    ()=>saveSelectedCareer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase/client.ts [app-client] (ecmascript)");
;
async function saveSelectedCareer(careerId) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
        throw userError;
    }
    if (!user) {
        throw new Error("Please log in to save your selected career.");
    }
    const { error } = await supabase.from("profiles").update({
        selected_career: careerId,
        updated_at: new Date().toISOString()
    }).eq("id", user.id);
    if (error) {
        throw error;
    }
}
async function saveCompletedStage(careerId, stageNumber) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
        throw userError;
    }
    if (!user) {
        throw new Error("Please log in to save your learning progress.");
    }
    const { error } = await supabase.from("learning_progress").upsert({
        user_id: user.id,
        career_id: careerId,
        stage_number: stageNumber
    }, {
        onConflict: "user_id,career_id,stage_number",
        ignoreDuplicates: true
    });
    if (error) {
        throw error;
    }
}
async function getCompletedStages(careerId) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    let user;
    try {
        const { data: { user: authenticatedUser }, error: userError } = await supabase.auth.getUser();
        if (userError) {
            if (userError.name === "AuthSessionMissingError") {
                return [];
            }
            throw userError;
        }
        user = authenticatedUser;
    } catch (error) {
        if (error instanceof Error && error.name === "AuthSessionMissingError") {
            return [];
        }
        throw error;
    }
    if (!user) {
        return [];
    }
    const { data, error } = await supabase.from("learning_progress").select("stage_number").eq("user_id", user.id).eq("career_id", careerId);
    if (error) {
        throw error;
    }
    return (data ?? []).map((item)=>item.stage_number);
}
async function saveQuizResult(careerId, stageNumber, score, totalQuestions, answers, weakTopics) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
        throw userError;
    }
    if (!user) {
        throw new Error("Please log in to save your quiz results.");
    }
    const { error } = await supabase.from("quiz_results").insert({
        user_id: user.id,
        career_id: careerId,
        stage_number: stageNumber,
        score,
        total_questions: totalQuestions,
        answers,
        weak_topics: weakTopics
    });
    if (error) {
        throw error;
    }
}
async function getLessonProgress(careerId, stageNumber) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
        if (userError.name === "AuthSessionMissingError") {
            return null;
        }
        throw userError;
    }
    if (!user) {
        return null;
    }
    const { data, error } = await supabase.from("lesson_progress").select("active_section, reviewed_sections").eq("user_id", user.id).eq("career_id", careerId).eq("stage_number", stageNumber).maybeSingle();
    if (error) {
        throw error;
    }
    if (!data) {
        return null;
    }
    return {
        activeSection: data.active_section,
        reviewedSections: data.reviewed_sections ?? []
    };
}
async function saveLessonProgress(careerId, stageNumber, activeSection, reviewedSections) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
        throw userError;
    }
    if (!user) {
        throw new Error("Please log in to save your lesson progress.");
    }
    const { error } = await supabase.from("lesson_progress").upsert({
        user_id: user.id,
        career_id: careerId,
        stage_number: stageNumber,
        active_section: activeSection,
        reviewed_sections: reviewedSections,
        updated_at: new Date().toISOString()
    }, {
        onConflict: "user_id,career_id,stage_number"
    });
    if (error) {
        throw error;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_024y768._.js.map