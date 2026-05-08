import { Link } from "react-router";
import { Sparkles, Sun, Check, X, ArrowRight, Download, Share2 } from "lucide-react";
import { useState } from "react";

export function Results() {
  const [activeTab, setActiveTab] = useState<"clothing" | "makeup" | "hair" | "braces">("clothing");

  const harmonyScore = {
    overall: 92,
    skinTone: 95,
    brightness: 88,
    balance: 93,
    prominence: 91,
  };

  const colorProfile = {
    undertone: "Warm",
    season: "Spring",
    seasonThai: "ฤดูใบไม้ผลิ",
    characteristics: ["Warm", "Bright", "Clear"],
    description:
      "คุณมีโทนสีผิวแบบอุ่น (Warm) ที่เข้ากับสีสดใสและสีอบอุ่น คุณเหมาะกับสีที่มีความสดใสและชัดเจน",
  };

  const clothingColors = {
    goodFit: [
      { name: "Coral Pink", hex: "#FF6B6B", match: 98 },
      { name: "Peach", hex: "#FFB088", match: 96 },
      { name: "Warm Yellow", hex: "#FFD93D", match: 95 },
      { name: "Light Aqua", hex: "#6BCB77", match: 94 },
      { name: "Mint Green", hex: "#98E4C8", match: 93 },
      { name: "Golden Brown", hex: "#C8A882", match: 92 },
      { name: "Ivory", hex: "#FFFFF0", match: 91 },
      { name: "Warm Beige", hex: "#F5DEB3", match: 90 },
    ],
    avoid: [
      { name: "Cool Gray", hex: "#708090", reason: "ทำให้ผิวดูซีด" },
      { name: "Black", hex: "#000000", reason: "เข้มเกินไป" },
      { name: "Cool Blue", hex: "#4169E1", reason: "ไม่กลมกลืนกับโทนอุ่น" },
      { name: "Pure White", hex: "#FFFFFF", reason: "คมเกินไป" },
    ],
  };

  const makeupRecommendations = [
    {
      category: "Foundation",
      products: [
        { name: "Warm Ivory", hex: "#FFF5E6", match: 98 },
        { name: "Warm Beige", hex: "#F5DEB3", match: 96 },
        { name: "Golden Tan", hex: "#D2B48C", match: 94 },
      ],
    },
    {
      category: "Lipstick",
      products: [
        { name: "Coral Red", hex: "#FF6F61", match: 97 },
        { name: "Peach Pink", hex: "#FFB6A3", match: 95 },
        { name: "Warm Rose", hex: "#E57373", match: 93 },
      ],
    },
    {
      category: "Blush",
      products: [
        { name: "Peach Glow", hex: "#FFB088", match: 96 },
        { name: "Warm Coral", hex: "#FF7F7F", match: 94 },
        { name: "Apricot", hex: "#FBCEB1", match: 92 },
      ],
    },
    {
      category: "Eyeshadow",
      products: [
        { name: "Golden Bronze", hex: "#CD7F32", match: 95 },
        { name: "Warm Brown", hex: "#A0826D", match: 93 },
        { name: "Champagne", hex: "#F7E7CE", match: 91 },
      ],
    },
  ];

  const hairColors = [
    { name: "Golden Blonde", hex: "#F4E5C2", match: 96, description: "บลอนด์สีทอง อบอุ่น" },
    { name: "Caramel Brown", hex: "#C68642", match: 94, description: "น้ำตาลคาราเมล" },
    { name: "Auburn", hex: "#A52A2A", match: 92, description: "น้ำตาลแดง" },
    { name: "Honey Brown", hex: "#B8860B", match: 90, description: "น้ำตาลน้ำผึ้ง" },
    { name: "Copper Red", hex: "#B87333", match: 88, description: "แดงทองแดง" },
  ];

  const bracesColors = [
    { name: "Clear/White", hex: "#F5F5F5", description: "ใสหรือขาว - เน้นรอยยิ้มสดใส" },
    { name: "Light Pink", hex: "#FFB6C1", description: "ชมพูอ่อน - นุ่มนวลและเป็นธรรมชาติ" },
    { name: "Peach", hex: "#FFDAB9", description: "พีช - อบอุ่นและกลมกลืน" },
    { name: "Light Coral", hex: "#F08080", description: "คอรัลอ่อน - สดใสแต่ไม่จัดจ้าน" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "clothing":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                สีที่เหมาะกับคุณ
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {clothingColors.goodFit.map((color) => (
                  <div key={color.hex} className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow">
                    <div
                      className="aspect-square rounded-xl mb-3 shadow-inner"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <p className="font-semibold text-gray-800 text-sm">{color.name}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"
                          style={{ width: `${color.match}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-pink-600">{color.match}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                สีที่ควรหลีกเลี่ยง
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {clothingColors.avoid.map((color) => (
                  <div key={color.hex} className="bg-white rounded-2xl p-4 shadow-md border-2 border-red-100">
                    <div
                      className="aspect-square rounded-xl mb-3 shadow-inner"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <p className="font-semibold text-gray-800 text-sm">{color.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{color.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "makeup":
        return (
          <div className="space-y-8">
            {makeupRecommendations.map((category) => (
              <div key={category.category}>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{category.category}</h3>
                <div className="grid grid-cols-3 gap-4">
                  {category.products.map((product) => (
                    <div key={product.hex} className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow">
                      <div
                        className="aspect-square rounded-xl mb-3 shadow-inner"
                        style={{ backgroundColor: product.hex }}
                      ></div>
                      <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"
                            style={{ width: `${product.match}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold text-pink-600">{product.match}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "hair":
        return (
          <div className="space-y-4">
            {hairColors.map((color) => (
              <div
                key={color.hex}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow flex items-center gap-6"
              >
                <div
                  className="w-24 h-24 rounded-2xl shadow-lg flex-shrink-0"
                  style={{ backgroundColor: color.hex }}
                ></div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-lg">{color.name}</h4>
                  <p className="text-gray-600 text-sm mt-1">{color.description}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-xs">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"
                        style={{ width: `${color.match}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-pink-600">{color.match}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case "braces":
        return (
          <div className="space-y-4">
            {bracesColors.map((color) => (
              <div
                key={color.hex}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow flex items-center gap-6"
              >
                <div
                  className="w-24 h-24 rounded-2xl shadow-lg flex-shrink-0 border-2 border-gray-200"
                  style={{ backgroundColor: color.hex }}
                ></div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-lg">{color.name}</h4>
                  <p className="text-gray-600 text-sm mt-1">{color.description}</p>
                </div>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-lg">
            <Sparkles className="w-5 h-5" />
            <span className="font-bold">ผลการวิเคราะห์</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-800">
            ค้นพบสีที่เหมาะกับคุณแล้ว!
          </h1>
        </div>

        {/* Beauty Harmony Score */}
        <div className="mb-12">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 shadow-lg border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Beauty Harmony Score
            </h2>

            <div className="flex flex-col items-center mb-8">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#E5E7EB"
                    strokeWidth="16"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={`${(harmonyScore.overall / 100) * 553} 553`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EC4899" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                      {harmonyScore.overall}%
                    </div>
                    <div className="text-sm text-gray-600 mt-1">ความกลมกลืน</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(harmonyScore)
                .filter(([key]) => key !== "overall")
                .map(([key, value]) => {
                  const labels: Record<string, string> = {
                    skinTone: "โทนสีผิว",
                    brightness: "ความสว่าง",
                    balance: "ความสมดุล",
                    prominence: "ความโดดเด่น",
                  };
                  return (
                    <div key={key} className="bg-white rounded-2xl p-4 shadow-md text-center">
                      <div className="text-2xl font-bold text-pink-600">{value}%</div>
                      <div className="text-sm text-gray-600 mt-1">{labels[key]}</div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Color Profile */}
        <div className="mb-12">
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Sun className="w-7 h-7 text-yellow-500" />
              Color Profile ของคุณ
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6">
                  <div className="text-sm text-gray-600 mb-1">Undertone</div>
                  <div className="text-3xl font-bold text-gray-800">{colorProfile.undertone}</div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6">
                  <div className="text-sm text-gray-600 mb-1">Season</div>
                  <div className="text-3xl font-bold text-gray-800">
                    {colorProfile.season}
                    <span className="text-xl text-gray-600 ml-2">({colorProfile.seasonThai})</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {colorProfile.characteristics.map((char) => (
                    <span
                      key={char}
                      className="px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-full font-semibold shadow-md"
                    >
                      {char}
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">{colorProfile.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations Tabs */}
        <div className="mb-12">
          <div className="bg-white rounded-3xl shadow-lg border border-pink-100 overflow-hidden">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-2">
              <div className="flex gap-2 overflow-x-auto">
                {[
                  { id: "clothing", label: "เสื้อผ้า" },
                  { id: "makeup", label: "เครื่องสำอาง" },
                  { id: "hair", label: "สีผม" },
                  { id: "braces", label: "ยางจัดฟัน" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md"
                        : "text-gray-700 hover:bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8">{renderContent()}</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/try-on"
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            ทดลองสี Virtual Try-On
            <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="px-8 py-4 bg-white text-gray-800 rounded-2xl font-bold border-2 border-pink-200 hover:border-pink-300 hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            บันทึกผลลัพธ์
          </button>
          <button className="px-8 py-4 bg-white text-gray-800 rounded-2xl font-bold border-2 border-pink-200 hover:border-pink-300 hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <Share2 className="w-5 h-5" />
            แชร์
          </button>
        </div>
      </div>
    </div>
  );
}
