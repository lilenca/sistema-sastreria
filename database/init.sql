CREATE DATABASE IF NOT EXISTS sastreria_db;
USE sastreria_db;

CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    direccion VARCHAR(255),
    talle_general VARCHAR(20),
    largo_pantalon VARCHAR(20),
    largo_mangas VARCHAR(20),
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS prendas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    talle_medidas TEXT,
    color VARCHAR(50),
    tela VARCHAR(100),
    estado ENUM('en proceso', 'terminado', 'entregado') DEFAULT 'en proceso',
    fecha_entrega DATE,
    detalles TEXT,
    precio DECIMAL(10, 2),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
);

-- Datos de prueba
INSERT INTO clientes (nombre, apellido, telefono, direccion) VALUES 
('Juan', 'Pérez', '555-1234', 'Calle Falsa 123'),
('María', 'Gómez', '555-5678', 'Avenida Siempreviva 742');

INSERT INTO prendas (cliente_id, tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio) VALUES 
(1, 'Traje a medida', 'Saco L, Pantalón 42', 'Negro', 'Casimir', 'en proceso', '2026-06-01', 'Corte italiano, forro dorado', 250.00),
(2, 'Vestido', 'M', 'Rojo', 'Seda', 'terminado', '2026-05-20', 'Con pedrería en escote', 180.00);
