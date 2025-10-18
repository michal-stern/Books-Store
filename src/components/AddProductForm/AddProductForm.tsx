import React, { useEffect } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { setMessage } from "../../store/messageSlice"; // עדכני לפי המיקום אצלך




const ProductSchema = Yup.object().shape({
  title: Yup.string().required("שדה חובה"),
  price: Yup.number()
    .typeError("יש להזין מספר תקין")
    .positive("המחיר חייב להיות חיובי")
    .required("שדה חובה"),
  image: Yup.string().url("כתובת URL לא חוקית").required("שדה חובה"),
  description: Yup.string().required("שדה חובה"),
  category: Yup.string().required("שדה חובה"),
  stock: Yup.number()
    .typeError("יש להזין מספר תקין")
    .integer("הכמות חייבת להיות מספר שלם")
    .min(0, "הכמות לא יכולה להיות שלילית")
    .required("שדה חובה"),
});

const AddProductForm = ({ onAdd }: { onAdd?: () => void }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    console.log("📦 AddProductForm loaded lazily");
  }, []);

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow" style={{ maxWidth: "450px", margin: "0 auto" }}>
        <h3 className="mb-3 text-center">הוסף מוצר חדש</h3>

        <Formik
          initialValues={{
            title: "",
            price: "",
            image: "",
            description: "",
            category: "",
            stock: "",
          }}
          validationSchema={ProductSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            setSubmitting(true);
            try {
              const existing = await axios.get("http://localhost:3001/products", {
                params: { title: values.title },
              });

              if (existing.data.length > 0) {
                dispatch(setMessage({ type: "error", text: "מוצר עם שם זה כבר קיים במערכת" }));
                setSubmitting(false);
                return;
              }

              const allProductsRes = await axios.get("http://localhost:3001/products");
              const products = allProductsRes.data;

              const lastNumericId = products.length > 0
                ? Math.max(
                    ...products.map((p: any) => {
                      const num = parseInt(p.id, 10);
                      return isNaN(num) ? 0 : num;
                    })
                  )
                : 0;

              const newId = String(lastNumericId + 1);

              const newProduct = {
                id: newId,
                title: values.title,
                price: parseFloat(values.price),
                image: values.image,
                description: values.description,
                category: values.category,
                stock: parseInt(values.stock, 10),
              };

              const postRes = await axios.post("http://localhost:3001/products", newProduct);

              if (postRes.status === 201) {
                dispatch(setMessage({ type: "success", text: "✔️ המוצר נוסף בהצלחה!" }));
                resetForm();
                if (onAdd) onAdd();
              } else {
                dispatch(setMessage({ type: "error", text: "אירעה שגיאה בהוספת המוצר" }));
              }
            } catch {
              dispatch(setMessage({ type: "error", text: "שגיאה בשרת, נסה שוב מאוחר יותר" }));
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label htmlFor="title" className="form-label">שם מוצר</label>
                <Field id="title" name="title" type="text" className="form-control" />
                <ErrorMessage name="title" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="price" className="form-label">מחיר</label>
                <Field id="price" name="price" type="number" step="0.01" className="form-control" />
                <ErrorMessage name="price" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="image" className="form-label">כתובת תמונה</label>
                <Field id="image" name="image" type="text" className="form-control" />
                <ErrorMessage name="image" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">תיאור</label>
                <Field id="description" name="description" as="textarea" className="form-control" />
                <ErrorMessage name="description" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="category" className="form-label">קטגוריה</label>
                <Field id="category" name="category" type="text" className="form-control" />
                <ErrorMessage name="category" component="div" className="text-danger mt-1" />
              </div>

              <div className="mb-3">
                <label htmlFor="stock" className="form-label">כמות במלאי</label>
                <Field id="stock" name="stock" type="number" className="form-control" />
                <ErrorMessage name="stock" component="div" className="text-danger mt-1" />
              </div>

              <button type="submit" className="btn btn-success w-100" disabled={isSubmitting}>
                {isSubmitting ? "טוען..." : "הוסף מוצר"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddProductForm;
