const express = require('express');
const router = express.Router();
const stationController = require('../controllers/stationController');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');

/**
 * @swagger
 * tags:
 *   name: Stations & Routes
 *   description: Các API Bến xe và Tuyến đường vận chuyển
 */

/**
 * @swagger
 * /api/stations:
 *   get:
 *     summary: Lấy danh sách tất cả các bến xe / điểm đón trả
 *     tags: [Stations & Routes]
 *     responses:
 *       200:
 *         description: Danh sách bến xe
 */
router.get('/stations', stationController.getAllStations);

/**
 * @swagger
 * /api/routes:
 *   get:
 *     summary: Lấy danh sách tuyến đường liên tỉnh (khoảng cách, giá sàn, thời gian)
 *     tags: [Stations & Routes]
 *     responses:
 *       200:
 *         description: Danh sách tuyến đường
 */
router.get('/routes', stationController.getAllRoutes);


/**
 * @swagger
 * /api/admin/stations:
 *   post:
 *     summary: "(Admin) Thêm bến xe mới"
 *     tags: [Stations & Routes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, city]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Bến xe Mỹ Đình
 *               city:
 *                 type: string
 *                 example: Hà Nội
 *               address:
 *                 type: string
 *                 example: Số 20 Phạm Hùng, Nam Từ Liêm, Hà Nội
 *     responses:
 *       201:
 *         description: "Thêm bến xe thành công"
 */
router.post('/admin/stations', authenticateToken, authorizeRoles('ADMIN'), stationController.createStation);

/**
 * @swagger
 * /api/admin/stations/{id}:
 *   put:
 *     summary: "(Admin) Cập nhật thông tin bến xe"
 *     tags: [Stations & Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               city:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: "Cập nhật bến xe thành công"
 */
router.put('/admin/stations/:id', authenticateToken, authorizeRoles('ADMIN'), stationController.updateStation);

/**
 * @swagger
 * /api/admin/stations/{id}:
 *   delete:
 *     summary: "(Admin) Xóa bến xe"
 *     tags: [Stations & Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: "Xóa bến xe thành công"
 */
router.delete('/admin/stations/:id', authenticateToken, authorizeRoles('ADMIN'), stationController.deleteStation);

/**
 * @swagger
 * /api/admin/routes:
 *   post:
 *     summary: "(Admin) Tạo tuyến đường liên tỉnh mới"
 *     tags: [Stations & Routes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [origin_station_id, destination_station_id, distance_km, estimated_hours, base_price]
 *             properties:
 *               origin_station_id:
 *                 type: integer
 *                 example: 1
 *               destination_station_id:
 *                 type: integer
 *                 example: 2
 *               distance_km:
 *                 type: number
 *                 example: 315
 *               estimated_hours:
 *                 type: number
 *                 example: 5.5
 *               base_price:
 *                 type: number
 *                 example: 320000
 *     responses:
 *       201:
 *         description: "Tạo tuyến đường thành công"
 */
router.post('/admin/routes', authenticateToken, authorizeRoles('ADMIN'), stationController.createRoute);

/**
 * @swagger
 * /api/admin/routes/{id}:
 *   put:
 *     summary: "(Admin) Cập nhật thông tin tuyến đường"
 *     tags: [Stations & Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               origin_station_id:
 *                 type: integer
 *               destination_station_id:
 *                 type: integer
 *               distance_km:
 *                 type: number
 *               estimated_hours:
 *                 type: number
 *               base_price:
 *                 type: number
 *     responses:
 *       200:
 *         description: "Cập nhật tuyến đường thành công"
 */
router.put('/admin/routes/:id', authenticateToken, authorizeRoles('ADMIN'), stationController.updateRoute);

/**
 * @swagger
 * /api/admin/routes/{id}:
 *   delete:
 *     summary: "(Admin) Xóa tuyến đường"
 *     tags: [Stations & Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: "Xóa tuyến đường thành công"
 */
router.delete('/admin/routes/:id', authenticateToken, authorizeRoles('ADMIN'), stationController.deleteRoute);
module.exports = router;
