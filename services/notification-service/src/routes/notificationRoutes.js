const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const {
  authenticateToken,
  optionalAuth,
  authorizeRoles,
  authenticateInternalOrAdmin,
} = require("../middlewares/notification-authMiddleware");
/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: "APIs gửi Email vé điện tử kèm QR, thông báo hoàn tiền, nhắc nhở và tra cứu lịch sử"
 */

/**
 * @swagger
 * /api/notifications/booking-confirmation:
 *   post:
 *     summary: "Gửi Email HTML xác nhận đặt vé thành công kèm ảnh mã QR cho từng ghế"
 *     tags: [Notifications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BookingConfirmRequest'
 *     responses:
 *       201:
 *         description: "Gửi email thành công, trả về preview_url để xem trực tiếp email"
 *       400:
 *         description: "Thiếu dữ liệu đầu vào"
 */
router.post(
  "/booking-confirmation",
  optionalAuth,
  notificationController.sendBookingConfirmation,
);

/**
 * @swagger
 * /api/notifications/refund-notice:
 *   post:
 *     summary: "Gửi Email thông báo hủy vé và xác nhận số tiền hoàn trả"
 *     tags: [Notifications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RefundNoticeRequest'
 *     responses:
 *       201:
 *         description: "Gửi thông báo hoàn tiền thành công"
 */
router.post("/refund-notice", notificationController.sendRefundNotice);

/**
 * @swagger
 * /api/notifications/trip-reminder:
 *   post:
 *     summary: "Gửi Email nhắc nhở hành khách trước giờ xe khởi hành"
 *     tags: [Notifications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TripReminderRequest'
 *     responses:
 *       201:
 *         description: "Gửi nhắc nhở thành công"
 */
router.post("/trip-reminder", notificationController.sendTripReminder);

/**
 * @swagger
 * /api/notifications/my:
 *   get:
 *     summary: "Lấy danh sách thông báo in-app của người dùng đang đăng nhập"
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: "Danh sách thông báo của người dùng"
 *       401:
 *         description: "Chưa đăng nhập hoặc token không hợp lệ"
 */
router.get(
  "/my",
  authenticateToken,
  notificationController.getMyNotifications,
);

/**
 * @swagger
 * /api/notifications/in-app:
 *   post:
 *     summary: "(Nội bộ / Admin) Tạo thông báo trong ứng dụng (chuông thông báo)"
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [subject, content]
 *             properties:
 *               user_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 4
 *               booking_code:
 *                 type: string
 *                 nullable: true
 *                 example: BK20261124-0009
 *               type:
 *                 type: string
 *                 enum: [BOOKING_CONFIRM, REFUND_NOTICE, TRIP_REMINDER, DISPATCH_ALERT, SYSTEM]
 *                 default: DISPATCH_ALERT
 *               subject:
 *                 type: string
 *                 example: "Cập nhật lịch phân công"
 *               content:
 *                 type: string
 *                 example: "Bạn được phân công ca chạy tuyến Hà Nội - Sa Pa lúc 22:00."
 *     responses:
 *       201:
 *         description: "Tạo thông báo in-app thành công"
 *       403:
 *         description: "Không có quyền truy cập"
 */
router.post(
  "/in-app",
  authenticateInternalOrAdmin,
  notificationController.createInAppNotification,
);

/**
 * @swagger
 * /api/notifications/history:
 *   get:
 *     summary: "(Admin) Tra cứu lịch sử thông báo đã gửi"
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: booking_code
 *         schema:
 *           type: string
 *         description: "Mã đơn vé (VD BK20261106-0001)"
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         description: "Email người nhận"
 *       - in: query
 *         name: user_id
 *         schema:
 *           type: integer
 *         description: "ID người dùng"
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [BOOKING_CONFIRM, REFUND_NOTICE, TRIP_REMINDER, DISPATCH_ALERT, SYSTEM]
 *         description: "Loại thông báo"
 *     responses:
 *       200:
 *         description: "Danh sách lịch sử thông báo"
 */
router.get(
  "/history",
  authenticateToken,
  authorizeRoles("ADMIN"),
  notificationController.getNotificationHistory,
);

module.exports = router;
