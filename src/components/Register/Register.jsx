import React, { useState } from "react";
import styles from "./Register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { t } from "i18next";
import { useTranslation } from "react-i18next";
import { useFormik } from "formik";
import axios from "axios";
import frame from "./../../assets/Frame 1000004228.png";

export default function Register() {
  const [useMessage, setuseMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const egyptGovernoratesWithCities = {
    القاهرة: [
      "القاهرة الجديدة",
      "مدينة نصر",
      "مصر الجديدة",
      "وسط البلد",
      "شبرا الخيمة",
      "روض الفرج",
      "الساحل",
      "الموسكي",
      "بولاق",
      "عابدين",
      "الأزبكية",
      "باب الشعرية",
      "الجمالية",
      "الدرب الأحمر",
      "السيدة زينب",
      "مصر القديمة",
      "البساتين",
      "دار السلام",
      "المعادي",
      "طرة",
      "المعصرة",
      "حلوان",
      "15 مايو",
      "التبين",
    ],
    الجيزة: [
      "الجيزة",
      "الدقي",
      "المهندسين",
      "الزمالك",
      "العجوزة",
      "بولاق الدكرور",
      "الوراق",
      "إمبابة",
      "كيت كات",
      "الطالبية",
      "أوسيم",
      "البدرشين",
      "الحوامدية",
      "منشأة القناطر",
      "أطفيح",
      "الصف",
      "6 أكتوبر",
      "الشيخ زايد",
      "أبو رواش",
      "كرداسة",
    ],
    الإسكندرية: [
      "المنتزة",
      "شرق الإسكندرية",
      "وسط الإسكندرية",
      "غرب الإسكندرية",
      "الجمرك",
      "اللبان",
      "الدخيلة",
      "العجمي",
      "النخيل",
      "الهانوفيل",
      "أبو قير",
      "المعمورة",
      "المندرة",
      "كفر عبده",
      "سيدي بشر",
      "سموحة",
      "فلمنج",
      "الشاطبي",
      "باكوس",
      "رأس التين",
    ],
    الدقهلية: [
      "المنصورة",
      "طلخا",
      "ميت غمر",
      "دكرنس",
      "أجا",
      "منية النصر",
      "السنبلاوين",
      "الكردي",
      "بني عبيد",
      "المنزلة",
      "تمي الأمديد",
      "الجمالية",
      "شربين",
      "المطرية",
      "بلقاس",
      "جمصة",
      "محلة دمنة",
      "نبروه",
    ],
    الشرقية: [
      "الزقازيق",
      "العاشر من رمضان",
      "منيا القمح",
      "بلبيس",
      "مشتول السوق",
      "القنايات",
      "أبو حماد",
      "القرين",
      "كفر صقر",
      "أولاد صقر",
      "الحسينية",
      "فاقوس",
      "الصالحية",
      "ديرب نجم",
      "أبو كبير",
      "هيهيا",
    ],
    القليوبية: [
      "بنها",
      "شبرا الخيمة",
      "القناطر الخيرية",
      "كفر شكر",
      "قليوب",
      "طوخ",
      "قها",
      "العبور",
      "الخصوص",
      "شبين القناطر",
      "الخانكة",
    ],
    "كفر الشيخ": [
      "كفر الشيخ",
      "دسوق",
      "فوة",
      "قلين",
      "سيدي سالم",
      "البرلس",
      "الحامول",
      "بيلا",
      "الرياض",
      "مطوبس",
    ],
    الغربية: [
      "طنطا",
      "المحلة الكبرى",
      "كفر الزيات",
      "زفتى",
      "السنطة",
      "قطور",
      "بسيون",
      "سمنود",
    ],
    المنوفية: [
      "شبين الكوم",
      "منوف",
      "سرس الليان",
      "أشمون",
      "الباجور",
      "قويسنا",
      "بركة السبع",
      "تلا",
      "الشهداء",
    ],
    البحيرة: [
      "دمنهور",
      "كفر الدوار",
      "رشيد",
      "إدكو",
      "الدلنجات",
      "المحمودية",
      "أبو المطامير",
      "أبو حمص",
      "الرحمانية",
      "إيتاي البارود",
      "حوش عيسى",
      "شبراخيت",
      "كوم حمادة",
      "بدر",
      "وادي النطرون",
    ],
    الإسماعيلية: [
      "الإسماعيلية",
      "فايد",
      "القنطرة شرق",
      "القنطرة غرب",
      "التل الكبير",
      "أبو صوير",
      "القصاصين",
      "نفيشة",
    ],
    "بور سعيد": [
      "بور سعيد",
      "بور فؤاد",
      "العرب",
      "حي الشرق",
      "حي الضواحي",
      "حي الزهور",
      "حي المناخ",
    ],
    السويس: ["السويس", "الأربعين", "عتاقة", "فيصل", "الجناين"],
    المنيا: [
      "المنيا",
      "أبو قرقاص",
      "ملوي",
      "دير مواس",
      "بني مزار",
      "مطاي",
      "سمالوط",
      "العدوة",
      "مغاغة",
    ],
    "بني سويف": [
      "بني سويف",
      "الواسطى",
      "ناصر",
      "إهناسيا",
      "ببا",
      "الفشن",
      "سمسطا",
    ],
    الفيوم: ["الفيوم", "طامية", "سنورس", "إطسا", "إبشواي", "يوسف الصديق"],
    أسيوط: [
      "أسيوط",
      "ديروط",
      "القوصية",
      "منفلوط",
      "أبنوب",
      "الفتح",
      "ساحل سليم",
      "البداري",
      "صدفا",
      "الغنايم",
      "أبو تيج",
    ],
    سوهاج: [
      "سوهاج",
      "أخميم",
      "البلينا",
      "المراغة",
      "المنشأة",
      "دار السلام",
      "جرجا",
      "العسيرات",
      "ساقلتة",
      "طما",
      "طهطا",
    ],
    قنا: [
      "قنا",
      "قوص",
      "دشنا",
      "الوقف",
      "نجع حمادي",
      "فرشوط",
      "قفط",
      "أبو تشت",
    ],
    الأقصر: [
      "الأقصر",
      "إسنا",
      "أرمنت",
      "الطود",
      "الزينية",
      "البياضية",
      "القرنة",
    ],
    أسوان: [
      "أسوان",
      "دراو",
      "كوم أمبو",
      "نصر النوبة",
      "كلابشة",
      "السباعية",
      "أبو سمبل",
    ],
    "البحر الأحمر": [
      "الغردقة",
      "سفاجا",
      "القصير",
      "مرسى علم",
      "الشلاتين",
      "حلايب",
      "رأس غارب",
    ],
    "الوادي الجديد": ["الخارجة", "الداخلة", "الفرافرة", "باريس", "بلاط"],
    مطروح: [
      "مرسى مطروح",
      "الحمام",
      "العلمين",
      "الضبعة",
      "النجيلة",
      "براني",
      "سيدي براني",
      "السلوم",
    ],
    "شمال سيناء": ["العريش", "الشيخ زويد", "رفح", "بئر العبد", "الحسنة", "نخل"],
    "جنوب سيناء": [
      "الطور",
      "شرم الشيخ",
      "دهب",
      "نويبع",
      "كاترين",
      "أبو رديس",
      "أبو زنيمة",
      "رأس سدر",
    ],
    دمياط: ["دمياط", "رأس البر", "فارسكور", "الزرقا", "كفر سعد"],
  };

  const { t } = useTranslation();

  function validate(values) {
    const errors = {};
    if (!values.email) {
      errors.email = "Email Required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
    ) {
      errors.email = "Invalid email address";
    }
    if (!values.firstName) {
      errors.firstName = "First Name Required";
    } else if (values.firstName.length < 3) {
      errors.firstName = "First Name must be at least 3 characters";
    }

    if (!values.lastName) {
      errors.lastName = "Last Name Required";
    } else if (values.lastName.length < 3) {
      errors.lastName = "Last Name must be at least 3 characters";
    }
    if (!values.password) {
      errors.password = "Password Required";
    } else if (!/^[A-Z][a-z0-9]{3,8}$/i.test(values.password)) {
      errors.password = "Invalid password";
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = "Confirm Password Required";
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = "password not match";
    }

    if (!values.phoneNumber) {
      errors.phoneNumber = "phone Number Required";
    } else if (!/^(002)?01[0125][0-9]{8}$/i.test(values.phoneNumber)) {
      errors.phoneNumber = "Invalid phone Number";
    }

    return errors;
  }

  const formik = useFormik({
    initialValues: {
      email: "",
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
      phoneNumber: "",
      address1: "",
      address2: "",
      address3: "",
    },
    validate,
    onSubmit: (values) => {
      registerForm(values);
    },
  });

  async function registerForm(values) {
    setIsLoading(true);
    return await axios
      .post("/api/Auth/register", values)
      .then((res) => {
        console.log(res.data.message);
        setuseMessage(res.data.message);
        setIsLoading(false);
        navigate("/confirmEmail", {
          state: {
            email: values.email,
          },
        });
      })
      .catch((err) => {
        console.log(err.response.data.message);
        setErrorMessage(err.response.data.message);
        setIsLoading(false);
      });
  }

  // State للنموذج

  return (
    <>
      <div className="min-vh-100">
        <div className="row g-0 min-vh-100">
          {/* Left Side - Register Form */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light">
            <div
              className="w-100"
              style={{ maxWidth: "450px", padding: "2rem" }}
            >
              <div className="text-center mb-4">
                <h2 className="fw-bold mb-2">{t("register")}</h2>

                <p className="text-muted">{t("registerSubtitle")}</p>
                {useMessage ? (
                  <div className="alert alert-success" role="alert">
                    {useMessage}
                  </div>
                ) : null}
                {errorMessage ? (
                  <div className="alert alert-danger" role="alert">
                    {errorMessage}
                  </div>
                ) : null}
              </div>

              <div>
                {/* Email Input */}
                <form onSubmit={formik.handleSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="email"
                      className="form-label text-muted small"
                    >
                      {t("emailll")}
                    </label>
                    <input
                      type="email"
                      className="form-control border-0 border-bottom border-2"
                      id="email"
                      name="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      style={{
                        backgroundColor: "transparent",
                        borderRadius: "0",
                        boxShadow: "none",
                        paddingBottom: "8px",
                      }}
                    />
                    {formik.touched.email && formik.errors.email ? (
                      <div className="alert alert-danger" role="alert">
                        {formik.errors.email}
                      </div>
                    ) : null}
                  </div>

                  {/* Name Row */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label
                        htmlFor="firstName"
                        className="form-label text-muted small"
                      >
                        {t("firstName")}
                      </label>
                      <input
                        type="text"
                        className="form-control border-0 border-bottom border-2"
                        id="firstName"
                        name="firstName"
                        value={formik.values.firstName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        style={{
                          backgroundColor: "transparent",
                          borderRadius: "0",
                          boxShadow: "none",
                          paddingBottom: "8px",
                        }}
                      />
                      {formik.touched.firstName && formik.errors.firstName ? (
                        <div className="alert alert-danger" role="alert">
                          {formik.errors.firstName}
                        </div>
                      ) : null}
                    </div>
                    <div className="col-md-6">
                      <label
                        htmlFor="lastName"
                        className="form-label text-muted small"
                      >
                        {t("lastName")}
                      </label>
                      <input
                        type="text"
                        className="form-control border-0 border-bottom border-2"
                        id="lastName"
                        name="lastName"
                        value={formik.values.lastName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        style={{
                          backgroundColor: "transparent",
                          borderRadius: "0",
                          boxShadow: "none",
                          paddingBottom: "8px",
                        }}
                      />
                      {formik.touched.lastName && formik.errors.lastName ? (
                        <div className="alert alert-danger" role="alert">
                          {formik.errors.lastName}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Password Row */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label
                        htmlFor="password"
                        className="form-label text-muted small"
                      >
                        {t("password")}
                      </label>
                      <div className="position-relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="form-control border-0 border-bottom border-2"
                          id="password"
                          name="password"
                          value={formik.values.password}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          style={{
                            backgroundColor: "transparent",
                            borderRadius: "0",
                            boxShadow: "none",
                            paddingBottom: "8px",
                          }}
                        />
                        {formik.touched.password && formik.errors.password ? (
                          <div className="alert alert-danger" role="alert">
                            {formik.errors.password}
                          </div>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted p-0"
                          style={{ border: "none", background: "none" }}
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? "👁️" : "👁️‍🗨️"}
                        </button>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label
                        htmlFor="confirmPassword"
                        className="form-label text-muted small"
                      >
                        {t("confirmPassword")}
                      </label>
                      <div className="position-relative">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          className="form-control border-0 border-bottom border-2"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={formik.values.confirmPassword}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          style={{
                            backgroundColor: "transparent",
                            borderRadius: "0",
                            boxShadow: "none",
                            paddingBottom: "8px",
                          }}
                        />
                        {formik.touched.confirmPassword &&
                        formik.errors.confirmPassword ? (
                          <div className="alert alert-danger" role="alert">
                            {formik.errors.confirmPassword}
                          </div>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted p-0"
                          style={{ border: "none", background: "none" }}
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                        >
                          {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="mb-3">
                    <label
                      htmlFor="phoneNumber"
                      className="form-label text-muted small"
                    >
                      {t("phoneNumberrr")}
                    </label>
                    <input
                      type="tel"
                      className="form-control border-0 border-bottom border-2"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formik.values.phoneNumber}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      style={{
                        backgroundColor: "transparent",
                        borderRadius: "0",
                        boxShadow: "none",
                        paddingBottom: "8px",
                      }}
                    />
                    {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
                      <div className="alert alert-danger" role="alert">
                        {formik.errors.phoneNumber}
                      </div>
                    ) : null}
                  </div>

                  {/* Address Fields */}
                  <div className="mb-3">
                    <label
                      htmlFor="address1"
                      className="form-label text-muted small"
                    >
                      {t("address1")}
                    </label>
                    <input
                      type="text"
                      className="form-control border-0 border-bottom border-2"
                      id="address1"
                      name="address1"
                      value={formik.values.address1}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      style={{
                        backgroundColor: "transparent",
                        borderRadius: "0",
                        boxShadow: "none",
                        paddingBottom: "8px",
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="address2"
                      className="form-label text-muted small"
                    >
                      {t("address2")}
                    </label>
                    <input
                      type="text"
                      className="form-control border-0 border-bottom border-2"
                      id="address2"
                      name="address2"
                      value={formik.values.address2}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      style={{
                        backgroundColor: "transparent",
                        borderRadius: "0",
                        boxShadow: "none",
                        paddingBottom: "8px",
                      }}
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="address3"
                      className="form-label text-muted small"
                    >
                      {t("address3")}
                    </label>
                    <input
                      type="text"
                      className="form-control border-0 border-bottom border-2"
                      id="address3"
                      name="address3"
                      value={formik.values.address3}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      style={{
                        backgroundColor: "transparent",
                        borderRadius: "0",
                        boxShadow: "none",
                        paddingBottom: "8px",
                      }}
                    />
                  </div>
                </form>

                {/* Register Button */}
                {isLoading ? (
                  <button
                    type="submit"
                    onClick={formik.handleSubmit}
                    className="btn btn-dark btn-lg w-100 mb-4"
                    style={{ borderRadius: "25px" }}
                  >
                    <i className="fa fa-spinner fa-spin"></i>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!formik.isValid && formik.dirty}
                    onClick={formik.handleSubmit}
                    className="btn btn-dark btn-lg w-100 mb-4"
                    style={{ borderRadius: "25px" }}
                  >
                    {t("registerButton")}
                  </button>
                )}

                {/* Login Link */}
                <div className="orand colorGray  d-flex justify-content-center align-items-center">
                  <p>{t("orText")}</p>
                </div>
                <div className="text-center">
                  <span className="text-muted">{t("alreadyHaveAccount")} </span>
                  <Link to="login">
                    <button className="btn btn-link text-dark text-decoration-none fw-bold p-0">
                      {t("login")}
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Brand/Logo */}
          <div className="col-lg-6  d-flex align-items-center justify-content-center">
            <img src={frame} alt="" />

            {/* Decorative circles */}
          </div>
        </div>

        {/* Responsive Styles */}
        <style jsx>{`
          @media (max-width: 991.98px) {
            .col-lg-6:first-child {
              min-height: 70vh !important;
              order: 2;
            }
            .col-lg-6:last-child {
              min-height: 30vh !important;
              order: 1;
            }
          }

          @media (max-width: 767.98px) {
            .row.mb-3 .col-md-6 {
              margin-bottom: 1rem;
            }
            .col-lg-6:last-child > div > div:first-child > div {
              width: 80px !important;
              height: 80px !important;
            }
            .col-lg-6:last-child > div > div:first-child > div span {
              font-size: 2.5rem !important;
            }
            .col-lg-6:last-child .text-start h5 {
              font-size: 1rem !important;
            }
          }

          @media (max-width: 575.98px) {
            .col-lg-6:last-child {
              min-height: 25vh !important;
            }
          }

          .form-control:focus {
            border-color: #007bff !important;
            box-shadow: none !important;
          }

          .position-relative .btn-link:focus {
            box-shadow: none !important;
          }
        `}</style>
      </div>
    </>
  );
}
