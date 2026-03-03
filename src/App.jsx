// ============================================
// App.jsx - المكون الأب (اللي بيحتوي كل حاجة)
// ============================================

import { useState } from "react"; // Hook عشان نحفظ البيانات
import Header from "./components/Header";
import Stats from "./components/Stats";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

/*
 useState شرح مبسط:
- useState = ذاكرة المكون (Component Memory)
- لما البيانات تتغير، React تعيد رسم الصفحة تلقائياً
- بنكتب: const [القيمة, دالة التحديث] = useState(القيمة الابتدائية)
*/

function App() {
  //  حالة المهام (البيانات الرئيسية)
  // tasks = المتغير اللي بنقرأ منه
  // setTasks = الدالة اللي بنغير بيها (ممنوع نغير tasks مباشرة!)
  const [tasks, setTasks] = useState([
    { id: 1, name: "تعلم React", completed: false, priority: "high" },
    { id: 2, name: "مراجعة ES6", completed: true, priority: "normal" },
  ]);

  //  دالة إضافة مهمة جديدة
  const addTask = (newTask) => {
    // [...tasks] = انسخ القديم (Spread Operator)
    // , newTask = ضيف الجديد في الآخر
    setTasks([...tasks, newTask]);
  };

  //  دالة تبديل حالة المهمة (مكتملة/غير مكتملة)
  const toggleTask = (taskId) => {
    // .map = دور على كل عنصر
    setTasks(
      tasks.map((task) => {
        // لو الـ id matches، عكس الـ completed
        if (task.id === taskId) {
          return { ...task, completed: !task.completed };
          // ...task = خذ كل خصائص المهمة القديمة
          // completed: !task.completed = غير بس الـ completed
        }
        return task; // لو مش هي دي، سيبها زي ما هي
      }),
    );
  };

  //  دالة حذف مهمة
  const deleteTask = (taskId) => {
    // .filter = احتفظ بالعناصر اللي الشرط فيها true
    // يعني: احتفظ بالمهام اللي id بتاعها مش بيساوي taskId
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  //  الـ JSX اللي هيتعرض
  return (
    <div className="container">
      {/* بعتنا props (خصائص) لكل مكون */}
      <Header title="📝 مدير المهام" count={tasks.length} />

      <Stats tasks={tasks} />

      {/* بعتنا دالة عشان الـ Form يقدر يضيف */}
      <AddTaskForm onAdd={addTask} />

      {/* بعتنا المهام والدوال عشان التحكم */}
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;
