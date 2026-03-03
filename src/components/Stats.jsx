// ============================================
// Stats.jsx - حسابات بسيطة + Ternary Operator
// ============================================

function Stats({ tasks }) {
  // 🔢 حساب الإحصائيات (Expressions عادية)
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  // حساب النسبة المئوية (مع حالة القسمة على صفر)
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="stats">
      <h3> الإحصائيات</h3>

      {/* عرض الأرقام */}
      <div className="stats-grid">
        <span>الكل: {total}</span>
        <span>مكتمل: {completed}</span>
        <span>معلق: {pending}</span>
      </div>

      {/* شريط التقدم */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p>{percentage}% مكتمل</p>

      {/*  Ternary Operator + Logical && */}

      {/* الطريقة 1: Ternary الكامل */}
      {percentage === 100 ? (
        <p className="success">🎉 مبروك! أنهيت كل المهام!</p>
      ) : (
        <p className="keep-going">💪 كمل، انت قادر!</p>
      )}

      {/* الطريقة 2: Logical && (للعرض بس، من غير else) */}
      {pending > 5 && <p className="warning">⚠️ عندك مهام كتير معلقة!</p>}
    </div>
  );
}

export default Stats;

/*
 الفرق بين Ternary و Logical &&:

Ternary: شرط ? صح : غلط
  → لما تحتاج تعرض حاجة في الحالتين

Logical &&: شرط && محتوى
  → لما تحتاج تعرض حاجة لو الشرط بس صح
*/
