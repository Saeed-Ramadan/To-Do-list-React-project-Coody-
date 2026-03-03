// ============================================
// Header.jsx - بسيط جداً (Presentational Component)
// ============================================

/*
🎯 Component بسيط = بيستقبل بيانات ويعرضها بس
مش بيغير حاجة، زي "ديكور" في التطبيق
*/

// 🔹 Props = الخصائص/البيانات اللي بنبعتها من الأب
// { title, count } = Destructuring (بدل props.title, props.count)
function Header({ title, count }) {
  return (
    <header className="header">
      {/* {title} = عرض المتغير داخل JSX */}
      <h1>{title}</h1>

      {/* {count} = عدد المهام */}
      <p>عدد المهام: {count}</p>
    </header>
  );
}

export default Header;

/*
💡 ليه Destructuring؟
بدل ما نكتب:
  function Header(props) {
    return <h1>{props.title}</h1>
  }

نكتف:
  function Header({ title }) {
    return <h1>{title}</h1>
  }

أنظف وأسرع!
*/
