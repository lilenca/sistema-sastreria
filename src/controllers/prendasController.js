const db = require('../config/db');

exports.getPrendas = async (req, res) => {
    try {
        const estado = req.query.estado;
        let query = `
            SELECT p.*, c.nombre as cliente_nombre, c.apellido as cliente_apellido 
            FROM prendas p 
            JOIN clientes c ON p.cliente_id = c.id 
        `;
        const params = [];
        if (estado) {
            query += ' WHERE p.estado = ?';
            params.push(estado);
        }
        query += ' ORDER BY p.fecha_entrega ASC';

        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo prendas' });
    }
};

exports.getPrendaById = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, c.nombre as cliente_nombre, c.apellido as cliente_apellido 
            FROM prendas p 
            JOIN clientes c ON p.cliente_id = c.id 
            WHERE p.id = ?`, [req.params.id]
        );
        if (rows.length === 0) return res.status(404).json({ message: 'Prenda no encontrada' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo la prenda' });
    }
};

exports.createPrenda = async (req, res) => {
    const { cliente_id, tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO prendas (cliente_id, tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [cliente_id, tipo, talle_medidas, color, tela, estado || 'en proceso', fecha_entrega, detalles, precio]
        );
        res.status(201).json({ id: result.insertId, message: 'Prenda registrada exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error creando prenda' });
    }
};

exports.updatePrenda = async (req, res) => {
    const { tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio } = req.body;
    try {
        await db.query(
            'UPDATE prendas SET tipo = ?, talle_medidas = ?, color = ?, tela = ?, estado = ?, fecha_entrega = ?, detalles = ?, precio = ? WHERE id = ?',
            [tipo, talle_medidas, color, tela, estado, fecha_entrega, detalles, precio, req.params.id]
        );
        res.json({ message: 'Prenda actualizada' });
    } catch (error) {
        res.status(500).json({ error: 'Error actualizando prenda' });
    }
};

exports.deletePrenda = async (req, res) => {
    try {
        await db.query('DELETE FROM prendas WHERE id = ?', [req.params.id]);
        res.json({ message: 'Prenda eliminada' });
    } catch (error) {
        res.status(500).json({ error: 'Error eliminando prenda' });
    }
};
