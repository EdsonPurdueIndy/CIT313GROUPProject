import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export const setUpDatabase = () => {
    return open({
        filename: './public/database/products.db',
        driver: sqlite3.Database
    }).then(db => {
        return db.exec(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ProductName TEXT,
                onSale BOOLEAN,
                promotion TEXT,
                ProductInfo TEXT,
                price DECIMAL,
                image TEXT
            )
        `).then(() => {
            return db.run(`
                INSERT INTO products (ProductName, onSale, promotion, ProductInfo, price, image)
                VALUES 
                ('ASUS ROG Strix G16', TRUE, 'Save $200 on select models', '16-inch QHD+ 240Hz display, Intel Core i9-13980HX, NVIDIA RTX 4070, 32GB RAM, 1TB SSD', '$1,899', '/images/asusrogstrixg16.jpg'),
                ('MSI Raider GE78 HX', FALSE, '', '17-inch QHD+ 240Hz, Intel Core i9-13950HX, NVIDIA RTX 4080, 32GB RAM, 2TB SSD', '$2,999', '/images/600.png'),
                ('Razer Blade 15', TRUE, 'Bundle with Razer accessories for 10% off', '15.6-inch QHD 240Hz, Intel Core i7-13800H, NVIDIA RTX 4070, 16GB RAM, 1TB SSD', '$2,399', '/images/blade.png'),
                ('Acer Predator Helios 16', TRUE, 'Back-to-school discount: $150 off', '16-inch QHD 240Hz Mini LED, Intel Core i9-13900HX, NVIDIA RTX 4080, 32GB RAM, 1TB SSD', '$2,349', '/images/predator.png'),
                ('Alienware m16 R2', FALSE, '', '16-inch QHD+ 240Hz, Intel Core i9-13900HX, NVIDIA RTX 4070, 32GB RAM, 1TB SSD', '$2,199', '/images/AlienM16.png'),
                ('Lenovo Legion 7i Gen 9', TRUE, 'Free gaming mouse with purchase', '16-inch WQXGA 240Hz, Intel Core i9-14900HX, NVIDIA RTX 4080, 32GB RAM, 1TB SSD', '$2,499', '/images/LenoLegi.png'),
                ('Apple MacBook Pro 16 (M3 Max)', FALSE, '', '16.2-inch Liquid Retina XDR display, Apple M3 Max chip (16-core CPU, 40-core GPU), 48GB unified memory, 1TB SSD', '$3,499', '/images/Mac.png'),
                ('Dell XPS 15', TRUE, 'Student discount available', '15.6-inch OLED 3.5K display, Intel Core i7-13700H, NVIDIA RTX 4060, 32GB RAM, 1TB SSD', '$2,099', '/images/Dell.png'),
                ('HP Spectre x360 14', TRUE, 'Limited time offer: $200 off', '13.5-inch 3K2K OLED touchscreen, Intel Core i7-1360P, Intel Iris Xe Graphics, 16GB RAM, 1TB SSD', '$1,499', '/images/HPSpectre.png'),
                ('Lenovo ThinkPad X1 Carbon Gen 12', FALSE, '', '14-inch 2.8K OLED, Intel Core Ultra 7 155H, Intel Arc Graphics, 32GB RAM, 1TB SSD', '$2,299', '/images/Thinkpad.png'),
                ('Microsoft Surface Laptop Studio 2', TRUE, 'Free Surface Pen with purchase', '14.4-inch PixelSense Flow touchscreen 120Hz, Intel Core i7-13700H, NVIDIA RTX 4060, 32GB RAM, 1TB SSD', '$2,199', '/images/Micro.png'),
                ('LG Gram Pro 17', TRUE, 'Ultra-light professional laptop: $100 off', '17-inch WQXGA IPS display, Intel Core Ultra 7 155H, Intel Arc Graphics, 32GB RAM, 1TB SSD', '$1,799', '/images/LGram.png');    
            `);
        }).then(() => {
            console.log('Database setup complete.');
        });
    });
};

export const getDbConnection = () => {
    return open({
        filename: './public/database/products.db',
        driver: sqlite3.Database
    });
};
