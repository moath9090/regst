// src/components/RegistrationForm.tsx
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

// ===== TypeScript Types =====
export interface FormData {
  fullName: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  guideCode: string;
}

export interface FormErrors {
  fullName?: string;
  birthDate?: string;
  country?: string;
  address?: string;
  phone?: string;
  email?: string;
  guideCode?: string;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';

// ===== الدالة لإرسال الايميل =====
const sendRegistrationEmail = async (data: FormData): Promise<boolean> => {
  try {
    const templateParams = {
      full_name: data.fullName,
      birth_day: data.birthDay,
      birth_month: data.birthMonth,
      birth_year: data.birthYear,
      country: data.country,
      address: data.address,
      phone: data.phone,
      email: data.email,
      guide_code: data.guideCode,
    };

    const result = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    console.log('EmailJS response:', result);
    return true;
  } catch (error) {
    console.error('EmailJS error:', error);
    return false;
  }
};

// ===== الفورم =====
const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    birthDay: '',
    birthMonth: '',
    birthYear: '',
    country: '',
    address: '',
    phone: '',
    email: '',
    guideCode: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  // ===== التحقق من صحة البيانات =====
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'الاسم الكامل مطلوب';
    if (!formData.birthDay) newErrors.birthDate = 'اليوم مطلوب';
    if (!formData.birthMonth) newErrors.birthDate = 'الشهر مطلوب';
    if (!formData.birthYear) newErrors.birthDate = 'السنة مطلوبة';
    if (!formData.country.trim()) newErrors.country = 'البلد مطلوب';
    if (!formData.address.trim()) newErrors.address = 'العنوان الكامل مطلوب';
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^\+?\d+$/.test(formData.phone)) {
      newErrors.phone = 'يرجى إدخال أرقام فقط';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صالح';
    }
    if (!formData.guideCode.trim()) newErrors.guideCode = 'كود الدليل مطلوب';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ===== تحديث الحقول =====
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    setErrors(prev => {
      const next = { ...prev };
      if (name in next) delete next[name];
      if (['birthDay','birthMonth','birthYear'].includes(name)) delete next.birthDate;
      return next;
    });
  };

  // ===== عند الإرسال =====
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    try {
      const success = await sendRegistrationEmail(formData);
      if (success) {
        setStatus('success');
        setFormData({
          fullName: '',
          birthDay: '',
          birthMonth: '',
          birthYear: '',
          country: '',
          address: '',
          phone: '',
          email: '',
          guideCode: '',
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };
  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12 border border-gray-100">
      {status === 'success' && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-center">
          <p className="font-bold text-lg">تم استلام بياناتك بنجاح، سيتم التواصل معك قريبًا ✅</p>
          <button 
            onClick={() => setStatus('idle')}
            className="mt-2 text-sm underline hover:text-green-800"
          >
            إرسال طلب آخر
          </button>
        </div>
      )}

      {status === 'error' && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center">
          <p className="font-bold">عذراً، حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="fullName">الاسم الكامل</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 transition-all`}
            placeholder="أدخل اسمك الثلاثي"
          />
          {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
        </div>

        {/* Birth Date */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">تاريخ التولد</label>
          <div className="grid grid-cols-3 gap-4" dir="ltr">
            <input
              type="number"
              name="birthYear"
              value={formData.birthYear}
              onChange={handleChange}
              placeholder="السنة (YYYY)"
              className={`px-3 py-3 rounded-lg border ${errors.birthDate ? 'border-red-500' : 'border-gray-300'} text-center`}
            />
            <input
              type="number"
              name="birthMonth"
              value={formData.birthMonth}
              onChange={handleChange}
              placeholder="الشهر (MM)"
              className={`px-3 py-3 rounded-lg border ${errors.birthDate ? 'border-red-500' : 'border-gray-300'} text-center`}
            />
            <input
              type="number"
              name="birthDay"
              value={formData.birthDay}
              onChange={handleChange}
              placeholder="اليوم (DD)"
              className={`px-3 py-3 rounded-lg border ${errors.birthDate ? 'border-red-500' : 'border-gray-300'} text-center`}
            />
          </div>
          {errors.birthDate && <p className="text-red-500 text-sm mt-1">{errors.birthDate}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Country */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2" htmlFor="country">البلد</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border ${errors.country ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="مثال: السعودية"
            />
            {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2" htmlFor="phone">رقم الهاتف</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              dir="ltr"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-gray-300'} text-right`}
              placeholder="+966 50 000 0000"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">البريد الإلكتروني الشخصي</label>
          <input
            type="email"
            id="email"
            name="email"
            dir="ltr"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} text-right`}
            placeholder="example@mail.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Address */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="address">العنوان الكامل</label>
          <textarea
            id="address"
            name="address"
            rows={3}
            value={formData.address}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="المدينة، الحي، الشارع..."
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
        </div>

        {/* Guide Code - now full width as the membership field is removed */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="guideCode">كود الدليل</label>
          <input
            type="text"
            id="guideCode"
            name="guideCode"
            value={formData.guideCode}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border ${errors.guideCode ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="كود الدليل الخاص بك"
          />
          {errors.guideCode && <p className="text-red-500 text-sm mt-1">{errors.guideCode}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-95 ${
            status === 'loading' ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'
          }`}
        >
          {status === 'loading' ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              جاري الإرسال...
            </>
          ) : (
            <>
              🚀 تسجيل الانضمام للفريق
            </>
          )}
        </button>

        <p className="text-center text-sm text-gray-500 pt-4 flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          بياناتك محفوظة بسرية تامة ولن يتم مشاركتها مع أي جهة أخرى
        </p>
      </form>
    </div>
  );
};

export default RegistrationForm;
