import React from 'react';
import { Stethoscope, GraduationCap, MapPin, ShieldCheck, X } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './Layout';

interface AuthorPageProps {
  theme: 'light' | 'dark';
}

export const AuthorPage: React.FC<AuthorPageProps> = ({ theme }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tác giả</h2>
        <p className="text-slate-500">Thông tin về người phát triển ứng dụng.</p>
      </div>

      <div className={cn(
        "rounded-2xl border overflow-hidden shadow-sm",
        theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100"
      )}>
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-orange-500 h-40 relative">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
              <img
                src="/avatar.PNG"
                alt="Tác giả: Dương Minh Trí"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-20 pb-8 text-center px-6">
          <h2 className="text-2xl font-bold mb-1">Tác giả: Dương Minh Trí</h2>
          <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-6">Sinh viên — Nhà phát triển ứng dụng</p>

          <div className="max-w-lg mx-auto space-y-4">
            <div className={cn(
              "flex items-center gap-4 p-4 rounded-xl border",
              theme === 'dark' ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-100"
            )}>
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Thông tin về tác giả</p>
                <p className="text-sm font-semibold">Sinh viên ngành y</p>
              </div>
            </div>

            <div className={cn(
              "flex items-center gap-4 p-4 rounded-xl border",
              theme === 'dark' ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-100"
            )}>
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Trường đào tạo</p>
                <p className="text-sm font-semibold">Đại học Y khoa Phan Châu Trinh</p>
              </div>
            </div>

            <div className={cn(
              "flex items-center gap-4 p-4 rounded-xl border",
              theme === 'dark' ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-100"
            )}>
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Địa chỉ</p>
                <p className="text-sm font-semibold">Số 9 Nguyễn Gia Thiều, phường Điện Bàn Đông, thành phố Đà Nẵng</p>
              </div>
            </div>
          </div>

          <div className={cn(
            "mt-8 pt-6 border-t",
            theme === 'dark' ? "border-slate-700" : "border-slate-100"
          )}>
            <p className="text-xs text-slate-400">
              Ứng dụng MedSim — Chẩn Đoán Lâm Sàng
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Phát triển bởi tác giả Dương Minh Trí © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
