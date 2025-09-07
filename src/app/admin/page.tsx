'use client';
import { useState } from "react";

export default function AdminPage(){
  const [ok, setOk] = useState(false);
  const [pwd, setPwd] = useState("");
  const onLogin = () => {
    if(pwd && typeof window !== 'undefined'){
      if(pwd === process.env.NEXT_PUBLIC_ADMIN_HINT){
        setOk(true);
      } else {
        alert("رمز اشتباه است");
      }
    }
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">پنل ادمین (دمو)</h1>
      {!ok ? (
        <div className="card space-y-3">
          <input className="w-full p-3 rounded-xl bg-white/10" placeholder="رمز عبور" value={pwd} onChange={e=>setPwd(e.target.value)} />
          <button className="btn" onClick={onLogin}>ورود</button>
          <p className="text-sm opacity-70">برای دمو، مقدار <code>NEXT_PUBLIC_ADMIN_HINT</code> را در Environment تنظیم کن.</p>
        </div>
      ) : (
        <div className="card">
          <p>ورود موفقیت‌آمیز. (برای مدیریت واقعی محصولات نیاز به دیتابیس و احراز هویت است.)</p>
        </div>
      )}
    </div>
  );
}
