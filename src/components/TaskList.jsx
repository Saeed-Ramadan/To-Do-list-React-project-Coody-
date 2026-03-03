// ============================================
// TaskList.jsx - عرض القائمة كاملة
// ============================================

import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete }) {
  //  لو مفيش مهام، اعرض رسالة
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 لا توجد مهام</p>
        <p>أضف مهمة جديدة لتبدأ!</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {/*
         key مهم جداً!
        - React تحتاج تعرف كل عنصر عشان تtracking التغييرات
        - لازم يكون فريد ومستقر (ما نستخدمش index من الـ array)
      */}
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
