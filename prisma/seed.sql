-- 高校数据上报系统 - 示例数据

-- 插入学院数据
INSERT INTO colleges (id, name, createdAt, updatedAt) VALUES
(1, '计算机科学与技术学院', datetime('now'), datetime('now')),
(2, '电子信息工程学院', datetime('now'), datetime('now')),
(3, '机械工程学院', datetime('now'), datetime('now'));

-- 插入实验室数据
INSERT INTO labs (id, name, collegeId, createdAt, updatedAt) VALUES
(1, '人工智能实验室', 1, datetime('now'), datetime('now')),
(2, '网络安全实验室', 1, datetime('now'), datetime('now')),
(3, '物联网实验室', 2, datetime('now'), datetime('now')),
(4, '嵌入式系统实验室', 2, datetime('now'), datetime('now')),
(5, '智能制造实验室', 3, datetime('now'), datetime('now'));

-- 插入用户数据 (密码都是 "password123" 的哈希值,实际使用时需要用 bcrypt 加密)
-- 注意:这里的密码是明文,仅供演示,生产环境必须加密
INSERT INTO users (id, name, username, password, role, collegeId, labId, createdAt, updatedAt) VALUES
(1, '张三', 'admin', 'password123', '校级管理员', NULL, NULL, datetime('now'), datetime('now')),
(2, '李四', 'college_dean_cs', 'password123', '学院负责人', 1, NULL, datetime('now'), datetime('now')),
(3, '王五', 'college_dean_ee', 'password123', '学院负责人', 2, NULL, datetime('now'), datetime('now')),
(4, '赵六', 'lab_director_ai', 'password123', '实验室负责人', 1, 1, datetime('now'), datetime('now')),
(5, '钱七', 'lab_director_security', 'password123', '实验室负责人', 1, 2, datetime('now'), datetime('now')),
(6, '孙八', 'lab_director_iot', 'password123', '实验室负责人', 2, 3, datetime('now'), datetime('now'));
