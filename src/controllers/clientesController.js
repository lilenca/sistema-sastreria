const db = require('../config/db');

exports.getClientes = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM clientes ORDER BY fecha_registro DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo clientes' });
    }
};

exports.getClienteById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM clientes WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Cliente no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo el cliente' });
    }
};

exports.createCliente = async (req, res) => {
    const { nombre, apellido, telefono, direccion, talle_general, largo_pantalon, largo_mangas } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO clientes (nombre, apellido, telefono, direccion, talle_general, largo_pantalon, largo_mangas) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nombre, apellido, telefono, direccion, talle_general, largo_pantalon, largo_mangas]
        );
        res.status(201).json({ id: result.insertId, nombre, apellido, telefono });
    } catch (error) {
        res.status(500).json({ error: 'Error creando cliente' });
    }
};

exports.updateCliente = async (req, res) => {
    const { nombre, apellido, telefono, direccion, talle_general, largo_pantalon, largo_mangas } = req.body;
    try {
        await db.query(
            'UPDATE clientes SET nombre = ?, apellido = ?, telefono = ?, direccion = ?, talle_general = ?, largo_pantalon = ?, largo_mangas = ? WHERE id = ?',
            [nombre, apellido, telefono, direccion, talle_general, largo_pantalon, largo_mangas, req.params.id]
        );
        res.json({ message: 'Cliente actualizado' });
    } catch (error) {
        res.status(500).json({ error: 'Error actualizando cliente' });
    }
};

exports.deleteCliente = async (req, res) => {
    try {
        await db.query('DELETE FROM clientes WHERE id = ?', [req.params.id]);
        res.json({ message: 'Cliente eliminado' });
    } catch (error) {
        res.status(500).json({ error: 'Error eliminando cliente' });
    }
};
