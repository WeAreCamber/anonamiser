-- Create rants table
CREATE TABLE IF NOT EXISTS rants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    created_at TEXT DEFAULT (datetime('now')),
    published BOOLEAN DEFAULT TRUE
);

-- Create sidebar_hates table
CREATE TABLE IF NOT EXISTS sidebar_hates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
);

-- Seed initial data
INSERT INTO sidebar_hates (item) VALUES 
('Smart Fridges'),
('Voice Assistants'),
('QR Codes on Menus'),
('Subscription Services for heated seats'),
('Web3');

INSERT INTO rants (title, content, slug) VALUES 
('Why I Will Never Buy a Toaster with Wi-Fi', 'It is a toaster. It makes bread hot. Why does it need an IP address? Why does it need a firmware update? I just want toast, not a DDoS attack vector in my kitchen.', 'toaster-wifi'),
('The Cloud is Just Someone Else''s Computer', 'Stop telling me to put my photos in the cloud. I have a hard drive. It makes a whirring noise. I trust the whirring noise. I do not trust a server farm in Virginia.', 'cloud-computer');
