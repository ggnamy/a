import { Link } from "react-router";
import { Home, Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* 404 Animation */}
          <div className="relative">
            <div className="text-9xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full animate-pulse opacity-50"></div>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-gray-800">
              ไม่พบหน้าที่คุณกำลังมองหา
            </h1>
            <p className="text-lg text-gray-600">
              ขออภัย หน้าที่คุณพยายามเข้าถึงอาจถูกย้ายหรือไม่มีอยู่จริง
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              กลับหน้าแรก
            </Link>
            <Link
              to="/upload"
              className="px-8 py-4 bg-white text-gray-800 rounded-2xl font-bold border-2 border-pink-200 hover:border-pink-300 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              เริ่มวิเคราะห์
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
