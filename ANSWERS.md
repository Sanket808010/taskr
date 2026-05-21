 * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Poppins", sans-serif;

  background: linear-gradient(
    135deg,
    #0f172a,
    #1e293b
  );

  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 30px;
  color: white;
}

.container {
  width: 100%;
  max-width: 700px;

  background: rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(12px);

  border: 1px solid rgba(255, 255, 255, 0.1);

  border-radius: 20px;

  padding: 35px;

  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 1px;
}

.tagline {
  margin-top: 10px;
  color: #cbd5e1;
  font-size: 15px;
}

.todo-form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

input {
  width: 100%;
  padding: 14px;

  border: none;
  border-radius: 12px;

  outline: none;

  font-size: 15px;
}

button {
  border: none;
  border-radius: 12px;

  padding: 14px 18px;

  background: #3b82f6;

  color: white;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s;
}

button:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

#searchInput {
  margin-bottom: 20px;
}

ul {
  list-style: none;
}

li {
  background: rgba(255, 255, 255, 0.08);

  padding: 18px;

  border-radius: 14px;

  margin-bottom: 15px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  transition: 0.3s;
}

li:hover {
  transform: translateY(-2px);

  background: rgba(255, 255, 255, 0.12);
}

.task-text {
  font-size: 15px;
}

.actions {
  display: flex;
  gap: 8px;
}

.actions button {
  padding: 10px 14px;
  font-size: 13px;
}

.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.footer {
  margin-top: 35px;

  text-align: center;

  padding-top: 20px;

  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer h3 {
  margin-bottom: 10px;
  font-size: 18px;
}

.footer p {
  color: #cbd5e1;
  line-height: 1.6;
  font-size: 14px;
}
