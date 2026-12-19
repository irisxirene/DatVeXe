const path = require('path');
const swaggerJsDoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Booking & Ticket Service API',
      version: '1.0.0',
      description: 'Microservice quản lý Đặt vé, Giữ chỗ tạm thời 10 phút, Quản lý vé hành khách và Quét mã QR check-in cho tài xế.'
    },
    servers: [
      { url: '/', description: 'Máy chủ hiện tại (Local / API Gateway / Online)' },
      ...(process.env.API_GATEWAY_URL ? [{ url: process.env.API_GATEWAY_URL, description: 'API Gateway' }] : [])
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Nhập JWT token với định dạng Bearer {token}'
        }
      },
      schemas: {
        SeatLockRequest: {
          type: 'object',
          required: ['trip_id', 'seat_codes', 'session_id'],
          properties: {
            trip_id: { type: 'integer', example: 1 },
            seat_codes: {
              type: 'array',
              items: { type: 'string' },
              example: ['A03', 'A04']
            },
            session_id: { type: 'string', example: 'sess_user_991823' }
          }
        },
        CreateBookingRequest: {
          type: 'object',
          required: ['trip_id', 'customer_name', 'customer_phone', 'customer_email', 'seats'],
          properties: {
            trip_id: { type: 'integer', example: 1 },
            customer_name: { type: 'string', example: 'Hoàng Khách Hàng' },
            customer_phone: { type: 'string', example: '0903000001' },
            customer_email: { type: 'string', example: 'khachhang@gmail.com' },
            seats: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  seat_code: { type: 'string', example: 'A03' },
                  passenger_name: { type: 'string', example: 'Hoàng Khách Hàng' },
                  ticket_price: { type: 'number', example: 320000 }
                }
              }
            },
            session_id: { type: 'string', example: 'sess_user_991823' },
            voucher_code: { type: 'string', example: '', description: 'Mã giảm giá (không bắt buộc, mỗi đơn chỉ dùng 1 mã)' }
          }
        },
        CheckInRequest: {
          type: 'object',
          required: ['qr_code'],
          properties: {
            qr_code: { type: 'string', example: 'GC-BK20261202-3259-T0007-A10-ABC123' },
            trip_id: { type: 'integer', example: 1, description: 'Chuyến tài xế đang soát; vé thuộc chuyến khác sẽ bị từ chối' }
          }
        }
      }
    }
  },
  apis: [path.join(__dirname, '../routes/*.js').replace(/\\/g, '/')]
};

module.exports = swaggerJsDoc(swaggerOptions);
