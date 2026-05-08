import { Heart, Target, Lightbulb, Users, Sparkles } from "lucide-react";

export function About() {
  const team = [
    {
      name: "Anmanya",
      role: "Co-Founder & AI Specialist",
      description: "ผู้เชี่ยวชาญด้าน AI และการพัฒนาอัลกอริทึมวิเคราะห์สีผิว",
    },
    {
      name: "Godchagorn",
      role: "Co-Founder & UX Designer",
      description: "นักออกแบบประสบการณ์ผู้ใช้และผู้เชี่ยวชาญด้านความงาม",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "ความเป็นตัวตน",
      description: "เราเชื่อว่าทุกคนมีสีที่เหมาะสมและเป็นเอกลักษณ์เฉพาะตัว",
    },
    {
      icon: Sparkles,
      title: "เทคโนโลยี AI",
      description: "ใช้เทคโนโลยี AI ที่ทันสมัยเพื่อวิเคราะห์อย่างแม่นยำ",
    },
    {
      icon: Users,
      title: "ความเท่าเทียม",
      description: "ให้บริการที่เข้าถึงได้สำหรับทุกคนโดยไม่มีการตัดสิน",
    },
    {
      icon: Lightbulb,
      title: "นวัตกรรม",
      description: "พัฒนาเทคโนโลยีใหม่ๆ เพื่อประสบการณ์ที่ดีขึ้น",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-lg">
            <Sparkles className="w-5 h-5" />
            <span className="font-bold">เกี่ยวกับเรา</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            HueMatch AI
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            แพลตฟอร์มวิเคราะห์สีผิวด้วย AI เพื่อช่วยคุณค้นพบสีที่เหมาะสมที่สุด
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 shadow-lg border border-pink-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-3 rounded-2xl">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Vision</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              เราต้องการเป็นแพลตฟอร์มชั้นนำที่ช่วยให้ทุกคนค้นพบและเข้าใจสีที่เหมาะสมกับตนเอง
              เพื่อเพิ่มความมั่นใจและความงามที่เป็นเอกลักษณ์เฉพาะตัว
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 shadow-lg border border-purple-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-purple-400 to-blue-500 p-3 rounded-2xl">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Mission</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              พัฒนาเทคโนโลยี AI ที่แม่นยำและเข้าถึงได้ เพื่อให้คำแนะนำด้านสีที่เหมาะสมสำหรับเสื้อผ้า
              เครื่องสำอาง และไลฟ์สไตล์ พร้อมสร้างประสบการณ์ที่ดีและปลอดภัยสำหรับผู้ใช้ทุกคน
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              ค่านิยมของเรา
            </h2>
            <p className="text-lg text-gray-600">
              สิ่งที่เราเชื่อและยึดถือในการพัฒนาแพลตฟอร์ม
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100 hover:shadow-xl hover:scale-105 transition-all"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-4 rounded-2xl">
                      <Icon className="w-8 h-8 text-pink-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2">{value.title}</h3>
                      <p className="text-gray-600 text-sm">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              ทีมของเรา
            </h2>
            <p className="text-lg text-gray-600">
              ผู้ก่อตั้งและพัฒนา HueMatch AI
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-32 h-32 bg-gradient-to-br from-pink-300 to-purple-400 rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-28 h-28 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                      <Users className="w-12 h-12 text-pink-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{member.name}</h3>
                    <p className="text-pink-600 font-semibold mt-1">{member.role}</p>
                    <p className="text-gray-600 mt-3">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology */}
        <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-3xl p-12 shadow-lg border border-pink-100">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
              <Sparkles className="w-5 h-5 text-pink-500" />
              <span className="font-bold text-gray-800">เทคโนโลยี</span>
            </div>

            <h2 className="text-3xl font-bold text-gray-800">
              การวิเคราะห์ด้วย AI ที่แม่นยำ
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed">
              HueMatch AI ใช้เทคโนโลยี Machine Learning และ Computer Vision
              ในการวิเคราะห์โทนสีผิว ความสว่าง และลักษณะเฉพาะของใบหน้า
              เพื่อจำแนกตามระบบ 4 Seasons (Spring, Summer, Autumn, Winter)
              และให้คำแนะนำสีที่เหมาะสมอย่างแม่นยำ
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-6">
              {[
                { label: "AI Analysis", value: "98%" },
                { label: "User Satisfaction", value: "95%" },
                { label: "Color Database", value: "1000+" },
              ].map((stat, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-md">
                  <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 shadow-lg border border-blue-100">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-2xl font-bold text-gray-800">
              ความเป็นส่วนตัวและความปลอดภัย
            </h3>
            <p className="text-gray-700 leading-relaxed">
              รูปภาพของคุณถูกใช้เพื่อการวิเคราะห์สีเท่านั้น เราต้องได้รับความยินยอมจากคุณก่อนใช้งาน
              ระบบให้คำแนะนำความกลมกลืนของสีตามหลักวิทยาศาสตร์ ไม่ใช่การตัดสินความงาม
              ข้อมูลทั้งหมดถูกเข้ารหัสและเก็บไว้อย่างปลอดภัย เราไม่แชร์ข้อมูลของคุณกับบุคคลที่สาม
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
