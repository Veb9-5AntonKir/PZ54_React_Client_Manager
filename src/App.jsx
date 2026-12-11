import { useState } from "react";
import ClientCard from "./components/ClientCard.jsx";

const initialClients = [
  {
    id: "1",
    name: "Анна Петрова",
    email: "anna@example.com",
    active: true,
  },
  {
    id: "2",
    name: "Иван Сидоров",
    email: "ivan@example.com",
    active: false,
  },
  {
    id: "3",
    name: "Мария Смирнова",
    email: "maria@example.com",
    active: true,
  },
];

export default function App() {
  const [clients, setClients] = useState(initialClients);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  // Состояние для дополнительного задания (чекбокс)
  const [onlyActive, setOnlyActive] = useState(false);

  // TODO 1: проверка полей и добавление нового клиента
  const handleAdd = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      return;
    }

    const newClient = {
      id: Date.now().toString(),
      name: trimmedName,
      email: trimmedEmail,
      active: true,
    };

    setClients((prev) => [newClient, ...prev]);
    setName("");
    setEmail("");
  };

  // TODO 2: удаление клиента по id через filter
  const handleRemove = (id) => {
    setClients((prev) => prev.filter((client) => client.id !== id));
  };

  // TODO 3: изменение статуса через map и новый объект
  const toggleStatus = (id) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === id ? { ...client, active: !client.active } : client
      )
    );
  };

  // TODO 4: поиск по имени через filter и includes + доп. задание
  const visibleClients = clients.filter((client) => {
    const matchesName = client.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchesStatus = onlyActive ? client.active : true;

    return matchesName && matchesStatus;
  });

  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Client Manager</h1>
      <p className="lead">
        Добавляйте клиентов, ищите по имени и управляйте статусом.
      </p>

      <section className="panel">
        <h2>Новый клиент</h2>
        <form className="form-grid" onSubmit={handleAdd}>
          <div className="field">
            <label htmlFor="clientName">Имя</label>
            <input
              id="clientName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Фамилия Имя"
            />
          </div>
          <div className="field">
            <label htmlFor="clientEmail">Email</label>
            <input
              id="clientEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@example.com"
            />
          </div>
          <button type="submit">Добавить</button>
        </form>

        <div className="toolbar" style={{ marginTop: 26 }}>
          <div className="field" style={{ flex: 1, minWidth: 220 }}>
            <label htmlFor="search">Поиск по имени</label>
            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Начните вводить имя"
            />
          </div>

          {/* Дополнительное задание: чекбокс «Только активные» */}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={onlyActive}
              onChange={(e) => setOnlyActive(e.target.checked)}
            />
            Только активные
          </label>

          <span className="pill">Всего клиентов: {clients.length}</span>
        </div>

        <div aria-live="polite">
          {visibleClients.length === 0 ? (
            <p className="muted">Ничего не найдено</p>
          ) : (
            visibleClients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                onRemove={handleRemove}
                onToggle={toggleStatus}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}
