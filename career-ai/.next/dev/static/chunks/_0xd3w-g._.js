(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/careers/[career]/learn/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LearningPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$careers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/careers.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$progress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/progress.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function LearningPage({ params }) {
    _s();
    const { career } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["use"])(params);
    const careerData = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$careers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["careerCategories"].find((item)=>item.id === career);
    const [completedStages, setCompletedStages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [progressError, setProgressError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningPage.useEffect": ()=>{
            let isActive = true;
            async function loadProgress() {
                setIsLoading(true);
                setProgressError("");
                try {
                    const stages = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$progress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCompletedStages"])(career);
                    if (isActive) {
                        setCompletedStages(stages);
                    }
                } catch (error) {
                    if (isActive) {
                        setProgressError(error instanceof Error ? error.message : "We could not load your learning progress.");
                    }
                } finally{
                    if (isActive) {
                        setIsLoading(false);
                    }
                }
            }
            loadProgress();
            return ({
                "LearningPage.useEffect": ()=>{
                    isActive = false;
                }
            })["LearningPage.useEffect"];
        }
    }["LearningPage.useEffect"], [
        career
    ]);
    if (!careerData) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "flex min-h-screen items-center justify-center bg-slate-50 px-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-slate-950",
                        children: "Career not found"
                    }, void 0, false, {
                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-slate-600",
                        children: "We could not find this career."
                    }, void 0, false, {
                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700",
                        children: "Back to Home"
                    }, void 0, false, {
                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/careers/[career]/learn/page.tsx",
                lineNumber: 67,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/careers/[career]/learn/page.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this);
    }
    const totalStages = careerData.learning.length;
    const progressPercentage = totalStages > 0 ? Math.round(completedStages.length / totalStages * 100) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen bg-slate-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-gradient-to-b from-indigo-50 to-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-5xl px-6 py-6 sm:py-8 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between border-b border-slate-200 pb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "text-xl font-bold tracking-tight text-slate-950",
                                    children: [
                                        "Career",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-indigo-600",
                                            children: "AI"
                                        }, void 0, false, {
                                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                            lineNumber: 105,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 101,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/careers/${careerData.id}`,
                                    className: "text-sm font-semibold text-indigo-600 hover:text-indigo-700",
                                    children: [
                                        "← Back to ",
                                        careerData.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "py-10 sm:py-14",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-semibold uppercase tracking-wider text-indigo-600",
                                    children: "Your learning journey"
                                }, void 0, false, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 117,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl",
                                    children: [
                                        "Learn ",
                                        careerData.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 121,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-5 max-w-3xl text-lg leading-8 text-slate-600",
                                    children: [
                                        "Follow this roadmap to build your knowledge and develop practical skills for a career in ",
                                        careerData.name,
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/careers/[career]/learn/page.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-16 sm:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-4xl px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-semibold text-indigo-600",
                                                    children: [
                                                        totalStages,
                                                        " learning stages"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                    lineNumber: 138,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "mt-2 text-2xl font-bold text-slate-950 sm:text-3xl",
                                                    children: "Your roadmap"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                            lineNumber: 137,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-indigo-600",
                                            children: isLoading ? "Loading..." : `${progressPercentage}% complete`
                                        }, void 0, false, {
                                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                            lineNumber: 147,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-5 h-3 overflow-hidden rounded-full bg-slate-200",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-full rounded-full bg-indigo-600 transition-all duration-500",
                                        style: {
                                            width: `${progressPercentage}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                        lineNumber: 153,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm text-slate-500",
                                    children: isLoading ? "Loading your completed stages..." : `${completedStages.length} of ${totalStages} stages completed`
                                }, void 0, false, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this),
                                progressError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: progressError
                                        }, void 0, false, {
                                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                            lineNumber: 167,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                setIsLoading(true);
                                                setProgressError("");
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$progress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCompletedStages"])(career).then((stages)=>{
                                                    setCompletedStages(stages);
                                                }).catch((error)=>{
                                                    setProgressError(error instanceof Error ? error.message : "We could not load your learning progress.");
                                                }).finally(()=>{
                                                    setIsLoading(false);
                                                });
                                            },
                                            className: "mt-2 font-semibold underline",
                                            children: "Try again"
                                        }, void 0, false, {
                                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                            lineNumber: 169,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 166,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-5",
                            children: careerData.learning.map((step, index)=>{
                                const stageNumber = index + 1;
                                const isCompleted = completedStages.includes(stageNumber);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold ${isCompleted ? "bg-green-600 text-white" : "bg-indigo-600 text-white"}`,
                                                children: isCompleted ? "✓" : stageNumber
                                            }, void 0, false, {
                                                fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                lineNumber: 210,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm font-semibold text-indigo-600",
                                                        children: [
                                                            "Stage ",
                                                            stageNumber
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                        lineNumber: 221,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-1 text-xl font-bold text-slate-950",
                                                        children: step
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                        lineNumber: 225,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-sm leading-6 text-slate-600",
                                                        children: "Build your understanding of this area through lessons, practical exercises and projects."
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                        lineNumber: 229,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `/careers/${careerData.id}/learn/${stageNumber}`,
                                                        className: "mt-5 inline-flex rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700",
                                                        children: isCompleted ? "Review Stage" : "Start Stage"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                        lineNumber: 234,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                                lineNumber: 220,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                        lineNumber: 209,
                                        columnNumber: 19
                                    }, this)
                                }, step, false, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 205,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold text-slate-950",
                                    children: "Keep going"
                                }, void 0, false, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 250,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm leading-6 text-slate-600",
                                    children: "Complete each stage and quiz to build your progress. Your learning journey will become more personalised as CareerAI develops."
                                }, void 0, false, {
                                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                                    lineNumber: 254,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/careers/[career]/learn/page.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/careers/[career]/learn/page.tsx",
                    lineNumber: 134,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/careers/[career]/learn/page.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/careers/[career]/learn/page.tsx",
        lineNumber: 97,
        columnNumber: 5
    }, this);
}
_s(LearningPage, "3Syv62BcGmMZk8PeO5MIGiWKSl4=");
_c = LearningPage;
var _c;
__turbopack_context__.k.register(_c, "LearningPage");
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
"[project]/data/progress.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "completeStage",
    ()=>completeStage,
    "getCompletedStages",
    ()=>getCompletedStages,
    "getProgressKey",
    ()=>getProgressKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$career$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase/career.ts [app-client] (ecmascript)");
;
function getProgressKey(careerId) {
    return `careerAIProgress-${careerId}`;
}
async function getCompletedStages(careerId) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$career$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCompletedStages"])(careerId);
}
async function completeStage(careerId, stageNumber) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2f$career$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveCompletedStage"])(careerId, stageNumber);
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
]);

//# sourceMappingURL=_0xd3w-g._.js.map