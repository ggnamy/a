import { useState } from "react";
import { useNavigate } from "react-router";
import { Upload as UploadIcon, Check, X, AlertCircle, Loader2, Camera } from "lucide-react";

export function Upload() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const guidelines = [
    { id: 1, text: "ใบหน้าต้องชัดเจนและอยู่ตรงกลาง", icon: Check },
    { id: 2, text: "แสงสว่างเพียงพอและสม่ำเสมอ", icon: Check },
    { id: 3, text: "ไม่สวมแว่นตาหรือหมวก", icon: X },
    { id: 4, text: "ไม่ใช้ฟิลเตอร์หรือแต่งภาพ", icon: X },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError("กรุณาเลือกรูปภาพ");
      return;
    }
    if (!consent) {
      setError("กรุณายอมรับข้อตกลงก่อนดำเนินการ");
      return;
    }

    setLoading(true);
    setError("");

    setTimeout(() => {
      setLoading(false);
      navigate("/results");
    }, 3000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            วิเคราะห์สีผิวของคุณ
          </h1>
          <p className="text-xl text-gray-600">
            อัปโหลดรูปภาพใบหน้าที่ชัดเจนเพื่อรับคำแนะนำสีที่เหมาะกับคุณ
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side - Guidelines */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-pink-500" />
                แนวทางการถ่ายภาพ
              </h2>

              <div className="space-y-4">
                {guidelines.map((guideline) => {
                  const Icon = guideline.icon;
                  return (
                    <div
                      key={guideline.id}
                      className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50"
                    >
                      <div
                        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                          Icon === Check ? "bg-green-100" : "bg-red-100"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            Icon === Check ? "text-green-600" : "text-red-600"
                          }`}
                        />
                      </div>
                      <span className="text-gray-700">{guideline.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Example Images */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-pink-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">ตัวอย่างที่ดี</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center border-2 border-green-300">
                  <Camera className="w-12 h-12 text-gray-400" />
                </div>
                <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center border-2 border-green-300">
                  <Camera className="w-12 h-12 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Upload Area */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                อัปโหลดรูปภาพของคุณ
              </h2>

              {/* Upload Area */}
              <div className="space-y-6">
                <label
                  htmlFor="file-upload"
                  className={`block border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                    previewUrl
                      ? "border-pink-300 bg-pink-50"
                      : "border-gray-300 hover:border-pink-400 hover:bg-pink-50/50"
                  }`}
                >
                  {previewUrl ? (
                    <div className="space-y-4">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-h-64 mx-auto rounded-xl shadow-md"
                      />
                      <p className="text-sm text-gray-600">
                        คลิกเพื่อเปลี่ยนรูปภาพ
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="mx-auto w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                        <UploadIcon className="w-10 h-10 text-pink-500" />
                      </div>
                      <div>
                        <p className="text-gray-700 font-semibold">
                          คลิกเพื่ือเลือกรูปภาพ
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          หรือลากไฟล์มาวางที่นี่
                        </p>
                      </div>
                      <p className="text-xs text-gray-400">
                        รองรับไฟล์ JPG, PNG (สูงสุด 10MB)
                      </p>
                    </div>
                  )}
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {/* Consent Checkbox */}
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-pink-300 text-pink-500 focus:ring-pink-500"
                    />
                    <span className="text-sm text-gray-700">
                      ฉันยินยอมให้ใช้รูปภาพของฉันเพื่อวิเคราะห์สีผิวเท่านั้น
                      และรับทราบว่าข้อมูลจะถูกเก็บเป็นความลับ
                    </span>
                  </label>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                )}

                {/* Analyze Button */}
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="w-full px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      กำลังวิเคราะห์...
                    </>
                  ) : (
                    "เริ่มวิเคราะห์"
                  )}
                </button>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 shadow-lg border border-pink-100">
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center animate-pulse">
                    <Loader2 className="w-8 h-8 text-white animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">กำลังวิเคราะห์</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      AI กำลังวิเคราะห์โทนสีผิวและประเภทสีของคุณ
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-white rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-pulse w-2/3"></div>
                    </div>
                    <p className="text-xs text-gray-500">กรุณารอสักครู่...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
