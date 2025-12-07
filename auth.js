exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const password = body.password;

    // كلمة السر مخزنة في متغير بيئة آمن
    const expected = process.env.NETLIFY_ADMIN_PASS;

    if (!expected) {
      return { statusCode: 500, body: JSON.stringify({ success: false, message: "إعداد السيرفر غير مكتمل" }) };
    }

    if (password === expected) {
      return { statusCode: 200, body: JSON.stringify({ success: true }) };
    } else {
      return { statusCode: 401, body: JSON.stringify({ success: false, message: "كلمة السر خاطئة" }) };
    }
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ success: false, message: "طلب غير صالح" }) };
  }
};