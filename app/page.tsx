export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* 页面头部 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              🎓 高校数据上报系统
            </h1>
            <p className="text-lg text-gray-600">
              统一管理学院、实验室及用户信息
            </p>
            <div className="mt-6">
              <a 
                href="/data" 
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                📊 查看数据总览
              </a>
            </div>
          </div>

          {/* 系统说明卡片 */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              📋 系统功能
            </h2>
            
            <div className="space-y-6">
              {/* 学院管理 */}
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-xl font-medium text-gray-700 mb-2">
                  🏛️ 学院管理
                </h3>
                <p className="text-gray-600">
                  管理学院信息,每个学院名称唯一,可包含多个实验室
                </p>
              </div>

              {/* 实验室管理 */}
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-xl font-medium text-gray-700 mb-2">
                  🔬 实验室管理
                </h3>
                <p className="text-gray-600">
                  管理实验室信息,每个实验室必须归属于一个学院
                </p>
              </div>

              {/* 用户管理 */}
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-xl font-medium text-gray-700 mb-2">
                  👥 用户管理
                </h3>
                <p className="text-gray-600">
                  管理用户账号,支持三种角色:校级管理员、学院负责人、实验室负责人
                </p>
                <ul className="mt-2 ml-4 text-sm text-gray-500 space-y-1">
                  <li>• 校级管理员:系统最高权限</li>
                  <li>• 学院负责人:管理指定学院数据</li>
                  <li>• 实验室负责人:管理指定实验室数据</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 数据模型说明 */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              🗂️ 数据模型关系
            </h2>
            
            <div className="bg-gray-50 rounded p-6">
              <div className="space-y-4 text-gray-700">
                <div className="flex items-center space-x-2">
                  <span className="font-medium">学院</span>
                  <span className="text-gray-400">→</span>
                  <span className="text-gray-600">一对多</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-medium">实验室</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="font-medium">学院</span>
                  <span className="text-gray-400">→</span>
                  <span className="text-gray-600">一对多</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-medium">用户</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="font-medium">实验室</span>
                  <span className="text-gray-400">→</span>
                  <span className="text-gray-600">一对多</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-medium">用户</span>
                </div>
              </div>
            </div>
          </div>

          {/* 下一步提示 */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-blue-800 mb-2">
              🚀 下一步操作
            </h3>
            <p className="text-blue-700">
              运行 <code className="bg-white px-2 py-1 rounded">npm install</code> 安装依赖,
              然后运行 <code className="bg-white px-2 py-1 rounded">npm run db:push</code> 初始化数据库
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
