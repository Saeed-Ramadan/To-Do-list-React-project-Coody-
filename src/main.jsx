// ============================================
// main.jsx - أول ملف بيشتغل
// ============================================

// استيراد المكتبات الأساسية
import React from "react"; // لازم لأي كود React
import ReactDOM from "react-dom/client"; // عشان createRoot
import App from "./App"; // المكون الرئيسي اللي هنعرضه
import "./index.css"; // ملف التنسيقات

// الخطوة 1: الوصول للـ div اللي في index.html
// document = الصفحة كاملة
// getElementById('root') = جيب العنصر اللي id بتاعه "root"
const container = document.getElementById("root");

// الخطوة 2: عمل "جذر" React (مركز التحكم)
// createRoot = خلي React تتحكم في العنصر ده
const root = ReactDOM.createRoot(container);

// الخطوة 3: عرض التطبيق
// render = حط الـ App جوه الـ root
root.render(
  <React.StrictMode>
    {" "}
    {/* بيساعد في اكتشاف الأخطاء */}
    <App />
  </React.StrictMode>,
);

/*
🎯 ليه 3 خطوات؟
- قبل React 18: كنا بنستخدم ReactDOM.render() مباشرة
- React 18+: createRoot بيدي مميزات جديدة زي Concurrent Features
- يعني التطبيق يفضل سريع حتى لو فيه حاجات ثقيلة بتشتغل
*/
