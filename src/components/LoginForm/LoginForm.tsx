import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../store/userSlice";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("כתובת אימייל לא חוקית")
    .required("שדה חובה"),
  password: Yup.string()
    .required("שדה חובה"),
});

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="mb-4 text-center">התחברות</h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={async (values, { setSubmitting, setFieldError }) => {
            try {
              setSubmitting(true);
              const response = await axios.get("http://localhost:3001/users", {
                params: { email: values.email, password: values.password },
              });

              if (response.data.length > 0) {
                const user = response.data[0];
                dispatch(login(user));
                navigate("/home");
              } else {
                setFieldError("password", "אימייל או סיסמה לא נכונים");
              }
            } catch (error) {
              setFieldError("email", "אירעה שגיאה בשרת, נסה שוב מאוחר יותר");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">אימייל</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  autoComplete="username"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-danger mt-1"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">סיסמה</label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  className="form-control"
                  autoComplete="current-password"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-danger mt-1"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "טוען..." : "התחבר"}
              </button>
            </Form>
          )}
        </Formik>

        <p className="mt-3 text-center">
          אין לך משתמש? <Link to="/register">הרשם כאן</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
