import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required("שדה חובה"),
  email: Yup.string()
    .email("כתובת אימייל לא חוקית")
    .required("שדה חובה"),
  password: Yup.string()
    .required("שדה חובה")
    .matches(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/,
      "הסיסמה חייבת להכיל לפחות 6 תווים, אות גדולה, מספר וסימן"
    ),
  passwordConfirm: Yup.string()
    .oneOf([Yup.ref("password")], "הסיסמאות לא תואמות")
    .required("שדה חובה"),
});

const RegisterForm = () => {
  const navigate = useNavigate();

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ maxWidth: "450px", width: "100%" }}>
        <h2 className="mb-4 text-center">הרשמה</h2>

        <Formik
          initialValues={{ name: "", email: "", password: "", passwordConfirm: "" }}
          validationSchema={RegisterSchema}
          onSubmit={async (values, { setSubmitting, setStatus, resetForm }) => {
            setStatus(null);
            try {
              setSubmitting(true);

              const existing = await axios.get("http://localhost:3001/users", {
                params: { email: values.email },
              });

              if (existing.data.length > 0) {
                setStatus({ error: "אימייל זה כבר קיים במערכת" });
                setSubmitting(false);
                return;
              }

              const allUsersRes = await axios.get("http://localhost:3001/users");
              const users = allUsersRes.data;

              const lastNumericId = users.length > 0
                ? Math.max(...users.map((u: any) => {
                  const numId = parseInt(u.id, 10);
                  return isNaN(numId) ? 0 : numId;
                }))
                : 0;

              const newUser = {
                id: String(lastNumericId + 1),
                name: values.name,
                email: values.email,
                password: values.password,
                isAdmin: false,
              };

              const postRes = await axios.post("http://localhost:3001/users", newUser);

              if (postRes.status === 201) {
                setStatus({ success: "הרשמה הצליחה! עכשיו תוכל להתחבר." });
                resetForm();
              } else {
                setStatus({ error: "אירעה שגיאה בהרשמה" });
              }
            } catch {
              setStatus({ error: "אירעה שגיאה בשרת, נסה שוב מאוחר יותר" });
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, status }) => (
            <Form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">שם מלא</label>
                <Field
                  id="name"
                  name="name"
                  type="text"
                  className="form-control"
                  autoComplete="name"
                />
                <ErrorMessage name="name" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">אימייל</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  autoComplete="email"
                />
                <ErrorMessage name="email" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">סיסמה</label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  className="form-control"
                  autoComplete="new-password"
                />
                <ErrorMessage name="password" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="passwordConfirm" className="form-label">אימות סיסמה</label>
                <Field
                  id="passwordConfirm"
                  name="passwordConfirm"
                  type="password"
                  className="form-control"
                  autoComplete="new-password"
                />
                <ErrorMessage name="passwordConfirm" component="div" className="text-danger mt-1" />
              </div>

              {status && status.error && (
                <div className="alert alert-danger text-center">{status.error}</div>
              )}
              {status && status.success && (
                <div className="alert alert-success text-center">{status.success}</div>
              )}

              <button type="submit" className="btn btn-success w-100" disabled={isSubmitting}>
                {isSubmitting ? "טוען..." : "הרשם"}
              </button>
            </Form>
          )}
        </Formik>

        <p className="mt-3 text-center">
          יש לך כבר משתמש? <Link to="/">התחבר כאן</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
