export default function HeroSection() {
  return (
    <section id="team" className="min-h-screen scroll-mt-24 bg-gradient-to-br from-gray-900 to-black text-white flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Team info */}
          <div>
            <div className="mb-12">
              <div className="flex items-center space-x-8 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2">
                    <span className="text-2xl">👨‍💻</span>
                  </div>
                  <h3 className="text-lg font-semibold">Matei</h3>
                  <p className="text-gray-400 text-sm">@mateioprea</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2">
                    <span className="text-2xl">👩‍💻</span>
                  </div>
                  <h3 className="text-lg font-semibold">Viktoria</h3>
                  <p className="text-gray-400 text-sm">@viktoria.psd</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="text-gray-400">我们了解我们的工具内外。</span>
              </h1>
              
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                我们的团队已经为 React Native 核心贡献了{' '}
                <span className="text-white">0 次提交</span>，
                为全球数千款应用提供支持。
              </h2>
              
              <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
                我们正在维护一些最受欢迎的开源项目，
                拥有超过{' '}
                <span className="text-white font-semibold">1,234</span>{' '}
                次下载量。
              </p>
            </div>
          </div>

          {/* Right side - Visual element */}
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white/10 rounded-full flex items-center justify-center">
                  <span className="text-6xl">🚀</span>
                </div>
                <p className="text-xl text-gray-300">构建未来的移动体验</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
