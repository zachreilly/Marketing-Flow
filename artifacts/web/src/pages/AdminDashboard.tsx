import { useState, useEffect, useCallback, Fragment } from "react";
import { useLocation } from "wouter";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API_BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + "/";

interface Analytics {
  total: number;
  thisWeek: number;
  thisMonth: number;
  serviceBreakdown: { service: string; count: number }[];
  dailyCounts: { date: string; count: number }[];
}

interface Submission {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string | null;
  message: string;
  createdAt: string;
}

interface SubmissionsResponse {
  submissions: Submission[];
  total: number;
  page: number;
  totalPages: number;
}

function getToken() {
  return localStorage.getItem("admin_token") || "";
}

function authHeaders() {
  return { Authorization: `Bearer ${getToken()}` };
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [submissionsData, setSubmissionsData] = useState<SubmissionsResponse | null>(null);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      setLocation("/admin/login");
      return;
    }

    try {
      const [analyticsRes, submissionsRes] = await Promise.all([
        fetch(`${API_BASE}api/admin/analytics`, { headers: authHeaders() }),
        fetch(`${API_BASE}api/admin/submissions?page=${page}&limit=10`, { headers: authHeaders() }),
      ]);

      if (analyticsRes.status === 401 || submissionsRes.status === 401) {
        localStorage.removeItem("admin_token");
        setLocation("/admin/login");
        return;
      }

      const [analyticsData, submissionsDataRes] = await Promise.all([
        analyticsRes.json(),
        submissionsRes.json(),
      ]);

      setAnalytics(analyticsData);
      setSubmissionsData(submissionsDataRes);
    } catch (err) {
      console.error("Failed to fetch admin data:", err);
    } finally {
      setLoading(false);
    }
  }, [page, setLocation]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}api/admin/logout`, {
        method: "POST",
        headers: authHeaders(),
      });
    } catch {
      // ignore
    }
    localStorage.removeItem("admin_token");
    setLocation("/admin/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080d1a] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  const dailyData = analytics?.dailyCounts || [];
  const chartData = dailyData.map((d) => ({
    date: new Date(d.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
    count: d.count,
  }));

  const serviceData = (analytics?.serviceBreakdown || []).map((s) => ({
    name: s.service.length > 20 ? s.service.substring(0, 18) + "..." : s.service,
    fullName: s.service,
    count: s.count,
  }));

  return (
    <div className="min-h-screen bg-[#080d1a]">
      <div className="border-b border-white/8 bg-[#080d1a]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
              </svg>
            </div>
            <span className="text-white font-semibold">Admin Dashboard</span>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg border border-white/12 text-white/60 text-sm hover:text-white hover:bg-white/5 transition-colors"
          >
            Log Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard label="Total Leads" value={analytics?.total || 0} icon="users" />
          <StatCard label="This Week" value={analytics?.thisWeek || 0} icon="calendar" />
          <StatCard label="This Month" value={analytics?.thisMonth || 0} icon="trending" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
            <h3 className="text-white font-semibold mb-4">Service Interest</h3>
            {serviceData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={serviceData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={130}
                    tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      color: "white",
                      fontSize: 13,
                    }}
                    formatter={(value: number, _name: string, props: { payload: { fullName: string } }) => [value, props.payload.fullName]}
                  />
                  <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-white/30 text-sm">
                No data yet
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
            <h3 className="text-white font-semibold mb-4">Submissions (Last 30 Days)</h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData} margin={{ left: 0, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      color: "white",
                      fontSize: 13,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    dot={{ r: 3, fill: "#06b6d4" }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-white/30 text-sm">
                No data yet
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Leads</h3>
            <span className="text-white/40 text-sm">
              {submissionsData?.total || 0} total
            </span>
          </div>

          {submissionsData && submissionsData.submissions.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/8">
                      <th className="text-left text-white/50 text-xs font-medium pb-3 pr-4">Name</th>
                      <th className="text-left text-white/50 text-xs font-medium pb-3 pr-4">Email</th>
                      <th className="text-left text-white/50 text-xs font-medium pb-3 pr-4 hidden md:table-cell">Company</th>
                      <th className="text-left text-white/50 text-xs font-medium pb-3 pr-4 hidden md:table-cell">Service</th>
                      <th className="text-left text-white/50 text-xs font-medium pb-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissionsData.submissions.map((sub) => (
                      <Fragment key={sub.id}>
                        <tr
                          className="border-b border-white/5 hover:bg-white/[0.02] cursor-pointer transition-colors"
                          onClick={() => setExpandedRow(expandedRow === sub.id ? null : sub.id)}
                        >
                          <td className="py-3 pr-4 text-white text-sm">{sub.name}</td>
                          <td className="py-3 pr-4 text-white/70 text-sm">{sub.email}</td>
                          <td className="py-3 pr-4 text-white/50 text-sm hidden md:table-cell">{sub.company || "—"}</td>
                          <td className="py-3 pr-4 hidden md:table-cell">
                            {sub.service ? (
                              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs border border-blue-500/20">
                                {sub.service}
                              </span>
                            ) : (
                              <span className="text-white/30 text-sm">—</span>
                            )}
                          </td>
                          <td className="py-3 text-white/40 text-sm">
                            {new Date(sub.createdAt).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                        </tr>
                        {expandedRow === sub.id && (
                          <tr>
                            <td colSpan={5} className="pb-4 pt-1">
                              <div className="ml-2 p-4 rounded-lg bg-white/[0.03] border border-white/8">
                                <div className="text-white/40 text-xs mb-1 font-medium">Message:</div>
                                <div className="text-white/70 text-sm leading-relaxed whitespace-pre-wrap">
                                  {sub.message}
                                </div>
                                <div className="mt-3 flex flex-wrap gap-4 text-xs text-white/30">
                                  {sub.company && <span>Company: {sub.company}</span>}
                                  {sub.service && <span>Service: {sub.service}</span>}
                                  <span>
                                    Submitted:{" "}
                                    {new Date(sub.createdAt).toLocaleString("en-GB", {
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </span>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              {submissionsData.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="px-3 py-1.5 rounded-lg border border-white/12 text-white/60 text-sm hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>
                  <span className="text-white/40 text-sm px-3">
                    Page {page} of {submissionsData.totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(submissionsData.totalPages, p + 1))}
                    disabled={page >= submissionsData.totalPages}
                    className="px-3 py-1.5 rounded-lg border border-white/12 text-white/60 text-sm hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-12 text-center text-white/30 text-sm">
              No submissions yet. Leads will appear here when visitors submit the contact form.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    users: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    calendar: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    trending: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  };

  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border border-blue-500/20 flex items-center justify-center text-blue-400">
          {icons[icon]}
        </div>
        <span className="text-white/50 text-sm">{label}</span>
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
    </div>
  );
}
