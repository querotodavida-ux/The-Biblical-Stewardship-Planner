import * as React from "react";
import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Coins,
  Heart,
  Percent,
  Trash2,
  Plus,
  Sparkles,
  Info,
  ChevronRight,
  Shield,
  Activity,
  PiggyBank,
  TrendingUp,
  Home,
  MessageSquare,
  ArrowRight,
  ListRestart,
  HeartHandshake,
  Workflow
} from "lucide-react";
import { EnvelopeCategory, type LedgerEntry, type DebtEntry, type ScorecardAnswer } from "./types";

// Default seed data matching the reference image perfectly for outstanding client experience
const DEFAULT_INCOME = 5000;

const DEFAULT_LEDGER_ENTRIES: LedgerEntry[] = [
  {
    id: "1",
    name: "Church Tithe (10%)",
    category: EnvelopeCategory.FIRSTFRUITS,
    amount: 500,
    date: "2026-05-23"
  },
  {
    id: "2",
    name: "Emergency Reserve Fund",
    category: EnvelopeCategory.ANT_RESERVE,
    amount: 500,
    date: "2026-05-23"
  },
  {
    id: "3",
    name: "Mutual Funds & Thrift Savings Plan",
    category: EnvelopeCategory.SOWING_MULTIPLIED,
    amount: 300,
    date: "2026-05-23"
  },
  {
    id: "4",
    name: "Mortgage / House Rent",
    category: EnvelopeCategory.FAMILY_PROVISION,
    amount: 1600,
    date: "2026-05-23"
  },
  {
    id: "5",
    name: "Groceries & Provision",
    category: EnvelopeCategory.FAMILY_PROVISION,
    amount: 900,
    date: "2026-05-23"
  },
  {
    id: "6",
    name: "Internet & Simple Leisure",
    category: EnvelopeCategory.LIFESTYLE_RECREATION,
    amount: 350,
    date: "2026-05-23"
  },
  {
    id: "7",
    name: "Apparel & Seasonal Gifts",
    category: EnvelopeCategory.LIFESTYLE_RECREATION,
    amount: 150,
    date: "2026-05-23"
  }
];

const DEFAULT_DEBTS: DebtEntry[] = [
  {
    id: "d1",
    name: "High-Interest Credit Card Bondage",
    balance: 4500,
    interest: 18.9,
    minPayment: 130
  },
  {
    id: "d2",
    name: "Automobile Financing Covenant",
    balance: 11500,
    interest: 5.8,
    minPayment: 290
  },
  {
    id: "d3",
    name: "Amortized Personal Covenant Note",
    balance: 1900,
    interest: 0,
    minPayment: 80
  }
];

const DEFAULT_SCORECARD_QUESTIONS: ScorecardAnswer[] = [
  {
    id: "q1",
    question: "Do you honor the Lord first by setting aside a tithe (at least 10%) of all your income as firstfruits?",
    scripture: "Proverbs 3:9 - 'Honor the Lord with thy substance, and with the firstfruits of all thine increase.'",
    answer: true
  },
  {
    id: "q2",
    question: "Do you maintain a dedicated 'Storehouse' (emergency reserve) to avoid being swept away by unexpected financial winter?",
    scripture: "Proverbs 6:6-8 - 'Go to the ant, thou sluggard; consider her ways, and be wise... provideth her meat in the summer.'",
    answer: true
  },
  {
    id: "q3",
    question: "Are your investments diversified across multiple safe harbors, rather than risking all in a single venture?",
    scripture: "Ecclesiastes 11:2 - 'Give a portion to seven, and also to eight; for thou knowest not what evil shall be upon the earth.'",
    answer: false
  },
  {
    id: "q4",
    question: "Are you actively striving to discharge and stay free from the heavy weight and bondage of consumer debt?",
    scripture: "Proverbs 22:7 - 'The rich ruleth over the poor, and the borrower is servant to the lender.'",
    answer: false
  },
  {
    id: "q5",
    question: "Do you diligently monitor and track the outward flow of your resources, keeping watch over your physical accounts?",
    scripture: "Proverbs 27:23 - 'Be thou diligent to know the state of thy flocks, and look well to thy herds.'",
    answer: true
  },
  {
    id: "q6",
    question: "Do you practice Christian contentment, resisting secular patterns of luxury-chasing and impulsive, vanity spending?",
    scripture: "Hebrews 13:5 - 'Let your conversation be without covetousness; and be content with such things as ye have.'",
    answer: true
  },
  {
    id: "q7",
    question: "Is your business and financial dealing conducted with standard absolute integrity, honest measures, and proper weight?",
    scripture: "Proverbs 11:1 - 'A false balance is abomination to the Lord: but a just weight is his delight.'",
    answer: true
  },
  {
    id: "q8",
    question: "Do you practice cheerful stewardship and give generously to support missionaries, the church, and families in hardship?",
    scripture: "Proverbs 19:17 - 'He that hath pity upon the poor lendeth unto the Lord; and that which he hath given will he pay him again.'",
    answer: false
  }
];

export default function App() {
  // --- Persistent States ---
  const [income, setIncome] = useState<number>(() => {
    const saved = localStorage.getItem("f_wisdom_income");
    return saved ? Number(saved) : DEFAULT_INCOME;
  });

  const [ledger, setLedger] = useState<LedgerEntry[]>(() => {
    const saved = localStorage.getItem("f_wisdom_ledger");
    return saved ? JSON.parse(saved) : DEFAULT_LEDGER_ENTRIES;
  });

  const [debts, setDebts] = useState<DebtEntry[]>(() => {
    const saved = localStorage.getItem("f_wisdom_debts");
    return saved ? JSON.parse(saved) : DEFAULT_DEBTS;
  });

  const [scorecardAnswers, setScorecardAnswers] = useState<ScorecardAnswer[]>(() => {
    const saved = localStorage.getItem("f_wisdom_scorecard");
    return saved ? JSON.parse(saved) : DEFAULT_SCORECARD_QUESTIONS;
  });

  const [extraDebtSowing, setExtraDebtSowing] = useState<number>(() => {
    const saved = localStorage.getItem("f_wisdom_extra_debt_sowing");
    return saved ? Number(saved) : 250;
  });

  const [activeTab, setActiveTab] = useState<string>("PROVIDENCE_PLANNER");

  // --- Form States for New Expense ---
  const [expenseName, setExpenseName] = useState("");
  const [expenseCategory, setExpenseCategory] = useState<EnvelopeCategory>(EnvelopeCategory.FIRSTFRUITS);
  const [expenseAmount, setExpenseAmount] = useState("");

  // --- Form States for New Debt ---
  const [newDebtName, setNewDebtName] = useState("");
  const [newDebtBalance, setNewDebtBalance] = useState("");
  const [newDebtInterest, setNewDebtInterest] = useState("");
  const [newDebtMinPayment, setNewDebtMinPayment] = useState("");
  const [debtStrategy, setDebtStrategy] = useState<"snowball" | "avalanche">("snowball");

  // --- AI Consultation Chat State ---
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "solomon" | "system"; text: string; date: string }>>([
    {
      sender: "solomon",
      text: "🕊️ *Peace be unto thee, vigilant steward.* I am King Solomon. By the wisdom granted from above, I am here to help you inspect your financial storehouses, release the yoke of debt bondage, and honor the Lord with your firstfruits.\n\nType any dynamic financial concern or click one of the biblical inquiries below to begin our counsel.",
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userQuery, setUserQuery] = useState("");
  const [isConsulting, setIsConsulting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- Save states on change ---
  useEffect(() => {
    localStorage.setItem("f_wisdom_income", String(income));
  }, [income]);

  useEffect(() => {
    localStorage.setItem("f_wisdom_ledger", JSON.stringify(ledger));
  }, [ledger]);

  useEffect(() => {
    localStorage.setItem("f_wisdom_debts", JSON.stringify(debts));
  }, [debts]);

  useEffect(() => {
    localStorage.setItem("f_wisdom_scorecard", JSON.stringify(scorecardAnswers));
  }, [scorecardAnswers]);

  useEffect(() => {
    localStorage.setItem("f_wisdom_extra_debt_sowing", String(extraDebtSowing));
  }, [extraDebtSowing]);

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isConsulting]);

  // --- Calculations: Providence Budget ---
  const totalExpensesSown = ledger.reduce((sum, item) => sum + item.amount, 0);
  const surplusStorehouse = Math.max(0, income - totalExpensesSown);
  const allocationPercentage = income > 0 ? (totalExpensesSown / income) * 100 : 0;
  const surplusPercentage = income > 0 ? (surplusStorehouse / income) * 100 : 0;

  // Calculando proporções dos Envelopes
  const getCategoryTotal = (cat: EnvelopeCategory) => {
    return ledger.filter((item) => item.category === cat).reduce((sum, item) => sum + item.amount, 0);
  };

  const firstfruitsTotal = getCategoryTotal(EnvelopeCategory.FIRSTFRUITS);
  const antReserveTotal = getCategoryTotal(EnvelopeCategory.ANT_RESERVE);
  const sowingMultipliedTotal = getCategoryTotal(EnvelopeCategory.SOWING_MULTIPLIED);
  const familyProvisionTotal = getCategoryTotal(EnvelopeCategory.FAMILY_PROVISION);
  const lifestyleRecreationTotal = getCategoryTotal(EnvelopeCategory.LIFESTYLE_RECREATION);

  const firstfruitsPct = income > 0 ? (firstfruitsTotal / income) * 100 : 0;
  const antReservePct = income > 0 ? (antReserveTotal / income) * 100 : 0;
  const sowingMultipliedPct = income > 0 ? (sowingMultipliedTotal / income) * 100 : 0;
  const familyProvisionPct = income > 0 ? (familyProvisionTotal / income) * 100 : 0;
  const lifestyleRecreationPct = income > 0 ? (lifestyleRecreationTotal / income) * 100 : 0;

  // Stewardship Beacon Logic
  let beaconStatus: "GREEN" | "YELLOW" | "RED" = "GREEN";
  let beaconTitle = "Good & Faithful Steward";
  let beaconDesc = "Wonderful stewardship! You are honoring God, storing for tomorrow, providing for your household, and controlling lifestyle desires.";

  if (totalExpensesSown > income) {
    beaconStatus = "RED";
    beaconTitle = "Over-Extended Storehouse";
    beaconDesc = "Warning! Your monthly outflows exceed your Lord-granted provision. Seek to trim lifestyle recreation and align expenses within limits.";
  } else if (firstfruitsPct < 10) {
    beaconStatus = "YELLOW";
    beaconTitle = "Under-Faithful Firstfruits";
    beaconDesc = "Your Firstfruits giving is currently below 10%. Consider prioritizing the tithe to align with Proverbs 3:9 and unlock blessings.";
  } else if (antReservePct < 10) {
    beaconStatus = "YELLOW";
    beaconTitle = "Vulnerable Storehouse Oil";
    beaconDesc = "Your emergency reserve (The Ant Reserve) is below 10% of provision. Consider pruning lifestyle costs to stack grain for winter seasons.";
  } else if (surplusStorehouse < 0) {
    beaconStatus = "RED";
    beaconTitle = "Severe Deficit Bondage";
    beaconDesc = "Alert! You have accumulated a negative storehouse buffer. Review your envelope targets immediately.";
  }

  // Add Expense to Ledger
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseName.trim() || !expenseAmount || Number(expenseAmount) <= 0) return;

    const newEntry: LedgerEntry = {
      id: crypto.randomUUID(),
      name: expenseName.trim(),
      category: expenseCategory,
      amount: Number(expenseAmount),
      date: new Date().toISOString().split("T")[0]
    };

    setLedger([newEntry, ...ledger]);
    setExpenseName("");
    setExpenseAmount("");
  };

  // Delete Expense from Ledger
  const handleDeleteExpense = (id: string) => {
    setLedger(ledger.filter((item) => item.id !== id));
  };

  // Reset Ledger To Default
  const handleResetLedger = () => {
    if (confirm("Are you sure you want to restore the default biblical stewardship example values?")) {
      setLedger(DEFAULT_LEDGER_ENTRIES);
      setIncome(DEFAULT_INCOME);
    }
  };

  // --- Calculations: Debt Freedom Journey ---
  const handleAddDebt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDebtName.trim() || !newDebtBalance || !newDebtMinPayment) return;

    const newDebt: DebtEntry = {
      id: crypto.randomUUID(),
      name: newDebtName.trim(),
      balance: Number(newDebtBalance),
      interest: newDebtInterest ? Number(newDebtInterest) : 0,
      minPayment: Number(newDebtMinPayment)
    };

    setDebts([...debts, newDebt]);
    setNewDebtName("");
    setNewDebtBalance("");
    setNewDebtInterest("");
    setNewDebtMinPayment("");
  };

  const handleDeleteDebt = (id: string) => {
    setDebts(debts.filter((d) => d.id !== id));
  };

  // Run Debt Snowball / Avalanche Simulation
  const simulateDebtRepayment = () => {
    if (debts.length === 0) return { schedule: [], monthsTotal: 0, interestSaved: 0, totalPaid: 0 };

    // Sort according to strategy
    // Snowball: lowest balance first
    // Avalanche: highest interest rate first
    const sortedOriginal = [...debts].map(d => ({ ...d, currentBalance: d.balance }));
    if (debtStrategy === "snowball") {
      sortedOriginal.sort((a, b) => a.balance - b.balance);
    } else {
      sortedOriginal.sort((a, b) => b.interest - a.interest);
    }

    const totalMinPayments = debts.reduce((sum, d) => sum + d.minPayment, 0);

    // Amortization tracking variables
    let simulatedDebts = sortedOriginal.map((d) => ({
      ...d,
      history: [] as Array<{ month: number; paid: number; remaining: number }>
    }));

    let months = 0;
    const maxMonths = 360; // 30 Years Cap
    let totalInterestPaid = 0;

    // Simulation loop
    let allPaid = false;
    while (!allPaid && months < maxMonths) {
      months++;
      let monthlyAvailableSeed = totalMinPayments + extraDebtSowing;
      let targetDebtsLeft = simulatedDebts.filter(d => d.currentBalance > 0);

      if (targetDebtsLeft.length === 0) {
        allPaid = true;
        break;
      }

      // Step 1: Accrue monthly interest & Pay minimum target payments
      let requiredMinSum = 0;
      targetDebtsLeft.forEach(d => {
        // Accrue interest
        const monthlyRate = d.interest / 100 / 12;
        const accrued = d.currentBalance * monthlyRate;
        d.currentBalance += accrued;
        totalInterestPaid += accrued;
        requiredMinSum += d.minPayment;
      });

      // Guard if minimum payments alone are greater than the user's allocated seed
      if (requiredMinSum > (totalMinPayments + extraDebtSowing)) {
        // If they cannot afford payment, simulate paying proportionally but state fail threshold
        monthlyAvailableSeed = requiredMinSum; 
      }

      // Track how much we must extract per debt as minimum payment
      let rolloverPool = extraDebtSowing;

      // Apply standard min payments
      simulatedDebts.forEach(d => {
        if (d.currentBalance <= 0) return;

        let payment = d.minPayment;
        if (d.currentBalance < d.minPayment) {
          payment = d.currentBalance;
          rolloverPool += (d.minPayment - payment);
          d.currentBalance = 0;
        } else {
          d.currentBalance -= d.minPayment;
        }
      });

      // Apply rollover pools + extra sowing to the absolute highest-priority debt
      for (let i = 0; i < simulatedDebts.length; i++) {
        const d = simulatedDebts[i];
        if (d.currentBalance > 0 && rolloverPool > 0) {
          if (d.currentBalance <= rolloverPool) {
            rolloverPool -= d.currentBalance;
            d.currentBalance = 0;
          } else {
            d.currentBalance -= rolloverPool;
            rolloverPool = 0;
          }
        }
      }

      // Check if finished
      if (simulatedDebts.every(d => d.currentBalance <= 0)) {
        allPaid = true;
      }
    }

    return {
      monthsTotal: months,
      totalInterestPaid: Math.round(totalInterestPaid * 100) / 100,
      allPaid,
      debtPrioritizedList: simulatedDebts
    };
  };

  const repaymentResults = simulateDebtRepayment();

  // --- Calculations: Stewardship Scorecard ---
  const handleToggleScorecardQuestion = (id: string) => {
    setScorecardAnswers(
      scorecardAnswers.map((q) => (q.id === id ? { ...q, answer: !q.answer } : q))
    );
  };

  const activeYesCount = scorecardAnswers.filter((q) => q.answer).length;
  const calculatedStewardshipScore = Math.round((activeYesCount / scorecardAnswers.length) * 100);

  let scoreGrade = "Struggling Steward";
  let scoreThemeClass = "text-red-600 bg-red-50 border-red-200";
  let scoreVerdict = "High risk of debt bondage and vulnerable provision. Establish strict expense limits, prioritize tithes and storehouse savings, and trust in Divine wisdom for restoration.";

  if (calculatedStewardshipScore >= 85) {
    scoreGrade = "Good and Faithful Steward";
    scoreThemeClass = "text-emerald-700 bg-emerald-50 border-emerald-100";
    scoreVerdict = "Well done! You are honoring God, maintaining reserves, avoiding the bondage of borrower traps, and demonstrating stellar stewardship over your Lord-granted abundance.";
  } else if (calculatedStewardshipScore >= 60) {
    scoreGrade = "Prudent Disciple";
    scoreThemeClass = "text-amber-700 bg-amber-50 border-amber-100";
    scoreVerdict = "Faithful foundations! You satisfy essential scriptural directives, yet certain areas of storehouse preparation or debt freedom need prayer and strict stewardship guardrails.";
  } else if (calculatedStewardshipScore >= 40) {
    scoreGrade = "Sower in Training";
    scoreThemeClass = "text-orange-700 bg-orange-50 border-orange-100";
    scoreVerdict = "A building seed! While you understand biblical principles conceptually, high outflow rates or neglect of firstfruits place your family under potential financial currents.";
  }

  // --- API Action: Fetch AI Consult from server ---
  const handleSendQuery = async (predefinedMessage?: string) => {
    const textToSend = predefinedMessage || userQuery;
    if (!textToSend.trim() || isConsulting) return;

    setUserQuery("");
    const userMsg = {
      sender: "user" as const,
      text: textToSend,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const tempSystemMsg = {
      sender: "solomon" as const,
      text: "... meditating on Holy Scripture to provide counsel ...",
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isTyping: true
    };

    setChatMessages((prev) => [...prev, userMsg, tempSystemMsg]);
    setIsConsulting(true);

    try {
      const budgetDetails = {
        income,
        totalExpenses: totalExpensesSown,
        firstfruits: firstfruitsTotal,
        firstfruitsPct: Math.round(firstfruitsPct),
        savings: antReserveTotal,
        savingsPct: Math.round(antReservePct),
        investments: sowingMultipliedTotal,
        investmentsPct: Math.round(sowingMultipliedPct),
        essentials: familyProvisionTotal,
        essentialsPct: Math.round(familyProvisionPct),
        lifestyle: lifestyleRecreationTotal,
        lifestylePct: Math.round(lifestyleRecreationPct),
      };

      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          budget: budgetDetails,
          debts: debts,
          scorecard: {
            score: calculatedStewardshipScore,
            rating: scoreGrade,
            firstfruitsAdept: firstfruitsPct >= 10,
            savingsAdept: antReservePct >= 10
          }
        })
      });

      const data = await response.json();

      setChatMessages((prev) => {
        // Remove typing indicator and add real message
        const cleaned = prev.filter((m) => !(m.sender === "solomon" && m.text.includes("meditating")));
        return [
          ...cleaned,
          {
            sender: "solomon",
            text: data.response || "Take heart, strive forward, and continue seeking wisdom in prayer.",
            date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ];
      });
    } catch (err: any) {
      console.error(err);
      setChatMessages((prev) => {
        const cleaned = prev.filter((m) => !(m.sender === "solomon" && m.text.includes("meditating")));
        return [
          ...cleaned,
          {
            sender: "solomon",
            text: "🕊️ *An unexpected current disrupted our connection.* However, stay the course! Proverbs 15:22 states: 'Without counsel purposes are disappointed: but in the multitude of counsellors they are established.' Check your local configuration keys.",
            date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ];
      });
    } finally {
      setIsConsulting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf8] flex flex-col antialiased selection:bg-[#e6dfcf]" id="app-root">
      
      {/* HEADER BANNER - Forest Green and Rich Gold */}
      <header className="bg-[#123524] text-[#ece5d5] border-b-4 border-[#d4af37] px-4 py-8 shadow-md" id="app-header">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          
          <div className="bg-[#d4af37]/20 border border-[#d4af37] px-3 py-1 rounded-full text-xs tracking-widest text-[#f5e6c4] font-serif uppercase animate-pulse mb-3" id="scripture-badge">
            📖 PROVERBS 16:16
          </div>
          
          <h1 className="font-serif text-3xl md:text-5xl tracking-wide font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#fceebe] via-[#f7df96] to-[#d4af37] py-1 select-none" id="app-title">
            The Biblical Stewardship Planner
          </h1>
          
          <p className="max-w-2xl text-xs md:text-sm font-light text-[#ece5f5]/80 italic mt-3 font-serif leading-relaxed" id="app-subtitle">
            "How much better is it to get wisdom than gold! And to get understanding rather to be chosen than silver!"
          </p>
          
          <div className="mt-2 text-[10px] text-amber-500 uppercase tracking-widest font-mono" id="app-alt-title">
            THE FINANCIAL WISDOM PLANNER • 🧭 AN ENGRAVED SYSTEM FOR GODLY FAITHFUL FIDELITY
          </div>
        </div>
      </header>

      {/* TABS CONTROLLER CONTAINER */}
      <section className="bg-white border-b border-stone-200 sticky top-0 z-40 shadow-sm" id="tab-navigation">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-nowrap overflow-x-auto space-x-1 md:space-x-4 py-3 justify-center scrollbar-none" id="tabs-inner">
            
            <button
              id="tab-providence"
              onClick={() => setActiveTab("PROVIDENCE_PLANNER")}
              className={`flex items-center space-x-2 px-3 md:px-5 py-2.5 rounded-lg border text-xs md:text-sm font-medium tracking-wide transition-all uppercase whitespace-nowrap cursor-pointer ${
                activeTab === "PROVIDENCE_PLANNER"
                  ? "bg-[#123524] text-[#f7e0a3]/90 border-[#123524] shadow-sm font-semibold"
                  : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
              }`}
            >
              <PiggyBank className="w-4 h-4" />
              <span>Providence Budget Planner</span>
            </button>

            <button
              id="tab-debt"
              onClick={() => setActiveTab("DEBT_JOURNEY")}
              className={`flex items-center space-x-2 px-3 md:px-5 py-2.5 rounded-lg border text-xs md:text-sm font-medium tracking-wide transition-all uppercase whitespace-nowrap cursor-pointer ${
                activeTab === "DEBT_JOURNEY"
                  ? "bg-[#123524] text-[#f7e0a3]/90 border-[#123524] shadow-sm font-semibold"
                  : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
              }`}
            >
              <Coins className="w-4 h-4" />
              <span>Debt-Freedom Journey (Bondage)</span>
            </button>

            <button
              id="tab-scorecard"
              onClick={() => setActiveTab("STEWARDSHIP_SCORECARD")}
              className={`flex items-center space-x-2 px-3 md:px-5 py-2.5 rounded-lg border text-xs md:text-sm font-medium tracking-wide transition-all uppercase whitespace-nowrap cursor-pointer ${
                activeTab === "STEWARDSHIP_SCORECARD"
                  ? "bg-[#123524] text-[#f7e0a3]/90 border-[#123524] shadow-sm font-semibold"
                  : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Stewardship Scorecard</span>
            </button>

            <button
              id="tab-solomon"
              onClick={() => setActiveTab("SOLOMON_CONSULT")}
              className={`flex items-center space-x-2 px-3 md:px-5 py-2.5 rounded-lg border text-xs md:text-sm font-medium tracking-wide transition-all uppercase whitespace-nowrap cursor-pointer relative ${
                activeTab === "SOLOMON_CONSULT"
                  ? "bg-[#123524] text-[#f7e0a3]/90 border-[#123524] shadow-sm font-semibold"
                  : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
              }`}
            >
              <MessageSquare className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>Solomon's Wisdom Consult</span>
              <span className="absolute -top-1.5 -right-1 flex h-4 w-6 items-center justify-center rounded bg-amber-500 text-[8px] font-bold text-white uppercase px-1 shadow border border-amber-600">
                AI
              </span>
            </button>

          </div>
        </div>
      </section>

      {/* MAIN VIEW CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8" id="main-content">
        
        {/* ======================================================== */}
        {/* COLUMN VIEW: TAB 1 - PROVIDENCE BUDGET PLANNER */}
        {/* ======================================================== */}
        {activeTab === "PROVIDENCE_PLANNER" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="view-providence">
            
            {/* LEFT SIDEBAR CONTROLS: INPUTS & PRESETS */}
            <div className="lg:col-span-4 space-y-6" id="providence-left-column">
              
              {/* INCOME INPUT GAGE */}
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden" id="card-income">
                <div className="bg-[#123524]/5 border-b border-stone-100 px-5 py-4 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#123524] text-amber-400 flex items-center justify-center font-bold">
                    $
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-stone-800 text-sm tracking-wide">
                      YOUR SOWN INCOME & PROVISION
                    </h3>
                    <p className="text-[10px] text-stone-500 italic">
                      Proverbs 10:4 - "The hand of the diligent maketh rich."
                    </p>
                  </div>
                </div>
                
                <div className="p-5 space-y-3">
                  <label htmlFor="income-input" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider">
                    Monthly Sown Revenue / Provision
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 font-serif font-medium">
                      $
                    </div>
                    <input
                      id="income-input"
                      type="number"
                      value={income || ""}
                      onChange={(e) => setIncome(Math.max(0, Number(e.target.value)))}
                      className="block w-full pl-8 pr-12 py-3 bg-[#fcfcf9] border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#123524]/40 text-lg font-mono font-semibold text-stone-800"
                      placeholder="e.g. 5000"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs text-stone-400 font-mono">
                      / month
                    </div>
                  </div>
                  <p className="text-[10px] text-stone-500 leading-normal italic pt-1">
                    Adjust your monthly sowed value to dynamically balance the ledger.
                  </p>
                </div>
              </div>

              {/* OUTFLOW LEDGER INTAKE */}
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden" id="card-add-expense">
                <div className="bg-[#123524]/5 border-b border-stone-100 px-5 py-4 flex items-center space-x-3">
                  <Plus className="w-5 h-5 text-[#123524]" />
                  <div>
                    <h3 className="font-serif font-bold text-stone-800 text-sm tracking-wide uppercase">
                      Log Sown Expense
                    </h3>
                    <p className="text-[10px] text-stone-500 italic">
                      Faithfully record each outflow from your storehouse.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAddExpense} className="p-5 space-y-4">
                  <div className="space-y-1">
                    <label htmlFor="expense-desc" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                      Expense Description
                    </label>
                    <input
                      id="expense-desc"
                      type="text"
                      required
                      value={expenseName}
                      onChange={(e) => setExpenseName(e.target.value)}
                      placeholder="e.g. tithe, mortgage, fuel, electric"
                      className="block w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-[#fdfdfb] focus:outline-none focus:ring-1 focus:ring-[#123524]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="expense-category" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                      Stewardship Envelope Category
                    </label>
                    <select
                      id="expense-category"
                      value={expenseCategory}
                      onChange={(e) => setExpenseCategory(e.target.value as EnvelopeCategory)}
                      className="block w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#123524]"
                    >
                      {Object.values(EnvelopeCategory).map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="expense-amount" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                      Amount ($)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 text-xs">
                        $
                      </div>
                      <input
                        id="expense-amount"
                        type="number"
                        required
                        value={expenseAmount}
                        onChange={(e) => setExpenseAmount(e.target.value)}
                        placeholder="0.00"
                        className="block w-full pl-8 pr-3 py-2 border border-stone-200 rounded-lg text-xs bg-[#fdfdfb] focus:outline-none focus:ring-1 focus:ring-[#123524]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="btn-add-ledger"
                    className="w-full bg-[#123524] text-[#ece5d4] hover:bg-[#1a4a33] text-xs py-2.5 rounded-lg font-bold tracking-widest uppercase transition-colors shadow-sm cursor-pointer flex items-center justify-center space-x-2 border border-[#d4af37]/30"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-400" />
                    <span>Add to Ledger</span>
                  </button>
                </form>
              </div>

              {/* BIBLICAL PRINCIPLES DECK CARD */}
              <div className="bg-[#fbfcfa] rounded-xl border border-dashed border-stone-300 p-5 space-y-4" id="card-theology">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  <span className="font-serif font-bold text-stone-800 text-xs tracking-wider uppercase">
                    Solomon's 5 Stewardship Envelopes
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Unlike modern secular paradigms, Biblical stewardship orders our storehouse sequentially under God's counsel:
                </p>
                <div className="space-y-2 text-[10px] text-stone-600 leading-relaxed">
                  <div className="border-l-2 border-amber-400 pl-2">
                    <b className="text-stone-800">1. Firstfruits (~10%):</b> Dedicate your best first to God's treasury to yield rich spiritual blessings (Prov 3:9).
                  </div>
                  <div className="border-l-2 border-emerald-500 pl-2">
                    <b className="text-stone-800">2. The Ant Reserve (~10%):</b> Building consistent storehouse oil so you do not falter in winter storm trials (Prov 6:6).
                  </div>
                  <div className="border-l-2 border-blue-500 pl-2">
                    <b className="text-stone-800">3. Sower's Portion (~10%):</b> Sowing diversified seeds so your investment is not caught in localized storms (Eccl 11:2).
                  </div>
                  <div className="border-l-2 border-purple-500 pl-2">
                    <b className="text-stone-800">4. Prudent Provision (~50%):</b> Diligently caring for shelter, grain, and immediate household needs (1 Tim 5:8).
                  </div>
                  <div className="border-l-2 border-[#d4af37] pl-2">
                    <b className="text-stone-800">5. Simple Rejoicing (~20%):</b> Enjoying standard content fruits of thy diligent toil under the sun (Eccl 5:19).
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT WORKSPACE AREA: DYNAMIC STATS, PROGRESS BARS, ACTIONS & TABLES */}
            <div className="lg:col-span-8 space-y-6" id="providence-right-column">
              
              {/* TOP STATS & STEWARD BEACON ROW */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4" id="row-stats-beacon">
                
                {/* FLOW STATS */}
                <div className="md:col-span-5 bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between shadow-sm" id="card-harvest-kpis">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                      Harvest Balance Overview
                    </span>
                    <button
                      onClick={handleResetLedger}
                      title="Reset ledger to baseline"
                      className="text-stone-400 hover:text-stone-600 text-xs flex items-center space-x-1 border border-stone-200 rounded px-2 py-0.5"
                    >
                      <ListRestart className="w-3 h-3 text-stone-500" />
                      <span>Use Baselines</span>
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div id="stat-expenses-sown">
                      <span className="block text-[10px] text-stone-500 font-semibold uppercase tracking-wider">
                        Expenses Sown
                      </span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-mono font-bold text-red-600">
                          ${totalExpensesSown.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className="text-xs font-mono text-stone-400">
                          ({allocationPercentage.toFixed(1)}% of Harvest)
                        </span>
                      </div>
                    </div>

                    <div id="stat-storehouse-surplus" className="border-t border-stone-100 pt-3">
                      <span className="block text-[10px] text-stone-500 font-semibold uppercase tracking-wider">
                        Storehouse Oil / Surplus
                      </span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-mono font-bold text-emerald-600">
                          ${surplusStorehouse.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className="text-xs font-mono text-stone-400">
                          ({surplusPercentage.toFixed(1)}% Leftover)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEWARDSHIP BEACON */}
                <div className="md:col-span-7 bg-white border-2 border-stone-100 rounded-xl p-5 shadow-sm relative overflow-hidden" id="card-beacon">
                  
                  {/* Glowing vertical element */}
                  <div className={`absolute top-0 right-0 bottom-0 w-2.5 ${
                    beaconStatus === "GREEN" ? "bg-emerald-500" : beaconStatus === "YELLOW" ? "bg-amber-500" : "bg-red-500"
                  }`} id="beacon-glow-strip" />

                  <div className="flex items-center space-x-2 mb-3" id="beacon-heading">
                    <span className={`inline-block w-2.5 h-2.5 rounded-full ${
                      beaconStatus === "GREEN" ? "bg-emerald-500 animate-pulse" : beaconStatus === "YELLOW" ? "bg-amber-500 animate-pulse" : "bg-red-500 animate-pulse"
                    }`} />
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                      Stewardship Beacon Status
                    </span>
                  </div>

                  <h3 className={`font-serif font-extrabold text-[#123524] text-lg leading-tight uppercase tracking-tight`}>
                    {beaconTitle}
                  </h3>

                  <p className="text-stone-600 text-xs leading-relaxed mt-2" id="beacon-desc">
                    {beaconDesc}
                  </p>

                  <div className="mt-4 pt-3 border-t border-stone-100 text-[10px] font-serif text-stone-500 italic block" id="beacon-scripture-footer">
                    PROVERBS 3:9-10 - "HONOR THE LORD WITH THY SUBSTANCE... SO SHALL THY BARNS BE FILLED WITH PLENTY."
                  </div>
                </div>

              </div>

              {/* BAR PROPORTIONS VS SCRIPTURAL RULES CARD */}
              <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm space-y-5" id="card-chart-envelopes">
                <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                  <h3 className="font-serif font-bold text-[#123524] text-sm tracking-widest uppercase">
                    Stewardship Proportions vs. Biblical Directives
                  </h3>
                  <span className="text-[10px] text-stone-500">
                    Calculated Monthly Percentages
                  </span>
                </div>

                <div className="space-y-4" id="envelopes-bars">
                  
                  {/* Category 1: Firstfruits */}
                  <div className="space-y-1.5" id="bar-firstfruits">
                    <div className="flex justify-between text-xs text-stone-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <span>🍊 Firstfruits (Tithe & Sowing Offerings)</span>
                      </span>
                      <span className="font-mono font-medium">
                        Current: <b className="text-[#123524]">{firstfruitsPct.toFixed(1)}%</b> <span className="text-stone-400">(Suggested: ~10%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden border border-stone-200">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, firstfruitsPct)}%` }}
                      />
                    </div>
                  </div>

                  {/* Category 2: Ant Reserve */}
                  <div className="space-y-1.5" id="bar-ant-reserve">
                    <div className="flex justify-between text-xs text-stone-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <span>🐜 The Ant Reserve (Savings/Emergency)</span>
                      </span>
                      <span className="font-mono font-medium">
                        Current: <b className="text-[#123524]">{antReservePct.toFixed(1)}%</b> <span className="text-stone-400">(Suggested: ~10%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden border border-stone-200">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, antReservePct)}%` }}
                      />
                    </div>
                  </div>

                  {/* Category 3: Sowing Multiplied */}
                  <div className="space-y-1.5" id="bar-sowing-multiplied">
                    <div className="flex justify-between text-xs text-stone-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <span>🌾 Sowing Multiplied Portions (Investments)</span>
                      </span>
                      <span className="font-mono font-medium">
                        Current: <b className="text-[#123524]">{sowingMultipliedPct.toFixed(1)}%</b> <span className="text-stone-400">(Suggested: ~10%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden border border-stone-200">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, sowingMultipliedPct)}%` }}
                      />
                    </div>
                  </div>

                  {/* Category 4: Family Provision */}
                  <div className="space-y-1.5" id="bar-family-provision">
                    <div className="flex justify-between text-xs text-stone-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <span>🏘️ Prudent Family Provision (Essentials)</span>
                      </span>
                      <span className="font-mono font-medium">
                        Current: <b className="text-[#123524]">{familyProvisionPct.toFixed(1)}%</b> <span className="text-stone-400">(Suggested: Max 50%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden border border-stone-200">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${familyProvisionPct > 50 ? "bg-red-500" : "bg-emerald-500"}`}
                        style={{ width: `${Math.min(100, familyProvisionPct)}%` }}
                      />
                    </div>
                  </div>

                  {/* Category 5: Lifestyle */}
                  <div className="space-y-1.5" id="bar-lifestyle">
                    <div className="flex justify-between text-xs text-stone-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <span>💗 Lifestyle & Recreation (Simple Enjoyments)</span>
                      </span>
                      <span className="font-mono font-medium">
                        Current: <b className="text-[#123524]">{lifestyleRecreationPct.toFixed(1)}%</b> <span className="text-stone-400">(Suggested: Max 20%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden border border-stone-200">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${lifestyleRecreationPct > 20 ? "bg-orange-500" : "bg-teal-500"}`}
                        style={{ width: `${Math.min(100, lifestyleRecreationPct)}%` }}
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* BOOK OF STOREHOUSE LEDGER ENTRIES TABLE */}
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden" id="card-ledger-list">
                <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-[#123524]" />
                    <h3 className="font-serif font-bold text-[#123524] text-sm tracking-widest uppercase">
                      Book of Storehouse Ledger Entries
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-stone-500 px-3 py-1 bg-stone-100 rounded-full border border-stone-200">
                    TOTAL RECORDS: <b>{ledger.length} ENTRIES</b>
                  </span>
                </div>

                {ledger.length === 0 ? (
                  <div className="text-center py-12 px-4 space-y-2">
                    <p className="text-stone-400 italic text-sm">Your storehouse records book is completely empty.</p>
                    <p className="text-xs text-stone-400">Add an expense above to begin diligent accountability.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto" id="ledger-table-container">
                    <table className="min-w-full divide-y divide-stone-200 text-left" id="ledger-table">
                      <thead>
                        <tr className="bg-[#123524] text-[#ece5d4] text-[10px] uppercase font-bold tracking-widest font-serif">
                          <th className="px-6 py-4">Expense Name</th>
                          <th className="px-6 py-4">Stewardship Envelope</th>
                          <th className="px-6 py-4">Value (Current Month)</th>
                          <th className="px-6 py-4 text-center">Unsubscribe</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 text-xs text-stone-700">
                        {ledger.map((item) => {
                          // Determine beautiful pill color based on category
                          let pillBg = "bg-stone-100 text-stone-800";
                          if (item.category === EnvelopeCategory.FIRSTFRUITS) {
                            pillBg = "bg-amber-50 text-amber-800 border-amber-200";
                          } else if (item.category === EnvelopeCategory.ANT_RESERVE) {
                            pillBg = "bg-emerald-50 text-emerald-800 border-emerald-200";
                          } else if (item.category === EnvelopeCategory.SOWING_MULTIPLIED) {
                            pillBg = "bg-blue-50 text-blue-800 border-blue-200";
                          } else if (item.category === EnvelopeCategory.FAMILY_PROVISION) {
                            pillBg = "bg-purple-50 text-purple-800 border-purple-200";
                          } else if (item.category === EnvelopeCategory.LIFESTYLE_RECREATION) {
                            pillBg = "bg-pink-50 text-pink-800 border-pink-200";
                          }

                          return (
                            <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                              <td className="px-6 py-3.5 font-medium text-stone-800">
                                {item.name}
                              </td>
                              <td className="px-6 py-3.5 whitespace-nowrap">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium border ${pillBg}`}>
                                  {item.category.split(" (")[0]}
                                </span>
                              </td>
                              <td className="px-6 py-3.5 whitespace-nowrap font-mono font-bold text-stone-800">
                                ${item.amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </td>
                              <td className="px-6 py-3.5 whitespace-nowrap text-center">
                                <button
                                  onClick={() => handleDeleteExpense(item.id)}
                                  className="text-stone-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                                  title="Unsubscribe ledger item"
                                >
                                  <Trash2 className="w-4 h-4 mx-auto" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* COLUMN VIEW: TAB 2 - DEBT-FREEDOM JOURNEY (BONDAGE) */}
        {/* ======================================================== */}
        {activeTab === "DEBT_JOURNEY" && (
          <div className="space-y-6" id="view-debt">
            
            {/* Header introduction */}
            <div className="bg-[#123524] rounded-xl text-[#ece5d4] p-6 shadow-sm border-l-4 border-amber-500" id="debt-scripture-card">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#d4af37]/80 block mb-2 font-bold">
                Scriptural Warning Against Debt Bondage
              </span>
              <h2 className="font-serif font-bold text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400 uppercase tracking-wide">
                The Rota da Alforria — Prioritized Freedom Road
              </h2>
              <blockquote className="border-l-2 border-amber-400/50 pl-4 py-2 mt-3 text-xs md:text-sm italic font-serif leading-relaxed text-stone-300">
                Romans 13:8 - "Owe no man anything, but to love one another..."
                <br />
                Proverbs 22:7 - "The rich ruleth over the poor, and the borrower is servant to the lender."
              </blockquote>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT SIDEBAR SECTION: DEBT INPUTS & EXTRA SOWINGS CONTROLS */}
              <div className="lg:col-span-4 space-y-6" id="debt-left-column">
                
                {/* EXTRA SEED SET FOR DEBTS */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden" id="card-debt-seed">
                  <div className="p-5 space-y-4">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-emerald-600 animate-pulse" />
                      <span className="font-serif font-bold text-[#123524] text-xs uppercase tracking-wider">
                        Extra Debt-Freedom Sowing / Seed
                      </span>
                    </div>
                    
                    <p className="text-[11px] text-stone-500 leading-relaxed italic">
                      This is the extra amount you set apart each month to multiply debt destruction. Adding this allows the rollover system to pay off balances incredibly fast.
                    </p>

                    <div className="relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 font-mono">
                        $
                      </div>
                      <input
                        type="number"
                        id="extra-sowing-debts"
                        value={extraDebtSowing || ""}
                        onChange={(e) => setExtraDebtSowing(Math.max(0, Number(e.target.value)))}
                        className="block w-full pl-8 pr-3 py-2 border border-stone-200 rounded-lg text-sm bg-[#faf9f6] text-stone-800 font-mono font-bold font-semibold"
                        placeholder="0.00"
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[10px] text-stone-400 font-mono uppercase font-bold text-[#123524]">
                        Extra / mo
                      </div>
                    </div>
                  </div>
                </div>

                {/* ADD NEW BONDED DEBT FORM */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden" id="card-add-debt">
                  <div className="bg-[#123524]/5 border-b border-stone-100 px-5 py-4">
                    <h3 className="font-serif font-bold text-stone-800 text-xs tracking-widest uppercase">
                      Add Bonded Debt Item
                    </h3>
                    <p className="text-[10px] text-stone-500 italic">
                      Catalog all yokes, loans, and credit balances.
                    </p>
                  </div>

                  <form onSubmit={handleAddDebt} className="p-5 space-y-3">
                    <div className="space-y-1">
                      <label htmlFor="debt-name" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                        Debt Description Name
                      </label>
                      <input
                        id="debt-name"
                        type="text"
                        required
                        value={newDebtName}
                        onChange={(e) => setNewDebtName(e.target.value)}
                        placeholder="e.g. Mastered Visa Card, Car Loan"
                        className="block w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50 focus:outline-none focus:ring-1 focus:ring-[#123524]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="debt-balance" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                        Remaining Principal Balance ($)
                      </label>
                      <input
                        id="debt-balance"
                        type="number"
                        required
                        value={newDebtBalance}
                        onChange={(e) => setNewDebtBalance(e.target.value)}
                        placeholder="Total outstanding"
                        className="block w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50 focus:outline-none focus:ring-1 focus:ring-[#123524]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="debt-interest" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider font-mono">
                          Annual APR (%)
                        </label>
                        <input
                          id="debt-interest"
                          type="number"
                          step="0.1"
                          required
                          value={newDebtInterest}
                          onChange={(e) => setNewDebtInterest(e.target.value)}
                          placeholder="e.g. 18.9"
                          className="block w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50 focus:outline-none focus:ring-1 focus:ring-[#123524]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="debt-min-payment" className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                          Minimum Pay ($)
                        </label>
                        <input
                          id="debt-min-payment"
                          type="number"
                          required
                          value={newDebtMinPayment}
                          onChange={(e) => setNewDebtMinPayment(e.target.value)}
                          placeholder="e.g. 120"
                          className="block w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50 focus:outline-none focus:ring-1 focus:ring-[#123524]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#123524] text-[#ece5d4] hover:bg-stone-800 text-[10px] py-2.5 rounded-lg font-bold tracking-widest uppercase transition-colors shadow-sm cursor-pointer border border-[#d4af37]/30"
                    >
                      Add Bonded Debt Item
                    </button>
                  </form>
                </div>

                {/* CHOOSE METHOD STRATEGY */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-5 space-y-4" id="card-debt-strategies">
                  <span className="font-serif font-bold text-stone-800 text-xs tracking-wider uppercase block">
                    Choose Payoff Strategy Plan
                  </span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDebtStrategy("snowball")}
                      className={`py-2 px-3 rounded-lg border text-xs font-semibold uppercase cursor-pointer transition-all ${
                        debtStrategy === "snowball"
                          ? "bg-[#123524] border-[#123524] text-[#ece5d5]"
                          : "bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      ❄️ Snowball
                    </button>
                    <button
                      onClick={() => setDebtStrategy("avalanche")}
                      className={`py-2 px-3 rounded-lg border text-xs font-semibold uppercase cursor-pointer transition-all ${
                        debtStrategy === "avalanche"
                          ? "bg-[#123524] border-[#123524] text-[#ece5d5]"
                          : "bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      ⚡ Avalanche
                    </button>
                  </div>

                  <div className="text-[10px] text-stone-500 leading-relaxed space-y-2">
                    <p>
                      <b>❄️ Snowball Method:</b> Target the smallest financial balances first. This yields rapid psychological victories that fuel momentum, letting the rolling payments grow mightily.
                    </p>
                    <p>
                      <b>⚡ Avalanche Method:</b> Target outstanding debt elements carrying the highest interest rates (APR) first. This minimizes wealth leakage to the lender.
                    </p>
                  </div>
                </div>

              </div>

              {/* RIGHT WORKSPACE AREA: DYNAMIC CALCULATOR SCHEDULE & ACTIVE BALANCES */}
              <div className="lg:col-span-8 space-y-6" id="debt-right-column">
                
                {/* DEBT OVERVIEW STATS CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="row-debts-kpiboxes">
                  
                  <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm" id="box-total-debt">
                    <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                      Outstanding Bondage
                    </span>
                    <span className="text-2xl font-mono font-bold text-red-600 block mt-2">
                      ${debts.reduce((sum, d) => sum + d.balance, 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-stone-500 leading-normal italic block mt-1">
                      {debts.length} active covenants
                    </span>
                  </div>

                  <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm" id="box-debt-payoff-speed">
                    <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                      Freedom Timeline
                    </span>
                    <span className="text-2xl font-mono font-bold text-[#123524] block mt-2">
                      {debts.length > 0 ? `${repaymentResults.monthsTotal} Months` : "0 Months"}
                    </span>
                    <span className="text-[10px] text-stone-500 leading-normal italic block mt-1">
                      {debts.length > 0 ? `~${(repaymentResults.monthsTotal / 12).toFixed(1)} Years of fight` : "Purely Bond-Free!"}
                    </span>
                  </div>

                  <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm" id="box-monthly-bondage-burn">
                    <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                      Total Monthly Service
                    </span>
                    <span className="text-2xl font-mono font-bold text-stone-700 block mt-2">
                      ${(debts.reduce((sum, d) => sum + d.minPayment, 0) + extraDebtSowing).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-stone-500 leading-normal italic block mt-1">
                      (incl. ${extraDebtSowing} extra seed)
                    </span>
                  </div>

                </div>

                {/* REPAYMENT AND ACTIVE ALFORRIA ROAD PLAN */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden" id="card-debt-repayment-schedule">
                  <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-[#123524]" />
                      <h3 className="font-serif font-bold text-[#123524] text-sm tracking-widest uppercase">
                        Active Debt Redemption Ledger
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold uppercase py-1 px-3 bg-amber-100 text-stone-800 border border-amber-200 rounded font-serif">
                      METHOD IN USE: {debtStrategy}
                    </span>
                  </div>

                  {debts.length === 0 ? (
                    <div className="text-center py-12 px-4 space-y-2">
                      <div className="mx-auto w-10 h-10 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-full">
                        🕊️
                      </div>
                      <p className="text-emerald-700 font-serif font-semibold text-sm">Praise God! You carry zero outstanding financial debts.</p>
                      <p className="text-[10px] text-stone-500 max-w-sm mx-auto">
                        "The borrower is servant to the lender." Enjoy total liberty in Christ, and continue to store seed and be generous firstfruits sowers.
                      </p>
                    </div>
                  ) : (
                    <div className="p-6 space-y-6">
                      
                      {/* Priority Order Breakdown */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block font-mono">
                          Computed repayment order and timeline projections
                        </span>

                        <div className="grid grid-cols-1 gap-3">
                          {repaymentResults.debtPrioritizedList?.map((debt, index) => {
                            const monthsPayoff = repaymentResults.monthsTotal; 
                            
                            // Rough estimate of interest paid per individual debt item
                            const monthlyInterestRate = debt.interest / 100 / 12;
                            const estimatedIndividualInterestPaid = Math.round(debt.balance * monthlyInterestRate * 12 * 100.0) / 100.0;

                            return (
                              <div
                                key={debt.id}
                                className="border border-stone-200 p-4 rounded-xl hover:shadow-xs transition-shadow flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0"
                              >
                                <div className="flex items-center space-x-4">
                                  <div className="w-8 h-8 rounded-full bg-[#123524] text-[#ece5d4] flex items-center justify-center font-bold text-xs font-serif shrink-0 border border-amber-400/40">
                                    #{index + 1}
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-xs text-stone-800">
                                      {debt.name}
                                    </h4>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                      <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
                                        Principal: <b>${debt.balance.toLocaleString()}</b>
                                      </span>
                                      <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded">
                                        APR: <b>{debt.interest}%</b>
                                      </span>
                                      <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded">
                                        Min: <b>${debt.minPayment}</b>
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-2.5 md:pt-0">
                                  <div className="text-right">
                                    <span className="block text-[10px] text-stone-400 uppercase font-mono">
                                      Eliminations Trend
                                    </span>
                                    <span className="text-xs font-mono font-bold text-emerald-700">
                                      Prioritized in Snowball
                                    </span>
                                  </div>
                                  
                                  <button
                                    onClick={() => handleDeleteDebt(debt.id)}
                                    className="text-stone-400 hover:text-red-500 p-1.5 rounded-full hover:bg-stone-50 transition-colors cursor-pointer"
                                    title="Discharge debt card entries"
                                  >
                                    <Trash2 className="w-4 h-4 text-stone-500" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Custom note explaining speed payoff comparisons */}
                      <div className="bg-[#123524]/5 border border-stone-200/60 p-4 rounded-xl space-y-2">
                        <h4 className="font-serif font-bold text-[#123524] text-xs uppercase flex items-center space-x-1">
                          <Info className="w-3.5 h-3.5 text-amber-500" />
                          <span>Maturity and Interest Savings Notice</span>
                        </h4>
                        
                        <p className="text-[10px] text-stone-600 leading-relaxed">
                          By allocating an extra <b>${extraDebtSowing}</b> as seed money, the rollover pool cascades into the priority targets, avoiding extensive interest payments. Keep consistent, resist taking fresh credit-bondage covenants, and march faithfully along the path toward redemption.
                        </p>
                      </div>

                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* COLUMN VIEW: TAB 3 - STEWARDSHIP SCORECARD */}
        {/* ======================================================== */}
        {activeTab === "STEWARDSHIP_SCORECARD" && (
          <div className="space-y-6" id="view-scorecard">
            
            {/* Introductory Scripture */}
            <div className="bg-[#123524] rounded-xl text-[#ece5d4] p-6 shadow-sm border-l-4 border-emerald-500" id="scorecard-scripture-card">
              <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400/80 block mb-2 font-bold animate-pulse">
                Diligent Self-Examination
              </span>
              <h2 className="font-serif font-bold text-xl md:text-2xl uppercase tracking-wide">
                Stewardship Integrity self-Assessment
              </h2>
              <blockquote className="border-l-2 border-emerald-400/50 pl-4 py-2 mt-3 text-xs italic font-serif leading-relaxed text-stone-300">
                Luke 16:10 - "He that is faithful in that which is least is faithful also in much: and he that is unjust in the least is unjust also in much."
              </blockquote>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT PROFILE & SEED VERDICT SUMMARY CARD */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Visual scorecard dial gauge dial */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 flex flex-col items-center justify-center text-center" id="card-gauge-box">
                  
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#123524] font-serif mb-6 block">
                    Stewardship Integrity Dial
                  </span>

                  {/* CUSTOM SVG GAUGE DIAL */}
                  <div className="relative w-48 h-28 flex items-center justify-center select-none" id="gauge-container">
                    
                    {/* SVG Arc representation */}
                    <svg className="w-full h-full transform -rotate-18" viewBox="0 0 100 50">
                      
                      {/* Background default arc */}
                      <path
                        d="M 10 45 A 40 40 0 0 1 90 45"
                        fill="transparent"
                        stroke="#f4f2ea"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />

                      {/* Score Arc layer */}
                      <path
                        d="M 10 45 A 40 40 0 0 1 90 45"
                        fill="transparent"
                        stroke={calculatedStewardshipScore >= 80 ? "#10b981" : calculatedStewardshipScore >= 50 ? "#f59e0b" : "#ef4444"}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray="125"
                        strokeDashoffset={125 - (125 * calculatedStewardshipScore) / 100}
                        className="transition-all duration-700 ease-out"
                      />
                    </svg>

                    {/* Numeric Center placement */}
                    <div className="absolute bottom-1 text-center">
                      <span className="text-3xl font-mono font-bold text-stone-800 leading-none">
                        {calculatedStewardshipScore}%
                      </span>
                      <span className="block text-[8px] font-mono font-semibold tracking-widest text-stone-400 uppercase mt-0.5">
                        INTEGRITY INDEX
                      </span>
                    </div>

                  </div>

                  {/* Rating Grade Label */}
                  <div className={`mt-4 px-4 py-1.5 rounded-full border text-xs font-bold font-serif shadow-xs ${scoreThemeClass}`}>
                    🏆 {scoreGrade}
                  </div>

                  {/* Detailed Biblical Assessment Verdict box */}
                  <p className="text-xs text-stone-500 leading-relaxed mt-4 py-2 border-t border-stone-100 max-w-sm italic">
                    "{scoreVerdict}"
                  </p>

                </div>

                {/* Score breakdown KPI blocks */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-5 space-y-4" id="card-scorecard-grades">
                  <span className="font-serif font-bold text-stone-800 text-xs tracking-wider uppercase block">
                    Divine Grading Benchmarks
                  </span>
                  
                  <div className="space-y-3 text-[11px] text-stone-600">
                    <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded border border-stone-100 text-[#123524]">
                      <span><b>Matthew 25:21</b></span>
                      <span className="font-serif text-[10px] font-bold">Good & Faithful (85-100%)</span>
                    </div>

                    <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded border border-stone-100 text-[#123524]">
                      <span><b>Luke 16:10</b></span>
                      <span className="font-serif text-[10px] font-bold">Prudent Disciple (60-84%)</span>
                    </div>

                    <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded border border-stone-100 text-[#123524]">
                      <span><b>Ecclesiastes 11:1</b></span>
                      <span className="font-serif text-[10px] font-bold">Sower in Training (40-59%)</span>
                    </div>

                    <div className="flex justify-between items-center bg-stone-50 p-2.5 rounded border border-stone-100 text-[#123524]">
                      <span><b>Proverbs 21:20</b></span>
                      <span className="font-serif text-[10px] font-bold">Struggling Steward (&lt; 40%)</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT CHECKLIST SYSTEM: TOGGLING QUESTIONS */}
              <div className="lg:col-span-7 space-y-4" id="scorecard-right-column">
                
                {scorecardAnswers.map((question) => {
                  return (
                    <div
                      key={question.id}
                      className={`border p-4 rounded-xl transition-all cursor-pointer select-none ${
                        question.answer
                          ? "bg-emerald-50/50 border-emerald-200 shadow-xs"
                          : "bg-white border-stone-200 hover:bg-stone-50/50"
                      }`}
                      onClick={() => handleToggleScorecardQuestion(question.id)}
                      id={`question-box-${question.id}`}
                    >
                      <div className="flex items-start space-x-3.5">
                        
                        {/* Checkbox Icon */}
                        <div className="mt-1" id={`question-check-${question.id}`}>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                            question.answer
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : "bg-stone-50 border-stone-300"
                          }`}>
                            {question.answer && (
                              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                                <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Content text */}
                        <div className="space-y-1.5 flex-1">
                          <p className="text-xs font-bold text-stone-800 leading-normal">
                            {question.question}
                          </p>
                          <p className="text-[10px] font-serif text-[#123524] italic block leading-relaxed font-semibold">
                            {question.scripture}
                          </p>
                        </div>

                      </div>
                    </div>
                  );
                })}

              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* COLUMN VIEW: TAB 4 - SOLOMON'S WISDOM CONSULT (AI) */}
        {/* ======================================================== */}
        {activeTab === "SOLOMON_CONSULT" && (
          <div className="max-w-4xl mx-auto space-y-6" id="view-solomon">
            
            {/* Header intro panel card */}
            <div className="bg-[#123524] rounded-xl text-[#ece5d4] p-5 shadow-sm border-l-4 border-amber-500 relative overflow-hidden" id="solomon-bible-quote font-serif">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#d4af37]/80 block mb-1.5 font-bold animate-pulse">
                Dynamic Celestial Wisdom Access
              </span>
              <h2 className="font-serif font-extrabold text-lg md:text-xl text-[#f7df96] uppercase tracking-wider block">
                Solomon's Financial Wisdom Advisory (AI Enabled)
              </h2>
              <blockquote className="border-l-2 border-amber-400 pl-3 py-1.5 mt-2.5 text-[11px] italic text-stone-300 font-serif">
                Proverbs 13:16 - "Every prudent man dealeth with knowledge: but a fool layeth open his folly."
              </blockquote>
            </div>

            {/* MAIN PARCHMENT CHAT CONTAINER */}
            <div className="bg-[#fbfcfa] rounded-2xl border-2 border-stone-200 p-6 flex flex-col h-[520px] shadow-sm relative overflow-hidden font-sans" id="chat-parchment">
              
              {/* Subtle watermark background for evangelical medieval layout */}
              <div className="absolute inset-0 pointer-events-none opacity-2 flex items-center justify-center text-stone-600 tracking-widest font-mono text-8xl uppercase leading-none font-serif select-none">
                SOLOMON
              </div>

              {/* MIDDLE CONVERSATION AREA */}
              <div className="flex-1 overflow-y-auto space-y-5 pr-2 mb-6 scrollbar-thin scrollbar-thumb-stone-200" id="chat-messages-container">
                {chatMessages.map((msg, index) => {
                  const isSolomon = msg.sender === "solomon";
                  return (
                    <div
                      key={index}
                      className={`flex ${isSolomon ? "justify-start" : "justify-end"}`}
                      id={`chat-wrapper-${index}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-4 border shadow-xs text-xs leading-relaxed ${
                        isSolomon
                          ? "bg-white border-stone-200 text-[#123524] rounded-tl-none font-serif"
                          : "bg-[#123524] border-[#123524] text-[#ece5d4] rounded-tr-none font-sans"
                      }`} id={`chat-bubble-${index}`}>
                        
                        {/* Sender header identity */}
                        <div className="flex items-center justify-between mb-2 pb-1 border-b border-stone-100" id={`chat-header-${index}`}>
                          <span className="font-serif font-bold tracking-wider uppercase text-[9px] flex items-center space-x-1">
                            {isSolomon ? (
                              <>
                                <span className="text-amber-500 text-[10px]">👑</span>
                                <span className="font-bold text-amber-700">King Solomon's Advice</span>
                              </>
                            ) : (
                              <>
                                <span className="text-stone-300 text-[10px]">👤</span>
                                <span className="font-bold text-stone-300">Steward</span>
                              </>
                            )}
                          </span>
                          <span className="font-mono text-[8px] text-stone-400">
                            {msg.date}
                          </span>
                        </div>

                        {/* Rendering styled message text formatted with basic markdown replacements */}
                        <div className="space-y-1.5" id={`chat-body-${index}`}>
                          {msg.text.split("\n\n").map((para, pIdx) => {
                            // Basic bold styling replacements
                            let parsedPara = para
                              .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
                              .replace(/\*(.*?)\*/g, "<i>$1</i>");
                            
                            // Unordered lists formatted nicely
                            if (parsedPara.startsWith("- ") || parsedPara.startsWith("* ")) {
                              return (
                                <ul className="list-disc pl-4 space-y-1 my-1" key={pIdx}>
                                  <li dangerouslySetInnerHTML={{ __html: parsedPara.substring(2) }} />
                                </ul>
                              );
                            }

                            return (
                              <p
                                key={pIdx}
                                className="leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: parsedPara }}
                              />
                            );
                          })}
                        </div>

                        {/* Optional typing indicator animation */}
                        {isSolomon && msg.text.includes("meditating") && (
                          <div className="flex items-center space-x-1.5 mt-3 pt-2 border-t border-dashed border-stone-100" id="typing-indicator">
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-0" />
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-150" />
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-300" />
                          </div>
                        )}

                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* RECOMMENDED BIBLE QUERIES CHIP DECK ROW */}
              <div className="space-y-2 border-t border-stone-100 pt-4" id="chat-predefined-deck">
                <span className="block text-[9px] font-mono font-bold tracking-widest text-[#123524] uppercase">
                  Suggested theological inquiries
                </span>

                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto" id="chips-container">
                  <button
                    onClick={() => handleSendQuery("How do I honor God with my Tithes when my family essentials eat up most of my monthly sown provision?")}
                    className="bg-white hover:bg-stone-50 border border-stone-200 rounded px-2.5 py-1 text-[10px] text-stone-700 tracking-tight transition-colors cursor-pointer text-left"
                  >
                    ⚖️ Tithe vs Hardship Essentials
                  </button>

                  <button
                    onClick={() => handleSendQuery("State Solomon's exact biblical advice and rules to dismantle credit card debt bondage quickly.")}
                    className="bg-white hover:bg-stone-50 border border-stone-200 rounded px-2.5 py-1 text-[10px] text-stone-700 tracking-tight transition-colors cursor-pointer text-left"
                  >
                    ⛓️ Overcome Debt Bondage
                  </button>

                  <button
                    onClick={() => handleSendQuery("How can I build my emergency Ant Reserve savings and make our household storehouse safe?")}
                    className="bg-white hover:bg-stone-50 border border-stone-200 rounded px-2.5 py-1 text-[10px] text-stone-700 tracking-tight transition-colors cursor-pointer text-left"
                  >
                    🐜 Cultivating 'The Ant' Reserve
                  </button>

                  <button
                    onClick={() => handleSendQuery("Review my monthly balance ledger. Are we doing a good job? Provide a scriptural assessment.")}
                    className="bg-white hover:bg-stone-50 border border-stone-200 rounded px-2.5 py-1 text-[10px] text-stone-700 tracking-tight transition-colors cursor-pointer text-left"
                  >
                    📖 Biblical Audit Assessment
                  </button>
                </div>
              </div>

              {/* CHAT INPUT SUBMIT BOX ROW */}
              <div className="mt-4 flex items-center space-x-2" id="chat-action-row">
                <input
                  type="text"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendQuery();
                  }}
                  disabled={isConsulting}
                  placeholder={isConsulting ? "Please wait for Solomon's counsel..." : "Engage Solomon: e.g. How absolute are firstfruits?"}
                  className="flex-1 px-4 py-2 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-[#123524] disabled:opacity-50"
                  id="chat-user-input"
                />

                <button
                  onClick={() => handleSendQuery()}
                  disabled={isConsulting || !userQuery.trim()}
                  className="bg-[#123524] text-[#ece5d4] hover:bg-stone-800 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-colors shadow-sm cursor-pointer disabled:opacity-30 border border-[#d4af37]/20 flex items-center space-x-1.5"
                  id="btn-chat-submit"
                >
                  <span>Consult</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* STYLED FOOTER DETAILS */}
      <footer className="bg-[#111111] text-[#71716a] text-center py-8 px-4 border-t border-stone-800 mt-12 block" id="app-footer">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="font-serif leading-relaxed text-xs text-transparent bg-clip-text bg-gradient-to-r from-stone-400 via-stone-200 to-amber-500 uppercase tracking-widest font-bold">
            "Righteousness exalteth a nation: but sin is a reproach to any people." — Proverbs 14:34
          </p>
          <div className="text-[9px] font-mono leading-relaxed space-y-1 uppercase tracking-wider text-stone-500">
            <p>
              The Financial Wisdom Planner. A pristine client-side blueprint for modern financial fidelity. Powered by AI Solomon Council.
            </p>
            <p>
              Adhering to standard evangelical values, biblically-ordained stewardship practices, and US-neutral scriptural administration.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
