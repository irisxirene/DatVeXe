const express = require("express");
const router = express.Router();
const tripController = require("../controllers/tripController");
const reviewController = require("../controllers/reviewController");
const {
  authenticateToken,
  optionalAuth,
  authenticateInternalOrDriverOrAdmin,
} = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

// Admin Dashboard: danh sách chuyến, xe, trạng thái và đánh giá
/**
 * @swagger
 * /api/admin/trips:
 *   get:
 *     summary: "(Admin) Lấy toàn bộ danh sách chuyến xe để quản lý"
 *     tags: [Admin Trips]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: "Danh sách tất cả chuyến xe"
 */
router.get(
  "/admin/trips",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.adminGetTrips,
);

/**
 * @swagger
 * /api/admin/trips/{id}/status:
 *   patch:
 *     summary: "(Admin) Cập nhật trạng thái chuyến xe"
 *     tags: [Admin Trips]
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
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [SCHEDULED, DEPARTED, COMPLETED, CANCELLED]
 *                 example: CANCELLED
 *     responses:
 *       200:
 *         description: "Cập nhật trạng thái chuyến xe thành công"
 */
router.patch(
  "/admin/trips/:id/status",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.adminUpdateTripStatus,
);

/**
 * @swagger
 * /api/admin/buses:
 *   get:
 *     summary: "(Admin) Lấy danh sách đội xe"
 *     tags: [Admin Trips]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: "Danh sách xe khách"
 */
router.get(
  "/admin/buses",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.adminGetBuses,
);

/**
 * @swagger
 * /api/admin/buses/{id}/status:
 *   patch:
 *     summary: "(Admin) Cập nhật trạng thái hoạt động / bảo trì của xe"
 *     tags: [Admin Trips]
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
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, MAINTENANCE]
 *                 example: ACTIVE
 *     responses:
 *       200:
 *         description: "Cập nhật trạng thái xe thành công"
 */
router.patch(
  "/admin/buses/:id/status",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.adminUpdateBusStatus,
);

/**
 * @swagger
 * /api/admin/buses:
 *   post:
 *     summary: "(Admin) Thêm xe mới kèm cấu hình sơ đồ ghế"
 *     tags: [Admin Trips]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [plate_number, bus_type, total_seats]
 *             properties:
 *               plate_number:
 *                 type: string
 *                 example: "29B-999.88"
 *               bus_type:
 *                 type: string
 *                 enum: [SLEEPER, LIMOUSINE, SEAT]
 *                 example: SLEEPER
 *               total_seats:
 *                 type: integer
 *                 example: 20
 *               floors:
 *                 type: integer
 *                 example: 2
 *               rows_per_floor:
 *                 type: integer
 *                 example: 5
 *               columns_config:
 *                 type: object
 *     responses:
 *       201:
 *         description: "Thêm xe thành công"
 */
router.post("/admin/buses", authenticateToken, authorizeRoles("ADMIN"), tripController.adminCreateBus);

/**
 * @swagger
 * /api/admin/buses/{id}:
 *   put:
 *     summary: "(Admin) Cập nhật thông tin xe và sơ đồ ghế"
 *     tags: [Admin Trips]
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
 *             required: [plate_number, bus_type, total_seats]
 *             properties:
 *               plate_number:
 *                 type: string
 *               bus_type:
 *                 type: string
 *                 enum: [SLEEPER, LIMOUSINE, SEAT]
 *               total_seats:
 *                 type: integer
 *               floors:
 *                 type: integer
 *               rows_per_floor:
 *                 type: integer
 *               columns_config:
 *                 type: object
 *     responses:
 *       200:
 *         description: "Cập nhật xe thành công"
 */
router.put("/admin/buses/:id", authenticateToken, authorizeRoles("ADMIN"), tripController.adminUpdateBus);

/**
 * @swagger
 * /api/admin/buses/{id}:
 *   delete:
 *     summary: "(Admin) Xóa xe khỏi đội xe"
 *     tags: [Admin Trips]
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
 *         description: "Xóa xe thành công"
 */
router.delete("/admin/buses/:id", authenticateToken, authorizeRoles("ADMIN"), tripController.adminDeleteBus);

/**
 * @swagger
 * /api/admin/reviews:
 *   get:
 *     summary: "(Admin) Lấy danh sách đánh giá khách hàng có phân trang và lọc"
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: rating
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 5
 *       - in: query
 *         name: trip_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: "Tìm theo tên khách, nội dung đánh giá hoặc mã chuyến"
 *     responses:
 *       200:
 *         description: "Danh sách đánh giá kèm thông tin phân trang"
 */
router.get(
  "/admin/reviews",
  authenticateToken,
  authorizeRoles("ADMIN"),
  reviewController.getAllReviews,
);

/**
 * @swagger
 * tags:
 *   - name: Trips
 *     description: Các API Tìm kiếm chuyến xe, Sơ đồ ghế & Lộ trình GPS
 *   - name: Reviews
 *     description: Các API Đánh giá & Nhận xét chất lượng chuyến xe
 *   - name: Admin Trips
 *     description: Các API Quản trị viên & Tài xế điều hành chuyến xe
 */

/**
 * @swagger
 * /api/trips:
 *   get:
 *     summary: Tìm kiếm chuyến xe kèm bộ lọc & sắp xếp (Giá, Giờ, Khung giờ, Loại xe)
 *     tags: [Trips]
 *     parameters:
 *       - in: query
 *         name: origin
 *         schema:
 *           type: string
 *         description: "Tên tỉnh/thành phố hoặc bến đi (Ví dụ: Hà Nội)"
 *       - in: query
 *         name: destination
 *         schema:
 *           type: string
 *         description: "Tên tỉnh/thành phố hoặc bến đến (Ví dụ: Sa Pa)"
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: "Ngày khởi hành, định dạng YYYY-MM-DD (sai định dạng sẽ bị bỏ qua)"
 *       - in: query
 *         name: bus_type
 *         schema:
 *           type: string
 *           enum: [ALL, SLEEPER, LIMOUSINE, SEAT]
 *         description: "Loại phương tiện"
 *       - in: query
 *         name: time_filter
 *         schema:
 *           type: string
 *           enum: [ALL, MORNING, AFTERNOON]
 *         description: "Khung giờ (Sáng: 00:00 - 12:00, Chiều/Tối: 12:00 - 24:00)"
 *       - in: query
 *         name: sort_by
 *         schema:
 *           type: string
 *           enum: [DEFAULT, PRICE_ASC, PRICE_DESC, TIME_ASC, RATING_DESC]
 *         description: Tiêu chí sắp xếp
 *     responses:
 *       200:
 *         description: Danh sách chuyến xe phù hợp
 */
router.get("/trips", tripController.searchTrips);

/**
 * @swagger
 * /api/trips/{id}:
 *   get:
 *     summary: Lấy chi tiết thông tin một chuyến xe
 *     tags: [Trips]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Chi tiết chuyến xe
 *       404:
 *         description: Không tìm thấy chuyến xe
 */
router.get("/trips/:id", tripController.getTripById);

/**
 * @swagger
 * /api/trips/{id}/seats:
 *   get:
 *     summary: Lấy sơ đồ chọn ghế chi tiết của xe (Tầng 1, Tầng 2, ghế đã bán & ghế trống)
 *     tags: [Trips]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Sơ đồ ghế và danh sách ghế còn trống
 */
router.get("/trips/:id/seats", tripController.getTripSeats);

/**
 * @swagger
 * /api/trips/{id}/tracking:
 *   get:
 *     summary: Lấy tọa độ GPS & Tiến độ lộ trình xe chạy thời gian thực (Bản đồ Leaflet)
 *     tags: [Trips]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Dữ liệu đo đạc GPS và thông tin tài xế đang lái
 */
router.get("/trips/:id/tracking", tripController.getTripTracking);

/**
 * @swagger
 * /api/trips/{id}/tracking:
 *   put:
 *     summary: "(Tài xế / Admin) Cập nhật tọa độ GPS trực tiếp của chuyến xe"
 *     tags: [Trips]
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
 *             required: [latitude, longitude]
 *             properties:
 *               latitude:
 *                 type: number
 *                 example: 21.0285
 *               longitude:
 *                 type: number
 *                 example: 105.778
 *               speed_kmh:
 *                 type: number
 *                 default: 0
 *                 example: 65
 *               heading:
 *                 type: number
 *                 nullable: true
 *                 example: 315
 *     responses:
 *       200:
 *         description: "Cập nhật vị trí GPS trực tiếp thành công"
 *       403:
 *         description: "Chỉ tài xế hoặc Admin mới được cập nhật GPS"
 */
router.put(
  "/trips/:id/tracking",
  authenticateToken,
  authorizeRoles("DRIVER", "ADMIN"),
  tripController.updateTripTracking,
);

/**
 * @swagger
 * /api/trips/{id}/reviews:
 *   get:
 *     summary: Xem danh sách đánh giá & điểm sao trung bình của chuyến xe
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách đánh giá từ hành khách
 */
router.get("/trips/:id/reviews", reviewController.getTripReviews);

/**
 * @swagger
 * /api/trips/{id}/reviews:
 *   post:
 *     summary: Viết đánh giá nhận xét và chấm điểm sao cho chuyến xe
 *     tags: [Reviews]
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
 *             required: [rating]
 *             properties:
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: Xe chạy rất êm, bác tài lái cẩn thận, phục vụ chu đáo!
 *               customer_name:
 *                 type: string
 *                 example: Hoàng Khách Hàng
 *     responses:
 *       201:
 *         description: Gửi đánh giá thành công
 */
router.post(
  "/trips/:id/reviews",
  authenticateToken,
  reviewController.createTripReview,
);

/**
 * @swagger
 * /api/admin/trips:
 *   post:
 *     summary: (Admin) Thêm lịch trình chuyến xe mới
 *     tags: [Admin Trips]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [route_id, bus_id, driver_id, departure_time, arrival_time, price]
 *             properties:
 *               route_id:
 *                 type: integer
 *                 example: 1
 *               bus_id:
 *                 type: integer
 *                 example: 1
 *               driver_id:
 *                 type: integer
 *                 example: 2
 *               departure_time:
 *                 type: string
 *                 example: "2026-11-20 07:00:00"
 *               arrival_time:
 *                 type: string
 *                 example: "2026-11-20 12:30:00"
 *               price:
 *                 type: number
 *                 example: 320000
 *     responses:
 *       201:
 *         description: Thêm chuyến xe thành công
 *       403:
 *         description: Yêu cầu quyền ADMIN
 */
router.post(
  "/admin/trips",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.createTrip,
);

/**
 * @swagger
 * /api/admin/trips/{id}:
 *   put:
 *     summary: (Admin) Cập nhật thông tin chuyến xe
 *     tags: [Admin Trips]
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
 *               departure_time:
 *                 type: string
 *               arrival_time:
 *                 type: string
 *               price:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [SCHEDULED, DEPARTED, COMPLETED, CANCELLED]
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 */
router.put(
  "/admin/trips/:id",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.updateTrip,
);

/**
 * @swagger
 * /api/admin/trips/{id}:
 *   delete:
 *     summary: (Admin) Hủy bỏ một chuyến xe
 *     tags: [Admin Trips]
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
 *         description: Đã hủy chuyến xe thành công
 */
router.delete(
  "/admin/trips/:id",
  authenticateToken,
  authorizeRoles("ADMIN"),
  tripController.deleteTrip,
);

/**
 * @swagger
 * /api/driver/trips/{id}/status:
 *   patch:
 *     summary: (Nội bộ/Tài xế/Admin) Cập nhật trạng thái chuyến xe (Xuất bến, Hoàn thành)
 *     description: "API nội bộ do dispatch-service gọi trực tiếp, không đi qua API Gateway (gọi qua cổng 8000 sẽ trả về 404)."
 *     servers:
 *       - url: http://localhost:5002
 *         description: "Gọi thẳng trip-service (chỉ dùng khi chạy local)"
 *     tags: [Admin Trips]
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
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [SCHEDULED, DEPARTED, COMPLETED, CANCELLED]
 *                 example: DEPARTED
 *     responses:
 *       200:
 *         description: Cập nhật trạng thái thành công
 */
router.patch(
  "/driver/trips/:id/status",
  authenticateInternalOrDriverOrAdmin,
  tripController.updateTripStatus,
);

module.exports = router;
