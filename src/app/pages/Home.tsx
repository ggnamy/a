import { Link } from "react-router";
import { Sparkles, Palette, Wand2, ShoppingBag, ArrowRight } from "lucide-react";

export function Home() {
  const trustBadges = [
    {
      icon: Sparkles,
      title: "AI Personal Color",
      description: "วิเคราะห์โทนสีผิวด้วย AI ที่แม่นยำ",
    },
    {
      icon: Palette,
      title: "4 Seasons",
      description: "จำแนกประเภทสีตามทฤษฎี 4 ฤดูกาล",
    },
    {
      icon: Wand2,
      title: "Virtual Try-On",
      description: "ทดลองสีแบบเสมือนจริงก่อนตัดสินใจ",
    },
    {
      icon: ShoppingBag,
      title: "Personalized",
      description: "คำแนะนำเฉพาะบุคคลสำหรับคุณ",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                    ค้นพบสีที่ใช่
                  </span>
                  <br />
                  <span className="text-gray-800">สำหรับคุณ</span>
                </h1>
                <p className="text-xl text-gray-600">
                  วิเคราะห์โทนสีผิว ระบบ 4 Seasons และรับคำแนะนำสีที่เหมาะกับคุณ
                  พร้อมทดลองสีก่อนซื้อ
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/upload"
                  className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  เริ่มวิเคราะห์ฟรี
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-2xl font-semibold border-2 border-pink-200 hover:border-pink-300 transition-all flex items-center justify-center"
                >
                  เรียนรู้เพิ่มเติม
                </Link>
              </div>
            </div>

            {/* Right Content - Mock Phone Preview */}
            <div className="relative">
              <div className="relative mx-auto w-full max-w-sm">
                {/* Phone Frame */}
                <div className="bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 rounded-[3rem] p-4 shadow-2xl">
                  <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-inner">
                    {/* Notch */}
                    <div className="h-6 bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                      <div className="w-24 h-4 bg-black rounded-full"></div>
                    </div>

                    {/* Screen Content */}
                    <div className="p-6 space-y-4">
                      <div className="text-center space-y-2">
                        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                          <Sparkles className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-800">Spring (ฤดูใบไม้ผลิ)</h3>
                        <p className="text-xs text-gray-600">Warm · Bright · Clear</p>
                      </div>

                      <div className="grid grid-cols-4 gap-2">
                        {["#FFB6C1", "#FFD700", "#87CEEB", "#98FB98", "#FFE4B5", "#DDA0DD", "#F0E68C", "#FFA07A"].map((color, i) => (
                          <div
                            key={i}
                            className="aspect-square rounded-lg shadow-md"
                            style={{ backgroundColor: color }}
                          ></div>
                        ))}
                      </div>

                      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4">
                        <div className="text-xs text-gray-700 space-y-1">
                          <div className="flex justify-between">
                            <span>Beauty Harmony Score</span>
                            <span className="font-bold text-pink-600">92%</span>
                          </div>
                          <div className="h-2 bg-white rounded-full overflow-hidden">
                            <div className="h-full w-[92%] bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg p-3 animate-bounce">
                  <Sparkles className="w-6 h-6 text-pink-500" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 animate-bounce" style={{ animationDelay: "0.5s" }}>
                  <Palette className="w-6 h-6 text-purple-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl hover:scale-105 transition-all"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-4 rounded-xl">
                      <Icon className="w-8 h-8 text-pink-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{badge.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{badge.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-800">
              ฟีเจอร์ที่ครบครันสำหรับคุณ
            </h2>
            <p className="text-xl text-gray-600">
              ค้นพบสีที่เหมาะสมสำหรับเสื้อผ้า เครื่องสำอาง สีผม และยางจัดฟัน
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 shadow-lg border border-pink-100">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-pink-400 to-purple-500 w-14 h-14 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">วิเคราะห์สีผิว</h3>
                <p className="text-gray-600">
                  AI วิเคราะห์โทนสีผิว (Warm/Cool/Neutral) และจำแนกตามระบบ 4 Seasons
                  พร้อมคะแนน Beauty Harmony
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 shadow-lg border border-purple-100">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-400 to-blue-500 w-14 h-14 rounded-2xl flex items-center justify-center">
                  <Palette className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">คำแนะนำสี</h3>
                <p className="text-gray-600">
                  รับคำแนะนำสีเสื้อผ้า เครื่องสำอาง สีผม และยางจัดฟัน
                  พร้อมเปอร์เซ็นต์ความเหมาะสม
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-pink-50 rounded-3xl p-8 shadow-lg border border-blue-100">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-400 to-pink-500 w-14 h-14 rounded-2xl flex items-center justify-center">
                  <Wand2 className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">ทดลองสี</h3>
                <p className="text-gray-600">
                  ทดลองสีต่างๆ บนใบหน้าของคุณแบบ Virtual Try-On
                  ก่อนตัดสินใจซื้อสินค้าหรือบริการ
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-3xl p-12 text-center shadow-2xl">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">
                พร้อมค้นพบสีของคุณหรือยัง?
              </h2>
              <p className="text-xl text-white/90">
                เริ่มวิเคราะห์ฟรีเพียงอัปโหลดรูปภาพใบหน้าของคุณ
              </p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-pink-600 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                เริ่มเลย - ฟรี!
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
