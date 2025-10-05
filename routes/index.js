// routes/index.js
const express = require('express');

const usersRouter = require('./users');
const sellersRouter = require('./sellers');
const customersRouter = require('./customers');
const customerAddressesRouter = require('./customerAddresses');
const categoriesRouter = require('./categories');
const productsRouter = require('./products');
const productImagesRouter = require('./productImages');
const productAttributesRouter = require('./productAttributes');
const productAttributeValuesRouter = require('./productAttributeValues');
const productVariantsRouter = require('./productVariants');
const productVariantAttributesRouter = require('./productVariantAttributes');
const couponsRouter = require('./coupons');
const couponUsageRouter = require('./couponUsage');
const ordersRouter = require('./orders');
const orderItemsRouter = require('./orderItems');
const reviewsRouter = require('./reviews');
const reviewImagesRouter = require('./reviewImages');

const router = express.Router();

router.use('/users', usersRouter);
router.use('/sellers', sellersRouter);
router.use('/customers', customersRouter);
router.use('/customer-addresses', customerAddressesRouter);
router.use('/categories', categoriesRouter);
router.use('/products', productsRouter);
router.use('/product-images', productImagesRouter);
router.use('/product-attributes', productAttributesRouter);
router.use('/product-attribute-values', productAttributeValuesRouter);
router.use('/product-variants', productVariantsRouter);
router.use('/product-variant-attributes', productVariantAttributesRouter);
router.use('/coupons', couponsRouter);
router.use('/coupon-usage', couponUsageRouter);
router.use('/orders', ordersRouter);
router.use('/order-items', orderItemsRouter);
router.use('/reviews', reviewsRouter);
router.use('/review-images', reviewImagesRouter);

module.exports = router;


