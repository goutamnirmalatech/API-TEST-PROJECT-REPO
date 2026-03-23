CREATE DATABASE product_search;
USE product_search;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  category_id INT,
  price DECIMAL(10,2),
  color VARCHAR(50),
  description TEXT,
  tags TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

INSERT INTO categories (name) VALUES 
('Laptop'), ('Mobile'), ('Shoes');

INSERT INTO products (name, category_id, price, color, description, tags) VALUES
('Dell Inspiron', 1, 48000, 'Black', 'Office laptop', 'battery,office'),
('HP Pavilion', 1, 52000, 'Silver', 'Gaming laptop', 'gaming,performance'),
('Lenovo IdeaPad', 1, 45000, 'Gray', 'Student laptop', 'battery,lightweight'),
('iPhone 13', 2, 70000, 'Blue', 'Premium phone', 'camera,battery'),
('Samsung M32', 2, 18000, 'Black', 'Budget phone', 'battery,budget'),
('Realme Narzo', 2, 15000, 'Blue', 'Budget phone', 'battery,budget'),
('Nike Shoes', 3, 5000, 'Red', 'Running shoes', 'running,lightweight'),
('Adidas Shoes', 3, 4500, 'White', 'Sports shoes', 'comfort,sports');