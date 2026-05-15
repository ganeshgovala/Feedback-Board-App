CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT CHECK(
        category IN (
            'UI/UX',
            'Bug',
            'Feature Request',
            'Performance',
            'Other'
        )
    ) NOT NULL,
    status TEXT CHECK(
        status IN(
            'Open',
            'Planned',
            'In Progress',
            'Completed'
        )
    ) DEFAULT 'Open',

    votes INTEGER DEFAULT 0,

    user_id INTEGER,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    feedback_id INTEGER,
    user_id INTEGER,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(feedback_id) REFERENCES feedback(id)
    FOREIGN KEY(user_id) REFERENCES users(id) 
);