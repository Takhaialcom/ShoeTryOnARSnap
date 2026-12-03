// =============================================
//  إعدادات Camera Kit — غيّر القيم دي بس
//  (من Camera Kit Portal: https://camera-kit.snapchat.com)
// =============================================
export const CONFIG = {
  // API Token — استخدم Staging أثناء التجربة، و Production بعد ما الـ app تتوافق
  apiToken: "eyJhbGciOiJIUzI1NiIsImtpZCI6IkNhbnZhc1MyU0hNQUNQcm9kIiwidHlwIjoiSldUIn0.eyJhdWQiOiJjYW52YXMtY2FudmFzYXBpIiwiaXNzIjoiY2FudmFzLXMyc3Rva2VuIiwibmJmIjoxNzk2MTM2ODA3LCJzdWIiOiIxOTcwMjliNS00NjI2LTQ4MzAtYjVkZC1hZjgwMjEyNmEwNDZ-U1RBR0lOR34zNDc3ZWRlNy1jMjI2LTQ5NDQtYjQxYy1mZThlZmZjYmNhN2QifQ.dSrGlxqIU6_GQMq9r7bcg0zcLT9goYP7bzhZ7vUeQ1g",

  // Lens Group ID — من صفحة Lens Scheduler / Lens Groups
  // Web Sample Lenses (الأنسب للويب)
  lensGroupId: "1fb6a8ce-cb4a-4d56-ab9f-c89232501a69",
  // بديل لو ماحمّلتش: Mobile Sample Lenses / Demo Group
  // lensGroupId: "8d275aa7-bbff-4e38-82f8-bd6932731e1b",

  // Lens ID — لو سبتها فاضية "" هيتحمل أول Lens في الجروب
  lensId: "1fdc93e5-804b-47ee-9766-53cf53be9863",

  // تجربة الجزمة محتاجة الكاميرا الخلفية: "environment" — الأمامية: "user"
  defaultFacing: "environment",
};
