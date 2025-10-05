// routes/productVariantAttributes.js
const express = require('express');
const { supabase } = require('../lib/supabaseClient');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: ProductVariantAttributes
 *   description: Mapping of variant to attribute values
 */

/**
 * @swagger
 * /api/product-variant-attributes:
 *   get:
 *     summary: List variant-attribute mappings
 *     tags: [ProductVariantAttributes]
 *     parameters:
 *       - in: query
 *         name: variant_id
 *         schema:
 *           type: string
 *       - in: query
 *         name: attribute_value_id
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of mappings
 */
router.get('/', async (req, res) => {
  try {
    const { limit = 10, offset = 0, variant_id, attribute_value_id } = req.query;
    let query = supabase.from('product_variant_attributes').select('*');
    if (variant_id) query = query.eq('variant_id', variant_id);
    if (attribute_value_id) query = query.eq('attribute_value_id', attribute_value_id);
    const { data, error } = await query.range(
      Number(offset),
      Number(offset) + Number(limit) - 1
    );
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-variant-attributes/{id}:
 *   get:
 *     summary: Get mapping by ID
 *     tags: [ProductVariantAttributes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mapping found
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('product_variant_attributes')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-variant-attributes:
 *   post:
 *     summary: Create mapping
 *     tags: [ProductVariantAttributes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Created
 */
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const { data, error } = await supabase
      .from('product_variant_attributes')
      .insert([payload])
      .select();
    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/product-variant-attributes/{id}:
 *   delete:
 *     summary: Delete mapping
 *     tags: [ProductVariantAttributes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from('product_variant_attributes')
      .delete()
      .eq('id', id);
    if (error) throw error;
    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;


