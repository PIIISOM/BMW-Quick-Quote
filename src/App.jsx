import { useMemo } from "react";
import { calculate } from "./utils/financeEngine.js";

// ============ SMOKE TEST ============
// ใช้ Test Case #2 จาก Appendix A.5 (HP-BL) เป็นตัวพิสูจน์ว่า:
// engine + Vite build + deploy pipeline ทำงานถูกต้องจริงในเบราว์เซอร์
// (ไม่ใช่แค่ผ่านตอนรัน Node.js ในเครื่อง Claude)
// ค่าที่ควรได้: ค่างวด 50,804.52 · Real SF 8.439% · Rebate -123,903.44
const SMOKE_TEST_INPUT = {
  carPrice: 3799000,
  downPct: 15,
  balloonPct: 35,
  term: 60,
  sfEffRate: 7.689,
  addInterest: 2,
};
const SMOKE_TEST_EXPECT = { monthly: 50804.52, realSfRate: 8.439, rebate: -123903.44 };

const fmtB = (n) => (!isFinite(n) || isNaN(n)) ? "0" : Math.round(n).toLocaleString("en-US");
const fmtP = (n) => (!isFinite(n) || isNaN(n)) ? "0.00%" : (n * 100).toFixed(4) + "%";

export default function App() {
  const result = useMemo(() => calculate("HP-BL", SMOKE_TEST_INPUT, 0), []);

  const monthlyOk = Math.abs(result.monthly - SMOKE_TEST_EXPECT.monthly) < 0.01;
  const rateOk = Math.abs(result.realSfRate * 100 - SMOKE_TEST_EXPECT.realSfRate) < 0.001;
  const rebateOk = Math.abs(result.rebate - SMOKE_TEST_EXPECT.rebate) < 0.01;
  const allOk = monthlyOk && rateOk && rebateOk;

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg p-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2.5 h-2.5 rounded-full bg-bmwblue" />
          <h1 className="text-lg font-bold text-neutral-900">BMW Quick Quote</h1>
        </div>
        <p className="text-xs text-neutral-500 mb-5">Scaffold · ขั้นที่ 0-2</p>

        <div className={`rounded-xl p-4 mb-4 ${allOk ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
          <p className={`text-sm font-bold ${allOk ? "text-green-700" : "text-red-700"}`}>
            {allOk ? "✅ Engine smoke test ผ่าน" : "❌ Engine smoke test ไม่ผ่าน — ห้ามไปขั้นถัดไป"}
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            ทดสอบ financeEngine.js ผ่าน Vite build จริงในเบราว์เซอร์ (โหมด HP-BL)
          </p>
        </div>

        <div className="space-y-2 text-sm mb-6">
          <div className="flex justify-between">
            <span className="text-neutral-500">ค่างวด/เดือน</span>
            <span className="font-mono font-medium">{fmtB(result.monthly)} ({monthlyOk ? "✅" : "❌"})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Real SF Rate</span>
            <span className="font-mono font-medium">{fmtP(result.realSfRate)} ({rateOk ? "✅" : "❌"})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Rebate</span>
            <span className="font-mono font-medium">{fmtB(result.rebate)} ({rebateOk ? "✅" : "❌"})</span>
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">ขั้นต่อไป</p>
          <ul className="text-sm text-neutral-600 space-y-1">
            <li>☐ ขั้นที่ 3 — Firebase schema + carDB</li>
            <li>☐ ขั้นที่ 4 — หน้า Quick Quote (โฟลว 6 ขั้น)</li>
            <li>☐ ขั้นที่ 5 — หน้า Admin (Duplicate cycle)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
