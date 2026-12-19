const express = require('express');
const router = express.Router();
const controller = require('../controllers/scheduleController');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');

/**
 * @swagger
 * tags:
 *   - name: Admin Schedules
 *     description: "Các API quản lý lịch trình định kỳ và tự động sinh chuyến xe"
 */

/**
 * @swagger
 * /api/admin/schedules:
 *   get:
 *     summary: "(Admin) Lấy danh sách các mẫu lịch trình định kỳ"
 *     tags: [Admin Schedules]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: "Danh sách lịch trình định kỳ"
 */
router.get('/admin/schedules', authenticateToken, authorizeRoles('ADMIN'), controller.listSchedules);

/**
 * @swagger
 * /api/admin/schedules/trips:
 *   get:
 *     summary: "(Admin) Xem danh sách chuyến xe đã được sinh từ lịch trình theo ngày"
 *     tags: [Admin Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           example: "2026-12-20"
 *         description: "Ngày khởi hành (YYYY-MM-DD)"
 *     responses:
 *       200:
 *         description: "Danh sách chuyến xe sinh từ lịch trình"
 */
router.get('/admin/schedules/trips', authenticateToken, authorizeRoles('ADMIN'), controller.listGeneratedTrips);

/**
 * @swagger
 * /api/admin/schedules/trips/{id}/cancel:
 *   patch:
 *     summary: "(Admin) Hủy một chuyến xe cụ thể được sinh từ lịch trình"
 *     tags: [Admin Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *                 example: "Admin hủy chuyến"
 *     responses:
 *       200:
 *         description: "Hủy chuyến xe thành công"
 */
router.patch('/admin/schedules/trips/:id/cancel', authenticateToken, authorizeRoles('ADMIN'), controller.cancelGeneratedTrip);

/**
 * @swagger
 * /api/admin/schedules:
 *   post:
 *     summary: "(Admin) Tạo mẫu lịch trình chạy định kỳ mới"
 *     tags: [Admin Schedules]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [route_id, weekdays, effective_from, bus_type, price]
 *             properties:
 *               route_id:
 *                 type: integer
 *                 example: 1
 *               departure_time:
 *                 type: string
 *                 example: "07:00"
 *               departure_times:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["07:00", "22:00"]
 *               weekdays:
 *                 type: array
 *                 items:
 *                   type: integer
 *                 example: [1, 2, 3, 4, 5, 6, 7]
 *               effective_from:
 *                 type: string
 *                 example: "2026-12-20"
 *               effective_until:
 *                 type: string
 *                 nullable: true
 *                 example: "2027-01-31"
 *               bus_type:
 *                 type: string
 *                 enum: [SLEEPER, LIMOUSINE, SEAT]
 *                 example: SLEEPER
 *               price:
 *                 type: number
 *                 example: 320000
 *     responses:
 *       201:
 *         description: "Tạo lịch trình định kỳ thành công"
 */
router.post('/admin/schedules', authenticateToken, authorizeRoles('ADMIN'), controller.createSchedule);

/**
 * @swagger
 * /api/admin/schedules/{id}:
 *   patch:
 *     summary: "(Admin) Bật hoặc tạm ngưng mẫu lịch trình định kỳ"
 *     tags: [Admin Schedules]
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
 *             required: [is_active]
 *             properties:
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: "Cập nhật trạng thái lịch trình thành công"
 */
router.patch('/admin/schedules/:id', authenticateToken, authorizeRoles('ADMIN'), controller.updateSchedule);

/**
 * @swagger
 * /api/admin/schedules/generate:
 *   post:
 *     summary: "(Admin) Kích hoạt sinh chuyến xe ngay từ các lịch trình đang hoạt động"
 *     tags: [Admin Schedules]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: "Hoàn tất sinh chuyến xe tự động"
 */
router.post('/admin/schedules/generate', authenticateToken, authorizeRoles('ADMIN'), controller.generateNow);

module.exports = router;
