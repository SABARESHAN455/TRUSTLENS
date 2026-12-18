import type { AppLanguage } from "./appTranslations";

const messages = {
  English: {
    email: "Email", password: "Password", displayName: "Display name", namePlaceholder: "Your name",
    passwordHint: "At least 8 characters with uppercase, lowercase, and number", nameHint: "Spaces, emojis, and special characters are allowed",
    forgot: "Forgot password?", login: "Log in", loggingIn: "Logging in…", create: "Create account", creating: "Creating account…",
    emailExists: "This email is already registered. Please try logging in instead.", invalidName: "Please provide a valid display name that isn't empty.",
    genericLoginError: "Login failed. Please try again.", genericRegisterError: "Registration failed. Please try again.",
    resetSuccess: "Password updated. Log in with your new password.", resetIntro: "Enter your account email and we will send you a code to choose a new password.",
    resetSent: "If an account exists for", resetCodeExpiry: "a code is on its way. It expires in 15 minutes.", code: "Code", newPassword: "New password", confirmPassword: "Repeat new password",
    sendCode: "Send code", sending: "Sending…", savePassword: "Set new password", saving: "Saving…", resendCode: "Send a new code",
    backLogin: "Back to log in", mismatch: "The two passwords do not match.", resetSendError: "Could not send a reset code. Please try again.",
    resetError: "Could not reset the password. Please try again.", passwordCodeRequired: "Enter the code from the email", passwordMinLength: "Use at least 8 characters", passwordRepeatRequired: "Repeat the new password"
  },
  Tamil: {
    email: "மின்னஞ்சல்", password: "கடவுச்சொல்", displayName: "காட்சிப் பெயர்", namePlaceholder: "உங்கள் பெயர்",
    passwordHint: "குறைந்தது 8 எழுத்துகள்; பெரிய எழுத்து, சிறிய எழுத்து மற்றும் எண் இருக்க வேண்டும்", nameHint: "இடைவெளி, எமோஜி மற்றும் சிறப்பு குறியீடுகளைப் பயன்படுத்தலாம்",
    forgot: "கடவுச்சொல் மறந்துவிட்டதா?", login: "உள்நுழை", loggingIn: "உள்நுழைகிறது…", create: "கணக்கை உருவாக்கு", creating: "கணக்கு உருவாக்கப்படுகிறது…",
    emailExists: "இந்த மின்னஞ்சலில் ஏற்கனவே கணக்கு உள்ளது. உள்நுழைய முயற்சிக்கவும்.", invalidName: "காலியாக இல்லாத சரியான பெயரை உள்ளிடவும்.",
    genericLoginError: "உள்நுழைய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", genericRegisterError: "கணக்கை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    resetSuccess: "கடவுச்சொல் மாற்றப்பட்டது. புதிய கடவுச்சொல்லுடன் உள்நுழையவும்.", resetIntro: "உங்கள் கணக்கு மின்னஞ்சலை உள்ளிடவும். புதிய கடவுச்சொல்லை அமைக்க குறியீட்டை அனுப்புகிறோம்.",
    resetSent: "இந்த மின்னஞ்சலில் கணக்கு இருந்தால்", resetCodeExpiry: "குறியீடு அனுப்பப்படும். அது 15 நிமிடங்களில் காலாவதியாகும்.", code: "குறியீடு", newPassword: "புதிய கடவுச்சொல்", confirmPassword: "புதிய கடவுச்சொல்லை மீண்டும் உள்ளிடவும்",
    sendCode: "குறியீட்டை அனுப்பு", sending: "அனுப்பப்படுகிறது…", savePassword: "புதிய கடவுச்சொல்லை அமை", saving: "சேமிக்கப்படுகிறது…", resendCode: "புதிய குறியீட்டை அனுப்பு",
    backLogin: "உள்நுழைவுக்குத் திரும்பு", mismatch: "இரண்டு கடவுச்சொற்களும் பொருந்தவில்லை.", resetSendError: "குறியீட்டை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    resetError: "கடவுச்சொல்லை மாற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", passwordCodeRequired: "மின்னஞ்சலில் வந்த குறியீட்டை உள்ளிடவும்", passwordMinLength: "குறைந்தது 8 எழுத்துகள் இருக்க வேண்டும்", passwordRepeatRequired: "புதிய கடவுச்சொல்லை மீண்டும் உள்ளிடவும்"
  },
  Hindi: {
    email: "ईमेल", password: "पासवर्ड", displayName: "प्रदर्शित नाम", namePlaceholder: "आपका नाम",
    passwordHint: "कम से कम 8 अक्षर; बड़े और छोटे अक्षर तथा एक संख्या शामिल करें", nameHint: "स्पेस, इमोजी और विशेष अक्षर स्वीकार्य हैं",
    forgot: "पासवर्ड भूल गए?", login: "लॉग इन", loggingIn: "लॉग इन हो रहा है…", create: "खाता बनाएँ", creating: "खाता बनाया जा रहा है…",
    emailExists: "इस ईमेल से खाता पहले से मौजूद है। कृपया लॉग इन करें।", invalidName: "कृपया खाली न रहने वाला सही नाम दर्ज करें।",
    genericLoginError: "लॉग इन विफल हुआ। कृपया फिर कोशिश करें।", genericRegisterError: "पंजीकरण विफल हुआ। कृपया फिर कोशिश करें।",
    resetSuccess: "पासवर्ड अपडेट हो गया। नए पासवर्ड से लॉग इन करें।", resetIntro: "अपना खाता ईमेल दर्ज करें। नया पासवर्ड चुनने के लिए हम एक कोड भेजेंगे।",
    resetSent: "यदि इस ईमेल पर खाता मौजूद है", resetCodeExpiry: "तो कोड भेज दिया गया है। यह 15 मिनट में समाप्त होगा।", code: "कोड", newPassword: "नया पासवर्ड", confirmPassword: "नया पासवर्ड दोबारा दर्ज करें",
    sendCode: "कोड भेजें", sending: "भेजा जा रहा है…", savePassword: "नया पासवर्ड सेट करें", saving: "सेव हो रहा है…", resendCode: "नया कोड भेजें",
    backLogin: "लॉग इन पर वापस जाएँ", mismatch: "दोनों पासवर्ड मेल नहीं खाते।", resetSendError: "रीसेट कोड नहीं भेज सके। कृपया फिर कोशिश करें।",
    resetError: "पासवर्ड रीसेट नहीं कर सके। कृपया फिर कोशिश करें।", passwordCodeRequired: "ईमेल में मिला कोड दर्ज करें", passwordMinLength: "कम से कम 8 अक्षर दर्ज करें", passwordRepeatRequired: "नया पासवर्ड दोबारा दर्ज करें"
  }
} as const;

export function getAuthTranslations(language: AppLanguage) {
  return messages[language];
}

