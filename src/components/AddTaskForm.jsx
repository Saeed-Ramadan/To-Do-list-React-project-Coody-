// ============================================
// AddTaskForm.jsx - التعامل مع Inputs
// ============================================

import { useState } from "react";

function AddTaskForm({ onAdd }) {
  //  حالة الـ input (لازم تكون مستقلة)
  const [text, setText] = useState(""); // نص المهمة
  const [priority, setPriority] = useState("normal"); // الأولوية

  //  لما المستخدم يضغط Submit
  const handleSubmit = (e) => {
    e.preventDefault(); // منع إعادة تحميل الصفحة (سلوك الـ form الافتراضي)

    // التحقق من المدخل
    if (text.trim() === "") {
      alert("اكتب اسم المهمة الأول!");
      return;
    }

    // بناء object المهمة
    const newTask = {
      id: Date.now(), // رقم فريد (وقت الحالي بالمللي ثانية)
      name: text,
      completed: false,
      priority: priority,
    };

    // استدعاء الدالة اللي جاية من App.jsx
    onAdd(newTask);

    // 🧹 تنظيف الـ form بعد الإضافة
    setText("");
    setPriority("normal");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      {/*
         ربط الـ input بالـ state:
        value={text} = اعرض القيمة من الـ state
        onChange = لما يتغير، حدث الـ state
      */}
      <input
        type="text"
        placeholder="اكتب مهمة جديدة..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="task-input"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="task-select"
      >
        <option value="low">🟢 منخفض</option>
        <option value="normal">🟡 عادي</option>
        <option value="high">🔴 عالي</option>
      </select>

      <button type="submit" className="add-btn">
        ➕ إضافة
      </button>
    </form>
  );
}

export default AddTaskForm;

/*
 مفهوم Controlled Component:
- الـ input مش مستقل، React هي اللي تتحكم فيه
- value + onChange = React تتحكم في كل حرف
- ليه؟ عشان نقدر نقرأ القيمة ونعدلها ونمسحها بسهولة
*/
