import { Link } from "react-router";
import { Calendar, Sparkles, TrendingUp, Eye, Trash2 } from "lucide-react";

export function History() {
  const analysisHistory = [
    {
      id: 1,
      date: "2026-05-08",
      skinTone: "Warm",
      season: "Spring",
      seasonThai: "ฤดูใบไม้ผลิ",
      harmonyScore: 92,
      thumbnail: "#FF6B6B",
    },
    {
      id: 2,
      date: "2026-04-15",
      skinTone: "Warm",
      season: "Autumn",
      seasonThai: "ฤดูใบไม้ร่วง",
      harmonyScore: 88,
      thumbnail: "#C8A882",
    },
    {
      id: 3,
      date: "2026-03-22",
      skinTone: "Warm",
      season: "Spring",
      seasonThai: "ฤดูใบไม้ผลิ",
      harmonyScore: 90,
      thumbnail: "#FFB088",
    },
  ];

  const stats = [
    { label: "Total Analyses", value: "3", icon: Sparkles },
    { label: "Avg Harmony Score", value: "90%", icon: TrendingUp },
    { label: "Most Common Season", value: "Spring", icon: Calendar },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            ประวัติการวิเคราะห์
          </h1>
          <p className="text-xl text-gray-600">
            ดูผลการวิเคราะห์ทั้งหมดของคุณ
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-4 rounded-2xl">
                    <Icon className="w-8 h-8 text-pink-600" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Analysis History */}
        <div className="space-y-6">
          {analysisHistory.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 shadow-lg border border-pink-100 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-pink-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">ยังไม่มีประวัติการวิเคราะห์</h3>
                <p className="text-gray-600">
                  เริ่มวิเคราะห์สีผิวของคุณเพื่อดูผลลัพธ์ที่นี่
                </p>
                <Link
                  to="/upload"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  เริ่มวิเคราะห์
                </Link>
              </div>
            </div>
          ) : (
            analysisHistory.map((analysis) => (
              <div
                key={analysis.id}
                className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                  {/* Thumbnail */}
                  <div
                    className="w-24 h-24 rounded-2xl shadow-lg flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${analysis.thumbnail}, ${analysis.thumbnail}dd)`,
                    }}
                  ></div>

                  {/* Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(analysis.date).toLocaleDateString("th-TH", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}</span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs text-gray-600 mb-1">Skin Tone</div>
                        <div className="font-bold text-gray-800">{analysis.skinTone}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">Season</div>
                        <div className="font-bold text-gray-800">
                          {analysis.season}
                          <span className="text-sm text-gray-600 ml-1">({analysis.seasonThai})</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">Harmony Score</div>
                        <div className="font-bold text-pink-600">{analysis.harmonyScore}%</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"
                        style={{ width: `${analysis.harmonyScore}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 flex-shrink-0">
                    <Link
                      to="/results"
                      className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      ดูผล
                    </Link>
                    <button className="px-4 py-3 bg-white text-red-500 rounded-2xl border-2 border-red-200 hover:border-red-300 hover:shadow-md transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* CTA */}
        {analysisHistory.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              to="/upload"
              className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              วิเคราะห์ใหม่
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
