import { prisma } from '@/lib/prisma'

export default async function DataPage() {
  // 获取所有数据
  const colleges = await prisma.college.findMany({
    include: {
      labs: true,
      users: true,
    },
  })

  const stats = {
    totalColleges: await prisma.college.count(),
    totalLabs: await prisma.lab.count(),
    totalUsers: await prisma.user.count(),
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              📊 数据总览
            </h1>
            <p className="text-gray-600">查看系统中的所有数据</p>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">学院总数</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalColleges}</p>
                </div>
                <div className="text-4xl">🏛️</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">实验室总数</p>
                  <p className="text-3xl font-bold text-green-600">{stats.totalLabs}</p>
                </div>
                <div className="text-4xl">🔬</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">用户总数</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.totalUsers}</p>
                </div>
                <div className="text-4xl">👥</div>
              </div>
            </div>
          </div>

          {/* 数据列表 */}
          <div className="space-y-6">
            {colleges.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500 mb-4">暂无数据</p>
                <p className="text-sm text-gray-400">
                  可以使用 Prisma Studio 添加数据: <code className="bg-gray-100 px-2 py-1 rounded">npm run db:studio</code>
                </p>
              </div>
            ) : (
              colleges.map((college) => (
                <div key={college.id} className="bg-white rounded-lg shadow overflow-hidden">
                  {/* 学院信息 */}
                  <div className="bg-blue-50 px-6 py-4 border-b border-blue-100">
                    <h2 className="text-xl font-semibold text-gray-800">
                      🏛️ {college.name}
                    </h2>
                  </div>

                  {/* 实验室列表 */}
                  {college.labs.length > 0 && (
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-sm font-medium text-gray-600 mb-3">实验室 ({college.labs.length})</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {college.labs.map((lab) => (
                          <div key={lab.id} className="flex items-center space-x-2 text-gray-700">
                            <span className="text-green-600">🔬</span>
                            <span>{lab.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 用户列表 */}
                  {college.users.length > 0 && (
                    <div className="px-6 py-4">
                      <h3 className="text-sm font-medium text-gray-600 mb-3">用户 ({college.users.length})</h3>
                      <div className="space-y-2">
                        {college.users.map((user) => (
                          <div key={user.id} className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-3">
                              <span className="text-purple-600">👤</span>
                              <span className="font-medium text-gray-700">{user.name}</span>
                              <span className="text-gray-500">({user.username})</span>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              user.role === '校级管理员' ? 'bg-red-100 text-red-700' :
                              user.role === '学院负责人' ? 'bg-blue-100 text-blue-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {user.role}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* 操作提示 */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-blue-800 mb-3">💡 数据管理</h3>
            <div className="space-y-2 text-blue-700 text-sm">
              <p>• 使用 <code className="bg-white px-2 py-1 rounded">npm run db:studio</code> 打开可视化数据库管理界面</p>
              <p>• 可以在 Prisma Studio 中直接添加、编辑、删除数据</p>
              <p>• 所有数据都存储在 <code className="bg-white px-2 py-1 rounded">prisma/dev.db</code> 文件中</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
