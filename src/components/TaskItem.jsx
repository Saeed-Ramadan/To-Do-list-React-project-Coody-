// ============================================
// TaskItem.jsx - عنصر واحد في القائمة
// ============================================

function TaskItem({ task, onToggle, onDelete }) {
  //  تغيير الشكل حسب الحالة
  const itemStyle = {
    textDecoration: task.completed ? "line-through" : "none",
    color: task.completed ? "#888" : "#333",
    opacity: task.completed ? 0.7 : 1,
  };

  //  لون الأولوية
  const priorityColor = {
    high: "#e74c3c",
    normal: "#f39c12",
    low: "#27ae60",
  };

  return (
    <li className="task-item">
      {/* النص - لما نضغط عليه يغير الحالة */}
      <span
        style={itemStyle}
        onClick={() => onToggle(task.id)}
        className="task-text"
      >
        {/* Ternary لإظهار أيقونة مختلفة */}
        {task.completed ? "✅" : "⭕"} {task.name}
        {/* شارة الأولوية */}
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColor[task.priority] }}
        >
          {task.priority === "high" && "🔥"}
          {task.priority === "normal" && "⚡"}
          {task.priority === "low" && "🌱"}
        </span>
      </span>

      {/* زر الحذف - يظهر بس لو مكتملة */}
      {task.completed && (
        <button onClick={() => onDelete(task.id)} className="delete-btn">
          🗑️ حذف
        </button>
      )}
    </li>
  );
}

export default TaskItem;
