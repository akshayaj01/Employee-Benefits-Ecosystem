import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  BatteryFull,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  CreditCard,
  Download,
  FileUp,
  Fuel,
  Gift,
  Grid3X3,
  Headphones,
  Home,
  Info,
  Landmark,
  MapPin,
  MoreHorizontal,
  Nfc,
  Plus,
  ReceiptText,
  RefreshCcw,
  ScanLine,
  Search,
  Settings,
  ShieldCheck,
  Signal,
  SmartphoneNfc,
  Sparkles,
  Store,
  Tag,
  Upload,
  User,
  Utensils,
  WalletCards,
  Wifi,
} from "lucide-react";

const INR = "\u20B9";

type Tab = "home" | "wallets" | "upload" | "claims" | "more";
type PaymentMode = "scan" | "tap";
type Screen =
  | { name: "home" }
  | { name: "wallets" }
  | { name: "walletDetail"; walletId: string }
  | { name: "upload" }
  | { name: "claims" }
  | { name: "claimDetail"; claimId: string }
  | { name: "more" }
  | { name: "payment"; mode: PaymentMode }
  | { name: "transactions" }
  | { name: "merchants" }
  | { name: "notifications" }
  | { name: "allActions" }
  | { name: "taxSavings" }
  | { name: "cards" };

type BenefitWallet = {
  id: string;
  name: string;
  description: string;
  amount: number;
  limit: number;
  credit: number;
  nextCredit: string;
  color: string;
  tint: string;
  icon: LucideIcon;
  tags: string[];
  merchantTypes: string[];
};

type Transaction = {
  id: string;
  merchant: string;
  date: string;
  walletId: string;
  amount: number;
  status: "Paid" | "In review" | "Rejected";
  logo: string;
};

type Claim = {
  id: string;
  merchant: string;
  walletId: string;
  amount: number;
  date: string;
  status: "Approved" | "In review" | "Needs info" | "Rejected";
  timeline: string[];
};

const wallets: BenefitWallet[] = [
  {
    id: "meal",
    name: "Meal Wallet",
    description: "For food and dining expenses",
    amount: 6400,
    limit: 7500,
    credit: 7500,
    nextCredit: "01 Jun 2026",
    color: "#f28a10",
    tint: "#fff3e7",
    icon: Utensils,
    tags: ["Scan and Pay only"],
    merchantTypes: ["Restaurants", "Cafes", "Food delivery"],
  },
  {
    id: "fuel",
    name: "Fuel Wallet",
    description: "For fuel and vehicle expenses",
    amount: 3150,
    limit: 5000,
    credit: 5000,
    nextCredit: "01 Jun 2026",
    color: "#1478ff",
    tint: "#eaf3ff",
    icon: Fuel,
    tags: ["Scan and Pay", "Tap and Pay"],
    merchantTypes: ["Fuel stations", "EV charging", "Parking"],
  },
  {
    id: "reimbursement",
    name: "Reimbursement Wallet",
    description: "For bill reimbursements",
    amount: 9100,
    limit: 10000,
    credit: 10000,
    nextCredit: "05 Jun 2026",
    color: "#7c4df2",
    tint: "#f2ecff",
    icon: BriefcaseBusiness,
    tags: ["Upload bill to claim"],
    merchantTypes: ["Travel", "Internet", "Office supplies"],
  },
  {
    id: "gift",
    name: "Gift Wallet",
    description: "For approved gift purchases",
    amount: 6200,
    limit: 7500,
    credit: 7500,
    nextCredit: "01 Jun 2026",
    color: "#0a966d",
    tint: "#e9f8f1",
    icon: Gift,
    tags: ["Scan and Pay only"],
    merchantTypes: ["Retail", "Experiences", "Wellness"],
  },
];

const transactions: Transaction[] = [
  {
    id: "tx-1",
    merchant: "Zomato",
    date: "24 May 2026",
    walletId: "meal",
    amount: 650,
    status: "Paid",
    logo: "Z",
  },
  {
    id: "tx-2",
    merchant: "BPCL Petrol Pump",
    date: "22 May 2026",
    walletId: "fuel",
    amount: 1250,
    status: "Paid",
    logo: "B",
  },
  {
    id: "tx-3",
    merchant: "Amazon Business",
    date: "21 May 2026",
    walletId: "reimbursement",
    amount: 2450,
    status: "In review",
    logo: "A",
  },
  {
    id: "tx-4",
    merchant: "Starbucks",
    date: "19 May 2026",
    walletId: "meal",
    amount: 420,
    status: "Paid",
    logo: "S",
  },
  {
    id: "tx-5",
    merchant: "Urban Company",
    date: "17 May 2026",
    walletId: "gift",
    amount: 1550,
    status: "Paid",
    logo: "U",
  },
];

const claims: Claim[] = [
  {
    id: "CLM-2048",
    merchant: "Amazon Business",
    walletId: "reimbursement",
    amount: 2450,
    date: "21 May 2026",
    status: "In review",
    timeline: ["Bill uploaded", "OCR details captured", "Finance review pending"],
  },
  {
    id: "CLM-2047",
    merchant: "Zoom Internet",
    walletId: "reimbursement",
    amount: 1299,
    date: "18 May 2026",
    status: "Approved",
    timeline: ["Bill uploaded", "Manager approved", "Paid to wallet"],
  },
  {
    id: "CLM-2046",
    merchant: "Metro Cash and Carry",
    walletId: "gift",
    amount: 3200,
    date: "15 May 2026",
    status: "Needs info",
    timeline: ["Bill uploaded", "Invoice GST missing", "Awaiting corrected bill"],
  },
];

const merchants = [
  { name: "Zomato", category: "Meal", distance: "0.8 km", walletId: "meal" },
  { name: "Indian Oil", category: "Fuel", distance: "1.4 km", walletId: "fuel" },
  { name: "Starbucks", category: "Meal", distance: "2.1 km", walletId: "meal" },
  { name: "Reliance Digital", category: "Gift", distance: "3.6 km", walletId: "gift" },
  { name: "Amazon Business", category: "Reimbursement", distance: "Online", walletId: "reimbursement" },
];

function formatCurrency(value: number) {
  return `${INR}${value.toLocaleString("en-IN")}`;
}

function getWallet(walletId: string) {
  return wallets.find((wallet) => wallet.id === walletId) ?? wallets[0];
}

function walletUsage(wallet: BenefitWallet) {
  return Math.round((wallet.amount / wallet.limit) * 100);
}

function statusClasses(status: Transaction["status"] | Claim["status"]) {
  if (status === "Paid" || status === "Approved") {
    return "bg-[#e5f8ef] text-[#087653]";
  }

  if (status === "Rejected") {
    return "bg-[#fff0ee] text-[#c53a2f]";
  }

  if (status === "Needs info") {
    return "bg-[#fff4dd] text-[#a86100]";
  }

  return "bg-[#f2ecff] text-[#6c45d9]";
}

function screenTab(screen: Screen): Tab {
  if (screen.name === "wallets" || screen.name === "walletDetail") return "wallets";
  if (screen.name === "upload") return "upload";
  if (screen.name === "claims" || screen.name === "claimDetail") return "claims";
  if (
    screen.name === "more" ||
    screen.name === "merchants" ||
    screen.name === "notifications" ||
    screen.name === "allActions" ||
    screen.name === "taxSavings" ||
    screen.name === "cards"
  ) {
    return "more";
  }

  return "home";
}

export function BenefitsExperience() {
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const [program, setProgram] = useState<"app" | "pluspay">("app");
  const [history, setHistory] = useState<Screen[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const activeTab = screenTab(screen);
  const screenKey =
    screen.name +
    ("walletId" in screen ? `:${screen.walletId}` : "") +
    ("claimId" in screen ? `:${screen.claimId}` : "") +
    ("mode" in screen ? `:${screen.mode}` : "");

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [screenKey]);

  const openScreen = (next: Screen) => {
    setHistory((current) => [...current, screen]);
    setScreen(next);
  };

  const replaceScreen = (next: Screen) => {
    setHistory([]);
    setScreen(next);
  };

  const goBack = () => {
    const previous = history[history.length - 1];
    if (!previous) {
      replaceScreen({ name: "home" });
      return;
    }

    setHistory((current) => current.slice(0, -1));
    setScreen(previous);
  };

  const navItems: Array<{ tab: Tab; label: string; icon: LucideIcon; screen: Screen }> = [
    { tab: "home", label: "Home", icon: Home, screen: { name: "home" } },
    { tab: "wallets", label: "Wallets", icon: WalletCards, screen: { name: "wallets" } },
    { tab: "upload", label: "Upload Bill", icon: FileUp, screen: { name: "upload" } },
    { tab: "claims", label: "Claims", icon: ReceiptText, screen: { name: "claims" } },
    { tab: "more", label: "More", icon: Grid3X3, screen: { name: "more" } },
  ];

  const content = useMemo(() => {
    switch (screen.name) {
      case "home":
        return (
          <HomeScreen
            program={program}
            setProgram={setProgram}
            openScreen={openScreen}
          />
        );
      case "wallets":
        return <WalletsScreen openScreen={openScreen} />;
      case "walletDetail":
        return (
          <WalletDetailScreen
            walletId={screen.walletId}
            onBack={goBack}
            openScreen={openScreen}
          />
        );
      case "upload":
        return <UploadBillScreen openScreen={openScreen} />;
      case "claims":
        return <ClaimsScreen openScreen={openScreen} />;
      case "claimDetail":
        return (
          <ClaimDetailScreen
            claimId={screen.claimId}
            onBack={goBack}
            openScreen={openScreen}
          />
        );
      case "payment":
        return <PaymentScreen mode={screen.mode} onBack={goBack} openScreen={openScreen} />;
      case "transactions":
        return <TransactionsScreen onBack={goBack} openScreen={openScreen} />;
      case "merchants":
        return <MerchantsScreen onBack={goBack} openScreen={openScreen} />;
      case "notifications":
        return <NotificationsScreen onBack={goBack} openScreen={openScreen} />;
      case "allActions":
        return <AllActionsScreen onBack={goBack} openScreen={openScreen} />;
      case "taxSavings":
        return <TaxSavingsScreen onBack={goBack} />;
      case "cards":
        return <CardsScreen onBack={goBack} openScreen={openScreen} />;
      case "more":
      default:
        return <MoreScreen openScreen={openScreen} />;
    }
  }, [screen, program, history]);

  return (
    <main className="min-h-screen bg-[#eaf5f0] text-[#07192d] lg:flex lg:items-center lg:justify-center lg:px-8 lg:py-8">
      <div className="relative mx-auto flex h-screen w-full max-w-[492px] flex-col overflow-hidden bg-[#fbfdfc] shadow-[0_28px_80px_rgba(8,38,60,0.18)] lg:h-[calc(100vh-64px)] lg:min-h-[760px] lg:rounded-[32px] lg:ring-1 lg:ring-[#dce9e2]">
        <StatusBar />
        <div ref={contentRef} className="flex-1 overflow-y-auto px-6 pb-32 pt-4 sm:px-7">
          {content}
        </div>
        <BottomNavigation
          navItems={navItems}
          activeTab={activeTab}
          onSelect={(item) => replaceScreen(item.screen)}
        />
      </div>
    </main>
  );
}

function StatusBar() {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between bg-[#fbfdfc] px-7 pt-2 text-[15px] font-black text-[#07192d]">
      <span>9:41</span>
      <div className="flex items-center gap-2">
        <Signal size={17} strokeWidth={2.6} />
        <Wifi size={17} strokeWidth={2.6} />
        <BatteryFull size={20} strokeWidth={2.4} />
      </div>
    </div>
  );
}

function BottomNavigation({
  navItems,
  activeTab,
  onSelect,
}: {
  navItems: Array<{ tab: Tab; label: string; icon: LucideIcon; screen: Screen }>;
  activeTab: Tab;
  onSelect: (item: { tab: Tab; label: string; icon: LucideIcon; screen: Screen }) => void;
}) {
  return (
    <nav className="absolute inset-x-4 bottom-4 rounded-[28px] border border-[#e4ece8] bg-white/95 px-3 py-3 shadow-[0_18px_50px_rgba(8,38,60,0.14)] backdrop-blur-xl">
      <div className="grid grid-cols-5 items-end gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.tab;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => onSelect(item)}
              className={`flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-2xl px-1.5 py-2 text-[11px] font-black transition ${
                active ? "text-[#006b59]" : "text-[#486174]"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-2xl transition ${
                  active ? "bg-[#e2f6ee]" : "bg-transparent"
                }`}
              >
                <Icon size={21} strokeWidth={active ? 2.8 : 2.2} />
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function HomeScreen({
  program,
  setProgram,
  openScreen,
}: {
  program: "app" | "pluspay";
  setProgram: (program: "app" | "pluspay") => void;
  openScreen: (screen: Screen) => void;
}) {
  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_20%,#137969,#01483d)] text-3xl font-black text-white shadow-[0_16px_34px_rgba(0,76,65,0.22)]">
            V
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-[22px] leading-7 text-[#07192d]">
              Good morning, Vikas
            </h1>
            <p className="mt-1 text-[15px] leading-5 text-[#506879]">
              Your benefits. Simplified.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openScreen({ name: "notifications" })}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e2ece8] bg-white text-[#07192d] shadow-sm"
          aria-label="Open notifications"
        >
          <Bell size={22} />
          <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-[#0a966d] ring-2 ring-white" />
        </button>
      </div>

      <div className="rounded-[24px] bg-[#eef6f3] p-1.5 shadow-inner shadow-[#dbe9e4]">
        <div className="grid grid-cols-2 gap-1">
          {[
            ["app", "This app"],
            ["pluspay", "Pluspay"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setProgram(key as "app" | "pluspay")}
              className={`rounded-[20px] px-5 py-3 text-[14px] font-black transition ${
                program === key
                  ? "bg-[#00624f] text-white shadow-[0_10px_20px_rgba(0,98,79,0.24)]"
                  : "text-[#233b4e]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <InfoBanner
        icon={ShieldCheck}
        title="You're all set to use your benefits"
        copy="Use at eligible merchants and save on taxes."
        onClick={() => openScreen({ name: "merchants" })}
      />

      <BalanceCard openScreen={openScreen} />

      <SectionHeader
        title="What would you like to do?"
        action="See all"
        onAction={() => openScreen({ name: "allActions" })}
      />
      <QuickActions openScreen={openScreen} />

      <SectionHeader
        title="Your benefit wallets"
        action="View all"
        onAction={() => openScreen({ name: "wallets" })}
      />
      <div className="space-y-4">
        {wallets.map((wallet) => (
          <CompactWalletCard
            key={wallet.id}
            wallet={wallet}
            onClick={() => openScreen({ name: "walletDetail", walletId: wallet.id })}
          />
        ))}
      </div>

      <InfoBanner
        icon={Sparkles}
        title="Use benefits directly, avoid claims"
        copy="Pay with eligible wallets at supported merchants."
        onClick={() => openScreen({ name: "merchants" })}
      />

      <SectionHeader
        title="Recent activity"
        action="View all"
        onAction={() => openScreen({ name: "transactions" })}
      />
      <ActivityList
        items={transactions.slice(0, 4)}
        onItem={() => openScreen({ name: "transactions" })}
      />
    </div>
  );
}

function BalanceCard({ openScreen }: { openScreen: (screen: Screen) => void }) {
  const total = wallets.reduce((sum, wallet) => sum + wallet.amount, 0);
  const totalCredit = wallets.reduce((sum, wallet) => sum + wallet.credit, 0);
  const utilized = Math.round((total / wallets.reduce((sum, wallet) => sum + wallet.limit, 0)) * 100);

  return (
    <section className="overflow-hidden rounded-[26px] bg-[linear-gradient(145deg,#005643_0%,#003d38_48%,#005f50_100%)] text-white shadow-[0_22px_44px_rgba(0,76,65,0.24)]">
      <div className="space-y-6 p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[14px] text-white/86">
              <span>Total available benefit balance</span>
              <Info size={16} />
            </div>
            <p className="mt-3 text-[42px] font-black leading-none tracking-normal">
              {formatCurrency(total)}
            </p>
            <p className="mt-4 text-[16px] font-bold text-white/90">
              Across 4 wallets <span className="mx-2">.</span> Carries forward each month
            </p>
          </div>
          <button
            type="button"
            onClick={() => openScreen({ name: "wallets" })}
            className="flex min-w-[112px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[18px] border border-white/20 px-4 py-3 text-[14px] font-black text-[#8cffc8]"
          >
            View all
            <ChevronRight size={17} />
          </button>
        </div>

        <div className="rounded-[22px] border border-white/16">
          <div className="grid grid-cols-3 gap-3 p-4">
            <BalanceMetric
              icon={CalendarDays}
              label="This month's credit"
              value={formatCurrency(totalCredit)}
            />
            <BalanceMetric icon={PieIcon} label="Utilized" value={`${utilized}%`} meter />
            <BalanceMetric icon={CalendarDays} label="Next credit on" value="01 Jun 2026" />
          </div>
          <div className="border-t border-white/14 p-5">
            <div className="flex gap-4">
              <RefreshCcw className="mt-1 text-[#5bf0b4]" size={28} />
              <div>
                <h3 className="text-[17px] leading-6 text-white">Balances carry forward</h3>
                <p className="mt-1 text-[15px] leading-6 text-white/86">
                  Unused balance will be added to next month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PieIcon({ size = 22 }: { size?: number }) {
  return (
    <span
      className="block rounded-full bg-[conic-gradient(#68ecad_0deg_224deg,rgba(255,255,255,0.2)_224deg_360deg)]"
      style={{ width: size, height: size }}
    />
  );
}

function BalanceMetric({
  icon: Icon,
  label,
  value,
  meter,
}: {
  icon: LucideIcon | typeof PieIcon;
  label: string;
  value: string;
  meter?: boolean;
}) {
  return (
    <div className="min-w-0">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8">
        <Icon size={20} />
      </div>
      <p className="mt-3 text-[12px] leading-4 text-white/78">{label}</p>
      <p className="mt-1 text-[15px] font-black leading-5 text-white">{value}</p>
      {meter && (
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#00352d]">
          <div className="h-full w-[62%] rounded-full bg-[#5bf0b4]" />
        </div>
      )}
    </div>
  );
}

function QuickActions({ openScreen }: { openScreen: (screen: Screen) => void }) {
  const actions: Array<{
    label: string;
    hint: string;
    icon: LucideIcon;
    tint: string;
    color: string;
    screen: Screen;
  }> = [
    {
      label: "Scan and Pay",
      hint: "Fastest way",
      icon: ScanLine,
      tint: "#e9f8f1",
      color: "#07845f",
      screen: { name: "payment", mode: "scan" },
    },
    {
      label: "Tap and Pay",
      hint: "Where supported",
      icon: Nfc,
      tint: "#eaf3ff",
      color: "#1478ff",
      screen: { name: "payment", mode: "tap" },
    },
    {
      label: "Upload Bill",
      hint: "For reimbursement",
      icon: FileUp,
      tint: "#fff4e8",
      color: "#f28a10",
      screen: { name: "upload" },
    },
    {
      label: "My Claims",
      hint: "Track status",
      icon: ReceiptText,
      tint: "#f2ecff",
      color: "#7c4df2",
      screen: { name: "claims" },
    },
    {
      label: "More",
      hint: "All actions",
      icon: MoreHorizontal,
      tint: "#f3f5f6",
      color: "#24384a",
      screen: { name: "allActions" },
    },
  ];

  return (
    <div className="-mx-6 overflow-x-auto px-6 pb-1 sm:-mx-7 sm:px-7">
      <div className="flex min-w-max gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              onClick={() => openScreen(action.screen)}
              className="w-[116px] rounded-[22px] border border-[#e4ece8] bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className="flex h-[52px] w-[52px] items-center justify-center rounded-[18px]"
                style={{ background: action.tint, color: action.color }}
              >
                <Icon size={27} strokeWidth={2.4} />
              </span>
              <span className="mt-4 block text-[14px] font-black leading-5 text-[#07192d]">
                {action.label}
              </span>
              <span
                className="mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-black"
                style={{ background: action.tint, color: action.color }}
              >
                {action.hint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-[21px] leading-7 text-[#07192d]">{title}</h2>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className="flex items-center gap-1.5 text-[14px] font-black text-[#07192d]"
        >
          {action}
          <ChevronRight size={17} />
        </button>
      )}
    </div>
  );
}

function InfoBanner({
  icon: Icon,
  title,
  copy,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  copy: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-[22px] border border-[#dfece7] bg-[#f1f8f5] p-5 text-left"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#07845f]">
        <Icon size={25} strokeWidth={2.5} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-[16px] leading-6 text-[#07192d]">{title}</h3>
        <p className="mt-1 text-[14px] leading-5 text-[#4f6677]">{copy}</p>
      </div>
      <ChevronRight className="shrink-0 text-[#07192d]" size={21} />
    </button>
  );
}

function CompactWalletCard({
  wallet,
  onClick,
}: {
  wallet: BenefitWallet;
  onClick: () => void;
}) {
  const Icon = wallet.icon;
  const usage = walletUsage(wallet);

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-[22px] border border-[#e3ebe7] bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px]"
          style={{ background: wallet.tint, color: wallet.color }}
        >
          <Icon size={31} strokeWidth={2.3} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[18px] leading-6 text-[#07192d]">
            {wallet.name}
          </h3>
          <p className="mt-1 truncate text-[14px] leading-5 text-[#536b7d]">
            {wallet.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {wallet.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-1 text-[11px] font-black"
                style={{ background: wallet.tint, color: wallet.color }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[21px] font-black leading-6 text-[#07192d]">
            {formatCurrency(wallet.amount)}
          </p>
          <p className="mt-1 text-[13px] text-[#536b7d]">
            of {formatCurrency(wallet.limit)}
          </p>
          <ChevronRight className="ml-auto mt-4 text-[#07192d]" size={22} />
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#eef2f0]">
          <div
            className="h-full rounded-full"
            style={{ width: `${usage}%`, background: wallet.color }}
          />
        </div>
        <span className="w-16 text-right text-[12px] font-black" style={{ color: wallet.color }}>
          {usage}% used
        </span>
      </div>
    </button>
  );
}

function ActivityList({
  items,
  onItem,
}: {
  items: Transaction[];
  onItem: (item: Transaction) => void;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-[#e3ebe7] bg-white shadow-sm">
      {items.map((item, index) => {
        const wallet = getWallet(item.walletId);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onItem(item)}
            className={`flex w-full items-center gap-4 p-4 text-left ${
              index ? "border-t border-[#edf2ef]" : ""
            }`}
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-[16px] font-black text-white"
              style={{ background: wallet.color }}
            >
              {item.logo}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-black text-[#07192d]">
                {item.merchant}
              </span>
              <span className="mt-1 block truncate text-[13px] text-[#536b7d]">
                {item.date} <span className="mx-1">.</span> {wallet.name}
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[14px] font-black text-[#07192d]">
                - {formatCurrency(item.amount)}
              </span>
              <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-[11px] font-black ${statusClasses(item.status)}`}>
                {item.status}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function WalletsScreen({ openScreen }: { openScreen: (screen: Screen) => void }) {
  const total = wallets.reduce((sum, wallet) => sum + wallet.amount, 0);

  return (
    <div className="space-y-7">
      <ScreenTitle
        title="Wallets"
        copy="Track balances, eligible categories, and payment rails."
        rightAction={
          <button
            type="button"
            onClick={() => openScreen({ name: "taxSavings" })}
            className="rounded-full bg-[#e7f7ef] px-4 py-2 text-[13px] font-black text-[#087653]"
          >
            Tax saved
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4">
        <SummaryTile label="Available balance" value={formatCurrency(total)} icon={WalletCards} />
        <SummaryTile label="Tax saved this year" value={formatCurrency(18740)} icon={Landmark} />
      </div>

      <div className="space-y-5">
        {wallets.map((wallet) => (
          <WalletLargeCard
            key={wallet.id}
            wallet={wallet}
            openScreen={openScreen}
          />
        ))}
      </div>
    </div>
  );
}

function WalletLargeCard({
  wallet,
  openScreen,
}: {
  wallet: BenefitWallet;
  openScreen: (screen: Screen) => void;
}) {
  const Icon = wallet.icon;
  const usage = walletUsage(wallet);

  return (
    <article className="rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <span
          className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[20px]"
          style={{ background: wallet.tint, color: wallet.color }}
        >
          <Icon size={29} strokeWidth={2.3} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[19px] leading-6 text-[#07192d]">{wallet.name}</h2>
          <p className="mt-1 text-[14px] leading-5 text-[#536b7d]">{wallet.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {wallet.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-1 text-[11px] font-black"
                style={{ background: wallet.tint, color: wallet.color }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[22px] font-black leading-6 text-[#07192d]">
            {formatCurrency(wallet.amount)}
          </p>
          <p className="mt-1 text-[13px] text-[#536b7d]">of {formatCurrency(wallet.limit)}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 rounded-[20px] bg-[#f7faf8] p-4">
        <div className="flex items-center justify-between text-[13px] font-black">
          <span className="text-[#536b7d]">Utilized</span>
          <span style={{ color: wallet.color }}>{usage}%</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#e9efeb]">
          <div
            className="h-full rounded-full"
            style={{ width: `${usage}%`, background: wallet.color }}
          />
        </div>
        <div className="grid grid-cols-2 gap-3 text-[13px]">
          <div>
            <p className="text-[#607585]">Monthly credit</p>
            <p className="mt-1 font-black text-[#07192d]">{formatCurrency(wallet.credit)}</p>
          </div>
          <div>
            <p className="text-[#607585]">Next credit</p>
            <p className="mt-1 font-black text-[#07192d]">{wallet.nextCredit}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => openScreen({ name: "payment", mode: wallet.id === "fuel" ? "tap" : "scan" })}
          className="rounded-[18px] py-3 text-[14px] font-black text-white"
          style={{ background: wallet.color }}
        >
          Use wallet
        </button>
        <button
          type="button"
          onClick={() => openScreen({ name: "walletDetail", walletId: wallet.id })}
          className="rounded-[18px] border border-[#dce8e2] py-3 text-[14px] font-black text-[#07192d]"
        >
          Details
        </button>
      </div>
    </article>
  );
}

function WalletDetailScreen({
  walletId,
  onBack,
  openScreen,
}: {
  walletId: string;
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  const wallet = getWallet(walletId);
  const Icon = wallet.icon;
  const walletTransactions = transactions.filter((item) => item.walletId === wallet.id);

  return (
    <div className="space-y-7">
      <BackHeader title={wallet.name} onBack={onBack} />
      <section
        className="rounded-[26px] p-6 text-white shadow-[0_22px_44px_rgba(8,38,60,0.16)]"
        style={{
          background: `linear-gradient(145deg, ${wallet.color} 0%, #043f3a 100%)`,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[14px] text-white/82">Available balance</p>
            <p className="mt-3 text-[40px] font-black leading-none">
              {formatCurrency(wallet.amount)}
            </p>
            <p className="mt-3 text-[15px] font-bold text-white/84">
              {wallet.description}
            </p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-white/14">
            <Icon size={29} />
          </div>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => openScreen({ name: "payment", mode: wallet.id === "fuel" ? "tap" : "scan" })}
            className="rounded-[18px] bg-white px-4 py-3 text-[14px] font-black"
            style={{ color: wallet.color }}
          >
            Pay now
          </button>
          <button
            type="button"
            onClick={() => openScreen({ name: "upload" })}
            className="rounded-[18px] border border-white/24 px-4 py-3 text-[14px] font-black text-white"
          >
            Claim bill
          </button>
        </div>
      </section>

      <section className="rounded-[22px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
        <h2 className="text-[18px] leading-6 text-[#07192d]">Eligible categories</h2>
        <div className="mt-4 grid gap-3">
          {wallet.merchantTypes.map((type) => (
            <div key={type} className="flex items-center gap-3 rounded-[18px] bg-[#f7faf8] p-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-[14px]"
                style={{ background: wallet.tint, color: wallet.color }}
              >
                <CheckCircle2 size={20} />
              </span>
              <span className="text-[14px] font-black text-[#24384a]">{type}</span>
            </div>
          ))}
        </div>
      </section>

      <SectionHeader
        title="Wallet activity"
        action="View all"
        onAction={() => openScreen({ name: "transactions" })}
      />
      <ActivityList items={walletTransactions} onItem={() => openScreen({ name: "transactions" })} />
    </div>
  );
}

function UploadBillScreen({ openScreen }: { openScreen: (screen: Screen) => void }) {
  const [step, setStep] = useState(1);
  const [walletId, setWalletId] = useState("reimbursement");
  const [amount, setAmount] = useState("2450");
  const [merchant, setMerchant] = useState("Amazon Business");
  const wallet = getWallet(walletId);

  if (step === 4) {
    return (
      <SuccessState
        title="Claim submitted"
        copy="Your bill was captured and sent for review. We will keep the status updated in My Claims."
        primaryLabel="Track claim"
        secondaryLabel="Back home"
        onPrimary={() => openScreen({ name: "claims" })}
        onSecondary={() => openScreen({ name: "home" })}
      />
    );
  }

  return (
    <div className="space-y-7">
      <ScreenTitle
        title="Upload bill"
        copy="Submit a reimbursement in a few steps."
        rightAction={<StepPill step={step} total={3} />}
      />

      <StepRail current={step} labels={["Details", "Receipt", "Review"]} />

      {step === 1 && (
        <section className="space-y-5 rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
          <FieldLabel label="Choose wallet">
            <div className="grid gap-3">
              {wallets
                .filter((item) => item.id === "reimbursement" || item.id === "gift")
                .map((item) => {
                  const Icon = item.icon;
                  const selected = walletId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setWalletId(item.id)}
                      className={`flex items-center gap-3 rounded-[18px] border p-4 text-left ${
                        selected ? "border-[#087653] bg-[#f0faf5]" : "border-[#e3ebe7] bg-white"
                      }`}
                    >
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-[14px]"
                        style={{ background: item.tint, color: item.color }}
                      >
                        <Icon size={22} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-black text-[#07192d]">
                          {item.name}
                        </span>
                        <span className="mt-1 block text-[13px] text-[#607585]">
                          {formatCurrency(item.amount)} available
                        </span>
                      </span>
                      {selected && <CheckCircle2 className="text-[#087653]" size={21} />}
                    </button>
                  );
                })}
            </div>
          </FieldLabel>
          <FieldLabel label="Merchant name">
            <input
              aria-label="Merchant name"
              value={merchant}
              onChange={(event) => setMerchant(event.target.value)}
              className="w-full rounded-[18px] border border-[#dce8e2] bg-[#fbfdfc] px-4 py-3.5 text-[15px] font-bold text-[#07192d] outline-none focus:border-[#087653]"
            />
          </FieldLabel>
          <FieldLabel label="Bill amount">
            <div className="flex items-center rounded-[18px] border border-[#dce8e2] bg-[#fbfdfc] px-4 focus-within:border-[#087653]">
              <span className="text-[18px] font-black text-[#07192d]">{INR}</span>
              <input
                aria-label="Bill amount"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                inputMode="numeric"
                className="min-w-0 flex-1 bg-transparent px-2 py-3.5 text-[15px] font-bold text-[#07192d] outline-none"
              />
            </div>
          </FieldLabel>
          <PrimaryButton label="Continue" onClick={() => setStep(2)} />
        </section>
      )}

      {step === 2 && (
        <section className="space-y-5 rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
          <div className="rounded-[22px] border border-dashed border-[#b9d8ca] bg-[#f1f8f5] p-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-white text-[#087653]">
              <Upload size={30} />
            </div>
            <h2 className="mt-5 text-[18px] leading-6 text-[#07192d]">Upload bill image</h2>
            <p className="mt-2 text-[14px] leading-6 text-[#536b7d]">
              PNG, JPG, or PDF up to 8 MB. The preview is stitched for demo review.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="rounded-[18px] border border-[#dce8e2] bg-white py-3 text-[14px] font-black text-[#07192d]"
              >
                Browse file
              </button>
              <button
                type="button"
                className="rounded-[18px] bg-[#087653] py-3 text-[14px] font-black text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Camera size={17} />
                  Camera
                </span>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-[18px] bg-[#f7faf8] p-4">
            <CheckCircle2 className="text-[#087653]" size={22} />
            <div>
              <p className="text-[14px] font-black text-[#07192d]">bill-amazon-may.pdf</p>
              <p className="mt-1 text-[12px] text-[#607585]">OCR detected merchant and amount</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <SecondaryButton label="Back" onClick={() => setStep(1)} />
            <PrimaryButton label="Review" onClick={() => setStep(3)} />
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="space-y-5 rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
          <ReviewRow label="Wallet" value={wallet.name} />
          <ReviewRow label="Merchant" value={merchant} />
          <ReviewRow label="Amount" value={`${INR}${Number(amount || 0).toLocaleString("en-IN")}`} />
          <ReviewRow label="Bill date" value="21 May 2026" />
          <ReviewRow label="Expected review" value="Within 24 hours" />
          <InfoBanner
            icon={ShieldCheck}
            title="Claim rules matched"
            copy="Amount, category, and bill date are eligible."
            onClick={() => undefined}
          />
          <div className="grid grid-cols-2 gap-3">
            <SecondaryButton label="Back" onClick={() => setStep(2)} />
            <PrimaryButton label="Submit claim" onClick={() => setStep(4)} />
          </div>
        </section>
      )}
    </div>
  );
}

function ClaimsScreen({ openScreen }: { openScreen: (screen: Screen) => void }) {
  const [filter, setFilter] = useState("All");
  const visibleClaims =
    filter === "All" ? claims : claims.filter((claim) => claim.status === filter);

  return (
    <div className="space-y-7">
      <ScreenTitle
        title="My claims"
        copy="Review reimbursements, missing info, and payout progress."
        rightAction={
          <button
            type="button"
            onClick={() => openScreen({ name: "upload" })}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#087653] text-white"
            aria-label="Upload new bill"
          >
            <Plus size={22} />
          </button>
        }
      />

      <div className="-mx-6 overflow-x-auto px-6 sm:-mx-7 sm:px-7">
        <div className="flex min-w-max gap-3">
          {["All", "In review", "Approved", "Needs info", "Rejected"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-[13px] font-black ${
                filter === item ? "bg-[#087653] text-white" : "bg-white text-[#486174] ring-1 ring-[#e3ebe7]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visibleClaims.map((claim) => {
          const wallet = getWallet(claim.walletId);
          return (
            <button
              key={claim.id}
              type="button"
              onClick={() => openScreen({ name: "claimDetail", claimId: claim.id })}
              className="w-full rounded-[22px] border border-[#e3ebe7] bg-white p-5 text-left shadow-sm"
            >
              <div className="flex items-start gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px]"
                  style={{ background: wallet.tint, color: wallet.color }}
                >
                  <ReceiptText size={23} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-black text-[#07192d]">{claim.merchant}</span>
                  <span className="mt-1 block text-[13px] text-[#607585]">
                    {claim.id} <span className="mx-1">.</span> {claim.date}
                  </span>
                  <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-[12px] font-black ${statusClasses(claim.status)}`}>
                    {claim.status}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-[18px] font-black text-[#07192d]">
                    {formatCurrency(claim.amount)}
                  </span>
                  <ChevronRight className="ml-auto mt-4 text-[#07192d]" size={21} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ClaimDetailScreen({
  claimId,
  onBack,
  openScreen,
}: {
  claimId: string;
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  const claim = claims.find((item) => item.id === claimId) ?? claims[0];
  const wallet = getWallet(claim.walletId);

  return (
    <div className="space-y-7">
      <BackHeader title={claim.id} onBack={onBack} />
      <section className="rounded-[24px] border border-[#e3ebe7] bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[14px] text-[#607585]">{claim.merchant}</p>
            <h1 className="mt-2 text-[34px] leading-none text-[#07192d]">
              {formatCurrency(claim.amount)}
            </h1>
            <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-[12px] font-black ${statusClasses(claim.status)}`}>
              {claim.status}
            </span>
          </div>
          <span
            className="flex h-14 w-14 items-center justify-center rounded-[18px]"
            style={{ background: wallet.tint, color: wallet.color }}
          >
            <ReceiptText size={27} />
          </span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-[20px] bg-[#f7faf8] p-4">
          <ReviewRow label="Wallet" value={wallet.name} compact />
          <ReviewRow label="Bill date" value={claim.date} compact />
        </div>
      </section>

      <section className="rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
        <h2 className="text-[18px] leading-6 text-[#07192d]">Timeline</h2>
        <div className="mt-5 space-y-4">
          {claim.timeline.map((item, index) => (
            <div key={item} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className={`h-8 w-8 rounded-full ${index < claim.timeline.length - 1 ? "bg-[#087653]" : "bg-[#dce8e2]"} flex items-center justify-center text-white`}>
                  {index < claim.timeline.length - 1 ? <CheckCircle2 size={17} /> : <Clock3 size={17} className="text-[#607585]" />}
                </span>
                {index < claim.timeline.length - 1 && <span className="h-7 w-px bg-[#dce8e2]" />}
              </div>
              <div className="pt-1">
                <p className="text-[14px] font-black text-[#07192d]">{item}</p>
                <p className="mt-1 text-[12px] text-[#607585]">{index === 0 ? "21 May, 10:24 AM" : "Updated today"}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <SecondaryButton label="Download" icon={Download} onClick={() => undefined} />
        <PrimaryButton label="Upload info" onClick={() => openScreen({ name: "upload" })} />
      </div>
    </div>
  );
}

function PaymentScreen({
  mode,
  onBack,
  openScreen,
}: {
  mode: PaymentMode;
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  const [step, setStep] = useState(1);
  const [walletId, setWalletId] = useState(mode === "tap" ? "fuel" : "meal");
  const [amount, setAmount] = useState(mode === "tap" ? "1250" : "650");
  const wallet = getWallet(walletId);

  if (step === 3) {
    return (
      <SuccessState
        title="Payment successful"
        copy={`${formatCurrency(Number(amount || 0))} paid from ${wallet.name}. Your balance has been updated.`}
        primaryLabel="View transactions"
        secondaryLabel="Back home"
        onPrimary={() => openScreen({ name: "transactions" })}
        onSecondary={() => openScreen({ name: "home" })}
      />
    );
  }

  return (
    <div className="space-y-7">
      <BackHeader
        title={mode === "scan" ? "Scan and Pay" : "Tap and Pay"}
        onBack={onBack}
      />
      <section className="rounded-[26px] bg-[linear-gradient(145deg,#005643_0%,#003d38_100%)] p-6 text-white shadow-[0_22px_44px_rgba(0,76,65,0.2)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] text-white/78">
              {mode === "scan" ? "Merchant QR ready" : "Contactless terminal ready"}
            </p>
            <h1 className="mt-2 text-[28px] leading-9 text-white">
              {mode === "scan" ? "Point camera at QR" : "Hold near terminal"}
            </h1>
          </div>
          <span className="flex h-[60px] w-[60px] items-center justify-center rounded-[22px] bg-white/12">
            {mode === "scan" ? <ScanLine size={31} /> : <SmartphoneNfc size={31} />}
          </span>
        </div>
        <div className="mt-7 flex items-center justify-center rounded-[24px] bg-white p-8 text-[#005643]">
          {mode === "scan" ? <QrArt /> : <NfcArt />}
        </div>
      </section>

      <section className="space-y-5 rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
        <FieldLabel label="Pay from">
          <div className="grid gap-3">
            {wallets
              .filter((item) => mode === "tap" ? item.tags.includes("Tap and Pay") : item.id !== "reimbursement")
              .map((item) => {
                const Icon = item.icon;
                const selected = walletId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setWalletId(item.id)}
                    className={`flex items-center gap-3 rounded-[18px] border p-4 text-left ${
                      selected ? "border-[#087653] bg-[#f0faf5]" : "border-[#e3ebe7] bg-white"
                    }`}
                  >
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-[14px]"
                      style={{ background: item.tint, color: item.color }}
                    >
                      <Icon size={22} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-black text-[#07192d]">
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[13px] text-[#607585]">
                        {formatCurrency(item.amount)} available
                      </span>
                    </span>
                    {selected && <CheckCircle2 className="text-[#087653]" size={21} />}
                  </button>
                );
              })}
          </div>
        </FieldLabel>
        <FieldLabel label="Amount">
          <div className="flex items-center rounded-[18px] border border-[#dce8e2] bg-[#fbfdfc] px-4 focus-within:border-[#087653]">
            <span className="text-[18px] font-black text-[#07192d]">{INR}</span>
            <input
              aria-label="Payment amount"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              inputMode="numeric"
              className="min-w-0 flex-1 bg-transparent px-2 py-3.5 text-[15px] font-bold text-[#07192d] outline-none"
            />
          </div>
        </FieldLabel>
        <PrimaryButton
          label={step === 1 ? "Review payment" : "Confirm payment"}
          onClick={() => setStep(step === 1 ? 2 : 3)}
        />
        {step === 2 && (
          <div className="rounded-[18px] bg-[#f7faf8] p-4">
            <ReviewRow label="Wallet" value={wallet.name} compact />
            <ReviewRow label="Merchant" value={mode === "tap" ? "BPCL Petrol Pump" : "Zomato"} compact />
            <ReviewRow label="Amount" value={formatCurrency(Number(amount || 0))} compact />
          </div>
        )}
      </section>
    </div>
  );
}

function MoreScreen({ openScreen }: { openScreen: (screen: Screen) => void }) {
  const settings = [
    { label: "Eligible merchants", copy: "Nearby and online partners", icon: Store, screen: { name: "merchants" } as Screen },
    { label: "Tax savings", copy: "Deductions and monthly summary", icon: Landmark, screen: { name: "taxSavings" } as Screen },
    { label: "Benefit cards", copy: "Virtual and physical cards", icon: CreditCard, screen: { name: "cards" } as Screen },
    { label: "Company policy", copy: "Wallet limits and rules", icon: Building2, screen: { name: "taxSavings" } as Screen },
    { label: "Help and support", copy: "Get assistance for claims", icon: Headphones, screen: { name: "claims" } as Screen },
    { label: "Settings", copy: "Security, notifications, profile", icon: Settings, screen: { name: "notifications" } as Screen },
  ];

  return (
    <div className="space-y-7">
      <ScreenTitle title="More" copy="Manage benefits, cards, policy, and support." />
      <section className="rounded-[24px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#005643] text-3xl font-black text-white">
            V
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[19px] leading-6 text-[#07192d]">Vikas Sharma</h2>
            <p className="mt-1 text-[14px] text-[#607585]">Product Manager, Acme Corp</p>
          </div>
          <User className="text-[#486174]" size={23} />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <SummaryTile label="Tax saved" value={formatCurrency(18740)} icon={Landmark} compact />
          <SummaryTile label="Active wallets" value="4" icon={WalletCards} compact />
        </div>
      </section>

      <div className="grid gap-3">
        {settings.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => openScreen(item.screen)}
              className="flex items-center gap-4 rounded-[20px] border border-[#e3ebe7] bg-white p-4 text-left shadow-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#f1f8f5] text-[#087653]">
                <Icon size={23} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-black text-[#07192d]">{item.label}</span>
                <span className="mt-1 block text-[13px] text-[#607585]">{item.copy}</span>
              </span>
              <ChevronRight size={20} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TransactionsScreen({
  onBack,
  openScreen,
}: {
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  return (
    <div className="space-y-7">
      <BackHeader title="Transactions" onBack={onBack} />
      <SearchBar placeholder="Search merchant or wallet" />
      <ActivityList
        items={transactions}
        onItem={(item) => openScreen({ name: "walletDetail", walletId: item.walletId })}
      />
    </div>
  );
}

function MerchantsScreen({
  onBack,
  openScreen,
}: {
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  return (
    <div className="space-y-7">
      <BackHeader title="Eligible merchants" onBack={onBack} />
      <SearchBar placeholder="Search by name or category" />
      <div className="space-y-4">
        {merchants.map((merchant) => {
          const wallet = getWallet(merchant.walletId);
          return (
            <button
              key={merchant.name}
              type="button"
              onClick={() => openScreen({ name: "payment", mode: merchant.walletId === "fuel" ? "tap" : "scan" })}
              className="flex w-full items-center gap-4 rounded-[22px] border border-[#e3ebe7] bg-white p-5 text-left shadow-sm"
            >
              <span
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[18px]"
                style={{ background: wallet.tint, color: wallet.color }}
              >
                <Store size={25} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-black text-[#07192d]">{merchant.name}</span>
                <span className="mt-1 flex items-center gap-2 text-[13px] text-[#607585]">
                  <MapPin size={14} />
                  {merchant.distance} <span>.</span> {wallet.name}
                </span>
              </span>
              <Tag size={20} className="text-[#087653]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NotificationsScreen({
  onBack,
  openScreen,
}: {
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  const notices = [
    {
      title: "Fuel Wallet credited",
      copy: `${formatCurrency(5000)} will be available from 01 Jun 2026.`,
      icon: Fuel,
      screen: { name: "walletDetail", walletId: "fuel" } as Screen,
    },
    {
      title: "Claim review pending",
      copy: "Amazon Business bill is with finance review.",
      icon: ReceiptText,
      screen: { name: "claimDetail", claimId: "CLM-2048" } as Screen,
    },
    {
      title: "New merchants nearby",
      copy: "3 meal partners added within 2 km.",
      icon: Store,
      screen: { name: "merchants" } as Screen,
    },
  ];

  return (
    <div className="space-y-7">
      <BackHeader title="Notifications" onBack={onBack} />
      <div className="space-y-4">
        {notices.map((notice) => {
          const Icon = notice.icon;
          return (
            <button
              key={notice.title}
              type="button"
              onClick={() => openScreen(notice.screen)}
              className="flex w-full items-start gap-4 rounded-[22px] border border-[#e3ebe7] bg-white p-5 text-left shadow-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#f1f8f5] text-[#087653]">
                <Icon size={23} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-black text-[#07192d]">{notice.title}</span>
                <span className="mt-1 block text-[14px] leading-6 text-[#607585]">{notice.copy}</span>
              </span>
              <ChevronRight size={20} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AllActionsScreen({
  onBack,
  openScreen,
}: {
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  const actions: Array<{ label: string; icon: LucideIcon; screen: Screen; color: string; tint: string }> = [
    { label: "Scan and Pay", icon: ScanLine, screen: { name: "payment", mode: "scan" }, color: "#087653", tint: "#e9f8f1" },
    { label: "Tap and Pay", icon: Nfc, screen: { name: "payment", mode: "tap" }, color: "#1478ff", tint: "#eaf3ff" },
    { label: "Upload Bill", icon: FileUp, screen: { name: "upload" }, color: "#f28a10", tint: "#fff4e8" },
    { label: "Track Claims", icon: ReceiptText, screen: { name: "claims" }, color: "#7c4df2", tint: "#f2ecff" },
    { label: "Wallets", icon: WalletCards, screen: { name: "wallets" }, color: "#005643", tint: "#e9f8f1" },
    { label: "Merchants", icon: Store, screen: { name: "merchants" }, color: "#087653", tint: "#e9f8f1" },
    { label: "Transactions", icon: Clock3, screen: { name: "transactions" }, color: "#24384a", tint: "#f3f5f6" },
    { label: "Cards", icon: CreditCard, screen: { name: "cards" }, color: "#1478ff", tint: "#eaf3ff" },
  ];

  return (
    <div className="space-y-7">
      <BackHeader title="All actions" onBack={onBack} />
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              onClick={() => openScreen(action.screen)}
              className="rounded-[22px] border border-[#e3ebe7] bg-white p-5 text-left shadow-sm"
            >
              <span
                className="flex h-[52px] w-[52px] items-center justify-center rounded-[18px]"
                style={{ background: action.tint, color: action.color }}
              >
                <Icon size={25} />
              </span>
              <span className="mt-5 block text-[15px] font-black text-[#07192d]">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TaxSavingsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-7">
      <BackHeader title="Tax savings" onBack={onBack} />
      <section className="rounded-[26px] bg-[linear-gradient(145deg,#005643_0%,#003d38_100%)] p-6 text-white">
        <p className="text-[14px] text-white/78">Estimated saved this financial year</p>
        <h1 className="mt-3 text-[42px] leading-none text-white">{formatCurrency(18740)}</h1>
        <p className="mt-4 text-[15px] leading-6 text-white/84">
          Based on meal, fuel, gift, and reimbursement wallet usage.
        </p>
      </section>
      <div className="space-y-4">
        {wallets.map((wallet) => (
          <div key={wallet.id} className="rounded-[22px] border border-[#e3ebe7] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-[16px] leading-6 text-[#07192d]">{wallet.name}</h2>
                <p className="mt-1 text-[13px] text-[#607585]">Projected annual exemption</p>
              </div>
              <p className="text-[18px] font-black" style={{ color: wallet.color }}>
                {formatCurrency(Math.round(wallet.limit * 1.8))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardsScreen({
  onBack,
  openScreen,
}: {
  onBack: () => void;
  openScreen: (screen: Screen) => void;
}) {
  return (
    <div className="space-y-7">
      <BackHeader title="Benefit cards" onBack={onBack} />
      <section className="rounded-[26px] bg-[linear-gradient(145deg,#005643_0%,#003d38_100%)] p-6 text-white shadow-[0_22px_44px_rgba(0,76,65,0.2)]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[14px] text-white/78">Virtual benefits card</p>
            <h1 className="mt-12 text-[23px] tracking-[0.16em] text-white">4859 32XX XXXX 9012</h1>
          </div>
          <CreditCard size={34} />
        </div>
        <div className="mt-8 flex items-end justify-between">
          <div>
            <p className="text-[12px] uppercase text-white/60">Card holder</p>
            <p className="mt-1 text-[15px] font-black">Vikas Sharma</p>
          </div>
          <div className="text-right">
            <p className="text-[12px] uppercase text-white/60">Valid</p>
            <p className="mt-1 text-[15px] font-black">05/29</p>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-2 gap-3">
        <SecondaryButton label="Freeze card" icon={CircleAlert} onClick={() => undefined} />
        <PrimaryButton label="Tap to pay" onClick={() => openScreen({ name: "payment", mode: "tap" })} />
      </div>
      <InfoBanner
        icon={ShieldCheck}
        title="Card controls enabled"
        copy="PIN, transaction limits, and merchant locks are active."
        onClick={() => undefined}
      />
    </div>
  );
}

function ScreenTitle({
  title,
  copy,
  rightAction,
}: {
  title: string;
  copy: string;
  rightAction?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-[29px] leading-9 text-[#07192d]">{title}</h1>
        <p className="mt-2 max-w-[330px] text-[15px] leading-6 text-[#536b7d]">{copy}</p>
      </div>
      {rightAction}
    </div>
  );
}

function BackHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={onBack}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e3ebe7] bg-white text-[#07192d] shadow-sm"
        aria-label="Go back"
      >
        <ArrowLeft size={22} />
      </button>
      <h1 className="truncate text-[24px] leading-8 text-[#07192d]">{title}</h1>
    </div>
  );
}

function SummaryTile({
  label,
  value,
  icon: Icon,
  compact,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  compact?: boolean;
}) {
  return (
    <div className={`rounded-[22px] border border-[#e3ebe7] bg-white shadow-sm ${compact ? "p-4" : "p-5"}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-[#f1f8f5] text-[#087653]">
        <Icon size={22} />
      </span>
      <p className="mt-4 text-[12px] font-black uppercase tracking-[0.08em] text-[#607585]">
        {label}
      </p>
      <p className="mt-2 text-[20px] font-black text-[#07192d]">{value}</p>
    </div>
  );
}

function StepPill({ step, total }: { step: number; total: number }) {
  return (
    <span className="rounded-full bg-[#e7f7ef] px-4 py-2 text-[13px] font-black text-[#087653]">
      {step}/{total}
    </span>
  );
}

function StepRail({ current, labels }: { current: number; labels: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {labels.map((label, index) => {
        const active = current >= index + 1;
        return (
          <div key={label}>
            <div className={`h-2 rounded-full ${active ? "bg-[#087653]" : "bg-[#dfe8e4]"}`} />
            <p className={`mt-2 text-[12px] font-black ${active ? "text-[#087653]" : "text-[#7a8d9a]"}`}>
              {label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function FieldLabel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="block">
      <span className="mb-2 block text-[14px] font-black text-[#24384a]">{label}</span>
      {children}
    </div>
  );
}

function ReviewRow({
  label,
  value,
  compact,
}: {
  label: string;
  value: string;
  compact?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-4 ${compact ? "py-1" : "border-b border-[#edf2ef] py-3 last:border-b-0"}`}>
      <span className="text-[13px] text-[#607585]">{label}</span>
      <span className="text-right text-[14px] font-black text-[#07192d]">{value}</span>
    </div>
  );
}

function PrimaryButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-[18px] bg-[#087653] px-5 py-3.5 text-[15px] font-black text-white shadow-[0_12px_24px_rgba(8,118,83,0.2)]"
    >
      {label}
    </button>
  );
}

function SecondaryButton({
  label,
  onClick,
  icon: Icon,
}: {
  label: string;
  onClick: () => void;
  icon?: LucideIcon;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2 rounded-[18px] border border-[#dce8e2] bg-white px-5 py-3.5 text-[15px] font-black text-[#07192d]"
    >
      {Icon && <Icon size={18} />}
      {label}
    </button>
  );
}

function SearchBar({ placeholder }: { placeholder: string }) {
  return (
    <label className="flex items-center gap-3 rounded-[20px] border border-[#e3ebe7] bg-white px-4 py-3.5 shadow-sm">
      <Search size={20} className="text-[#607585]" />
      <input
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] font-bold text-[#07192d] outline-none placeholder:text-[#8a9aa6]"
      />
    </label>
  );
}

function SuccessState({
  title,
  copy,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
}: {
  title: string;
  copy: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimary: () => void;
  onSecondary: () => void;
}) {
  return (
    <div className="flex min-h-[calc(100vh-220px)] flex-col justify-center space-y-7 text-center">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[32px] bg-[#e7f7ef] text-[#087653]">
        <CheckCircle2 size={52} strokeWidth={2.2} />
      </div>
      <div>
        <h1 className="text-[31px] leading-10 text-[#07192d]">{title}</h1>
        <p className="mx-auto mt-3 max-w-[330px] text-[15px] leading-7 text-[#536b7d]">
          {copy}
        </p>
      </div>
      <div className="grid gap-3">
        <PrimaryButton label={primaryLabel} onClick={onPrimary} />
        <SecondaryButton label={secondaryLabel} onClick={onSecondary} />
      </div>
    </div>
  );
}

function QrArt() {
  return (
    <div className="grid h-40 w-40 grid-cols-5 gap-2 rounded-[20px] bg-white p-4">
      {Array.from({ length: 25 }).map((_, index) => (
        <span
          key={index}
          className={`rounded-md ${
            [0, 1, 3, 4, 5, 9, 12, 14, 15, 16, 18, 20, 21, 23, 24].includes(index)
              ? "bg-[#005643]"
              : "bg-[#dff2eb]"
          }`}
        />
      ))}
    </div>
  );
}

function NfcArt() {
  return (
    <div className="relative flex h-40 w-40 items-center justify-center rounded-[32px] bg-[#e7f7ef]">
      <SmartphoneNfc size={74} strokeWidth={1.8} />
      <span className="absolute inset-5 rounded-[28px] border border-[#8ddfc2]" />
      <span className="absolute inset-1 rounded-[36px] border border-[#c9eee0]" />
    </div>
  );
}
