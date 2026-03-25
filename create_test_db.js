const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('test_db/entra-news.db');

db.exec('CREATE TABLE IF NOT EXISTS vec_embeddings (chunk_id INTEGER PRIMARY KEY, embedding BLOB);');
const zeroVector = Buffer.alloc(1536 * 4);
db.prepare('INSERT INTO vec_embeddings VALUES (?, ?)').run(1, zeroVector);

db.exec('CREATE TABLE IF NOT EXISTS issues (id INTEGER PRIMARY KEY, post_id TEXT, issue_number INTEGER, title TEXT, subtitle TEXT, published_at TEXT, url TEXT, slug TEXT);');
db.prepare('INSERT INTO issues VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(1, 'test', 1, 'Test Issue', 'Test', '2024-01-01', 'https://test.com', 'test');

db.exec('CREATE TABLE IF NOT EXISTS chunks (id INTEGER PRIMARY KEY, issue_id INTEGER, chunk_index INTEGER, section_heading TEXT, text TEXT);');
db.prepare('INSERT INTO chunks VALUES (?, ?, ?, ?, ?)').run(1, 1, 0, 'Test Section', 'Test content for search');

db.exec('CREATE TABLE IF NOT EXISTS tool_mentions (id INTEGER PRIMARY KEY, issue_id INTEGER, tool_name TEXT, github_url TEXT, description TEXT, context TEXT);');

db.exec('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);');
db.prepare('INSERT INTO meta VALUES (?, ?)').run('version', 'test');

console.log('Test database created successfully');
db.close();