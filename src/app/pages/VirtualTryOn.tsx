import { useState } from "react";
import { Camera, Palette, Smile, Shirt, Save, Share2, RotateCcw } from "lucide-react";

export function VirtualTryOn() {
  const [selectedCategory, setSelectedCategory] = useState<"clothing" | "lipstick" | "hair" | "braces">("clothing");
  const [selectedColor, setSelectedColor] = useState<string>("#FF6B6B");
  const [sliderValue, setSliderValue] = useState(50);

  const categories = [
    { id: "clothing", label: "เสื้อผ้า", icon: Shirt },
    { id: "lipstick", label: "ลิปสติก", icon: Palette },
    { id: "hair", label: "สีผม", icon: Camera },
    { id: "braces", label: "ยางจัดฟัน", icon: Smile },
  ];

  const colorsByCategory = {
    clothing: [
      { name: "Coral Pink", hex: "#FF6B6B" },
      { name: "Peach", hex: "#FFB088" },
      { name: "Warm Yellow", hex: "#FFD93D" },
      { name: "Light Aqua", hex: "#6BCB77" },
      { name: "Mint Green", hex: "#98E4C8" },
      { name: "Golden Brown", hex: "#C8A882" },
      { name: "Ivory", hex: "#FFFFF0" },
      { name: "Warm Beige", hex: "#F5DEB3" },
    ],
    lipstick: [
      { name: "Coral Red", hex: "#FF6F61" },
      { name: "Peach Pink", hex: "#FFB6A3" },
      { name: "Warm Rose", hex: "#E57373" },
      { name: "Nude Pink", hex: "#FADADD" },
      { name: "Berry", hex: "#DC143C" },
      { name: "Mauve", hex: "#E0B0FF" },
    ],
    hair: [
      { name: "Golden Blonde", hex: "#F4E5C2" },
      { name: "Caramel Brown", hex: "#C68642" },
      { name: "Auburn", hex: "#A52A2A" },
      { name: "Honey Brown", hex: "#B8860B" },
      { name: "Copper Red", hex: "#B87333" },
    ],
    braces: [
      { name: "Clear/White", hex: "#F5F5F5" },
      { name: "Light Pink", hex: "#FFB6C1" },
      { name: "Peach", hex: "#FFDAB9" },
      { name: "Light Coral", hex: "#F08080" },
    ],
  };

  const currentColors = colorsByCategory[selectedCategory];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            Virtual Try-On
          </h1>
          <p className="text-xl text-gray-600">
            ทดลองสีต่างๆ และดูว่าเหมาะกับคุณแค่ไหน
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Preview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Preview */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-pink-100">
              <div className="aspect-[3/4] max-w-md mx-auto bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                {/* Mock Face Placeholder */}
                <div className="w-48 h-64 bg-gradient-to-b from-pink-200 to-pink-300 rounded-full"></div>

                {/* Color Overlay Preview */}
                <div
                  className="absolute inset-0 mix-blend-multiply"
                  style={{
                    backgroundColor: selectedColor,
                    opacity: sliderValue / 100,
                  }}
                ></div>

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg">
                  <div className="text-sm font-semibold text-gray-800">
                    {currentColors.find((c) => c.hex === selectedColor)?.name || "Color"}
                  </div>
                </div>
              </div>
            </div>

            {/* Before/After Slider */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-gray-700">Before</span>
                <span className="text-sm font-semibold text-gray-700">After</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 bg-gradient-to-r from-gray-300 to-pink-400 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #D1D5DB 0%, #D1D5DB ${sliderValue}%, #EC4899 ${sliderValue}%, #EC4899 100%)`,
                }}
              />
              <div className="text-center mt-2">
                <span className="text-sm text-gray-600">Intensity: {sliderValue}%</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                <Save className="w-5 h-5" />
                บันทึก
              </button>
              <button className="flex-1 px-6 py-3 bg-white text-gray-800 rounded-2xl font-bold border-2 border-pink-200 hover:border-pink-300 hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" />
                แชร์
              </button>
              <button
                onClick={() => {
                  setSliderValue(50);
                  setSelectedColor(currentColors[0].hex);
                }}
                className="px-6 py-3 bg-white text-gray-800 rounded-2xl font-bold border-2 border-pink-200 hover:border-pink-300 hover:shadow-lg transition-all flex items-center justify-center"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Panel - Controls */}
          <div className="space-y-6">
            {/* Category Selection */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">หมวดหมู่</h3>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id as typeof selectedCategory);
                        setSelectedColor(colorsByCategory[category.id as typeof selectedCategory][0].hex);
                      }}
                      className={`p-4 rounded-2xl font-semibold transition-all flex flex-col items-center gap-2 ${
                        selectedCategory === category.id
                          ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="text-sm">{category.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Selection */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">เลือกสี</h3>
              <div className="grid grid-cols-3 gap-3">
                {currentColors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color.hex)}
                    className={`aspect-square rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all relative ${
                      selectedColor === color.hex ? "ring-4 ring-pink-500 ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor === color.hex && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white rounded-full p-1 shadow-lg">
                          <svg className="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {selectedColor && (
                <div className="mt-4 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl">
                  <div className="text-sm text-gray-600 mb-1">Selected Color</div>
                  <div className="font-bold text-gray-800">
                    {currentColors.find((c) => c.hex === selectedColor)?.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{selectedColor}</div>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="text-lg font-bold text-gray-800 mb-3">💡 เคล็ดลับ</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 mt-0.5">•</span>
                  <span>ใช้สไลเดอร์ปรับความเข้มของสี</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 mt-0.5">•</span>
                  <span>ทดลองหลายสีเพื่อหาสีที่เหมาะกับคุณ</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 mt-0.5">•</span>
                  <span>บันทึกภาพที่ชอบไว้ในประวัติ</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 mt-0.5">•</span>
                  <span>แชร์ให้เพื่อนช่วยให้คำแนะนำ</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
