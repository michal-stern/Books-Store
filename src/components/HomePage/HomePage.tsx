import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Button, Row, Col, Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { logout } from "../../store/userSlice";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.scss";

const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user.currentUser);

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div dir="rtl" className="home-page bg-light text-dark min-vh-100">

      <div
        className="hero-section d-flex flex-column justify-content-center align-items-center text-center text-white py-5"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
        }}
      >
        <h1 className="display-4 fw-bold text-shadow text-white">
          ברוך הבא לחנות הספרים
        </h1>
        <p className="lead fw-bold text-shadow text-white">
          הבית של כל קורא
        </p>

      </div>

      <Container className="py-5">
        <Row className="mb-4 text-center">
          <Col>
            <h2>מה תרצה לעשות היום?</h2>
            <p>בחר אחת מהאפשרויות למטה והתחל במסע שלך בעולם הספרים!</p>
          </Col>
        </Row>

        <Row className="g-4 justify-content-center">
          <Col xs={12} md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title>📖 עיין בקטלוג</Card.Title>
                <Card.Text>מצא את הספרים שאתה אוהב, גלה חדשים ורכוש בלחיצה.</Card.Text>
                <Button variant="primary" onClick={() => navigate("/products")}>
                  לעיון במוצרים
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title>👤 פרופיל המשתמש</Card.Title>
                <Card.Text>צפה בהזמנות שלך, פרטיך האישיים והיסטוריית הרכישות.</Card.Text>
                <Button variant="success" onClick={() => navigate("/profile")}>
                  לפרופיל שלי
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {user.isAdmin && (
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column justify-content-between">
                  <Card.Title>🛒 הוסף מוצר חדש</Card.Title>
                  <Card.Text>ניהול מלאי הספרים – הוסף כותרים חדשים לחנות.</Card.Text>
                  <Button variant="warning" onClick={() => navigate("/add-product")}>
                    הוספת מוצר
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default HomePage;
