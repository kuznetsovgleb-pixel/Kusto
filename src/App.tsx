import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  ListChecks,
  Plus,
  Warehouse,
  Package,
  Truck,
  Search,
  Download,
  RefreshCw,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// ====== Брендовая палитра ======
const BRAND = {
  primary: "#0B3B60", // тёмно-синий
  accent: "#0FA4E5", // бирюзово-голубой
  ink: "#0E2433", // тёмный для текста
  soft: "#EFF6FB", // светлый фон
};

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  new: { label: "Новая", color: "bg-blue-100 text-blue-700" },
  scheduled: { label: "Запланирована", color: "bg-sky-100 text-sky-700" },
  in_progress: { label: "В работе", color: "bg-amber-100 text-amber-700" },
  completed: { label: "Завершена", color: "bg-emerald-100 text-emerald-700" },
  delayed: { label: "Задержана", color: "bg-rose-100 text-rose-700" },
  canceled: { label: "Отменена", color: "bg-gray-200 text-gray-600" },
};

const TYPE_MAP: Record<string, { label: string; icon: any }> = {
  inbound: { label: "Приход", icon: Warehouse },
  outbound: { label: "Отгрузка", icon: Package },
  delivery: { label: "Доставка", icon: Truck },
};

// ====== Моки данных ======
const WAREHOUSES = [
  { id: "ALM_DC", name: "Алматы DC" },
  { id: "AST_DC", name: "Астана DC" },
  { id: "SHY_DC", name: "Шымкент DC" },
];

const initialRequests = [
  {
    id: "REQ-24081",
    type: "inbound",
    status: "scheduled",
    warehouse: "Алматы DC",
    reference: "ASN-100345",
    date: "2025-08-18",
    time: "10:00",
    pallets: 16,
    items: 420,
    revenue: 0,
    slaHours: 24,
  },
  {
    id: "REQ-24082",
    type: "outbound",
    status: "in_progress",
    warehouse: "Астана DC",
    reference: "SO-773912",
    date: "2025-08-18",
    time: "13:30",
    pallets: 9,
    items: 210,
    revenue: 1350000,
    slaHours: 36,
  },
  {
    id: "REQ-24083",
    type: "delivery",
    status: "completed",
    warehouse: "Алматы DC",
    reference: "DLV-559201",
    date: "2025-08-17",
    time: "16:45",
    pallets: 4,
    items: 95,
    revenue: 280000,
    slaHours: 20,
  },
  {
    id: "REQ-24084",
    type: "outbound",
    status: "delayed",
    warehouse: "Шымкент DC",
    reference: "SO-774010",
    date: "2025-08-16",
    time: "09:15",
    pallets: 11,
    items: 250,
    revenue: 890000,
    slaHours: 48,
  },
  {
    id: "REQ-24085",
    type: "inbound",
    status: "new",
    warehouse: "Астана DC",
    reference: "ASN-100412",
    date: "2025-08-19",
    time: "11:00",
    pallets: 22,
    items: 560,
    revenue: 0,
    slaHours: 24,
  },
];

const revenueByMonth = [
  { month: "Мар", revenue: 28.4 },
  { month: "Апр", revenue: 31.2 },
  { month: "Май", revenue: 33.9 },
  { month: "Июн", revenue: 38.5 },
  { month: "Июл", revenue: 42.1 },
  { month: "Авг", revenue: 45.2 },
]; // млн ₸

const stockByWarehouse = [
  { wh: "Алматы", stock: 8450 },
  { wh: "Астана", stock: 6100 },
  { wh: "Шымкент", stock: 3900 },
];

const leadTimeByWeek = [
  { week: "W23", hours: 29 },
  { week: "W24", hours: 28 },
  { week: "W25", hours: 31 },
  { week: "W26", hours: 27 },
  { week: "W27", hours: 26 },
  { week: "W28", hours: 25 },
];

function formatCurrencyKZT(v: number) {
  return new Intl.NumberFormat("ru-KZ", {
    style: "currency",
    currency: "KZT",
    maximumFractionDigits: 0,
  }).format(v);
}

function clsx(...xs: (string | false | undefined)[]) {
  return xs.filter(Boolean).join(" ");
}

// ====== Главный компонент ======
export default function MKSClientPortal() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "requests" | "new">(
    "dashboard"
  );
  const [requests, setRequests] = useState(initialRequests);

  // Фильтры
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      const matchesQ =
        !query ||
        [r.id, r.reference, r.warehouse]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesStatus = status === "all" || r.status === status;
      const matchesType = type === "all" || r.type === type;
      const t = new Date(r.date).getTime();
      const fromOk = !dateFrom || t >= new Date(dateFrom).getTime();
      const toOk = !dateTo || t <= new Date(dateTo).getTime();
      return matchesQ && matchesStatus && matchesType && fromOk && toOk;
    });
  }, [requests, query, status, type, dateFrom, dateTo]);

  const kpis = useMemo(() => {
    const totalStock = stockByWarehouse.reduce((a, b) => a + b.stock, 0);
    const mtd = revenueByMonth[revenueByMonth.length - 1]?.revenue ?? 0;
    const avgLead = Math.round(
      leadTimeByWeek.reduce((a, b) => a + b.hours, 0) / leadTimeByWeek.length
    );
    const onTimeRate = 92;
    return { totalStock, mtd, avgLead, onTimeRate };
  }, []);

  function exportCSV() {
    const header = [
      "ID",
      "Тип",
      "Статус",
      "Склад",
      "Референс",
      "Дата",
      "Время",
      "Паллет",
      "Позиций",
      "Выручка",
      "SLA, ч",
    ];
    const rows = filtered.map((r) => [
      r.id,
      TYPE_MAP[r.type].label,
      STATUS_MAP[r.status].label,
      r.warehouse,
      r.reference,
      r.date,
      r.time,
      r.pallets,
      r.items,
      r.revenue,
      r.slaHours,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mks-requests.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // ====== Добавление новой заявки ======
  const [formType, setFormType] = useState<"inbound" | "outbound" | "delivery">(
    "inbound"
  );
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  function addRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const id = `REQ-${Math.floor(10000 + Math.random() * 89999)}`;
    const wh = String(fd.get("warehouse") || "Алматы DC");
    const pallets = Number(fd.get("pallets") || 0);
    const items = Number(fd.get("items") || 0);
    const reference = String(fd.get("reference") || "REF-");
    const date = String(fd.get("date") || new Date().toISOString().slice(0, 10));
    const time = String(fd.get("time") || "10:00");
    const revenue = Number(fd.get("revenue") || 0);

    const newReq = {
      id,
      type: formType,
      status: "new",
      warehouse: wh,
      reference,
      date,
      time,
      pallets,
      items,
      revenue,
      slaHours: 24,
    } as (typeof initialRequests)[number];

    setCreating(true);
    setTimeout(() => {
      setRequests((arr) => [newReq, ...arr]);
      setCreating(false);
      setToast(`Заявка ${id} создана и ожидает подтверждения`);
      setActiveTab("requests");
      setTimeout(() => setToast(null), 3500);
      (e.currentTarget as HTMLFormElement).reset();
    }, 600);
  }

  return (
    <div className="min-h-screen" style={{ background: BRAND.soft }}>
      <header
        className="sticky top-0 z-30 border-b"
        style={{ background: BRAND.primary, borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full flex items-center justify-center bg-white/10 ring-1 ring-white/20">
              <span className="text-white font-bold">MKS</span>
            </div>
            <div className="leading-tight">
              <div className="text-white font-semibold tracking-wide text-sm">MKS Kusto Logistics</div>
              <div className="text-white/70 text-xs">Личный кабинет клиента</div>
            </div>
          </div>
          <nav className="flex items-center gap-1">
            <NavBtn
              active={activeTab === "dashboard"}
              onClick={() => setActiveTab("dashboard")}
              icon={<LayoutDashboard className="h-4 w-4" />}
            >
              Дашборд
            </NavBtn>
            <NavBtn
              active={activeTab === "requests"}
              onClick={() => setActiveTab("requests")}
              icon={<ListChecks className="h-4 w-4" />}
            >
              Заявки
            </NavBtn>
            <NavBtn
              active={activeTab === "new"}
              onClick={() => setActiveTab("new")}
              icon={<Plus className="h-4 w-4" />}
            >
              Создать заявку
            </NavBtn>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4">
        {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="grid md:grid-cols-4 gap-3">
              <KPI title="Запас на складе" value={kpis.totalStock.toLocaleString()} hint="ед." />
              <KPI title="Выручка (MTD)" value={revenueByMonth[revenueByMonth.length - 1].revenue.toFixed(1)} hint="млн ₸" />
              <KPI title="Средний lead time" value={kpis.avgLead} hint="ч" />
              <KPI title="SLA on-time" value={kpis.onTimeRate} hint="%" />
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
              <Card className="col-span-2 shadow-sm">
                <CardHeader>
                  <CardTitle>Динамика выручки</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={revenueByMonth}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(v) => `${v} млн ₸`} />
                      <Line type="monotone" dataKey="revenue" stroke={BRAND.accent} strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>Запас по складам</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stockByWarehouse}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="wh" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="stock" fill={BRAND.primary} radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>Lead time по неделям</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={leadTimeByWeek}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip formatter={(v) => `${v} ч`} />
                      <Line type="monotone" dataKey="hours" stroke={BRAND.primary} strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 shadow-sm">
                <CardHeader>
                  <CardTitle>Статусы заявок</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={Object.entries(
                          requests.reduce<Record<string, number>>((acc, r) => {
                            acc[r.status] = (acc[r.status] || 0) + 1;
                            return acc;
                          }, {})
                        ).map(([name, value]) => ({ name: STATUS_MAP[name].label, value }))}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={3}
                        label
                      >
                        {Object.keys(
                          requests.reduce<Record<string, number>>((acc, r) => {
                            acc[r.status] = (acc[r.status] || 0) + 1;
                            return acc;
                          }, {})
                        ).map((key, idx) => (
                          <Cell key={key} fill={[BRAND.primary, BRAND.accent, "#94a3b8", "#10b981", "#f43f5e"][idx % 5]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {activeTab === "requests" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-12 gap-3">
                  <div className="md:col-span-4 flex gap-2 items-center">
                    <Search className="h-4 w-4 text-slate-500" />
                    <Input placeholder="Поиск по ID, референсу, складу" value={query} onChange={(e) => setQuery(e.target.value)} />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-slate-500">Статус</Label>
                    <select className="w-full h-9 rounded-md border border-slate-200 bg-white px-2" value={status} onChange={(e) => setStatus(e.target.value)}>
                      <option value="all">Все</option>
                      {Object.entries(STATUS_MAP).map(([k, v]) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-slate-500">Тип</Label>
                    <select className="w-full h-9 rounded-md border border-slate-200 bg-white px-2" value={type} onChange={(e) => setType(e.target.value)}>
                      <option value="all">Все</option>
                      {Object.entries(TYPE_MAP).map(([k, v]) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-slate-500">С даты</Label>
                    <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-slate-500">По дату</Label>
                    <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                  </div>
                  <div className="md:col-span-1 flex items-end">
                    <Button variant="outline" className="w-full" onClick={exportCSV}>
                      <Download className="mr-2 h-4 w-4" /> CSV
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Все заявки ({filtered.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Тип</TableHead>
                        <TableHead>Статус</TableHead>
                        <TableHead>Склад</TableHead>
                        <TableHead>Референс</TableHead>
                        <TableHead>Дата</TableHead>
                        <TableHead>Время</TableHead>
                        <TableHead>Паллет</TableHead>
                        <TableHead>Позиций</TableHead>
                        <TableHead>Выручка</TableHead>
                        <TableHead>SLA</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filtered.map((r) => {
                        const Icon = TYPE_MAP[r.type].icon;
                        return (
                          <TableRow key={r.id} className="hover:bg-slate-50">
                            <TableCell className="font-medium">{r.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Icon className="h-4 w-4 text-slate-500" />
                                {TYPE_MAP[r.type].label}
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                                {STATUS_MAP[r.status].label}
                              </span>
                            </TableCell>
                            <TableCell>{r.warehouse}</TableCell>
                            <TableCell className="font-mono text-xs">{r.reference}</TableCell>
                            <TableCell>{r.date}</TableCell>
                            <TableCell>{r.time}</TableCell>
                            <TableCell>{r.pallets}</TableCell>
                            <TableCell>{r.items}</TableCell>
                            <TableCell>{r.revenue ? formatCurrencyKZT(r.revenue) : "—"}</TableCell>
                            <TableCell>{r.slaHours} ч</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "new" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {toast && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-800 text-sm">
                {toast}
              </div>
            )}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Создать заявку</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  {Object.entries(TYPE_MAP).map(([key, val]) => {
                    const Icon = val.icon;
                    const active = formType === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setFormType(key as any)}
                        className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-sm transition-all ${active ? 'text-white shadow-sm' : 'text-slate-600 bg-white border border-slate-200'}`}
                        style={active ? { background: BRAND.primary } : {}}
                        type="button"
                      >
                        <Icon className="h-4 w-4" /> {val.label}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={addRequest} className="grid md:grid-cols-12 gap-4">
                  <div className="md:col-span-4">
                    <Label>Склад</Label>
                    <select name="warehouse" className="w-full h-10 rounded-md border border-slate-200 bg-white px-2">
                      {WAREHOUSES.map((w) => (
                        <option key={w.id} value={w.name}>{w.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-4">
                    <Label>Дата</Label>
                    <Input name="date" type="date" required />
                  </div>

                  <div className="md:col-span-4">
                    <Label>Время окна</Label>
                    <Input name="time" type="time" required />
                  </div>

                  {formType === "inbound" && (
                    <>
                      <div className="md:col-span-4">
                        <Label>ASN (референс поставки)</Label>
                        <Input name="reference" placeholder="например, ASN-104221" required />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Паллет</Label>
                        <Input name="pallets" type="number" min={0} placeholder="0" />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Позиций (SKU)</Label>
                        <Input name="items" type="number" min={0} placeholder="0" />
                      </div>
                    </>
                  )}

                  {formType === "outbound" && (
                    <>
                      <div className="md:col-span-4">
                        <Label>Номер заказа (SO)</Label>
                        <Input name="reference" placeholder="например, SO-778801" required />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Паллет</Label>
                        <Input name="pallets" type="number" min={0} />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Позиций (SKU)</Label>
                        <Input name="items" type="number" min={0} />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Ожидаемая выручка (₸)</Label>
                        <Input name="revenue" type="number" min={0} />
                      </div>
                    </>
                  )}

                  {formType === "delivery" && (
                    <>
                      <div className="md:col-span-6">
                        <Label>Откуда (адрес/точка)</Label>
                        <Input name="from" placeholder="Алматы, Терме 24/1" />
                      </div>
                      <div className="md:col-span-6">
                        <Label>Куда (адрес/точка)</Label>
                        <Input name="to" placeholder="Алматы, клиентский адрес" />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Трек/референс</Label>
                        <Input name="reference" placeholder="DLV-559300" required />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Паллет</Label>
                        <Input name="pallets" type="number" min={0} />
                      </div>
                      <div className="md:col-span-4">
                        <Label>Позиций (SKU)</Label>
                        <Input name="items" type="number" min={0} />
                      </div>
                    </>
                  )}

                  <div className="md:col-span-12">
                    <Label>Комментарий</Label>
                    <Textarea name="comment" placeholder="Особые условия, контакты, тайм-слоты и пр." />
                  </div>

                  <div className="md:col-span-12 flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => (document.querySelector('form') as HTMLFormElement)?.reset()}>
                      <RefreshCw className="h-4 w-4 mr-2" />Сбросить
                    </Button>
                    <Button type="submit" disabled={creating}>
                      <Plus className="h-4 w-4 mr-2" />
                      {creating ? "Создание..." : "Создать заявку"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-0" style={{ background: `#0B3B601A` }}>
              <CardContent className="pt-6 text-sm text-slate-600">
                <ul className="list-disc pl-6 space-y-1">
                  <li>После интеграции заявки будут сохраняться в WMS/TMS, а статусы — подтягиваться через API.</li>
                  <li>Авторизация: рекомендуется SSO по e-mail/OTP + разграничение ролей по клиентам и складам.</li>
                  <li>Аудит-лог для всех действий, прикрепление файлов (ASN, инвойсы, ТТН) и комментариев.</li>
                  <li>Языки интерфейса: RU/KZ/EN. Валюта — KZT с переключателем и локализацией форматов.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </main>

      <footer className="py-6 mt-6 border-t" style={{ borderColor: "#E5EEF6" }}>
        <div className="mx-auto max-w-7xl px-4 text-xs text-slate-500 flex items-center justify-between">
          <div>© {new Date().getFullYear()} MKS Kusto Logistics</div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: BRAND.accent }} />
            <span>Версия: прототип</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavBtn({ active, onClick, icon, children }: { active?: boolean; onClick?: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-all ${active ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10"}`}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}

function KPI({ title, value, hint }: { title: string; value: string | number; hint?: string }) {
  return (
    <Card className="shadow-sm overflow-hidden">
      <div className="h-1" style={{background: "linear-gradient(90deg, #0B3B60 0%, #0FA4E5 100%)"}} />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-slate-500 font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold text-slate-900">
          {value} {hint && <span className="text-slate-400 text-base align-middle">{hint}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
